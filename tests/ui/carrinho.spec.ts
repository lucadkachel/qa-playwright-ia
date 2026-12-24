import { expect, test } from './fixtures';

test('carrinho mantém nome, preço, quantidade e total dos produtos', async ({ produtosPage, carrinhoPage }) => {
  await produtosPage.abrir();
  const produtos = [await produtosPage.adicionarAoCarrinho(0), await produtosPage.adicionarAoCarrinho(1)];

  await carrinhoPage.abrir();

  await expect(carrinhoPage.linhas).toHaveCount(produtos.length);
  for (const { nome, preco } of produtos) {
    const linha = carrinhoPage.linha(nome);
    await expect(linha.preco).toHaveText(preco);
    await expect(linha.quantidade).toHaveText('1');
    await expect(linha.total).toHaveText(preco);
  }
});
