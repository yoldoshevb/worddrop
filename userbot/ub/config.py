"""Sozlamalar: maxfiy kalitlar .env (yoki muhit o'zgaruvchilari) dan, qolgani config.json dan."""
from __future__ import annotations

import json
import os
from dataclasses import dataclass, field
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
DATA = Path(os.environ.get("UB_DATA_DIR", BASE / "data"))


def load_env(path: Path = BASE / ".env") -> None:
    """Oddiy KEY=VALUE fayl. Muhitda allaqachon bor qiymat ustidan yozilmaydi."""
    if not path.exists():
        return
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


DEFAULTS = {
    "timezone": "Asia/Tashkent",
    "translate": {"enabled": True},
    "voice": {"enabled": True, "private_only": True, "max_seconds": 300},
    "digest": {"enabled": True, "hour": 21, "chats": [], "max_messages": 300},
    "keywords": {"enabled": True, "words": ["WordDrop"], "ignore_chats": [], "cooldown_minutes": 10},
    "away": {
        "enabled": True, "mode": "auto", "work_start": 9, "work_end": 21, "repeat_hours": 12, "contacts_only": False,
        "text": "Assalomu alaykum! Hozir band edim, xabaringizni ko'rdim va imkon bo'lishi bilan javob beraman.",
    },
    "share": {"enabled": True, "targets": [], "max_targets": 10, "daily_limit": 20, "delay_seconds": [40, 90]},
}


def _merge(base: dict, over: dict) -> dict:
    out = dict(base)
    for k, v in over.items():
        out[k] = _merge(base[k], v) if isinstance(v, dict) and isinstance(base.get(k), dict) else v
    return out


@dataclass
class Config:
    api_id: int
    api_hash: str
    groq_key: str
    session_string: str | None
    s: dict = field(default_factory=dict)

    @classmethod
    def load(cls) -> "Config":
        load_env()
        missing = [k for k in ("TG_API_ID", "TG_API_HASH") if not os.environ.get(k)]
        if missing:
            raise SystemExit(f".env faylida {', '.join(missing)} yo'q. README'dagi 1-qadamni bajaring.")
        path = BASE / "config.json"
        user = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}
        return cls(
            api_id=int(os.environ["TG_API_ID"]),
            api_hash=os.environ["TG_API_HASH"],
            groq_key=os.environ.get("GROQ_API_KEY", ""),
            session_string=os.environ.get("TG_SESSION") or None,
            s=_merge(DEFAULTS, user),
        )
