import { type Page, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { env } from '../config/env';
import { nextIncrementalName } from '../utils/incremental-name';

const NAV_BUTTONS_IGNORED = /^pastas$|^criar pasta$/i;

export class FoldersPage extends BasePage {
  readonly navigation = this.page.getByRole('navigation');
  readonly createFolderButton = this.navigation.getByRole('button', {
    name: /criar pasta/i,
  });
  readonly createDialog = this.page.locator(
    '[role="dialog"][data-headlessui-state="open"]',
  );
  readonly folderNameInput = this.createDialog.getByRole('textbox', {
    name: /nome/i,
  });
  readonly confirmCreateButton = this.createDialog.getByRole('button', {
    name: /^criar$/i,
  });
  readonly cancelButton = this.createDialog.getByRole('button', {
    name: /cancelar/i,
  });

  constructor(page: Page) {
    super(page);
  }

  async gotoMyCourses(): Promise<void> {
    if (!env.appBaseUrl) {
      throw new Error('Defina E2E_APP_BASE_URL no .env.');
    }
    const url =
      env.myCoursesUrl ??
      `${env.appBaseUrl}/my-courses?display=grid`;
    await this.page.goto(url);
    await this.page.waitForLoadState('networkidle');
  }

  async getFolderNames(): Promise<string[]> {
    const buttons = this.navigation.getByRole('button');
    const count = await buttons.count();
    const names: string[] = [];

    for (let i = 0; i < count; i++) {
      const name = (await buttons.nth(i).innerText()).trim();
      if (name && !NAV_BUTTONS_IGNORED.test(name)) {
        names.push(name);
      }
    }

    return names;
  }

  async resolveNextFolderNameFromUi(baseName: string): Promise<string> {
    const existing = await this.getFolderNames();
    return nextIncrementalName(baseName, existing);
  }

  async openCreateDialog(): Promise<void> {
    await this.createFolderButton.click();
    await expect(this.folderNameInput).toBeVisible({ timeout: 15_000 });
  }

  async createFolder(name: string): Promise<void> {
    await this.openCreateDialog();
    await this.folderNameInput.fill(name);
    await expect(this.confirmCreateButton).toBeEnabled();
    await this.confirmCreateButton.click();
    await expect(this.folderNameInput).toBeHidden({ timeout: 15_000 });
    await expect(
      this.navigation.getByRole('button', { name, exact: true }),
    ).toBeVisible({ timeout: 15_000 });
  }

  async createNextMiraiFolder(
    baseName = env.folderBaseName ?? 'Mirai',
  ): Promise<string> {
    const name = await this.resolveNextFolderNameFromUi(baseName);
    await this.createFolder(name);
    return name;
  }
}
