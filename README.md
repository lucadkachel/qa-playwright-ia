# qa-playwright-ia

Testes automatizados de tela e de API com Playwright e TypeScript, usando a loja de treino [Automation Exercise](https://automationexercise.com).

## Como rodar

Requer Node.js 20 ou superior.

```bash
npm install
npx playwright install chromium
npm test            # tudo
npm run test:ui     # só tela
npm run test:api    # só API
npm run report      # abre o relatório com as evidências
```

## O que é testado

| Camada | Cenários |
| --- | --- |
| Tela | login inválido, busca com e sem resultado, carrinho com dois produtos |
| API | lista de produtos, método não permitido, busca com e sem parâmetro, login inexistente e sem e-mail |

## Estrutura

- `pages/`: Page Objects, com os seletores e as ações de cada tela
- `tests/ui/`: testes de tela
- `tests/api/`: testes de API
- `.github/workflows/`: pipeline que roda os testes e guarda as evidências

## Próximas etapas

- [ ] Relatório gerado por IA a partir de `test-results/results.json` e das capturas de tela
- [ ] Envio do relatório por e-mail
