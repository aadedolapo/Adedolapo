"""
Captures the three static plate stills (public/plate/neuron-{a,b,c}.webp) from the
live render, so the no-JS / reduced-motion plate matches the canvas that fades in.

    npm run build && npx serve out -l 4000      # or any static server on :4000
    pip install playwright pillow && python tools/neuron/capture_stills.py

window.__PLATE_STILL__ = 0|1|2 freezes the scene's clock, sway and progress
(scenes/Neuron.tsx) and stops the quality probe downgrading on software GL.
The viewport is the plate frame's aspect (FRAME_W : FRAME_H = 4.6 : 3.95, frame.ts),
where the camera sits at CAMERA_Z, matching PlateFallback's SVG projection.
"""
import asyncio, os, sys
from playwright.async_api import async_playwright
from PIL import Image

URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4000/"
OUT = os.path.join(os.path.dirname(__file__), "..", "..", "public", "plate")
W, H = 1380, 1185
ARGS = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]
HIDE = (
    f".plate>div:first-child{{position:fixed!important;inset:auto!important;left:0!important;top:0!important;"
    f"width:{W}px!important;height:{H}px!important}}"
    ".plate-annos,.plate-layer{display:none!important} header,.plate~div{visibility:hidden!important}"
)


async def main():
    os.makedirs(OUT, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=ARGS)
        for i, s in enumerate("abc"):
            pg = await b.new_page(viewport={"width": W, "height": H})
            # Present as a desktop-class device so the high tier (neighbours, MSAA) is used.
            await pg.add_init_script(
                f"window.__PLATE_STILL__={i};"
                "Object.defineProperty(navigator,'hardwareConcurrency',{get:()=>8});"
                "Object.defineProperty(navigator,'deviceMemory',{get:()=>8});"
            )
            await pg.goto(URL)
            await pg.add_style_tag(content=HIDE)
            await pg.wait_for_timeout(10000)
            if await pg.evaluate("document.querySelector('.plate').dataset.canvas") != "ready":
                raise SystemExit(f"state {s}: live render did not start")
            png = os.path.join(OUT, f"neuron-{s}.png")
            await (await pg.query_selector(".plate>div:first-child")).screenshot(path=png)
            Image.open(png).convert("RGB").save(png[:-4] + ".webp", quality=80, method=6)
            os.remove(png)
            await pg.close()
        await b.close()


asyncio.run(main())
