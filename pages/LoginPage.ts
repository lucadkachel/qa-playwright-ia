import type { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly email: Locator;
  readonly senha: Locator;
  readonly botaoEntrar: Locator;
  readonly erroLogin: Locator;

  constructor(private readonly page: Page) {
    this.email = page.locator('[data-qa="login-email"]');
    this.senha = page.locator('[data-qa="login-password"]');
    this.botaoEntrar = page.locator('[data-qa="login-button"]');
    this.erroLogin = page.getByText('Your email or password is incorrect!');
  }

  async abrir() {
    await this.page.goto('/login', { waitUntil: 'domcontentloaded' });
  }

  async entrar(email: string, senha: string) {
    await this.email.fill(email);
    await this.senha.fill(senha);
    await this.botaoEntrar.click();
  }
}
