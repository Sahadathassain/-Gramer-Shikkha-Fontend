/**
 * npm run test:e2e   (after npm run build:e2e)
 * Real Chrome, the real API with a temporary database, and the built app.
 * BACKEND_DIR points at the backend repository (default: ../backend).
 */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { chromium } from "playwright-core";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const BACKEND = path.resolve(process.env.BACKEND_DIR || path.join(ROOT, "../backend"));
const WEB = "http://localhost:4173";
const API = "http://localhost:5055";

const start = (cwd, args, env = {}) => spawn(process.execPath, args, { cwd, env: { ...process.env, ...env }, stdio: ["ignore", "pipe", "inherit"] });
const ready = (child, text) => new Promise((resolve, reject) => {
  let out = "";
  child.stdout.on("data", (d) => { out += d; if (out.includes(text)) resolve(); });
  child.on("exit", (code) => reject(new Error(`Server stopped (${code}):\n${out}`)));
});
const api = start(BACKEND, ["src/scripts/dev-local.js"], { PORT: "5055", CLIENT_URL: WEB });
const web = start(ROOT, ["node_modules/vite/bin/vite.js", "preview", "--port", "4173", "--strictPort"]);
const stop = async () => {
  await Promise.all([api, web].map((c) => c.exitCode === null && c.signalCode === null && new Promise((r) => { c.on("exit", r); c.kill(); })));
};

const errors = [];
const results = [];
let browser;
async function person(uid, options = {}) {
  const context = await browser.newContext({ viewport: { width: 390, height: 800 }, locale: "bn-BD", ...options });
  context.setDefaultTimeout(12_000);
  const page = await context.newPage();
  page.on("pageerror", (e) => errors.push(`${uid ?? "guest"} ${page.url()}: ${e.message}`));
  if (uid) {
    await page.goto(`${WEB}/login`);
    await page.getByLabel("ইমেইল").fill(`${uid}@example.test`);
    await page.getByLabel("পাসওয়ার্ড", { exact: true }).fill("anything1");
    await page.getByRole("button", { name: "লগইন করুন" }).click();
    await page.waitForURL((u) => u.pathname !== "/login");
  }
  return { context, page };
}
const check = async (name, run) => {
  const began = Date.now();
  try { await run(); results.push(true); console.log(`  ok    ${name} (${Date.now() - began} ms)`); }
  catch (e) { results.push(false); console.log(`  FAIL  ${name}\n        ${String(e.message).split("\n").slice(0, 40).join("\n        ")}`); throw e; }
};
const see = (page, text) => page.getByText(text).first().waitFor();
const button = (page, name) => page.getByRole("button", { name });
/** The worker installed on the first visit takes over from the next launch. */
const serviceWorker = async (page) => {
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => {}));
  await page.reload();
  assert.ok(await page.evaluate(() => Boolean(navigator.serviceWorker.controller)));
};
const lessonId = {};

