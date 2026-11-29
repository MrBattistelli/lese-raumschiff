// Spieltests: Das Testskript spielt das Spiel durch wie ein Kind (Klicks, Tippen, Neuladen).
const { test, expect } = require('@playwright/test');
const H = require('./helpers');
const { DATA, BASE } = H;

/* 1 ---------------------------------------------------------------- */
test('01 Spiel lädt ohne JavaScript-Fehler und ohne Konsolen-Fehler', async ({ page }) => {
  const errors = H.trackErrors(page);
  await H.gotoStart(page);
  await expect(page).toHaveTitle('Das Lese-Raumschiff');
  await expect(page.locator('h1')).toHaveText('Das Lese-Raumschiff');
  await expect(page.getByTestId('storage-notice')).toHaveCount(0);
  await page.getByTestId('new-profile').click();
  await page.getByTestId('back').click();
  await page.getByTestId('have-code').click();
  await page.getByTestId('back').click();
  await H.expectScreen(page, 'start');
  expect(errors).toEqual([]);
});

/* 2 ---------------------------------------------------------------- */
test('02 Profil anlegen und Start funktioniert', async ({ page }) => {
  const errors = H.trackErrors(page);
  await H.gotoStart(page);
  await page.getByTestId('new-profile').click();
  await page.getByTestId('name-submit').click();
  await expect(page.getByTestId('name-error')).toContainText('Bitte gib deinen Namen ein.');
  await page.getByTestId('name-input').fill('  Mia  ');
  await page.getByTestId('name-submit').click();
  await H.expectScreen(page, 'intro');
  await expect(page.locator('.bubble')).toContainText('Hallo, Mia!');
  for (let i = 0; i < DATA.intro.length; i++) await page.getByTestId('next').click();
  await H.expectMapStates(page, 0);
  await expect(page.getByTestId('route-1')).toHaveAttribute('data-state', 'open');
  await expect(page.getByTestId('route-2')).toHaveAttribute('data-state', 'locked');
  // Gesperrten Planeten antippen: freundliche Meldung, kein Start
  await page.getByTestId('chapter-card-2').click();
  await expect(page.getByTestId('modal')).toContainText('noch gesperrt');
  await page.getByTestId('locked-ok').click();
  await H.expectScreen(page, 'map');
  // Noch kein Speichercode
  await page.getByTestId('my-code').click();
  await expect(page.getByTestId('modal')).toContainText('noch keinen Speichercode');
  await page.getByTestId('code-modal-close').click();
  // Gleicher Name ein zweites Mal wird freundlich abgelehnt
  await page.getByTestId('switch-profile').click();
  await page.getByTestId('new-profile').click();
  await page.getByTestId('name-input').fill('mia');
  await page.getByTestId('name-submit').click();
  await expect(page.getByTestId('name-error')).toContainText('gibt es auf diesem Gerät schon');
  expect(errors).toEqual([]);
});

