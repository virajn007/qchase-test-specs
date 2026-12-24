// Synced from QChase Automation Studio (Script ID: 9c6d3e65-65b8-4bf2-a3db-e3b08fc522ba)
import { test, expect } from '@playwright/test';

test('API_test_1', async ({ page }) => {
  // --- Pre-Execution Setup & Element Declarations ---
  const state = {};
  let authToken;
  let userId;
  let userEmail;
  const userSearchInput = page.locator('#user-search-input');
  const searchButton = page.getByRole('button', { name: 'Search' });
  const bearerTokenInput = page.locator('#bearer-token-input');
  const userIdBadge = page.locator('#user-id-badge');

  // Step 1: Send POST request to 'https://reqres.in/api/login' with body { "email": "eve.holt@reqres.in", "password": "cityslicka" }
  const response_step_1 = await page.request.post('https://reqres.in/api/login', { data: { email: 'eve.holt@reqres.in', password: 'cityslicka' } });
  await expect(response_step_1.ok()).toBeTruthy();
  const responseBody_step_1 = await response_step_1.json();
  state.lastApiResponse = responseBody_step_1;
  state.responseBody_step_1 = responseBody_step_1;
  state.response_step_1 = response_step_1;

  // Step 2: Extract 'token' from response into variable 'authToken'
  const responseData_step_2 = state.responseBody_step_1 || state.lastApiResponse || {};
  authToken = String(responseData_step_2?.token || '');
  state.authToken = authToken;
  expect(authToken).toBeTruthy();

  // Step 3: Verify response status is 200
  await expect((state.response_step_1 || response_step_1).status()).toBe(200);

  // Step 4: Send GET request to 'https://reqres.in/api/users/2'
  const response_step_4 = await page.request.get('https://reqres.in/api/users/2');
  await expect(response_step_4.ok()).toBeTruthy();
  const responseBody_step_4 = await response_step_4.json();
  state.lastApiResponse = responseBody_step_4;
  state.responseBody_step_4 = responseBody_step_4;
  state.response_step_4 = response_step_4;

  // Step 5: Extract 'data.id' from response into variable 'userId'
  const responseData_step_5 = state.responseBody_step_4 || state.lastApiResponse || {};
  userId = String(responseData_step_5?.data?.id || '');
  state.userId = userId;
  expect(userId).toBeTruthy();

  // Step 6: Extract 'data.email' from response into variable 'userEmail'
  const responseData_step_6 = state.responseBody_step_4 || state.lastApiResponse || {};
  userEmail = String(responseData_step_6?.data?.email || '');
  state.userEmail = userEmail;
  expect(userEmail).toBeTruthy();

  // Step 7: Verify response status is 200
  await expect((state.response_step_4 || response_step_4).status()).toBe(200);

  // Step 8: Send GET request to 'https://reqres.in/api/users?page=1'
  const response_step_8 = await page.request.get('https://reqres.in/api/users?page=1');
  await expect(response_step_8.ok()).toBeTruthy();
  const responseBody_step_8 = await response_step_8.json();
  state.lastApiResponse = responseBody_step_8;
  state.responseBody_step_8 = responseBody_step_8;
  state.response_step_8 = response_step_8;

  // Step 9: Verify that the response status is 200
  await expect((state.response_step_8 || response_step_8).status()).toBe(200);
});
