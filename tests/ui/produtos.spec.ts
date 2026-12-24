import { expect, test } from './fixtures';

test('busca exibe produtos relacionados ao termo', async ({ produtosPage }) => {
  await produtosPage.abrir();
  await produtosPage.buscar('jeans');

  await expect(produtosPage.titulo).toHaveText(/searched products/i);
  await expect(produtosPage.nomes.filter({ hasText: /jeans/i })).not.toHaveCount(0);
});

test('busca sem resultado não exibe produtos', async ({ produtosPage }) => {
  await produtosPage.abrir();
  await produtosPage.buscar('produto-que-nao-existe-xyz');

  await expect(produtosPage.titulo).toHaveText(/searched products/i);
  await expect(produtosPage.cards).toHaveCount(0);
});