/* 3 + 9 + 6 + 14 (Anzeige) ------------------------------------------ */
test('03/06/09 Alle fünf Kapitel durchspielen, jeder Speichercode setzt in einem frischen Browser genau den Stand fort, Urkunde', async ({ page, browser }) => {
  test.setTimeout(300000);
  const errors = H.trackErrors(page);
  await H.gotoStart(page);
  await H.createProfile(page, 'Mia');
  const positions = [];
  const codes = [];
  for (const ch of DATA.chapters) {
    await H.expectMapStates(page, ch.nr - 1);
    // In Kapitel 2 genau 3 von 4 richtig: das reicht zum Bestehen
    const plan = ch.nr === 2 ? [true, false, true, true] : [true, true, true, true];
    const { code, shown } = await H.passChapter(page, ch, plan);
    shown.forEach((s) => { expect(s.pos).toBeGreaterThanOrEqual(0); positions.push(s.pos); });
    expect(code).toMatch(new RegExp('^' + H.PREFIX[ch.nr - 1] + '-[' + H.ALPHA + ']{3}$'));
    expect(code.length).toBeLessThanOrEqual(10);
    expect(H.isValidCode(code)).toBe(true);
    codes.push(code);

    // Frischer Browser mit leerem Speicher
    const ctx = await browser.newContext();
    const p2 = await ctx.newPage();
    const e2 = H.trackErrors(p2);
    await H.gotoStart(p2);
    await expect(p2.getByTestId('no-profiles')).toBeVisible();
    await H.resumeWithCode(p2, code, 'Mia');
    await H.expectMapStates(p2, ch.nr);
    await p2.getByTestId('my-code').click();
    await expect(p2.getByTestId('modal').getByTestId('save-code')).toHaveText(code);
    await p2.getByTestId('code-modal-close').click();
    if (ch.nr < 5) {
      // Das nächste Kapitel lässt sich im frischen Browser wirklich starten
      await p2.getByTestId('chapter-card-' + (ch.nr + 1)).click();
      await H.expectScreen(p2, 'step');
    }
    expect(e2).toEqual([]);
    await ctx.close();

    if (ch.nr < 5) await H.expectScreen(page, 'map');
  }
  // Jedes Kapitel hat einen anderen Code
  expect(new Set(codes).size).toBe(5);
  // Richtige Antwort steht nicht immer an derselben Stelle
  expect(new Set(positions).size).toBeGreaterThan(1);

  // Finale und Urkunde
  await H.expectScreen(page, 'finale');
  await page.getByTestId('to-certificate').click();
  await H.expectScreen(page, 'title-choice');
  await H.clickOption(page, 'Lese-Astronautin');
  await H.expectScreen(page, 'certificate');
  await expect(page.getByTestId('cert-name')).toHaveText('Mia');
  await expect(page.getByTestId('cert-title')).toHaveText('Lese-Astronautin');
  await expect(page.getByTestId('cert-code')).toHaveText(codes[4]);
  const d = new Date();
  const today = String(d.getDate()).padStart(2, '0') + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + d.getFullYear();
  await expect(page.getByTestId('cert-date')).toHaveText(today);
  // Druckansicht: Kopfzeile und Buttons verschwinden, Urkunde bleibt
  await page.emulateMedia({ media: 'print' });
  await expect(page.getByTestId('certificate')).toBeVisible();
  await expect(page.getByTestId('print')).toBeHidden();
  await expect(page.locator('#topbar')).toBeHidden();
  await page.emulateMedia({ media: 'screen' });
  // Über die Sternenkarte ist die Urkunde wieder erreichbar
  await page.getByTestId('cert-map').click();
  await H.expectMapStates(page, 5);
  await page.getByTestId('chapter-card-finale').click();
  await H.expectScreen(page, 'certificate');
  expect(errors).toEqual([]);
});

