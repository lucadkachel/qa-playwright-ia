import AxeBuilder from '@axe-core/playwright';
import type { Page, TestInfo } from '@playwright/test';
import { expect, test } from './fixtures';

const WCAG_A_E_AA = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

// Problemas que o site já tem hoje. O teste falha só quando surge um problema novo.
// Um item pode ser uma regra inteira ou uma regra em um elemento específico.
const CONTRASTE_BAIXO = 'color-contrast'; // laranja da marca sobre fundo branco
const NEWSLETTER_SEM_NOME = 'button-name: #subscribe'; // botão só com ícone, no rodapé
const LUPA_SEM_NOME = 'button-name: #submit_search'; // botão só com ícone, na busca

async function buscarProblemasNovos(page: Page, testInfo: TestInfo, conhecidos: string[]) {
  const { violations } = await new AxeBuilder({ page }).withTags(WCAG_A_E_AA).analyze();

  await testInfo.attach('acessibilidade-axe.json', {
    body: JSON.stringify(violations, null, 2),
    contentType: 'application/json',
  });

  return violations
    .filter(({ id }) => !conhecidos.includes(id))
    .flatMap(({ id, nodes }) => nodes.map(({ target }) => `${id}: ${target.join(' ')}`))
    .filter((problema) => !conhecidos.includes(problema));
}

test('página de login não tem problemas novos de acessibilidade', async ({ loginPage, page }, testInfo) => {
  await loginPage.abrir();

  const novos = await buscarProblemasNovos(page, testInfo, [CONTRASTE_BAIXO, NEWSLETTER_SEM_NOME]);
  expect(novos).toEqual([]);
});

test('página de produtos não tem problemas novos de acessibilidade', async ({ produtosPage, page }, testInfo) => {
  await produtosPage.abrir();

  const novos = await buscarProblemasNovos(page, testInfo, [CONTRASTE_BAIXO, NEWSLETTER_SEM_NOME, LUPA_SEM_NOME]);
  expect(novos).toEqual([]);
});

test('carrinho com produto não tem problemas novos de acessibilidade', async ({
  produtosPage,
  carrinhoPage,
  page,
}, testInfo) => {
  await produtosPage.abrir();
  await produtosPage.adicionarAoCarrinho(0);
  await carrinhoPage.abrir();
  await expect(carrinhoPage.linhas).toHaveCount(1);

  const novos = await buscarProblemasNovos(page, testInfo, [CONTRASTE_BAIXO, NEWSLETTER_SEM_NOME]);
  expect(novos).toEqual([]);
});
