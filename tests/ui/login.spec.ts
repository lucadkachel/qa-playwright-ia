import { expect, test } from './fixtures';

test('login com credenciais inválidas exibe mensagem de erro', async ({ loginPage, page }) => {
  await loginPage.abrir();
  await loginPage.entrar(`inexistente-${Date.now()}@example.com`, 'senha-errada');

  await expect(loginPage.erroLogin).toBeVisible();
  await expect(page).toHaveURL(/\/login/);
});