/* 4 ---------------------------------------------------------------- */
for (const ch of DATA.chapters) {
  test('04 Check ' + ch.nr + ' (' + ch.name + ') absichtlich nicht bestehen: Hilfe, Logbuch, neue Fragen, nächstes Kapitel bleibt gesperrt', async ({ page }) => {
    const errors = H.trackErrors(page);
    await H.gotoStart(page);
    if (ch.nr === 1) await H.createProfile(page, 'Tim');
    else await H.resumeWithCode(page, H.makeCode(ch.nr - 1, 7), 'Tim');
    await H.expectMapStates(page, ch.nr - 1);
    await page.getByTestId('chapter-card-' + ch.nr).click();
    await H.playSteps(page, ch);

    // Logbuch ist während des Checks aufrufbar
    await page.getByTestId('logbook-open').click();
    await expect(page.getByTestId('modal').getByTestId('reading-text')).toContainText(ch.text.title);
    await page.getByTestId('logbook-close').click();
    await expect(page.getByTestId('modal')).toHaveCount(0);

    const first = await H.answerCheck(page, ch, [true, false, false, true]);
    await expect(page.locator('main > .screen')).toHaveAttribute('data-result', 'failed');
    await expect(page.getByTestId('fail-hint')).toBeVisible();
    await expect(page.getByTestId('launch')).toHaveCount(0);
    // Hinweis nennt die Absätze der falsch beantworteten Textfragen
    const wrongIds = [first[1].id, first[2].id];
    const wrongParas = ch.check.filter((q) => wrongIds.includes(q.id) && q.para > 0).map((q) => q.para);
    for (const p of wrongParas) await expect(page.getByTestId('fail-hint')).toContainText('Absatz ' + p);
    if (ch.check.some((q) => wrongIds.includes(q.id) && q.para === 0)) await expect(page.getByTestId('fail-hint')).toContainText(ch.methodTip);

    // Logbuch öffnen, markierte Stellen sind sichtbar
    await page.getByTestId('logbook-open').click();
    const modal = page.getByTestId('modal');
    await expect(modal.getByTestId('reading-text')).toBeVisible();
    for (const p of wrongParas) await expect(modal.locator('.para[data-para="' + p + '"]')).toHaveClass(/hl/);
    await page.getByTestId('logbook-close').click();

    // Neuer Versuch mit neu gemischten Fragen
    await page.getByTestId('retry').click();
    const second = await H.answerCheck(page, ch, [false, false, false, false]);
    const a = first.map((s) => s.id).sort().join(',');
    const b = second.map((s) => s.id).sort().join(',');
    expect(b).not.toBe(a);
    await expect(page.locator('main > .screen')).toHaveAttribute('data-result', 'failed');

    // Zur Sternenkarte: Kapitel nicht geschafft, nächstes gesperrt
    await page.getByTestId('to-map').click();
    await page.getByTestId('confirm-map').click();
    await H.expectMapStates(page, ch.nr - 1);
    if (ch.nr < 5) {
      await page.getByTestId('chapter-card-' + (ch.nr + 1)).click();
      await expect(page.getByTestId('modal')).toContainText('noch gesperrt');
      await page.getByTestId('locked-ok').click();
    }
    // Auch nach Neuladen bleibt es gesperrt
    await page.reload();
    await page.getByTestId('profile-open').first().click();
    await H.expectMapStates(page, ch.nr - 1);
    expect(errors).toEqual([]);
  });
}

/* 5 ---------------------------------------------------------------- */
test('05 Kapitel 4: Pro Absatz lassen sich höchstens drei Wörter markieren', async ({ page }) => {
  const errors = H.trackErrors(page);
  const ch = DATA.chapters[3];
  await H.gotoStart(page);
  await H.resumeWithCode(page, H.makeCode(3, 2), 'Ela');
  await page.getByTestId('chapter-card-4').click();
  await H.playUntil(page, ch, 'mark');
  for (const st of ch.steps.filter((s) => s.type === 'mark')) {
    await expect(page.locator('main h1')).toHaveText(st.title);
    const words = page.getByTestId('mark-word');
    const n = await words.count();
    expect(n).toBeGreaterThan(5);
    for (let i = 0; i < 3; i++) await words.nth(i).click();
    await expect(page.getByTestId('mark-counter')).toHaveText('3 von 3 Wörtern markiert');
    // Viertes Wort geht nicht
    await words.nth(3).click();
    await expect(words.nth(3)).toHaveAttribute('aria-pressed', 'false');
    await expect(page.getByTestId('mark-msg')).toContainText('Mehr geht nicht');
    await expect(page.getByTestId('mark-counter')).toHaveText('3 von 3 Wörtern markiert');
    expect(await page.locator('[data-testid="mark-word"][aria-pressed="true"]').count()).toBe(3);
    // Markierung entfernen und ein anderes Wort nehmen geht
    await words.nth(0).click();
    await expect(words.nth(0)).toHaveAttribute('aria-pressed', 'false');
    await words.nth(4).click();
    await expect(words.nth(4)).toHaveAttribute('aria-pressed', 'true');
    expect(await page.locator('[data-testid="mark-word"][aria-pressed="true"]').count()).toBe(3);
    await page.getByTestId('mark-done').click();
    await expect(page.getByTestId('mark-result')).toContainText('LEO hat markiert');
    await page.getByTestId('next').click();
  }
  await expect(page.locator('main > .screen')).toHaveAttribute('data-step-type', 'headings');
  expect(errors).toEqual([]);
});

