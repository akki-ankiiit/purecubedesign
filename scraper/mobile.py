
import asyncio
import json
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parents[1]
pages = json.loads((ROOT / "research/pages.json").read_text())

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()

        for width, height in [(390, 844), (375, 812)]:
            page = await browser.new_page(
                viewport={"width": width, "height": height},
                device_scale_factor=1
            )

            for i, item in enumerate(pages, 1):
                try:
                    await page.goto(
                        item["url"],
                        wait_until="domcontentloaded",
                        timeout=45000
                    )
                    await page.wait_for_timeout(2500)

                    await page.screenshot(
                        path=str(
                            ROOT / "screenshots/original/mobile" /
                            f"{width}-{i:03}.png"
                        ),
                        full_page=True
                    )
                    print("MOBILE CAPTURED", item["url"])
                except Exception as e:
                    print("FAILED", item["url"], e)

            await page.close()

        await browser.close()

asyncio.run(main())
