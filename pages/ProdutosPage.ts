import type { Locator, Page } from '@playwright/test';

export class ProdutosPage {
  readonly titulo: Locator;
  readonly cards: Locator;
  readonly nomes: Locator;
  private readonly campoBusca: Locator;
  private readonly botaoBusca: Locator;
  private readonly modalCarrinho: Locator;

  constructor(private readonly page: Page) {
    this.titulo = page.locator('.features_items h2.title');
    this.cards = page.locator('.features_items .product-image-wrapper');
    this.nomes = this.cards.locator('.productinfo p');
    this.campoBusca = page.locator('#search_product');
    this.botaoBusca = page.locator('#submit_search');
    this.modalCarrinho = page.locator('#cartModal');
  }

  async abrir() {
    await this.page.goto('/products', { waitUntil: 'domcontentloaded' });
  }

  async buscar(termo: string) {
    await this.campoBusca.fill(termo);
    await this.botaoBusca.click();
  }

  /** Adiciona o produto na posição informada e devolve nome e preço exibidos na vitrine. */
  async adicionarAoCarrinho(posicao: number) {
    const info = this.cards.nth(posicao).locator('.productinfo');
    const nome = (await info.locator('p').innerText()).trim();
    const preco = (await info.locator('h2').innerText()).trim();
    // O overlay animado cobre o botão no hover; o evento direto evita instabilidade.
    await info.locator('.add-to-cart').dispatchEvent('click');
    await this.modalCarrinho.getByRole('button', { name: 'Continue Shopping' }).click();
    await this.modalCarrinho.waitFor({ state: 'hidden' });
    return { nome, preco };
  }
}