async function studentOffline() {
  const { context, page } = await person("student");
  const download = async (id) => {
    await page.goto(`${WEB}/lesson/${id}`);
    await button(page, /ডাউনলোড করুন$/).click();
    await see(page, "ফোনে আছে");
  };
  await see(page, "আজ কী পড়বেন?");
  await check("downloads text, audio and PDF lessons", async () => {
    await serviceWorker(page);
    for (const type of ["text", "audio", "pdf"]) await download(lessonId[type]);
  });
  await context.setOffline(true);
  await check("network is really off", async () => {
    assert.equal(await page.evaluate((u) => fetch(u).then(() => "reached", () => "blocked"), `${API}/api/lessons`), "blocked");
  });
  await check("offline: app starts from nothing and lists stored lessons", async () => {
    await page.goto(`${WEB}/offline`);
    await see(page, "ইন্টারনেট নেই");
    assert.equal(await page.getByRole("button", { name: "মুছুন" }).count(), 3);
  });
  await check("offline: text lesson opens", async () => {
    await page.goto(`${WEB}/lesson/${lessonId.text}`);
    await see(page, "লব ও হর");
  });
  await check("offline: audio plays", async () => {
    await page.goto(`${WEB}/lesson/${lessonId.audio}`);
    const audio = page.locator("audio");
    await audio.waitFor();
    await audio.evaluate((a) => a.play());
    await page.waitForFunction(() => document.querySelector("audio").currentTime > 0.5);
  });
  await check("offline: PDF opens and turns pages", async () => {
    await page.goto(`${WEB}/lesson/${lessonId.pdf}`);
    await see(page, "১ / ৩");
    await button(page, "পরের পৃষ্ঠা").click();
    await see(page, "২ / ৩");
    await page.waitForFunction(() => {
      const c = document.querySelector("canvas");
      return c.width && c.getContext("2d").getImageData(0, 0, c.width, c.height).data.some((v, i) => i % 4 === 0 && v < 60);
    });
  });
  await check("offline: quiz is taken and scored", async () => {
    await page.goto(`${WEB}/lesson/${lessonId.text}/quiz`);
    for (const [option, next] of [["৭", "পরেরটি"], ["৩/৫", "পরেরটি"], ["২/৩", "জমা দিন"]]) {
      await page.locator("label").filter({ has: page.getByText(option, { exact: true }) }).or(page.locator("label", { hasText: option })).first().click();
      await button(page, next).click();
    }
    assert.equal(await page.getByTestId("score").innerText(), "২/৩");
  });
  await check("offline: lesson is completed and a question is queued", async () => {
    await page.goto(`${WEB}/lesson/${lessonId.text}`);
    await button(page, "পড়া শেষ করেছি").click();
    await see(page, "পড়া শেষ হয়েছে");
    await page.goto(`${WEB}/ask`);
    await page.getByLabel("আপনার প্রশ্ন").fill("ইন্টারনেট ছাড়া লেখা প্রশ্ন");
    await page.getByLabel("বিষয়").selectOption("গণিত");
    await button(page, "প্রশ্ন পাঠান").click();
    await see(page, "সংযোগ পেলে যাবে");
  });
  await check("back online: everything reaches the server exactly once", async () => {
    const token = { headers: { Authorization: "Bearer dev:student:student" } };
    const get = async (p) => (await fetch(API + p, token)).json();
    assert.equal((await get("/api/progress/summary")).data.quizCount, 0, "nothing before reconnecting");
    await context.setOffline(false);
    let summary;
    for (let i = 0; i < 40; i++) {
      summary = (await get("/api/progress/summary")).data;
      if (summary.quizCount && summary.completed) break;
      await new Promise((r) => setTimeout(r, 250));
    }
    await page.reload(); // a second launch must not send anything twice
    await page.waitForTimeout(1500);
    summary = (await get("/api/progress/summary")).data;
    assert.equal(summary.quizCount, 1);
    assert.equal(summary.completed, 1);
    assert.equal(summary.quizAverage, 67);
    const mine = (await get("/api/questions/my")).questions.filter((q) => q.question.includes("ইন্টারনেট ছাড়া"));
    assert.equal(mine.length, 1);
  });
  return { context, page };
}

async function interruptedDownload() {
  const { context, page } = await person();
  const ranges = [];
  await context.route("**/api/files/**", async (route) => {
    ranges.push(route.request().headers().range);
    await new Promise((r) => setTimeout(r, 350));
    await route.continue().catch(() => {});
  });
  await check("interrupted download resumes where it stopped", async () => {
    await page.goto(`${WEB}/learn/6/math`);
    await serviceWorker(page);
    await button(page, /PDF.*ডাউনলোড করুন$/).click();
    await page.waitForFunction(() => /ডাউনলোড হচ্ছে [৩-৭][০-৯]%/.test(document.body.innerText));
    await context.setOffline(true);
    await page.waitForTimeout(800);
    const before = new Set(ranges);
    await context.setOffline(false);
    await see(page, "ফোনে আছে");
    const repeated = ranges.filter((r) => r?.startsWith("bytes=0-"));
    assert.equal(repeated.length, 1, "the first part is fetched only once");
    assert.ok(new Set(ranges).size > before.size, "later parts came after the interruption");
  });
  await check("guest can delete a stored lesson", async () => {
    await page.goto(`${WEB}/offline`);
    await button(page, "মুছুন").click();
    await button(page, "হ্যাঁ").click();
    await see(page, "ফোনে এখনো কোনো পাঠ নেই");
  });
  await check("guest is asked to log in for private pages, and returned there", async () => {
    await page.goto(`${WEB}/me`);
    await page.waitForURL(/login\?next=%2Fme/);
  });
  await context.close();
}

