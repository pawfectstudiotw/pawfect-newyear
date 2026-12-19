import { chromium } from "playwright";
import { createServer, preview } from "vite";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const server = await createServer({
  mode: "demo",
  server: { host: "127.0.0.1", port: 5177, strictPort: true },
});
await server.listen();
const prod = await preview({
  preview: { host: "127.0.0.1", port: 4177, strictPort: true },
});
try {
  for (const width of [390, 768, 1440]) {
    const p = await b.newPage({
      viewport: { width, height: 844 },
      permissions: ["clipboard-write", "clipboard-read"],
    });
    p.setDefaultTimeout(5000);
    await p.addInitScript(() => {
      window.open = (u) => (window.lastLink = u);
    });
    await p.goto("http://127.0.0.1:5177");
    const digital = p.locator("article").filter({hasText:"電子圖檔僅供個人收藏"});
    assert.equal(await digital.locator(".digital-notes li").count(), 4);
    assert.match(await digital.innerText(), /綠界付款時填寫的 Email/);
    assert.equal(await p.locator("input[type=email]").count(), 0);
    assert.equal(await p.locator("#faq summary").count(), 10);
    assert.match(await digital.innerText(), /年前以 Email 寄出，全新插畫委託另與客服確認交期/);
    assert.match(await p.locator("#goods").innerText(), /5 隻毛孩可選三隻款和雙隻款/);
    assert.match(await p.locator("#info").innerText(), /PayPal 付款，另收 7% 手續費。實體商品透過中華郵政/);
    const freight = p.locator("#faq summary").nth(5);
    await freight.click();
    assert.match(await p.locator("#faq details[open] p").innerText(), /兩次寄送皆免運。未滿額也只需支付一次運費/);
    await freight.click();
    assert.match(await digital.innerText(), /請私訊另外購買圖檔授權/);
    for (const variant of ["single","double","triple"]) {
      await digital.locator(`button.photo:has(img[src*="digital-${variant}"])`).click();
      const enlarged = digital.locator("dialog[open] img");
      assert.equal(await enlarged.evaluate(async img => { await img.decode(); return img.naturalWidth }),560);
      await p.keyboard.press("Escape");
    }
    const pick = (s) => p.locator(s);
    const click = (s) => pick(s).click();
    const amount = async (n) =>
      assert.equal(
        await pick("footer b").innerText(),
        "NT$" + n.toLocaleString("en-US"),
      );
    const method = (i) => pick(".cards button[aria-pressed]").nth(i).click();
    const add = (i) => pick("article [aria-label^=增加]").nth(i).click();
    await pick("footer").waitFor();
    assert(await pick(".actions button:last-child").isDisabled());
    assert.equal(await pick("article .row").count(), 9);
    await add(0);
    await add(0);
    await amount(780);
    await pick("input").first().fill("咪咪、毛毛");
    await pick("textarea").fill("紅包袋：咪咪1組、毛毛1組。");
    assert.match(await pick("pre").innerText(), /咪咪1組、毛毛1組/);
    await add(4);
    await amount(910);
    await add(6);
    await amount(1060);
    await click("details:first-child summary");
    await pick("details:first-child [aria-label^=增加]").first().click();
    await amount(1950);
    assert.match(await pick("footer").innerText(), /再消費 NT\$50/);
    assert.match(await pick("pre").innerText(), /綠界付款頁/);
    const remove = i => pick('article [aria-label^=減少]').nth(i).click();
    await remove(6);
    await add(8);
    await amount(2000);
    assert.match(await pick("footer").innerText(), /已享滿額免運/);
    assert.match(await pick("pre").innerText(), /已享滿額免運/);
    await remove(8);
    await add(6);
    await method(2);
    assert.match(await pick("#choose").innerText(), /五官清晰、頭部完整/);
    await amount(2520);
    assert.deepEqual(
      await pick("article strong").allTextContents(),
      [540, 600, 660, 250, 300, 350, 250, 275, 300].map((n) => "NT$" + n),
    );
    assert.equal(await pick("input").count(), 0);
    assert.equal(await pick("details summary small").count(), 13);
    assert.match(await pick("pre").innerText(), /加購（年後收貨）・法蘭絨毛毯/);
    await pick("details:first-child [aria-label^=增加]").first().click();
    await amount(3410);
    await pick("details:first-child [aria-label^=減少]").first().click();
    await method(1);
    assert.match(await pick(".drawing").innerText(), /年後收貨/);
    await amount(1950);
    assert.match(await pick("pre").innerText(), /尚未包含插畫繪製費用/);
    assert.equal(await pick("details summary small").count(), 13);
    assert.match(await pick("pre").innerText(), /加購（年後收貨）・法蘭絨毛毯/);
    await pick("details:first-child [aria-label^=增加]").first().click();
    await amount(2840);
    await pick("details:first-child [aria-label^=減少]").first().click();
    const draw = part => click('[aria-label="增加'+part+'繪製隻數"]');
    await draw("頭部");
    assert.match(await pick("pre").innerText(), /已享滿額免運/);
    await draw("頭部");
    await draw("全身");
    await amount(7650);
    await draw("半身");
    await amount(9750);
    await click('[aria-label="減少半身繪製隻數"]');
    await amount(7650);
    const mixed = await pick("pre").innerText();
    assert(mixed.includes("頭部：NT$1,600 × 2 隻＝NT$3,200"));
    assert(mixed.includes("全身：NT$2,500 × 1 隻＝NT$2,500"));
    assert(mixed.includes("繪製費合計：NT$5,700"));
    assert(!mixed.includes("半身"));
    await click(".actions button:first-child");
    assert.equal(await p.evaluate(() => navigator.clipboard.readText()),mixed);
    await click(".actions button:last-child");
    assert.equal(decodeURIComponent((await p.evaluate(()=>window.lastLink)).split("?")[1]),await pick("pre").textContent());
    await method(2);
    await amount(2520);
    await method(0);
    await amount(1950);
    await click(".actions button:first-child");
    const text = await pick("pre").textContent();
    assert.equal(await p.evaluate(() => navigator.clipboard.readText()), text);
    await click(".actions button:last-child");
    assert.equal(
      decodeURIComponent(
        (await p.evaluate(() => window.lastLink)).split("?")[1],
      ),
      text,
    );
    assert(text.includes("NT$1,950"));
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    console.log(width, "OK");
    await p.close();
  }
  const p = await b.newPage();
  await p.clock.install({ time: new Date("2027-01-05T15:58:00Z") });
  await p.goto("http://127.0.0.1:5177");
  await p.locator("article [aria-label^=增加]").first().click();
  await p.locator("article [aria-label^=增加]").nth(3).click();
  await p.locator("summary").first().click();
  await p.locator("details [aria-label^=增加]").first().click();
  assert.equal(await p.locator("footer b").innerText(), "NT$1,400");
  await p.clock.fastForward(125000);
  assert.equal(await p.locator("footer b").innerText(), "NT$1,400");
  assert.match(await p.locator("body").innerText(), /額滿收單會在 Instagram 公告/);
  assert.doesNotMatch(await p.locator("body").innerText(), /截止|收單日期|預計出貨/);
  assert.match(await p.locator("pre").innerText(), /毛毯/);
  assert.doesNotMatch(await p.locator("section").filter({hasText:"其他實體商品加購"}).innerText(), /截止/);
  await p.locator("details [aria-label^=增加]").first().click({timeout: 3000});
  assert.equal(await p.locator("footer b").innerText(), "NT$2,290");
  await p.goto("http://127.0.0.1:4177");
  await p.locator("footer").waitFor();
  assert.doesNotMatch(await p.locator("body").innerText(), /預覽試算|測試預覽|尚未開放收單/);
  await p.evaluate(()=>{window.open=url=>{window.lastLink=url}});
  await p.locator("article [aria-label^=增加]").first().click();
  await p.locator(".actions button:last-child").click();
  const link=await p.evaluate(()=>window.lastLink);
  assert(link.startsWith("https://line.me/R/oaMessage/%40187glqwo/?"));
  assert.equal(decodeURIComponent(link.split("?")[1]),await p.locator("pre").textContent());
  assert(!link.includes("localhost"));
  console.log("Production order and LINE OK");
} finally {
  await b.close();
  await server.close();
  await prod.close();
}
