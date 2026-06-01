import { type Page, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { env } from '../config/env';

export class LoginPage extends BasePage {
  readonly emailInput = this.page.getByRole('textbox', { name: /e-?mail/i });
  readonly passwordInput = this.page.getByRole('textbox', {
    name: /senha|password/i,
  });
  readonly loginButton = this.page.getByRole('button', {
    name: /entrar|login/i,
  });
  readonly forgotPasswordLink = this.page.getByRole('link', {
    name: /esqueceu|forgot/i,
  });
  readonly registerLink = this.page.getByRole('link', {
    name: /conta gratuita|free account/i,
  });

  constructor(page: Page) {
    super(page);
  }

  async goto(): Promise<void> {
    await this.page.goto(env.loginUrl);
    await this.waitForPageReady();
  }

  async expectFormVisible(): Promise<void> {
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async fillCredentials(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  async submit(): Promise<void> {
    await expect(this.loginButton).toBeEnabled({ timeout: 10_000 });
    await this.loginButton.click();
  }

  async login(email: string, password: string): Promise<void> {
    await this.fillCredentials(email, password);
    await this.submit();
  }

  /** Aguarda sair da rota de login após autenticação bem-sucedida. */
  async waitForAuthenticated(timeout = 60_000): Promise<void> {
    await this.page.waitForURL(
      (url) => !url.pathname.includes('/login'),
      { timeout },
    );
  }
}
