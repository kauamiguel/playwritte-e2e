import { test } from '../../src/fixtures';
import { env } from '../../src/config/env';

test.describe('Cursos', () => {
  test.beforeEach(({ page }) => {
    test.skip(!env.appBaseUrl, 'Defina E2E_APP_BASE_URL no .env');
  });

  test('exibe pelo menos um curso na listagem', async ({ coursesPage }) => {
    await coursesPage.gotoList();
    await coursesPage.expectPageLoaded();
    await coursesPage.expectHasAtLeastOneCourse();
  });
});
