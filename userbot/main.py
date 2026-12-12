"""Userbotni ishga tushirish: python main.py"""
import asyncio
import logging

from ub.bot import UserBot
from ub.config import Config

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
logging.getLogger("telethon").setLevel(logging.WARNING)

if __name__ == "__main__":
    asyncio.run(UserBot(Config.load()).run())
