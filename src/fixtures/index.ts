import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { CoursesPage } from '../pages/courses.page';
import { FoldersPage } from '../pages/folders.page';

type AppFixtures = {
  loginPage: LoginPage;
  coursesPage: CoursesPage;
  foldersPage: FoldersPage;
};

export const test = base.extend<AppFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  coursesPage: async ({ page }, use) => {
    await use(new CoursesPage(page));
  },
  foldersPage: async ({ page }, use) => {
    await use(new FoldersPage(page));
  },
});

export { expect } from '@playwright/test';
