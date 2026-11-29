// Hilfsfunktionen: Das Testskript spielt wie ein Kind (Klicks und Tippen).
// Die richtigen Antworten kennt es aus data.js, so wie ein Kind, das den Text gut gelesen hat.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { expect } = require('@playwright/test');

const BASE = 'http://127.0.0.1:4173/index.html';

function loadData() {
  const code = fs.readFileSync(path.join(__dirname, '..', 'data.js'), 'utf8');
  const ctx = { window: {} };
  vm.runInNewContext(code, ctx);
  return ctx.window.LESE_DATA;
}
const DATA = loadData();

// Nachbau des Code-Schemas, nur um im Test Codes für bestimmte Stände zu erzeugen.
const ALPHA = '23456789ACDEFHJKMNPRTWXY';
const PREFIX = ['MERKUR', 'VENUS', 'URANUS', 'NEPTUN', 'PLUTO'];
function makeCode(level, n = 0) {
  const v = (97 * n + 211 * level + 53) % 576;
  return PREFIX[level - 1] + '-' + ALPHA[n] + ALPHA[Math.floor(v / 24)] + ALPHA[v % 24];
}
function isValidCode(code) {
  const m = /^([A-Z]+)-(.)(.)(.)$/.exec(code);
  if (!m) return false;
  const level = PREFIX.indexOf(m[1]) + 1;
  if (!level) return false;
  const n = ALPHA.indexOf(m[2]);
  if (n < 0 || ALPHA.indexOf(m[3]) < 0 || ALPHA.indexOf(m[4]) < 0) return false;
  return makeCode(level, n) === code;
}

