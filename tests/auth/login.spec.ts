import { test, expect } from '../../src/fixtures';
import { hasCredentials, requireCredentials } from '../../src/config/env';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('exibe formulário de login', async ({ loginPage }) => {
    await loginPage.expectFormVisible();
    await expect(loginPage.forgotPasswordLink).toBeVisible();
    await expect(loginPage.registerLink).toBeVisible();
  });

  test('habilita botão Login após preencher e-mail e senha', async ({
    loginPage,
  }) => {
    await loginPage.fillCredentials('teste@exemplo.com', 'senha-teste');
    await expect(loginPage.loginButton).toBeEnabled();
  });

  test('login com credenciais válidas redireciona fora de /login', async ({
    loginPage,
    page,
  }) => {
    test.skip(!hasCredentials(), 'Defina E2E_USER_EMAIL e E2E_USER_PASSWORD no .env');

    const { email, password } = requireCredentials();
    await loginPage.login(email, password);
    await loginPage.waitForAuthenticated();

    expect(page.url()).not.toContain('/login');
  });
});
