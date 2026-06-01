import { type Page, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { env } from '../config/env';

export class CoursesPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { name: /meus cursos/i });
  readonly courseCards = this.page.locator(
    'main a[href^="/courses/"]:not([href="/courses/new"])',
  );

  constructor(page: Page) {
    super(page);
  }

  get myCoursesUrl(): string {
    return (
      env.myCoursesUrl ??
      `${env.appBaseUrl}/my-courses?display=grid`
    );
  }

  async gotoList(): Promise<void> {
    if (!env.appBaseUrl) {
      throw new Error(
        'Defina E2E_APP_BASE_URL no .env (ex.: https://dev-autorya.ecossistemaconecta.com.br).',
      );
    }
    await this.page.goto(this.myCoursesUrl);
    await this.page.waitForLoadState('networkidle');
  }

  async expectPageLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
  }

  async expectHasAtLeastOneCourse(): Promise<void> {
    await expect(this.courseCards.first()).toBeVisible({ timeout: 15_000 });
    const count = await this.courseCards.count();
    expect(count).toBeGreaterThan(0);
  }
}
