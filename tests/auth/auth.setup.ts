import { test as setup } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { LoginPage } from '../../src/pages/login.page';
import { env, requireCredentials } from '../../src/config/env';

setup('salvar sessão autenticada', async ({ page }) => {
  const { email, password } = requireCredentials();

  const authDir = path.dirname(env.authStoragePath);
  fs.mkdirSync(authDir, { recursive: true });

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(email, password);
  await loginPage.waitForAuthenticated();

  await page.context().storageState({ path: env.authStoragePath });
});
