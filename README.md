# qa-playwright-ia

Testes automatizados de tela e de API com Playwright e TypeScript, usando a loja de treino [Automation Exercise](https://automationexercise.com).

Depois dos testes, uma IA lê os resultados e as capturas de tela e escreve um relatório. Este é o trecho inicial de um, gerado a partir de uma execução real:

![Relatório com o resumo da IA, os totais da execução e a captura de tela do teste do carrinho comentada](docs/relatorio-exemplo.png)

## Como rodar

Requer Node.js 20.11 ou superior.

```bash
npm install
npx playwright install chromium
npm test            # tudo
npm run test:ui     # só tela
npm run test:api    # só API
npm run report      # abre o relatório do Playwright
```

## Relatório com IA

```bash
npm test
npm run relatorio
```

O comando lê o resultado da última execução e gera `relatorio/index.html`, com:

- resumo da execução
- conferência de cada captura de tela: o que aparece nela bate com o que o teste promete?
- causa provável e próximo passo para cada falha

Os números, status e erros vêm direto do Playwright. A IA só escreve a análise, tem acesso apenas de leitura e seus trechos aparecem identificados no relatório.

Essa etapa roda na máquina local e usa o [Claude Code](https://code.claude.com/docs/en/setup), que exige um plano pago do Claude ou uma conta de API. Para instalar no Mac ou no Linux:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Depois, abra um terminal novo e rode `claude` uma vez para entrar na conta.

## O que é testado

| Camada | Cenários |
| --- | --- |
| Tela | login inválido, busca com e sem resultado, carrinho com dois produtos |
| Acessibilidade | regras WCAG 2.1 A e AA nas páginas de login, produtos e carrinho, com axe-core |
| API | lista de produtos, método não permitido, busca com e sem parâmetro, login inexistente e sem e-mail |

### Acessibilidade

O axe-core encontrou problemas que já existem no site:

- **Botões sem nome para leitor de tela:** a lupa da busca e o envio da newsletter têm só um ícone.
- **Contraste baixo:** o texto laranja sobre fundo branco fica abaixo do mínimo da WCAG.

Eles estão registrados em `tests/ui/acessibilidade.spec.ts` como conhecidos, e o teste falha quando surge um problema novo. A lista completa de cada execução vai anexada ao relatório do Playwright. Testes automáticos cobrem só parte da acessibilidade e não substituem a avaliação manual.

## Estrutura

- `pages/`: Page Objects, com os seletores e as ações de cada tela
- `tests/ui/`: testes de tela
- `tests/api/`: testes de API
- `scripts/relatorio.mjs`: gera o relatório com IA
- `.github/workflows/`: pipeline que roda os testes e guarda as evidências

## Próximas etapas

- [ ] Relatório com IA também no pipeline
- [ ] Envio do relatório por e-mail
