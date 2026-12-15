"""Optional Playwright check against a built or freshly extracted Sift CLI."""

from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

from playwright.sync_api import expect, sync_playwright


def check_sources(page):
    page.get_by_role("button", name="Create your first collection").click()
    page.get_by_label("Collection name").fill("Fictional SDK lab")
    page.get_by_role("button", name="Create collection", exact=True).click()
    page.get_by_role("button", name="Import offline sample").click()
    expect(page.get_by_text("Latest refresh: completed")).to_be_visible()

    table = page.get_by_role("table")
    expect(table.get_by_role("columnheader", name="Actions", exact=True)).to_have_count(1)
    for width in (320, 360, 1366):
        page.set_viewport_size({"width": width, "height": 844})
        overflow = page.evaluate("document.documentElement.scrollWidth - innerWidth")
        assert overflow == 0, f"Sources exceeds the {width}px viewport by {overflow}px"
        if width < 400:
            # The table can scroll independently. Keyboard users must reach its last action.
            assert table.evaluate("t => t.parentElement.scrollWidth > t.parentElement.clientWidth")
            table.get_by_role("button", name="Inspect").focus()
            page.keyboard.press("Tab")
            refresh = table.get_by_role("button", name="Refresh")
            expect(refresh).to_be_focused()
            expect(refresh).to_be_in_viewport(ratio=1)
            assert page.evaluate("window.scrollX") == 0


if __name__ == "__main__":
    cli = Path(sys.argv[1] if len(sys.argv) > 1 else "dist/cli.js").resolve()
    origin = "http://127.0.0.1:4587"
    with tempfile.TemporaryDirectory() as work, sync_playwright() as pw:
        with subprocess.Popen(["node", cli, "start", "--db", "sample.sqlite"],
                              cwd=work, stderr=subprocess.PIPE, text=True) as server:
            try:
                for line in server.stderr:
                    if f"is running at {origin}" in line:
                        break
                else:
                    raise RuntimeError(f"Sift failed to start at {origin}")
                browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
                page = browser.new_page(viewport={"width": 320, "height": 844})
                page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(origin + "/") else r.abort())
                page.goto(origin)
                check_sources(page)
                browser.close()
            finally:
                server.terminate()
