// 13: Layout in fünf Größen, mit Screenshots zum Ansehen.
const { test, expect } = require('@playwright/test');
const path = require('path');
const H = require('./helpers');
const { DATA } = H;

const SIZES = [
  { w: 360, h: 640, phone: true },
  { w: 375, h: 812, phone: true },
  { w: 768, h: 1024, phone: false },
  { w: 1366, h: 768, phone: false },
  { w: 1920, h: 1080, phone: false }
];

// Prüft den sichtbaren Bildschirm: kein horizontales Scrollen, nichts ragt seitlich heraus,
// alle Bedienelemente mindestens 44 px hoch, Lesetext mindestens 18 px.
async function checkLayout(page, label) {
  const problems = await page.evaluate(() => {
    const out = [];
    const vw = document.documentElement.clientWidth;
    const de = document.documentElement;
    if (de.scrollWidth > vw + 1) out.push('horizontales Scrollen: ' + de.scrollWidth + ' > ' + vw);
    const desc = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : '') + ' "' + (el.textContent || '').trim().slice(0, 30) + '"';
    const visible = (el) => {
      if (el.closest('#stars, .sr-only, [hidden]')) return false;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') return false;
      const r = el.getBoundingClientRect();
      return r.width > 1 && r.height > 1;
    };
    for (const el of document.querySelectorAll('body *')) {
      if (!visible(el)) continue;
      if (el.closest('.launch-scene')) continue; // Animation ist im Rahmen beschnitten
      if (el.closest('.scene-art')) continue; // Zeichnung ist im Szenenrahmen beschnitten (der Rahmen selbst wird geprüft)
      const r = el.getBoundingClientRect();
      if (r.left < -1 || r.right > vw + 1) out.push('ragt heraus: ' + desc(el) + ' (' + Math.round(r.left) + ' bis ' + Math.round(r.right) + ')');
    }
    for (const el of document.querySelectorAll('button, a[href], input, select, textarea, [role="button"]')) {
      if (!visible(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.height < 44 - 0.5) out.push('zu niedrig (' + Math.round(r.height) + ' px): ' + desc(el));
      if (r.width < 44 - 0.5) out.push('zu schmal (' + Math.round(r.width) + ' px): ' + desc(el));
    }
    for (const el of document.querySelectorAll('.para-text')) {
      if (!visible(el)) continue;
      const fs = parseFloat(getComputedStyle(el).fontSize);
      if (fs < 18) out.push('Lesetext zu klein: ' + fs + ' px');
    }
    for (const el of document.querySelectorAll('input')) {
      if (!visible(el)) continue;
      const fs = parseFloat(getComputedStyle(el).fontSize);
      if (fs < 16) out.push('Eingabefeld unter 16 px: ' + fs);
    }
    return out;
  });
  expect(problems, label).toEqual([]);
}

