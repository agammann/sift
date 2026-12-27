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
    expect(page.get_by_text("No extra download is needed in the running app.", exact=False)).to_be_visible()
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


def check_search(page):
    page.get_by_role("navigation", name="Collection views").get_by_role("button", name="Search").click()
    query = page.get_by_label("Search documentation")
    source = page.get_by_label("Source filter")
    selected = source.select_option(index=1)[0]
    query.fill("retry delay")
    query.press("Enter")
    results = page.locator(".results")
    expect(results).to_contain_text("500 milliseconds")
    results.get_by_role("button", name="Example SDK guide").first.click()
    expect(query).not_to_be_visible()
    page.get_by_role("button", name="Close document").click()
    expect(query).to_have_value("retry delay")
    expect(source).to_have_value(selected)
    expect(results).to_contain_text("500 milliseconds")

    for wording, suggested in (("retry delays", "retry delay"),
                               ("What is the retry delay?", "retry delay"),
                               ("How long is the retry delay?", "retry delay"),
                               ("What are the retries?", "retry")):
        query.fill(wording)
        query.press("Enter")
        expect(page.get_by_text("No matching passages")).to_be_visible()
        expect(query).to_have_value(wording)
        page.get_by_role("button", name=f"Try “{suggested}”", exact=True).click()
        expect(query).to_have_value(suggested)
        expect(results).to_contain_text("500 milliseconds")
        expect(source).to_have_value(selected)

    # Deliver the older search after a newer miss, using the real local API.
    pending = []
    page.route("**/search?q=retry+delay*", lambda route: pending.append(route), times=1)
    query.fill("retry delay")
    with page.expect_request("**/search?q=retry+delay*"):
        query.press("Enter")
    query.fill("quasar")
    query.press("Enter")
    expect(page.get_by_text("No matching passages")).to_be_visible()
    with page.expect_request_finished(lambda r: r == pending[0].request):
        pending[0].continue_()
    page.evaluate("() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))")
    expect(query).to_have_value("quasar")
    expect(page.get_by_text("No matching passages")).to_be_visible()
    expect(results).to_have_count(0)


def check_long_collection_name(page):
    name = "ProjectDocumentation" * 6  # 120 characters, the supported maximum.
    page.get_by_role("button", name="New collection").click()
    page.get_by_label("Collection name").fill(name)
    page.get_by_role("button", name="Create collection", exact=True).click()
    expect(page.get_by_role("heading", name=name)).to_be_visible()
    collection = page.get_by_role("button", name=name)
    for width in (320, 680, 681, 768, 1366):
        page.set_viewport_size({"width": width, "height": 844})
        overflow = page.evaluate("document.documentElement.scrollWidth - innerWidth")
        assert overflow == 0, f"Long name exceeds the {width}px viewport by {overflow}px"
        collection.focus()
        expect(collection).to_be_in_viewport(ratio=1)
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
                check_search(page)
                check_long_collection_name(page)
                browser.close()
            finally:
                server.terminate()
