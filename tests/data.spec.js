// Inhaltstests: Fragen, Antworten, Texte und Speichercode-Schema (ohne Browser).
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const H = require('./helpers');
const { DATA } = H;

const words = (s) => s.split(/\s+/).filter(Boolean);

test('14 Jede Frage hat genau eine richtige Antwort, die richtige Antwort steht nicht immer an derselben Stelle', () => {
  for (const ch of DATA.chapters) {
    expect(ch.check.length, ch.name + ': Fragenpool').toBeGreaterThanOrEqual(6);
    expect(ch.check.length, ch.name + ': Fragenpool').toBeLessThanOrEqual(8);
    expect(ch.check.filter((q) => q.para > 0).length, ch.name + ': Textfragen').toBeGreaterThanOrEqual(6);
    expect(ch.check.filter((q) => q.para === 0).length, ch.name + ': Methodenfragen').toBeGreaterThanOrEqual(1);
    const positions = new Set();
    const ids = new Set();
    for (const q of ch.check) {
      expect(ids.has(q.id), 'doppelte ID ' + q.id).toBe(false);
      ids.add(q.id);
      expect(q.options.length, q.id).toBeGreaterThanOrEqual(3);
      expect(q.options.filter((o) => o.ok === true).length, q.id + ': genau eine richtige Antwort').toBe(1);
      expect(new Set(q.options.map((o) => o.t)).size, q.id + ': keine doppelten Antworten').toBe(q.options.length);
      expect(q.para, q.id + ': Absatz').toBeGreaterThanOrEqual(0);
      expect(q.para, q.id + ': Absatz').toBeLessThanOrEqual(ch.text.paragraphs.length);
      positions.add(q.options.findIndex((o) => o.ok));
    }
    expect(positions.size, ch.name + ': Position der richtigen Antwort variiert').toBeGreaterThan(1);
    // Auch die Auswahl-Übungen
    for (const st of ch.steps) {
      if (st.type === 'mc') expect(st.options.filter((o) => o.ok).length, ch.name + ' ' + st.id).toBe(1);
      if (st.type === 'words') for (const w of st.words) expect(w.options.filter((o) => o.ok).length, w.w).toBe(1);
    }
  }
});

test('Zusatz: Sachtexte haben 4 bis 5 Absätze mit 2 bis 4 Sätzen und 150 bis 220 Wörter', () => {
  for (const ch of DATA.chapters) {
    const p = ch.text.paragraphs;
    expect(p.length, ch.name).toBeGreaterThanOrEqual(4);
    expect(p.length, ch.name).toBeLessThanOrEqual(5);
    for (const s of p) { expect(s.length, ch.name).toBeGreaterThanOrEqual(2); expect(s.length, ch.name).toBeLessThanOrEqual(4); }
    const n = words(p.flat().join(' ')).length;
    expect(n, ch.name + ' Wörter').toBeGreaterThanOrEqual(150);
    expect(n, ch.name + ' Wörter').toBeLessThanOrEqual(220);
  }
});

