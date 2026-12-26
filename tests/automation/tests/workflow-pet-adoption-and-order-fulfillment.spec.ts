import { test, expect } from '@playwright/test';

test.describe('[Workflow] Pet Adoption and Order Fulfillment', () => {
  test('[Workflow] Pet Adoption and Order Fulfillment', async ({ page }) => {
    // Step 0: Navigate to target application
    await page.goto(process.env.BASE_URL || '/');

    // Step 1: Create Adoptable Pet
    const rawPath = '/pet';
    const targetUrl = `${baseUrl}${interpolate(rawPath)}`;

    const res1 = await request.post(targetUrl, {
    headers: {
    "Content-Type": "application/json"
    },
    data: resolvePayload("{\n  \"id\": 40001,\n  \"name\": \"Adoptable Parrot\",\n  \"tags\": [\n    {\n      \"id\": 40,\n      \"name\": \"talkative\"\n    }\n  ],\n  \"status\": \"available\",\n  \"category\": {\n    \"id\": 5,\n    \"name\": \"Birds\"\n  },\n  \"photoUrls\": [\n    \"https://example.com/parrot.jpg\"\n  ]\n}"),
    });

    expect(res1.status(), `Expected status 200 on Step 1`).toBe(200);

    const resData1 = await res1.json().catch(() => ({}));

    expect(getNestedValue(resData1, 'status')).toEqual("available");
    runtimeVars['petId'] = getNestedValue(resData1, 'id');

    // Step 2: Place Order for Pet
    const rawPath_2 = '/store/order';
    const targetUrl_2 = `${baseUrl}${interpolate(rawPath_2)}`;

    const res2 = await request.post(targetUrl_2, {
    headers: {
    "Content-Type": "application/json"
    },
    data: resolvePayload(interpolate("{\n  \"id\": 40002,\n  \"petId\": \"{{petId}}\",\n  \"status\": \"placed\",\n  \"complete\": false,\n  \"quantity\": 1,\n  \"shipDate\": \"2023-11-01T12:00:00.000Z\"\n}")),
    });

    expect(res2.status(), `Expected status 200 on Step 2`).toBe(200);

    const resData2 = await res2.json().catch(() => ({}));

    expect(getNestedValue(resData2, 'petId')).toEqual(interpolate((process.env.PETID || '')));
    expect(getNestedValue(resData2, 'status')).toEqual("placed");
    runtimeVars['orderId'] = getNestedValue(resData2, 'id');

    // Step 3: Retrieve Order Details
    const rawPath_3 = '/store/order/{{orderId}}';
    const targetUrl_3 = `${baseUrl}${interpolate(rawPath_3)}`;

    const res3 = await request.get(targetUrl_3, {
    headers: {},
    });

    expect(res3.status(), `Expected status 200 on Step 3`).toBe(200);

    const resData3 = await res3.json().catch(() => ({}));

    expect(getNestedValue(resData3, 'id')).toEqual(interpolate((process.env.ORDERID || '')));
    expect(getNestedValue(resData3, 'petId')).toEqual(interpolate((process.env.PETID || '')));
    expect(getNestedValue(resData3, 'status')).toEqual("placed");

    // Step 4: Check Store Inventory
    const rawPath_4 = '/store/inventory';
    const targetUrl_4 = `${baseUrl}${interpolate(rawPath_4)}`;

    const res4 = await request.get(targetUrl_4, {
    headers: {},
    });

    expect(res4.status(), `Expected status 200 on Step 4`).toBe(200);

    const resData4 = await res4.json().catch(() => ({}));

    expect(getNestedValue(resData4, 'available')).toBeDefined();
    expect(getNestedValue(resData4, 'pending')).toBeDefined();

    // Step 5: Delete Order
    const rawPath_5 = '/store/order/{{orderId}}';
    const targetUrl_5 = `${baseUrl}${interpolate(rawPath_5)}`;

    const res5 = await request.delete(targetUrl_5, {
    headers: {},
    });

    expect(res5.status(), `Expected status 200 on Step 5`).toBe(200);

    const resData5 = await res5.json().catch(() => ({}));

    // Step 6: Verify Order Deletion
    const rawPath_6 = '/store/order/{{orderId}}';
    const targetUrl_6 = `${baseUrl}${interpolate(rawPath_6)}`;

    const res6 = await request.get(targetUrl_6, {
    headers: {},
    });

    expect(res6.status(), `Expected status 404 on Step 6`).toBe(404);

    const resData6 = await res6.json().catch(() => ({}));

    // Step 7: Delete Pet
    const rawPath_7 = '/pet/{{petId}}';
    const targetUrl_7 = `${baseUrl}${interpolate(rawPath_7)}`;

    const res7 = await request.delete(targetUrl_7, {
    headers: {},
    });

    expect(res7.status(), `Expected status 200 on Step 7`).toBe(200);

    const resData7 = await res7.json().catch(() => ({}));
  });
});