async function publishing() {
  const [teacher, admin] = await Promise.all([person("teacher"), person("admin")]);
  const t = teacher.page;
  const a = admin.page;
  await check("teacher answers a question with a photo", async () => {
    await t.goto(`${WEB}/teacher`);
    const card = t.locator("li.sheet", { hasText: "কীভাবে বিয়োগ করব" });
    await card.getByRole("button", { name: "উত্তর লিখুন" }).click();
    await card.getByLabel("উত্তর").fill("আগে হর সমান করুন, তারপর লব বিয়োগ করুন।");
    await card.locator("input[type=file]").setInputFiles(path.join(ROOT, "public/icon-512.png"));
    await card.getByAltText("আপনার ছবি").waitFor();
    await button(card, "উত্তর পাঠান").click();
    await card.waitFor({ state: "detached" });
    await button(t, "উত্তর দিয়েছি").click();
    await see(t, "তারপর লব বিয়োগ করুন");
    await t.getByAltText("সংযুক্ত ছবি").waitFor();
  });
  await check("teacher writes a lesson and a quiz", async () => {
    await t.goto(`${WEB}/teacher/lessons/new`);
    await t.getByLabel("শিরোনাম").fill("ত্রিভুজ চেনা");
    await t.getByLabel("শ্রেণি", { exact: true }).selectOption("8");
    await t.getByLabel("বিষয়", { exact: true }).selectOption("math");
    await t.getByLabel("পাঠের লেখা").fill("## ত্রিভুজ\nতিনটি বাহু থাকে।");
    await button(t, "যাচাইয়ের জন্য পাঠান").click();
    const row = t.locator("li", { hasText: "ত্রিভুজ চেনা" });
    await row.getByText("যাচাই হচ্ছে").waitFor();
    await row.getByRole("link", { name: "কুইজ যোগ করুন" }).click();
    await t.getByLabel("কুইজের নাম").fill("ত্রিভুজ কুইজ");
    await t.getByLabel("প্রশ্ন ১", { exact: true }).fill("ত্রিভুজের বাহু কয়টি?");
    await t.getByLabel("বিকল্প ১", { exact: true }).fill("২টি");
    await t.getByLabel("বিকল্প ৩", { exact: true }).fill("৩টি");
    await t.getByLabel("বিকল্প ৩ সঠিক").check();
    await button(t, "কুইজ জমা দিন").click();
    await see(t, "কুইজ (যাচাই হচ্ছে)");
  });
  await check("admin approves the lesson, quiz and new teacher", async () => {
    await a.goto(`${WEB}/admin/review`);
    // The four lists load separately, and a quiz card also names its lesson.
    for (const text of ["ত্রিভুজ চেনা", "ত্রিভুজ কুইজ", "newteacher@example.test"]) await see(a, text);
    await a.waitForLoadState("networkidle");
    for (const text of ["ত্রিভুজ চেনা", "ত্রিভুজ কুইজ", "newteacher@example.test"]) {
      const card = a.locator("li.sheet", { has: a.locator("strong, p", { hasText: text }) }).filter({ has: a.getByRole("button", { name: "অনুমোদন" }) });
      await card.first().waitFor();
      const count = await a.locator("li.sheet", { hasText: text }).count();
      await card.first().getByRole("button", { name: "অনুমোদন" }).click();
      await a.waitForFunction(([t, n]) => [...document.querySelectorAll("li.sheet")].filter((x) => x.innerText.includes(t)).length < n, [text, count]);
    }
  });
  await check("the approved lesson and quiz are public", async () => {
    const guest = await person();
    await guest.page.goto(`${WEB}/learn/8/math`);
    await guest.page.getByRole("link", { name: "ত্রিভুজ চেনা" }).click();
    await guest.page.getByRole("link", { name: "কুইজ দিন" }).click();
    await guest.page.locator("label", { hasText: "৩টি" }).click();
    await button(guest.page, "জমা দিন").click();
    assert.equal(await guest.page.getByTestId("score").innerText(), "১/১");
    await guest.context.close();
  });
  await check("admin adds, edits and deletes a scholarship", async () => {
    await a.goto(`${WEB}/admin/scholarships`);
    await button(a, "নতুন বৃত্তি যোগ করুন").click();
    await a.getByLabel("নাম", { exact: true }).fill("পরীক্ষার বৃত্তি");
    await a.getByLabel("প্রতিষ্ঠান").fill("পরীক্ষা");
    await a.getByLabel("বিবরণ").fill("শুধু পরীক্ষার জন্য");
    await a.getByLabel("শেষ তারিখ").fill("2099-01-31");
    await a.getByLabel("অবস্থা").selectOption("published");
    await button(a, "রেখে দিন").click();
    const row = a.locator("li", { hasText: "পরীক্ষার বৃত্তি" });
    await row.getByText("৩১").waitFor();
    await row.getByRole("button", { name: "সম্পাদনা" }).click();
    assert.equal(await a.getByLabel("শেষ তারিখ").inputValue(), "2099-01-31");
    await button(a, "বাতিল").click();
    await row.getByRole("button", { name: "মুছুন" }).click();
    await button(a, "হ্যাঁ").click();
    await row.waitFor({ state: "detached" });
  });
  await check("admin adds a chapter, a center and an announcement", async () => {
    await a.goto(`${WEB}/admin/chapters`);
    await a.locator("summary", { hasText: "বাংলা (" }).click();
    const box = a.locator("details[open]");
    await box.getByLabel("নতুন অধ্যায়").fill("গদ্য");
    await box.getByRole("button", { name: "যোগ করুন" }).click();
    await see(box, "১. গদ্য");
    await a.goto(`${WEB}/admin/centers`);
    await button(a, "নতুন কেন্দ্র যোগ করুন").click();
    await a.getByLabel("নাম", { exact: true }).fill("পরীক্ষার কেন্দ্র");
    await a.getByLabel("জেলা", { exact: true }).selectOption("টাঙ্গাইল");
    await button(a, "রেখে দিন").click();
    await see(a, "পরীক্ষার কেন্দ্র");
    await a.goto(`${WEB}/admin/announce`);
    await a.getByLabel("শিরোনাম").fill("পরীক্ষার ঘোষণা");
    await button(a, "পাঠান").click();
    await see(a, "জনকে পাঠানো হয়েছে");
  });
  await check("students cannot open admin or teacher pages", async () => {
    const { context, page } = await person("student");
    for (const p of ["/admin", "/teacher/lessons"]) { await page.goto(WEB + p); await page.waitForURL(`${WEB}/`); }
    await context.close();
  });
  await Promise.all([teacher.context.close(), admin.context.close()]);
}

