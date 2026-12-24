import { expect, test } from '@playwright/test';

// Esta API informa o resultado em `responseCode`, no corpo da resposta.
// Por isso os testes validam o corpo, e não só o status HTTP.

test('GET productsList devolve a lista de produtos', async ({ request }) => {
  const resposta = await request.get('/api/productsList');
  expect(resposta.ok()).toBeTruthy();

  const corpo = await resposta.json();
  expect(corpo.responseCode).toBe(200);
  expect(corpo.products.length).toBeGreaterThan(0);
  expect(corpo.products[0]).toMatchObject({
    id: expect.any(Number),
    name: expect.any(String),
    price: expect.any(String),
  });
});

test('POST productsList é recusado', async ({ request }) => {
  const corpo = await (await request.post('/api/productsList')).json();
  expect(corpo).toMatchObject({
    responseCode: 405,
    message: 'This request method is not supported.',
  });
});

test('POST searchProduct devolve produtos para o termo', async ({ request }) => {
  const resposta = await request.post('/api/searchProduct', { form: { search_product: 'jeans' } });
  const corpo = await resposta.json();
  expect(corpo.responseCode).toBe(200);
  expect(corpo.products.length).toBeGreaterThan(0);
});

test('POST searchProduct sem parâmetro devolve erro 400', async ({ request }) => {
  const corpo = await (await request.post('/api/searchProduct')).json();
  expect(corpo).toMatchObject({
    responseCode: 400,
    message: 'Bad request, search_product parameter is missing in POST request.',
  });
});
