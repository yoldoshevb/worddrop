"""Hisobga kirmasdan, soxta Telegram mijozi va soxta AI bilan userbot funksiyalarini sinash."""
import asyncio
import os
import types
from datetime import datetime

import pytest

os.environ.setdefault("TG_API_ID", "1")
os.environ.setdefault("TG_API_HASH", "x")


class FakeLLM:
    def __init__(self):
        self.calls = []

    async def chat(self, system, user, max_tokens=1500):
        self.calls.append(("chat", system[:20], user))
        return "TARJIMA" if "translator" in system else "• xulosa bandi"

    async def transcribe(self, data, filename="voice.ogg"):
        self.calls.append(("voice", len(data)))
        return "salom, bu ovoz"


class Msg:
    def __init__(self, text="", reply=None, voice=False, mid=10):
        self.raw_text = text
        self._reply = reply
        self.voice = voice
        self.video_note = None
        self.audio = None
        self.file = types.SimpleNamespace(duration=12)
        self.id = mid
        self.edited = None
        self.deleted = False

    async def get_reply_message(self):
        return self._reply

    async def edit(self, text, **kw):
        self.edited = text

    async def delete(self):
        self.deleted = True


class Ev:
    def __init__(self, msg, chat_id, private, sender, chat=None):
        self.message = msg
        self.raw_text = msg.raw_text
        self.chat_id = chat_id
        self.is_private = private
        self.id = msg.id
        self._sender = sender
        self._chat = chat or sender
        self.responded = []

    async def get_sender(self):
        return self._sender

    async def get_chat(self):
        return self._chat

    async def respond(self, text):
        self.responded.append(text)


class FakeClient:
    def __init__(self):
        self.sent = []
        self.forwards = []

    async def send_message(self, to, text, **kw):
        self.sent.append((to, text))
        m = Msg(text)
        self.last = m
        return m

    async def download_media(self, msg, file=None):
        return b"OGG"

    async def forward_messages(self, target, post):
        self.forwards.append(target)

    async def get_entity(self, ref):
        return types.SimpleNamespace(title="Test guruh", first_name=None, username="g")

    def iter_messages(self, entity, **kw):
        async def gen():
            for i in range(3):
                yield types.SimpleNamespace(raw_text=f"xabar {i}", sender_id=1, get_sender=self._sender)
        return gen()

    async def _sender(self):
        return types.SimpleNamespace(first_name="Ali", last_name=None, title=None)


def user(uid=5, bot=False, contact=True):
    return types.SimpleNamespace(id=uid, bot=bot, is_self=False, support=False, contact=contact, first_name="Ali", last_name=None, title=None)


@pytest.fixture
def ub(tmp_path, monkeypatch):
    monkeypatch.setenv("UB_DATA_DIR", str(tmp_path))
    import importlib
    import ub.config as cfgmod
    importlib.reload(cfgmod)
    import ub.bot as botmod
    importlib.reload(botmod)
    cfg = cfgmod.Config(api_id=1, api_hash="x", groq_key="k", session_string=None, s=cfgmod._merge(cfgmod.DEFAULTS, {
        "digest": {"chats": ["@g"]}, "keywords": {"ignore_chats": ["@worddrop_uz"]},
        "share": {"targets": ["@a", "@b"], "delay_seconds": [0, 0]}}))
    b = botmod.UserBot(cfg)
    b.client = FakeClient()
    b.llm = FakeLLM()
    b.me = types.SimpleNamespace(id=999)
    return b


def run(c):
    return asyncio.run(c)


def test_translate_reply(ub):
    m = Msg(".t", reply=Msg("Salom, qalaysan?"))
    run(ub.on_command(Ev(m, 42, True, user())))
    assert m.edited == "TARJIMA"
    assert ub.llm.calls[0][2].endswith("Salom, qalaysan?")


def test_help_in_group_goes_to_saved(ub):
    m = Msg(".help")
    run(ub.on_command(Ev(m, -100555, False, user())))
    assert m.deleted and ub.client.sent[0][0] == "me"


def test_voice_auto_private(ub):
    ev = Ev(Msg(voice=True), 42, True, user())
    run(ub.voice_auto(ev))
    assert "salom, bu ovoz" in ub.client.sent[0][1]


def test_voice_skips_bots(ub):
    run(ub.voice_auto(Ev(Msg(voice=True), 42, True, user(bot=True))))
    assert ub.client.sent == []


def test_keyword_alert_and_cooldown(ub):
    chat = types.SimpleNamespace(username="guruh", title="Guruh", first_name=None)
    run(ub.keyword_alert(Ev(Msg("WordDrop haqida eshitdingmi?"), -100777, False, user(), chat)))
    run(ub.keyword_alert(Ev(Msg("WordDrop yana"), -100777, False, user(), chat)))
    assert len(ub.client.sent) == 1 and "t.me/guruh/10" in ub.client.sent[0][1]


def test_keyword_ignores_own_channel(ub):
    chat = types.SimpleNamespace(username="worddrop_uz", title="WordDrop", first_name=None)
    run(ub.keyword_alert(Ev(Msg("WordDrop'da o'rganing"), -100888, False, user(), chat)))
    assert ub.client.sent == []


def test_away_once(ub, monkeypatch):
    late = datetime(2026, 12, 12, 23, 0, tzinfo=ub.tz)
    monkeypatch.setattr(ub, "now", lambda: late)
    e1 = Ev(Msg("salom"), 42, True, user())
    e2 = Ev(Msg("bormisan"), 42, True, user())
    run(ub.away_auto(e1)); run(ub.away_auto(e2))
    assert len(e1.responded) == 1 and e2.responded == []


def test_away_not_in_work_hours(ub, monkeypatch):
    monkeypatch.setattr(ub, "now", lambda: datetime(2026, 12, 12, 12, 0, tzinfo=ub.tz))
    e = Ev(Msg("salom"), 42, True, user())
    run(ub.away_auto(e))
    assert e.responded == []


def test_away_command(ub):
    m = Msg(".away off")
    run(ub.on_command(Ev(m, 999, True, user(999))))
    assert ub.state.get("away_mode") == "off" and "o'chirilgan" in m.edited


def test_share(ub):
    post = Msg("Kanal posti")
    m = Msg(".share", reply=post)
    run(ub.on_command(Ev(m, 999, True, user(999))))
    assert ub.client.forwards == ["@a", "@b"]
    assert "Ulashildi: 2/2" in ub.client.last.edited
    assert list(ub.state.get("share_count").values()) == [2]


def test_digest(ub):
    run(ub.send_digest(manual=True))
    text = ub.client.sent[-1][1]
    assert "3 ta xabar" in text and "xulosa bandi" in text
    assert "@g" in ub.state.get("digest_since")


def test_display_name_real_types():
    from telethon import utils
    from telethon.tl.types import Channel, ChatPhotoEmpty
    ch = Channel(id=1, title="Test guruh", photo=ChatPhotoEmpty(), date=None)
    assert utils.get_display_name(ch) == "Test guruh"