/* 7 ---------------------------------------------------------------- */
test('07 Nach einem Neuladen der Seite ist der Fortschritt noch da', async ({ page }) => {
  const errors = H.trackErrors(page);
  await H.gotoStart(page);
  await H.createProfile(page, 'Lena');
  await H.passChapter(page, DATA.chapters[0]);
  const { code } = await H.passChapter(page, DATA.chapters[1]);
  await page.reload();
  await H.expectScreen(page, 'start');
  const item = page.getByTestId('profile-item').filter({ hasText: 'Lena' });
  await expect(item.getByTestId('profile-status')).toContainText('2 von 5 Kapiteln geschafft');
  await item.getByTestId('profile-open').click();
  await H.expectMapStates(page, 2);
  await page.getByTestId('my-code').click();
  await expect(page.getByTestId('modal').getByTestId('save-code')).toHaveText(code);
  expect(errors).toEqual([]);
});

/* 8 ---------------------------------------------------------------- */
test('08 Spiel funktioniert mit blockiertem localStorage, Weiterspielen über Speichercode klappt', async ({ browser }) => {
  const ctx = await browser.newContext();
  await ctx.addInitScript(() => {
    const thrower = function () { throw new DOMException('Speichern ist blockiert', 'SecurityError'); };
    try { Object.defineProperty(window, 'localStorage', { configurable: true, get: thrower }); } catch (e) { /* ignorieren */ }
    try { Storage.prototype.setItem = thrower; Storage.prototype.getItem = thrower; Storage.prototype.removeItem = thrower; } catch (e) { /* ignorieren */ }
  });
  const page = await ctx.newPage();
  const errors = H.trackErrors(page);
  await H.gotoStart(page);
  await expect(page.getByTestId('storage-notice')).toBeVisible();
  await H.createProfile(page, 'Noah');
  await expect(page.getByTestId('storage-notice')).toBeVisible();
  const { code } = await H.passChapter(page, DATA.chapters[0]);
  await H.expectMapStates(page, 1);
  // Neues Laden: nichts gespeichert, aber der Code bringt den Stand zurück
  await page.reload();
  await H.expectScreen(page, 'start');
  await expect(page.getByTestId('no-profiles')).toBeVisible();
  await H.resumeWithCode(page, code, 'Noah');
  await H.expectMapStates(page, 1);
  await H.passChapter(page, DATA.chapters[1]);
  await H.expectMapStates(page, 2);
  expect(errors).toEqual([]);
  await ctx.close();
});

