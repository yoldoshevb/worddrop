from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

from ub.logic import (away_should_reply, digest_transcript, in_work_hours, keyword_hits, message_link,
                      parse_command, pick_target_lang, share_allowed)

TZ = ZoneInfo("Asia/Tashkent")


def at(h, m=0):
    return datetime(2026, 12, 12, h, m, tzinfo=TZ)


def test_parse_command():
    assert parse_command(".t salom dunyo") == ("t", "salom dunyo")
    assert parse_command(".T") == ("t", "")
    assert parse_command(".away text Band\nedim") == ("away", "text Band\nedim")
    assert parse_command("salom .t") is None
    assert parse_command("...") is None
    assert parse_command(None) is None


def test_keywords():
    w = ["WordDrop", "Drop AI"]
    assert keyword_hits("WordDrop'da yangi dars", w) == ["WordDrop"]
    assert keyword_hits("#worddrop zo'r", w) == ["WordDrop"]
    assert keyword_hits("worddropper emas", w) == []
    assert keyword_hits("drop ai javob berdi", w) == ["Drop AI"]
    assert keyword_hits("", w) == []


def test_work_hours():
    assert in_work_hours(at(9), 9, 21) and in_work_hours(at(20, 59), 9, 21)
    assert not in_work_hours(at(21), 9, 21) and not in_work_hours(at(3), 9, 21)
    assert in_work_hours(at(23), 22, 6) and in_work_hours(at(5), 22, 6) and not in_work_hours(at(12), 22, 6)


def test_away():
    n = at(23)
    assert away_should_reply("auto", n, 9, 21, None, 12, None)
    assert not away_should_reply("auto", at(12), 9, 21, None, 12, None)
    assert away_should_reply("on", at(12), 9, 21, None, 12, None)
    assert not away_should_reply("off", n, 9, 21, None, 12, None)
    assert not away_should_reply("auto", n, 9, 21, n - timedelta(hours=2), 12, None)
    assert away_should_reply("auto", n, 9, 21, n - timedelta(hours=13), 12, None)
    assert not away_should_reply("auto", n, 9, 21, None, 12, n - timedelta(minutes=5))


def test_links():
    assert message_link(-1001234, "worddrop_uz", 5) == "https://t.me/worddrop_uz/5"
    assert message_link(-1009876543, None, 7) == "https://t.me/c/9876543/7"
    assert message_link(-12345, None, 7) is None


def test_share_allowed():
    assert share_allowed([], 10, 0, 20)[0] is False
    assert share_allowed(list(range(11)), 10, 0, 20)[0] is False
    assert share_allowed(list(range(5)), 10, 18, 20)[0] is False
    assert share_allowed(list(range(5)), 10, 15, 20) == (True, "")


def test_lang_and_digest():
    assert pick_target_lang("en salom") == ("en", "salom")
    assert pick_target_lang("salom") == (None, "salom")
    t = digest_transcript([("Ali", "a" * 100)] * 300, limit_chars=1000)
    assert len(t) <= 1000 and t.endswith("a")