test('Zusatz: Übungsdaten passen zum Text (Wörter, Absätze, Schlüsselwörter, Überschriften)', () => {
  for (const ch of DATA.chapters) {
    for (const st of ch.steps) {
      if (st.type === 'words') for (const w of st.words) expect(ch.text.paragraphs[w.para - 1][w.s], w.w).toContain(w.w);
      if (st.type === 'mark') {
        const tokens = words(ch.text.paragraphs[st.para - 1].join(' ')).map((t) => t.replace(/[.,:;!?„“"()]/g, ''));
        for (const m of st.model.concat(st.good)) expect(tokens, ch.name + ': ' + m).toContain(m);
        expect(st.model.length).toBeLessThanOrEqual(st.max);
      }
      if (st.type === 'headings') expect(st.headings.length).toBe(ch.text.paragraphs.length);
      if (st.type === 'sort') for (const it of st.items) if (it.yes) expect(it.para).toBeGreaterThan(0);
      if (st.type === 'build') for (const w of st.words) for (const e of w.endings) if (e.yes) expect(e.para).toBeGreaterThan(0);
      if (st.type === 'strike') expect(st.sentences.filter((s) => s.bad).length).toBe(3);
      if (st.type === 'scene') {
        const ids = st.hotspots.map((x) => x.id);
        for (const hs of st.hotspots) {
          expect(hs.w, hs.id + ' breit genug zum Antippen').toBeGreaterThanOrEqual(15);
          expect(hs.h, hs.id + ' hoch genug zum Antippen').toBeGreaterThanOrEqual(24);
          expect(hs.x + hs.w, hs.id).toBeLessThanOrEqual(100);
          expect(hs.y + hs.h, hs.id).toBeLessThanOrEqual(100);
          expect(hs.look, hs.id + ' Ansehen-Text').toBeTruthy();
          if (hs.take) expect(st.items[hs.take.item], hs.id).toBeTruthy();
          if (hs.use) for (const k of Object.keys(hs.use)) expect(st.items[k], hs.id + ' benutzt ' + k).toBeTruthy();
          if (hs.talk) expect(st.dialogs[hs.talk], hs.id).toBeTruthy();
        }
        for (const a of st.solution) expect(ids, ch.name + ' Lösung').toContain(a.h);
        expect(st.hints.length).toBeGreaterThanOrEqual(2);
      }
    }
    expect(ch.steps[ch.steps.length - 1].type).toBe('checkIntro');
  }
});

test('Zusatz: Zahlen in richtigen Antworten stehen wirklich im Sachtext', () => {
  for (const ch of DATA.chapters) {
    const text = ch.text.paragraphs.flat().join(' ');
    for (const q of ch.check.filter((x) => x.para > 0)) {
      const right = q.options.find((o) => o.ok).t;
      const nums = right.match(/\d+/g) || [];
      const para = ch.text.paragraphs[q.para - 1].join(' ');
      for (const n of nums) expect(para, q.id + ' Zahl ' + n + ' in Absatz ' + q.para).toContain(n);
    }
    expect(text.length).toBeGreaterThan(0);
  }
});

test('Zusatz: Keine Gedankenstriche im Fließtext von Spiel und Daten', () => {
  for (const f of ['index.html', 'data.js', 'README.md', 'FAKTEN.md']) {
    const file = path.join(__dirname, '..', f);
    if (!fs.existsSync(file)) continue;
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    // Halbgeviertstrich und Geviertstrich dürfen nirgends vorkommen
    expect(lines.filter((l) => /[–—]/.test(l)), f + ': Gedankenstriche').toEqual([]);
    // Ein Bindestrich mit Leerzeichen zwischen zwei Wörtern wirkt wie ein Gedankenstrich
    // In .js/.html nur echte Zeichenketten in einfachen Anführungszeichen prüfen (keine Rechnungen im Code)
    const strings = (line) => {
      const out = [];
      let cur = null;
      for (let i = 0; i < line.length; i++) {
        const c = line[i];
        if (cur === null) { if (c === "'") cur = ''; }
        else if (c === '\\') { cur += line[i + 1] || ''; i++; }
        else if (c === "'") { out.push(cur); cur = null; }
        else cur += c;
      }
      return out;
    };
    const dashRe = /[A-Za-zäöüÄÖÜß,] - [A-Za-zäöüÄÖÜß]/;
    const spaced = lines.filter((l) => (f.endsWith('.md') ? dashRe.test(l) : strings(l).some((s) => dashRe.test(s))));
    expect(spaced, f + ': Bindestrich als Gedankenstrich').toEqual([]);
  }
});

test('Zusatz: Speichercode-Schema erkennt jeden einzelnen Tippfehler und jede Vertauschung', () => {
  const valid = [];
  for (let level = 1; level <= 5; level++) for (let n = 0; n < 24; n++) valid.push(H.makeCode(level, n));
  expect(new Set(valid).size).toBe(120);
  for (const c of valid) {
    expect(c.length).toBeLessThanOrEqual(10);
    const [prefix, suf] = c.split('-');
    expect(suf).not.toMatch(/[01ILOUVSZBGQ]/);
    for (let i = 0; i < 3; i++) for (const ch of H.ALPHA) {
      if (ch === suf[i]) continue;
      expect(H.isValidCode(prefix + '-' + suf.slice(0, i) + ch + suf.slice(i + 1))).toBe(false);
    }
    for (let i = 0; i < 2; i++) {
      if (suf[i] === suf[i + 1]) continue;
      const t = suf.slice(0, i) + suf[i + 1] + suf[i] + suf.slice(i + 2);
      for (const p of H.PREFIX) expect(H.isValidCode(p + '-' + t)).toBe(false);
    }
    for (const p of H.PREFIX) if (p !== prefix) expect(H.isValidCode(p + '-' + suf)).toBe(false);
  }
});

test('Zusatz: Im Spiel werden alle 120 gültigen Codes vom Lehrkraft-Bereich erkannt, das Schema im Spiel stimmt mit dem Test überein', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Einmal reicht');
  await H.gotoStart(page);
  await page.getByTestId('teacher-link').click();
  await page.getByTestId('teacher-code').fill('LEHRER');
  await page.getByTestId('teacher-open').click();
  const res = page.getByTestId('teacher-check-result');
  for (let level = 1; level <= 5; level++) {
    for (let n = 0; n < 24; n++) {
      const code = H.makeCode(level, n);
      await page.getByTestId('teacher-check-input').fill(code);
      await page.getByTestId('teacher-check').click();
      await expect(res).toContainText('Gültiger Speichercode ' + code + '.');
      await expect(res).toHaveAttribute('data-level', String(level));
      await expect(res).toHaveAttribute('data-valid', 'true');
    }
  }
});
