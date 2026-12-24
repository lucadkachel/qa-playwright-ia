import { test as base } from '@playwright/test';
import { CarrinhoPage } from '../../pages/CarrinhoPage';
import { LoginPage } from '../../pages/LoginPage';
import { ProdutosPage } from '../../pages/ProdutosPage';

type Paginas = {
  loginPage: LoginPage;
  produtosPage: ProdutosPage;
  carrinhoPage: CarrinhoPage;
};

export const test = base.extend<Paginas>({
  // O site exibe anúncios que cobrem botões; bloqueá-los deixa os testes estáveis.
  page: async ({ page }, use) => {
    await page.route(/googlesyndication|doubleclick|googleads|adservice\.google/, (rota) => rota.abort());
    await use(page);
  },
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  produtosPage: async ({ page }, use) => use(new ProdutosPage(page)),
  carrinhoPage: async ({ page }, use) => use(new CarrinhoPage(page)),
});

export { expect } from '@playwright/test';
