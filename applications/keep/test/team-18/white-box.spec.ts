import { test, expect } from '@playwright/test';
import { randomBytes } from 'node:crypto';
const runId = randomBytes(6).toString('hex');

const button = (scope, name) => scope.getByRole('button', { name, exact: true });
const note = (page, name) => page.getByRole('region', { name, exact: true });
async function create(page, title, content) {
  await button(page, 'Take a note').click();
  const dialog = page.getByRole('dialog', { name: 'Note editor', exact: true });
  await dialog.getByRole('textbox', { name: 'Title', exact: true }).fill(title);
  await dialog.getByRole('textbox', { name: 'Content', exact: true }).fill(content);
  await button(dialog, 'Close').click();
  await expect(note(page, title)).toBeVisible();
}
async function evidence(page, info, name, data) {
  await info.attach(name, { body: JSON.stringify(data, null, 2), contentType: 'application/json' });
  await info.attach('screen', { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' });
}

// REQ-4.1 + REQ-2.2. app.js:285-296, case-insensitive match branch.
test('WB-01: Search must preserve the original title casing', async ({ page }, info) => {
  await page.goto('/');
  const title = `Study schedule [${runId}-w${info.workerIndex}-01]`;
  await create(page, title, 'Math on Monday');
  await page.getByRole('searchbox', { name: 'Search', exact: true }).fill('st');
  const open = button(note(page, title), `Open ${title}`);
  const actual = await open.textContent();
  await evidence(page, info, 'title-casing', { expected: title, actual });
  await expect(open).toHaveText(title);
});

// REQ-5.1: stale card palette causes a settings checkbox click to rebuild the dialog.
test('WB-02: Save must retain a setting changed after opening a note palette', async ({ page }, info) => {
  await page.goto('/');
  const title = `Garden tasks existing [${runId}-w${info.workerIndex}-02]`;
  await create(page, title, 'Water the herbs');
  await button(note(page, title), `Background color ${title}`).click();
  await button(page, 'Settings menu').click();
  await page.getByRole('menuitem', { name: 'Settings', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Settings', exact: true });
  const option = dialog.getByRole('checkbox', { name: 'Add new items to the bottom', exact: true });
  const expected = !(await option.isChecked());
  await option.click();
  const immediatelyAfterClick = await option.isChecked();
  await button(dialog, 'Save').click();
  await page.reload();
  await button(page, 'Settings menu').click();
  await page.getByRole('menuitem', { name: 'Settings', exact: true }).click();
  await evidence(page, info, 'settings-toggle', { expected, immediatelyAfterClick, actual: await option.isChecked() });
  await expect(option).toBeChecked({ checked: expected });
});

// REQ-2.2: opening the editor leaves settingsMenuOpen true; clicking Content replaces its focused node.
test('WB-03: Creating a note after opening Settings menu must retain typed content', async ({ page }, info) => {
  await page.goto('/');
  await button(page, 'Settings menu').click();
  await button(page, 'Take a note').click();
  const dialog = page.getByRole('dialog', { name: 'Note editor', exact: true });
  const title = `New note [${runId}-w${info.workerIndex}-03]`;
  // openEditor focuses Title. Real keyboard entry, no fill() focus repair.
  await page.keyboard.type(title);
  await dialog.getByRole('textbox', { name: 'Content', exact: true }).click();
  await page.keyboard.type('First line');
  await page.keyboard.press('Enter');
  await page.keyboard.type('Second line');
  const contentBeforeClose = await dialog.getByRole('textbox', { name: 'Content', exact: true }).inputValue();
  await button(dialog, 'Close').click();
  await evidence(page, info, 'create-content', { expected: 'First line\nSecond line', contentBeforeClose,
    actual: await note(page, title).locator('.note-content').textContent() });
  await expect(note(page, title).locator('.note-content')).toHaveText('First line\nSecond line');
});