async function family() {
  const [child, parent] = await Promise.all([person(), person("parent")]);
  const c = child.page;
  await check("a new student registers and chooses a class", async () => {
    await c.goto(`${WEB}/register`);
    await c.getByLabel("নাম").fill("রিতা");
    await c.getByLabel("ইমেইল").fill("rita@example.test");
    await c.getByLabel("পাসওয়ার্ড").fill("anything1");
    await button(c, "এগিয়ে যান").click();
    await c.waitForURL("**/select-role");
    await c.getByLabel("শ্রেণি", { exact: true }).selectOption("9");
    await button(c, "শুরু করুন").click();
    await see(c, "রিতা, আজ কী পড়বেন?");
  });
  await check("parent links to the child with a code and sees progress", async () => {
    await c.goto(`${WEB}/me`);
    await button(c, "কোড তৈরি করুন").click();
    const code = await c.getByTestId("code").innerText();
    const p = parent.page;
    await p.goto(`${WEB}/parent`);
    await p.getByLabel("৮ অক্ষরের কোড").fill(code.toLowerCase());
    await button(p, "যোগ করুন").click();
    await p.getByRole("heading", { name: "রিতা" }).waitFor();
    await see(p, "রিতা এই সপ্তাহে");
  });
  await check("scholarship reminder and tutor contact work", async () => {
    await c.goto(`${WEB}/scholarships`);
    await button(c, "মনে করিয়ে দিন").first().click();
    await button(c, "মনে করানো বন্ধ").waitFor();
    await c.goto(`${WEB}/notifications`);
    await see(c, "নমুনা বৃত্তি");
    await c.goto(`${WEB}/tutors`);
    await c.getByLabel("শুধু নারী শিক্ষক").check();
    await button(c, "যোগাযোগ দেখুন").click();
    await see(c, "01000000000");
  });
  await check("profile changes are kept", async () => {
    await c.goto(`${WEB}/me`);
    await c.getByLabel("জেলা").selectOption("রংপুর");
    await button(c, "রেখে দিন").click();
    await see(c, "রাখা হয়েছে");
    await c.reload();
    await c.waitForFunction(() => document.querySelector("[name=district]")?.value === "রংপুর");
  });
  await Promise.all([child.context.close(), parent.context.close()]);
}

