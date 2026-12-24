import { expect, test } from '@playwright/test';

test('POST verifyLogin com usuário inexistente devolve 404', async ({ request }) => {
  const resposta = await request.post('/api/verifyLogin', {
    form: { email: `inexistente-${Date.now()}@example.com`, password: 'senha-errada' },
  });
  expect(await resposta.json()).toMatchObject({ responseCode: 404, message: 'User not found!' });
});

test('POST verifyLogin sem e-mail devolve 400', async ({ request }) => {
  const resposta = await request.post('/api/verifyLogin', { form: { password: 'qualquer' } });
  expect(await resposta.json()).toMatchObject({
    responseCode: 400,
    message: 'Bad request, email or password parameter is missing in POST request.',
  });
});
