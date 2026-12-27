"""Screenshot the architecture diagram HTML to PNG at 2x device scale (300dpi print quality)."""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(
            viewport={"width": 960, "height": 1400},
            device_scale_factor=2,
        )
        await page.goto("file:///home/z/my-project/docs/src/diagram.html")
        await page.wait_for_timeout(600)
        canvas = page.locator("#canvas")
        await canvas.screenshot(path="/home/z/my-project/docs/src/diagram.png")
        await browser.close()
        print("diagram.png saved")

asyncio.run(main())