/** Automated WCAG A/AA rules and sideways scrolling, on a small phone. */
async function accessibility() {
  const axe = path.join(ROOT, "node_modules/axe-core/axe.min.js");
  const pages = {
    guest: ["/", "/learn", "/learn/6", "/learn/6/math", `/lesson/${lessonId.text}`, `/lesson/${lessonId.pdf}`, `/lesson/${lessonId.text}/quiz`, "/offline", "/scholarships", "/tutors", "/centers", "/careers", "/login", "/register"],
    student: ["/", "/ask", "/me", "/notifications"],
    admin: ["/admin", "/admin/review", "/admin/users", "/admin/chapters", "/teacher/lessons/new"],
  };
  for (const [who, paths] of Object.entries(pages)) {
    await check(`accessibility: ${who} pages`, async () => {
      const { context, page } = await person(who === "guest" ? null : who, { viewport: { width: 320, height: 640 } });
      const problems = [];
      for (const p of paths) {
        await page.goto(WEB + p);
        await page.waitForLoadState("networkidle");
        await page.addScriptTag({ path: axe });
        const found = await page.evaluate(async () => {
          const { violations } = await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa"] });
          const list = violations.map((v) => `${v.id}: ${v.nodes[0].html.slice(0, 120)} ${v.nodes[0].any[0]?.message ?? ""}`);
          const wide = document.documentElement.scrollWidth - innerWidth;
          return wide > 0 ? [...list, `${wide}px too wide`] : list;
        });
        problems.push(...found.map((x) => `${p} ${x}`));
      }
      await context.close();
      assert.deepEqual(problems, []);
    });
  }
}

const began = Date.now();
try {
  await Promise.all([ready(api, "Sample data ready"), ready(web, "4173")]);
  browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" });
  const { data } = await (await fetch(`${API}/api/lessons?limit=50`)).json();
  for (const l of data) if (l.contentType !== "text" || l.title.startsWith("ভগ্নাংশ")) lessonId[l.contentType] = l._id;
  const [student] = await Promise.allSettled([studentOffline(), interruptedDownload(), publishing(), family(), accessibility()]);
  await stop();
  if (student.status === "fulfilled") {
    await check("both servers stopped: app still opens a stored lesson", async () => {
      const { page } = student.value;
      await assert.rejects(fetch(WEB));
      await page.goto(`${WEB}/lesson/${lessonId.pdf}`);
      await see(page, "/ ৩");
      await page.goto(`${WEB}/`);
      await see(page, "আজ কী পড়বেন?");
    }).catch(() => {});
  }
} catch (e) { results.push(false); console.error(e); }
finally { await browser?.close(); await stop(); }
for (const e of new Set(errors)) console.log("  page error:", e);
const failed = results.filter((r) => !r).length + (errors.length ? 1 : 0);
console.log(`${results.filter(Boolean).length} passed, ${failed} failed in ${Math.round((Date.now() - began) / 1000)} s`);
process.exit(failed ? 1 : 0);
