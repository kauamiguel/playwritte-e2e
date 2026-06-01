import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(
      `Variável de ambiente obrigatória ausente: ${name}. Copie .env.example para .env e preencha os valores.`,
    );
  }
  return value;
}

function optionalEnv(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value || undefined;
}

export const env = {
  loginUrl:
    optionalEnv('E2E_LOGIN_URL') ??
    'https://dev-login.ecossistemaconecta.com.br/login',
  userEmail: optionalEnv('E2E_USER_EMAIL'),
  userPassword: optionalEnv('E2E_USER_PASSWORD'),
  appBaseUrl: optionalEnv('E2E_APP_BASE_URL'),
  myCoursesUrl: optionalEnv('E2E_MY_COURSES_URL'),
  folderBaseName: optionalEnv('E2E_FOLDER_BASE_NAME') ?? 'Mirai',
  authStoragePath: path.resolve(__dirname, '../../.auth/user.json'),
};

export function requireCredentials(): { email: string; password: string } {
  return {
    email: requireEnv('E2E_USER_EMAIL'),
    password: requireEnv('E2E_USER_PASSWORD'),
  };
}

export function hasCredentials(): boolean {
  return Boolean(env.userEmail && env.userPassword);
}
