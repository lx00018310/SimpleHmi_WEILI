"""在 Chromium 中加载普通构建，所有请求均在测试内拦截。"""
import unittest
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright


DIST = Path(__file__).resolve().parents[1] / "apps/web-hmi/dist"


class HmiTests(unittest.TestCase):
    def setUp(self):
        driver = sync_playwright().start()
        self.addCleanup(driver.stop)
        browser = driver.chromium.launch()
        self.addCleanup(browser.close)
        self.page = browser.new_page()
        self.page.clock.install(time="2026-01-01T00:00:00Z")
        self.page.clock.pause_at("2026-01-01T00:01:00Z")
        self.page.route("**/*", self.respond)
        self.state = self.page.locator(".status strong")
        self.refresh = self.page.get_by_role("button", name="刷新")
        self.start = self.page.get_by_role("button", name="开始")
        self.read_failure = False
        self.action_failure = True
        self.accepted = True

    def respond(self, route):
        path = urlsplit(route.request.url).path
        if path == "/" or path.startswith("/assets/"):
            return route.fulfill(path=DIST / (path.lstrip("/") or "index.html"))
        action = path == "/api/workstation/action"
        if not action and path != "/api/workstation/status":
            return route.abort()
        if action and self.action_failure:
            return route.fulfill(status=502, json={"error": {"message": "动作被拒绝"}})
        if not action and self.read_failure:
            return route.fulfill(status=503, json={"error": {"message": "采样不可用"}})
        status = dict(deviceName="test", mode="simulator", state="running" if action and self.accepted else "idle",
                      message="采样正常", updatedAt="2026-01-01T00:01:00Z")
        if action:
            return route.fulfill(json={"accepted": self.accepted, "status": status})
        route.fulfill(json=status)

    def test_first_read_failure_and_manual_recovery(self):
        self.read_failure = True
        self.page.goto("http://localhost:3100/")
        expect(self.page.get_by_text("采样不可用")).to_be_visible()
        expect(self.state).to_have_text("未知")
        for name in ("开始", "停止", "复位"):
            expect(self.page.get_by_role("button", name=name)).to_be_disabled()
        self.read_failure = False
        self.refresh.click()
        expect(self.state).to_have_text("idle")
        expect(self.start).to_be_enabled()
        expect(self.page.get_by_text("采样不可用")).to_have_count(0)

    def test_polling_does_not_clear_action_failure(self):
        self.page.goto("http://localhost:3100/")
        expect(self.state).to_have_text("idle")
        self.start.click()
        failure = self.page.get_by_text("动作被拒绝")
        expect(failure).to_be_visible()
        self.read_failure = True
        self.page.clock.fast_forward(3000)
        expect(self.page.get_by_text("采样不可用")).to_be_visible()
        expect(failure).to_be_visible()
        expect(self.state).to_have_text("未知")
        expect(self.page.get_by_text("采样正常")).to_have_count(0)
        expect(self.page.locator(".banner")).to_be_visible()
        expect(self.start).to_be_disabled()
        self.read_failure = False
        self.page.clock.fast_forward(3000)
        expect(self.state).to_have_text("idle")
        expect(self.page.get_by_text("采样不可用")).to_have_count(0)
        expect(failure).to_be_visible()
        self.action_failure = False
        self.start.click()
        expect(self.state).to_have_text("running")
        expect(failure).to_have_count(0)

    def test_unaccepted_action_survives_manual_refresh(self):
        self.action_failure = False
        self.accepted = False
        self.page.goto("http://localhost:3100/")
        self.start.click()
        failure = self.page.get_by_text("动作未受理")
        expect(failure).to_be_visible()
        self.read_failure = True
        self.refresh.click()
        expect(self.state).to_have_text("未知")
        expect(failure).to_be_visible()


if __name__ == "__main__":
    unittest.main()