/* 10 --------------------------------------------------------------- */
test('10 Falsche oder ausgedachte Codes werden freundlich abgelehnt, Schreibvarianten richtiger Codes akzeptiert', async ({ page }) => {
  const errors = H.trackErrors(page);
  await H.gotoStart(page);
  const good = H.makeCode(2, 11); // z. B. VENUS-...
  const suffix = good.split('-')[1];
  const bad = [];
  // ein Zeichen falsch abgeschrieben
  for (let i = 0; i < 3; i++) {
    const other = H.ALPHA[(H.ALPHA.indexOf(suffix[i]) + 5) % H.ALPHA.length];
    bad.push('VENUS-' + suffix.slice(0, i) + other + suffix.slice(i + 1));
  }
  bad.push('PLUTO-' + suffix);           // späteres Kapitel ausgedacht
  bad.push('VENUS-' + suffix[1] + suffix[0] + suffix[2]); // vertauscht
  bad.push('PLUTO-AAA', 'NEPTUN-777');   // ausgedacht
  bad.push('VENUS-0O1');                 // verwechselbare Zeichen
  bad.push('MARS-ABC', 'VENUS-4K', 'VENUS-4K7PP', '');
  for (const b of bad) {
    if (H.isValidCode(b)) continue; // falls zufällig gültig
    await page.getByTestId('have-code').click();
    await page.getByTestId('code-input').fill(b);
    await page.getByTestId('code-submit').click();
    await H.expectScreen(page, 'code-entry');
    await expect(page.getByTestId('code-error')).not.toBeEmpty();
    const msg = await page.getByTestId('code-error').textContent();
    expect(msg).not.toMatch(/falsch!|Fehler!/);
    await page.getByTestId('back').click();
  }
  await page.getByTestId('have-code').click();
  await page.getByTestId('code-input').fill('VENUS-0O1');
  await page.getByTestId('code-submit').click();
  await expect(page.getByTestId('code-error')).toContainText('nie 0, O, 1, I oder L');
  await page.getByTestId('back').click();

  const variants = [good.toLowerCase(), good.replace('-', ''), good.replace('-', ' '), '  ' + good.toLowerCase().replace('-', ' ') + '  ',
    good.split('').join(' '), good.toLowerCase().replace('-', '')];
  for (const v of variants) {
    await page.getByTestId('have-code').click();
    await page.getByTestId('code-input').fill(v);
    await page.getByTestId('code-submit').click();
    await H.expectScreen(page, 'code-name');
    await expect(page.locator('.bubble')).toContainText('Kapitel 1 bis 2');
    await page.getByTestId('back').click();
  }
  expect(errors).toEqual([]);
});

/* 11 --------------------------------------------------------------- */
test('11 Zwei Profile auf einem Gerät beeinflussen sich nicht, Löschen lässt das andere unverändert', async ({ page }) => {
  const errors = H.trackErrors(page);
  await H.gotoStart(page);
  await H.createProfile(page, 'Anna');
  const { code: annaCode } = await H.passChapter(page, DATA.chapters[0]);
  await H.expectMapStates(page, 1);
  await page.getByTestId('switch-profile').click();
  await H.createProfile(page, 'Ben');
  await H.expectMapStates(page, 0);
  await page.getByTestId('my-code').click();
  await expect(page.getByTestId('modal')).toContainText('noch keinen Speichercode');
  await page.getByTestId('code-modal-close').click();
  await page.getByTestId('switch-profile').click();

  const anna = page.getByTestId('profile-item').filter({ hasText: 'Anna' });
  const ben = page.getByTestId('profile-item').filter({ hasText: 'Ben' });
  await expect(anna.getByTestId('profile-status')).toContainText('1 von 5');
  await expect(ben.getByTestId('profile-status')).toContainText('0 von 5');

  // Ben spielt Kapitel 1 und 2, Anna bleibt bei 1
  await ben.getByTestId('profile-open').click();
  await H.passChapter(page, DATA.chapters[0]);
  await H.passChapter(page, DATA.chapters[1]);
  await page.getByTestId('switch-profile').click();
  await expect(anna.getByTestId('profile-status')).toContainText('1 von 5');
  await expect(ben.getByTestId('profile-status')).toContainText('2 von 5');

  // Löschen abbrechen
  await anna.getByTestId('profile-delete').click();
  await expect(page.getByTestId('modal')).toContainText('Anna');
  await page.getByTestId('delete-cancel').click();
  await expect(page.getByTestId('profile-item')).toHaveCount(2);
  // Anna wirklich löschen (im Spiel-Fenster, kein Browser-Dialog)
  let nativeDialog = false;
  page.on('dialog', (d) => { nativeDialog = true; d.dismiss(); });
  await anna.getByTestId('profile-delete').click();
  await page.getByTestId('delete-confirm').click();
  await expect(page.getByTestId('profile-item')).toHaveCount(1);
  await expect(ben.getByTestId('profile-status')).toContainText('2 von 5');
  await page.reload();
  await expect(page.getByTestId('profile-item')).toHaveCount(1);
  await ben.getByTestId('profile-open').click();
  await H.expectMapStates(page, 2);
  await page.getByTestId('my-code').click();
  const benCode = (await page.getByTestId('modal').getByTestId('save-code').textContent()).trim();
  expect(benCode.startsWith('VENUS-')).toBe(true);
  expect(benCode).not.toBe(annaCode);
  expect(nativeDialog).toBe(false);
  expect(errors).toEqual([]);
});