for (const s of SIZES) {
  test.describe(s.w + 'x' + s.h, () => {
    test.use({ viewport: { width: s.w, height: s.h }, hasTouch: s.phone });

    test('13 Layout und Screenshots ' + s.w + 'x' + s.h, async ({ page, browserName }) => {
      test.setTimeout(240000);
      const errors = H.trackErrors(page);
      const dir = path.join(__dirname, 'screenshots', browserName, s.w + 'x' + s.h);
      const shot = async (name) => {
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({ path: path.join(dir, name + '.png'), fullPage: true, animations: 'disabled' });
      };

      await H.gotoStart(page);
      await checkLayout(page, 'Startseite leer');
      // Zwei Profile anlegen (über Speichercode, das geht schnell)
      await H.resumeWithCode(page, H.makeCode(2, 4), 'Mia');
      await page.getByTestId('switch-profile').click();
      await H.resumeWithCode(page, H.makeCode(4, 6), 'Maximilian-Alexander');
      await page.getByTestId('switch-profile').click();
      await H.expectScreen(page, 'start');
      await checkLayout(page, 'Profilauswahl');
      await shot('01-profilauswahl');

      await page.getByTestId('profile-item').filter({ hasText: 'Mia' }).getByTestId('profile-open').click();
      await H.expectScreen(page, 'map');
      await checkLayout(page, 'Sternenkarte');
      await shot('02-sternenkarte');

      // Kapitel 3 spielen bis zum Lesetext mit Wörtern, dann Check, dann Speichercode
      const ch = DATA.chapters[2];
      await page.getByTestId('chapter-card-3').click();
      await checkLayout(page, 'Kapitel-Start');
      await shot('03-kapitel-ankunft');
      await H.STEP.leo(page);
      // Mission (Point-and-Click)
      const scene = H.stepOf(ch, 'scene');
      await expect(page.getByTestId('scene')).toBeVisible();
      await page.getByTestId('hs-orbit').click();
      await page.getByTestId('act-talk').click();
      await checkLayout(page, 'Mission');
      await shot('03b-mission');
      await page.getByTestId('dlg-choice').last().click();
      await H.STEP.scene(page, ch, scene);
      await expect(page.getByTestId('reading-text')).toBeVisible();
      await checkLayout(page, 'Lesetext');
      await shot('04-lesetext');
      await page.getByTestId('word-Teleskop').click();
      await checkLayout(page, 'Wort-Fenster');
      await shot('05-wort-fenster');
      await page.getByTestId('word-close').click();
      await H.STEP.words(page, ch, H.stepOf(ch, 'words'));
      await H.STEP.mc(page, ch, H.stepOf(ch, 'mc'));
      await H.STEP.checkIntro(page);
      await H.expectScreen(page, 'check-question');
      await checkLayout(page, 'Check');
      await shot('06-check');
      await page.getByTestId('logbook-open').click();
      await checkLayout(page, 'Logbuch');
      await shot('07-logbuch');
      await page.getByTestId('logbook-close').click();
      await H.answerCheck(page, ch, [true, true, true, true]);
      await checkLayout(page, 'Ergebnis');
      await shot('08-ergebnis');
      await page.getByTestId('launch').click();
      await checkLayout(page, 'Start');
      await page.getByTestId('next').click();
      await H.expectScreen(page, 'save-code');
      await checkLayout(page, 'Speichercode');
      await shot('09-speichercode');
      await page.getByTestId('code-written').click();

      // Kapitel 4 Markieren und Überschriften ansehen
      const ch4 = DATA.chapters[3];
      await page.getByTestId('chapter-card-4').click();
      await H.STEP.leo(page);
      await page.getByTestId('hs-seiten').click();
      await checkLayout(page, 'Mission Neptun');
      await shot('10a-mission-neptun');
      await H.STEP.scene(page, ch4, H.stepOf(ch4, 'scene'));
      await H.STEP.read(page);
      await page.locator('[data-testid="mark-word"][data-word="Winde"]').click();
      await checkLayout(page, 'Markieren');
      await shot('10-markieren');
      await page.getByTestId('to-map').click();
      await page.getByTestId('confirm-map').click();

      // Nicht bestandener Check
      await page.getByTestId('chapter-card-1').click();
      const ch1 = DATA.chapters[0];
      await H.STEP.leo(page);
      await checkLayout(page, 'Mission Merkur');
      await shot('11a-mission-merkur');
      await H.STEP.scene(page, ch1, H.stepOf(ch1, 'scene'));
      await page.getByTestId('scan-start').click();
      await checkLayout(page, 'Scan');
      await shot('11-scan');
      await page.getByTestId('scan-done').click();
      await H.STEP.mc(page, ch1, H.stepOf(ch1, 'mc'));
      await H.STEP.read(page);
      await H.STEP.checkIntro(page);
      await H.answerCheck(page, ch1, [false, false, true, false]);
      await checkLayout(page, 'Nicht bestanden');
      await shot('12-nicht-bestanden');
      await page.getByTestId('to-map').click();
      await page.getByTestId('confirm-map').click();

      // Urkunde: Profil mit allen Kapiteln über Speichercode
      await page.getByTestId('switch-profile').click();
      await H.resumeWithCode(page, H.makeCode(5, 13), 'Charlotte');
      await page.getByTestId('chapter-card-finale').click();
      await H.expectScreen(page, 'title-choice');
      await H.clickOption(page, 'Lese-Astronaut/in');
      await H.expectScreen(page, 'certificate');
      await expect(page.getByTestId('cert-name')).toHaveText('Charlotte');
      await expect(page.getByTestId('cert-code')).toHaveText(H.makeCode(5, 13));
      await checkLayout(page, 'Urkunde');
      await shot('13-urkunde');

      // Missionen Venus und Pluto ansehen
      await page.getByTestId('cert-map').click();
      for (const nr of [2, 5]) {
        await page.getByTestId('chapter-card-' + nr).click();
        await H.STEP.leo(page);
        await expect(page.getByTestId('scene')).toBeVisible();
        await checkLayout(page, 'Mission ' + nr);
        await shot('15-mission-' + nr);
        await page.getByTestId('to-map').click();
        await page.getByTestId('confirm-map').click();
      }
      // Lehrkraft-Bereich
      await page.getByTestId('switch-profile').click();
      await page.getByTestId('teacher-link').click();
      await page.getByTestId('teacher-code').fill('LEHRER');
      await page.getByTestId('teacher-open').click();
      await page.getByTestId('teacher-check-input').fill(H.makeCode(3, 1));
      await page.getByTestId('teacher-check').click();
      await checkLayout(page, 'Lehrkraft');
      await shot('14-lehrkraft');
      expect(errors).toEqual([]);
    });
  });
}
