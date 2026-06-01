import { test, expect } from '../../src/fixtures';
import { env } from '../../src/config/env';

test.describe('Pastas', () => {
  test.beforeEach(({ page }) => {
    test.skip(!env.appBaseUrl, 'Defina E2E_APP_BASE_URL no .env');
  });

  test('cria pasta com nome incremental Mirai, Mirai 1, Mirai 2…', async ({
    foldersPage,
  }) => {
    await foldersPage.gotoMyCourses();

    const folderName = await foldersPage.createNextMiraiFolder();

    expect(folderName).toMatch(
      new RegExp(`^${env.folderBaseName}( \\d+)?$`),
    );

    const folderNames = await foldersPage.getFolderNames();
    expect(folderNames).toContain(folderName);
  });
});
