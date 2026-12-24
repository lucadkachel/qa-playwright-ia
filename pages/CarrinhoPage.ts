import type { Locator, Page } from '@playwright/test';

export class CarrinhoPage {
  readonly linhas: Locator;

  constructor(private readonly page: Page) {
    this.linhas = page.locator('#cart_info_table tbody tr');
  }

  async abrir() {
    await this.page.goto('/view_cart', { waitUntil: 'domcontentloaded' });
  }

  linha(nomeProduto: string) {
    const linha = this.linhas.filter({
      has: this.page.getByRole('link', { name: nomeProduto, exact: true }),
    });
    return {
      preco: linha.locator('.cart_price'),
      quantidade: linha.locator('.cart_quantity'),
      total: linha.locator('.cart_total'),
    };
  }
}