/* 12 --------------------------------------------------------------- */
test('12 Lehrkraft-Bereich: nur mit LEHRER, liest Codes aus, Zurücksetzen und Freischalten', async ({ page }) => {
  const errors = H.trackErrors(page);
  await H.gotoStart(page);
  await H.createProfile(page, 'Clara');
  await page.getByTestId('switch-profile').click();

  // Falsche Codes öffnen den Bereich nicht
  for (const wrong of ['', 'LEHRERIN', 'Lehrkraft', '1234']) {
    await page.getByTestId('teacher-link').click();
    await page.getByTestId('teacher-code').fill(wrong);
    await page.getByTestId('teacher-open').click();
    await expect(page.getByTestId('teacher-error')).toHaveText('Der Code stimmt nicht.');
    await H.expectScreen(page, 'start');
    await page.getByTestId('teacher-cancel').click();
  }
  await page.getByTestId('teacher-link').click();
  await page.getByTestId('teacher-code').fill('LEHRER');
  await page.getByTestId('teacher-code').press('Enter');
  await H.expectScreen(page, 'teacher');

  // Speichercode auslesen
  const res = page.getByTestId('teacher-check-result');
  for (let level = 1; level <= 5; level++) {
    const code = H.makeCode(level, (level * 5) % 24);
    await page.getByTestId('teacher-check-input').fill(code.toLowerCase());
    await page.getByTestId('teacher-check').click();
    await expect(res).toHaveAttribute('data-valid', 'true');
    await expect(res).toHaveAttribute('data-level', String(level));
    for (let nr = 1; nr <= 5; nr++) await expect(res.getByTestId('teacher-ch-' + nr)).toHaveAttribute('data-passed', String(nr <= level));
  }
  await page.getByTestId('teacher-check-input').fill('NEPTUN-AAA');
  await page.getByTestId('teacher-check').click();
  await expect(res).toHaveAttribute('data-valid', 'false');
  await expect(res).toContainText('ungültig');

  // Freischalten
  const clara = page.getByTestId('teacher-profile').filter({ hasText: 'Clara' });
  await clara.getByTestId('teacher-unlock').click();
  await expect(page.getByTestId('teacher-profile').filter({ hasText: 'Clara' })).toContainText('alle Kapitel freigeschaltet');
  await page.getByTestId('teacher-back').click();
  await page.getByTestId('profile-item').filter({ hasText: 'Clara' }).getByTestId('profile-open').click();
  await H.expectMapStates(page, 0, true);
  await page.getByTestId('chapter-card-5').click();
  await H.expectScreen(page, 'step');
  await expect(page.locator('main > .screen')).toHaveAttribute('data-chapter', '5');
  await page.getByTestId('to-map').click();
  await page.getByTestId('confirm-map').click();
  await page.getByTestId('switch-profile').click();

  // Zurücksetzen
  await page.getByTestId('teacher-link').click();
  await page.getByTestId('teacher-code').fill('lehrer');
  await page.getByTestId('teacher-open').click();
  await H.expectScreen(page, 'teacher');
  await page.getByTestId('teacher-reset').click();
  await page.getByTestId('reset-cancel').click();
  await expect(page.getByTestId('teacher-profile')).toHaveCount(1);
  await page.getByTestId('teacher-reset').click();
  await page.getByTestId('reset-confirm').click();
  await expect(page.getByTestId('teacher-no-profiles')).toBeVisible();
  await page.getByTestId('teacher-back').click();
  await expect(page.getByTestId('no-profiles')).toBeVisible();
  await page.reload();
  await expect(page.getByTestId('no-profiles')).toBeVisible();
  expect(errors).toEqual([]);
});

