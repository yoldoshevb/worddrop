"""Bir martalik kirish. Telefon raqam, Telegram yuborgan kod va 2FA parolni shu terminalda O'ZINGIZ kiritasiz.
Natijada data/userbot.session fayli paydo bo'ladi — u hisobingizga to'liq kirish beradi, hech kimga bermang.

  python login.py            -> data/userbot.session
  python login.py --string   -> serverga qo'yish uchun TG_SESSION qatorini chiqaradi
"""
import asyncio
import os
import sys

from telethon import TelegramClient
from telethon.sessions import StringSession

from ub.config import DATA, Config


async def main():
    cfg = Config.load()
    DATA.mkdir(parents=True, exist_ok=True)
    as_string = "--string" in sys.argv
    session = StringSession() if as_string else str(DATA / "userbot")
    async with TelegramClient(session, cfg.api_id, cfg.api_hash, device_model="WordDrop userbot") as client:
        await client.start()   # raqam, kod va (bo'lsa) 2FA parolni so'raydi
        me = await client.get_me()
        print(f"\nKirildi: {me.first_name} (@{me.username})")
        if as_string:
            print("\nQuyidagi qatorni serverdagi .env fayliga qo'ying. Uni hech kimga yubormang:\n")
            print("TG_SESSION=" + client.session.save())
    if not as_string:
        p = DATA / "userbot.session"
        if p.exists():
            os.chmod(p, 0o600)
        print(f"Sessiya saqlandi: {p}\nEndi ishga tushiring: python main.py")


asyncio.run(main())