function exactRe(t) { return new RegExp('^\\s*' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*$'); }

function trackErrors(page) {
  const errors = [];
  page.on('pageerror', (e) => errors.push('JavaScript-Fehler: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('Konsole: ' + m.text()); });
  page.on('requestfailed', (r) => errors.push('Anfrage fehlgeschlagen: ' + r.url()));
  return errors;
}

async function expectScreen(page, name) {
  await expect(page.locator('main')).toHaveAttribute('data-screen', name);
}

async function gotoStart(page) {
  await page.goto(BASE);
  await expectScreen(page, 'start');
}

async function createProfile(page, name) {
  await page.getByTestId('new-profile').click();
  await expectScreen(page, 'new-profile');
  await page.getByTestId('name-input').fill(name);
  await page.getByTestId('name-submit').click();
  for (let i = 0; i < DATA.intro.length; i++) {
    await expectScreen(page, 'intro');
    await page.getByTestId('next').click();
  }
  await expectScreen(page, 'map');
}

async function resumeWithCode(page, code, name) {
  await page.getByTestId('have-code').click();
  await expectScreen(page, 'code-entry');
  await page.getByTestId('code-input').fill(code);
  await page.getByTestId('code-submit').click();
  await expectScreen(page, 'code-name');
  await page.getByTestId('name-input').fill(name);
  await page.getByTestId('name-submit').click();
  await expectScreen(page, 'map');
}

async function expectMapStates(page, passed, unlockedAll = false) {
  await expectScreen(page, 'map');
  for (let nr = 1; nr <= 5; nr++) {
    const want = nr <= passed ? 'done' : (nr === passed + 1 || unlockedAll) ? 'open' : 'locked';
    await expect(page.getByTestId('chapter-card-' + nr)).toHaveAttribute('data-state', want);
  }
  await expect(page.getByTestId('chapter-card-finale')).toHaveAttribute('data-state', passed >= 5 ? 'open' : 'locked');
}

async function clickOption(page, text, scope) {
  const root = scope || page;
  const opt = root.getByTestId('option').filter({ has: page.locator('.opt-text', { hasText: exactRe(text) }) });
  await expect(opt).toHaveCount(1);
  await opt.click();
}

const STEP = {
  async leo(page) { await page.getByTestId('next').click(); },
  async scene(page, ch, st) {
    await expect(page.getByTestId('scene')).toBeVisible();
    for (const a of st.solution) {
      await page.getByTestId('hs-' + a.h).click();
      if (a.a === 'take') await page.getByTestId('act-take').click();
      else if (a.a === 'use') await page.getByTestId('act-use-' + a.item).click();
      else if (a.a === 'look') await page.getByTestId('act-look').click();
      else if (a.a === 'talk') {
        await page.getByTestId('act-talk').click();
        for (const t of a.choices) {
          await page.getByTestId('dlg-choice').filter({ has: page.locator('.opt-text', { hasText: exactRe(t) }) }).click();
        }
      }
    }
    await expect(page.getByTestId('scene')).toHaveAttribute('data-solved', 'true');
    await expect(page.getByTestId('feedback-ok')).toContainText(st.goal);
    await page.getByTestId('next').click();
  },
  async read(page) {
    await expect(page.getByTestId('reading-text')).toBeVisible();
    await page.getByTestId('next').click();
  },
  async scan(page) {
    await page.getByTestId('scan-start').click();
    await expect(page.getByTestId('scan-frame')).toBeVisible();
    await page.getByTestId('scan-done').click();
  },
  async mc(page, ch, st) {
    await clickOption(page, st.options.find((o) => o.ok).t);
    await expect(page.getByTestId('feedback-ok')).toBeVisible();
    await page.getByTestId('next').click();
  },
  async sort(page, ch, st) {
    for (const it of st.items) {
      const card = page.getByTestId('sort-item').filter({ has: page.locator('.sort-q', { hasText: exactRe(it.q) }) });
      await card.getByTestId(it.yes ? 'sort-yes' : 'sort-no').click();
    }
    await page.getByTestId('sort-check').click();
    await expect(page.getByTestId('feedback-ok')).toBeVisible();
    await page.getByTestId('next').click();
  },
  async build(page, ch, st) {
    const w = st.words[0];
    const e = w.endings[0];
    await page.getByTestId('build-w').filter({ hasText: exactRe(w.w) }).click();
    await page.getByTestId('build-e').filter({ hasText: exactRe(w.w + ' ' + e.t) }).click();
    await expect(page.getByTestId('built-question')).toContainText(w.w + ' ' + e.t);
    await page.getByTestId(e.yes ? 'build-yes' : 'build-no').click();
    await expect(page.getByTestId('feedback-ok')).toBeVisible();
    await page.getByTestId('next').click();
  },
  async words(page, ch, st) {
    for (const w of st.words) {
      await page.getByTestId('word-' + w.w).click();
      const modal = page.getByTestId('modal');
      await expect(modal).toBeVisible();
      await clickOption(page, w.options.find((o) => o.ok).t, modal);
      await expect(modal.getByTestId('feedback-ok')).toBeVisible();
      await modal.getByTestId('word-close').click();
      await expect(modal).toHaveCount(0);
    }
    await expect(page.getByTestId('words-status')).toHaveText(st.words.length + ' von ' + st.words.length + ' Wörtern geklärt.');
    await page.getByTestId('next').click();
  },
  async mark(page, ch, st) {
    await expect(page.locator('main h1')).toHaveText(st.title);
    for (const w of st.model) await page.locator('[data-testid="mark-word"][data-word="' + w + '"]').first().click();
    await page.getByTestId('mark-done').click();
    await expect(page.getByTestId('mark-hits')).toHaveText('Treffer: ' + st.model.length + ' von ' + st.model.length);
    await page.getByTestId('next').click();
  },
  async headings(page, ch, st) {
    for (let pi = 0; pi < st.headings.length; pi++) {
      await page.getByTestId('head-pick').nth(pi).click();
      const modal = page.getByTestId('modal');
      await modal.getByTestId('head-option').filter({ has: page.locator('.opt-text', { hasText: exactRe(st.headings[pi]) }) }).click();
      await expect(modal).toHaveCount(0);
    }
    await page.getByTestId('head-check').click();
    await expect(page.getByTestId('feedback-ok')).toBeVisible();
    await page.getByTestId('next').click();
  },
  async strike(page, ch, st) {
    for (const s of st.sentences) if (s.bad) await page.getByTestId('strike-sentence').filter({ hasText: s.t }).click();
    await page.getByTestId('strike-check').click();
    await expect(page.getByTestId('feedback-ok')).toBeVisible();
    await page.getByTestId('next').click();
  },
  async checkIntro(page) { await page.getByTestId('check-start').click(); }
};

// Spielt alle Übungen eines Kapitels bis zum Start des Checks.
async function playSteps(page, ch) {
  for (let i = 0; i < ch.steps.length; i++) {
    const st = ch.steps[i];
    await expectScreen(page, 'step');
    await expect(page.locator('main > .screen')).toHaveAttribute('data-step-type', st.type);
    await expect(page.locator('main .kicker-step')).toHaveText('Teil ' + (i + 1) + ' von ' + ch.steps.length);
    await STEP[st.type](page, ch, st);
  }
  await expectScreen(page, 'check-question');
}

// Spielt die Schritte ab Kapitelbeginn, bis ein Schritt vom gewünschten Typ erreicht ist.
async function playUntil(page, ch, type) {
  for (let i = 0; i < ch.steps.length; i++) {
    const st = ch.steps[i];
    await expectScreen(page, 'step');
    await expect(page.locator('main > .screen')).toHaveAttribute('data-step-type', st.type);
    await expect(page.locator('main .kicker-step')).toHaveText('Teil ' + (i + 1) + ' von ' + ch.steps.length);
    if (st.type === type) return st;
    await STEP[st.type](page, ch, st);
  }
  throw new Error('Schritt nicht gefunden: ' + type);
}
const stepOf = (ch, type) => ch.steps.find((s) => s.type === type);

// plan: Liste mit true (richtig antworten) oder false (falsch antworten)
async function answerCheck(page, ch, plan) {
  const shown = [];
  for (let i = 0; i < plan.length; i++) {
    await expectScreen(page, 'check-question');
    await expect(page.getByTestId('question-count')).toHaveText('Frage ' + (i + 1) + ' von 4');
    const qtext = (await page.getByTestId('question-text').textContent()).trim();
    const q = ch.check.find((x) => x.q === qtext);
    if (!q) throw new Error('Frage nicht im Fragenpool: ' + qtext);
    const optTexts = (await page.locator('[data-testid="option"] .opt-text').allTextContents()).map((t) => t.trim());
    const correct = q.options.find((o) => o.ok).t;
    shown.push({ id: q.id, pos: optTexts.indexOf(correct), opts: optTexts });
    const target = plan[i] ? correct : q.options.find((o) => !o.ok).t;
    await clickOption(page, target);
    await expect(page.getByTestId(plan[i] ? 'feedback-ok' : 'feedback-no')).toBeVisible();
    await expect(page.getByTestId('tank-label')).toHaveText('Tank: ' + plan.slice(0, i + 1).filter(Boolean).length + ' von 4');
    await page.getByTestId('next').click();
  }
  await expectScreen(page, 'check-result');
  return shown;
}

async function passChapter(page, ch, plan = [true, true, true, true]) {
  await page.getByTestId('chapter-card-' + ch.nr).click();
  await playSteps(page, ch);
  const shown = await answerCheck(page, ch, plan);
  await expect(page.locator('main > .screen')).toHaveAttribute('data-result', 'passed');
  await page.getByTestId('launch').click();
  await expectScreen(page, 'launch');
  await page.getByTestId('next').click();
  await expectScreen(page, 'save-code');
  const code = (await page.getByTestId('save-code').textContent()).trim();
  await page.getByTestId('code-written').click();
  return { code, shown };
}

module.exports = {
  BASE, DATA, ALPHA, PREFIX, makeCode, isValidCode, exactRe, trackErrors, expectScreen, gotoStart,
  createProfile, resumeWithCode, expectMapStates, clickOption, playSteps, playUntil, stepOf, answerCheck, passChapter, STEP
};