/* Zusatz: Scan-Modus --------------------------------------------- */
test('Zusatz: Scan-Modus zeigt Überschrift und erste Sätze, der Rest ist verschwommen, nach 20 Sekunden geht es weiter', async ({ page }) => {
  const errors = H.trackErrors(page);
  const ch = DATA.chapters[0];
  await H.gotoStart(page);
  await H.createProfile(page, 'Ida');
  await page.getByTestId('chapter-card-1').click();
  await H.playUntil(page, ch, 'scan');
  await page.getByTestId('scan-start').click();
  const frame = page.getByTestId('scan-frame');
  await expect(frame).toContainText(ch.text.title);
  for (const para of ch.text.paragraphs) await expect(frame).toContainText(para[0]);
  const blurred = frame.locator('.blurred');
  await expect(blurred).toHaveCount(ch.text.paragraphs.reduce((s, p) => s + p.length - 1, 0));
  const filter = await blurred.first().evaluate((el) => getComputedStyle(el).filter || getComputedStyle(el).webkitFilter);
  expect(filter).toContain('blur');
  // Ohne Klick endet der Scan nach 20 Sekunden
  await expect(page.locator('main > .screen')).toHaveAttribute('data-step-type', 'mc', { timeout: 26000 });
  // Falsche Antwort: freundlicher Hinweis und erneutes Scannen möglich
  const wrong = H.stepOf(ch, 'mc').options.find((o) => !o.ok).t;
  await H.clickOption(page, wrong);
  await expect(page.getByTestId('feedback-no')).toBeVisible();
  await page.getByTestId('rescan').click();
  await expect(page.locator('main > .screen')).toHaveAttribute('data-step-type', 'scan');
  expect(errors).toEqual([]);
});

/* Zusatz: Fehler in den Übungen ----------------------------------- */
test('Zusatz: Übungen geben bei Fehlern freundliche Rückmeldung und lassen neue Versuche zu', async ({ page }) => {
  const errors = H.trackErrors(page);
  await H.gotoStart(page);
  // Kapitel 2: falsch sortieren, dann korrigieren
  await H.resumeWithCode(page, H.makeCode(1, 3), 'Paul');
  const ch2 = DATA.chapters[1];
  await page.getByTestId('chapter-card-2').click();
  const sort = await H.playUntil(page, ch2, 'sort');
  for (const it of sort.items) {
    const card = page.getByTestId('sort-item').filter({ has: page.locator('.sort-q', { hasText: H.exactRe(it.q) }) });
    await card.getByTestId(it.yes ? 'sort-no' : 'sort-yes').click();
  }
  await page.getByTestId('sort-check').click();
  await expect(page.getByTestId('feedback-no')).toBeVisible();
  await H.STEP.sort(page, ch2, sort);
  // Eigene Frage: erst falsch einschätzen
  const w = H.stepOf(ch2, 'build').words[4];
  await page.getByTestId('build-w').filter({ hasText: H.exactRe(w.w) }).click();
  await page.getByTestId('build-e').first().click();
  await page.getByTestId(w.endings[0].yes ? 'build-no' : 'build-yes').click();
  await expect(page.getByTestId('feedback-no')).toBeVisible();
  await page.getByTestId(w.endings[0].yes ? 'build-yes' : 'build-no').click();
  await expect(page.getByTestId('feedback-ok')).toBeVisible();
  await page.getByTestId('build-again').click();
  await expect(page.getByTestId('built-question')).toHaveCount(0);
  await page.getByTestId('to-map').click();
  await page.getByTestId('confirm-map').click();

  // Kapitel 5: zu viel streichen
  await page.getByTestId('switch-profile').click();
  await H.resumeWithCode(page, H.makeCode(4, 9), 'Pia');
  const ch5 = DATA.chapters[4];
  await page.getByTestId('chapter-card-5').click();
  const strike = await H.playUntil(page, ch5, 'strike');
  await page.getByTestId('strike-sentence').filter({ hasText: strike.sentences[0].t }).click();
  await page.getByTestId('strike-check').click();
  await expect(page.getByTestId('feedback-no')).toContainText('Es fehlen noch 3 Sätze');
  await expect(page.getByTestId('feedback-no')).toContainText('Ein Satz gehört doch hinein');
  await page.getByTestId('strike-sentence').filter({ hasText: strike.sentences[0].t }).click();
  await H.STEP.strike(page, ch5, strike);
  await expect(page.locator('main > .screen')).toHaveAttribute('data-step-type', 'checkIntro');
  expect(errors).toEqual([]);
});

