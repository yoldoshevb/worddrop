"""Bannerlarni chizadi: python3 tools/tosh_banner/render.py [id ...] → fronted/tosh1/ban/<id>.v1.jpg"""
import asyncio, base64, os, sys
from playwright.async_api import async_playwright
D = os.path.dirname(os.path.abspath(__file__)); O = os.path.join(D, "..", "..", "fronted", "tosh1", "ban"); os.makedirs(O, exist_ok=True)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"]); pg = await b.new_page(viewport=dict(width=1280, height=800))
        pg.on("pageerror", lambda e: print("XATO", e)); await pg.goto("file://" + D + "/index.html")
        ids = await pg.evaluate("BN.map(b=>b.id)")
        for i, k in enumerate(ids):
            if len(sys.argv) > 1 and k not in sys.argv[1:]: continue
            u = await pg.evaluate("i=>jpg(i)", i); open(f"{O}/{k}.v1.jpg", "wb").write(base64.b64decode(u.split(",")[1]))
        await b.close()
asyncio.run(main())