/* Zusatz: Missionen ----------------------------------------------- */
test('Zusatz: Mission (Point-and-Click) mit Ansehen, Nehmen, Sprechen, Rucksack, Tipps und freundlichen Rückmeldungen', async ({ page }) => {
  const errors = H.trackErrors(page);
  const ch = DATA.chapters[0];
  const st = H.stepOf(ch, 'scene');
  await H.gotoStart(page);
  await H.createProfile(page, 'Ole');
  await page.getByTestId('chapter-card-1').click();
  await H.playUntil(page, ch, 'scene');
  const story = page.getByTestId('story');
  await expect(story).toContainText(st.intro);
  await expect(page.getByTestId('next')).toBeHidden();
  await expect(page.getByTestId('bag')).toContainText('noch leer');
  // Ansehen und unsinnige Aktionen geben freundliche, witzige Antworten
  await page.getByTestId('hs-sonne').click();
  await page.getByTestId('act-look').click();
  await expect(story).toContainText(st.hotspots.find((x) => x.id === 'sonne').look);
  await page.getByTestId('act-take').click();
  await expect(story).toContainText('passt nicht');
  // Terminal ohne Brille: noch nicht lösbar
  await page.getByTestId('hs-terminal').click();
  await expect(page.locator('[data-testid^="act-use-"]')).toHaveCount(0);
  // Tipps von LEO werden der Reihe nach gezeigt
  await page.getByTestId('scene-hint').click();
  await expect(story).toContainText(st.hints[0]);
  await page.getByTestId('scene-hint').click();
  await expect(story).toContainText(st.hints[1]);
  // Gespräch mit Auswahlantworten
  await page.getByTestId('hs-mira').click();
  await page.getByTestId('act-talk').click();
  await expect(story).toContainText('Ich bin Mira');
  await page.getByTestId('dlg-choice').filter({ hasText: 'Warum ist es hier so heiß?' }).click();
  await expect(story).toContainText('über 400 Grad');
  await page.getByTestId('dlg-choice').filter({ hasText: 'Tschüss, Mira!' }).click();
  await expect(page.getByTestId('dlg-choice')).toHaveCount(0);
  // Gegenstand nehmen, er landet im Rucksack
  await page.getByTestId('hs-krater').click();
  await page.getByTestId('act-take').click();
  await expect(page.getByTestId('bag-brille')).toBeVisible();
  await page.getByTestId('act-take').click();
  await expect(story).toContainText('nichts mehr zu holen');
  // Falscher Gegenstand am falschen Ort
  await page.getByTestId('hs-stein').click();
  await page.getByTestId('act-use-brille').click();
  await expect(page.getByTestId('scene')).not.toHaveAttribute('data-solved', 'true');
  // Richtige Lösung
  await page.getByTestId('hs-terminal').click();
  await page.getByTestId('act-use-brille').click();
  await expect(page.getByTestId('scene')).toHaveAttribute('data-solved', 'true');
  await expect(page.getByTestId('feedback-ok')).toContainText(st.goal);
  await page.getByTestId('next').click();
  await expect(page.locator('main > .screen')).toHaveAttribute('data-step-type', 'scan');
  expect(errors).toEqual([]);
});
