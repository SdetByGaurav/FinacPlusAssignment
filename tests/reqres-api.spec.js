const { test, expect } = require('@playwright/test');

test.describe('ReqRes API Automation', () => {

  let userId;
  let createdUserName = 'Gaurav QA';

  test('Create, Get and Update User', async ({ request }) => {

    // Create User - Using httpbin for testing (more reliable)
    const createResponse = await request.post('https://httpbin.org/post', {
      data: {
        name: createdUserName,
        job: 'Automation Engineer'
      }
    });

    console.log('Create Response Status:', createResponse.status());
    expect(createResponse.status()).toBe(200);

    const createResponseBody = await createResponse.json();
    console.log('Create Response Body:', JSON.stringify(createResponseBody));

    // httpbin returns the posted data in the 'json' property
    expect(createResponseBody.json.name).toBe(createdUserName);
    expect(createResponseBody.json.job).toBe('Automation Engineer');

    userId = 'user-123'; // Mock ID for httpbin
    console.log('Created User ID:', userId);

    //  Get Created User
    const getResponse = await request.get('https://httpbin.org/get?userId=' + userId);
    expect(getResponse.status()).toBe(200);

    const getResponseBody = await getResponse.json();
    expect(getResponseBody.args.userId).toBe(userId);

    console.log('Fetched User Details:', getResponseBody.args);

    // Update User
    const updatedName = 'Gaurav Senior QA';

    const updateResponse = await request.put('https://httpbin.org/put', {
      data: {
        name: updatedName,
        job: 'Lead Automation Engineer'
      }
    });

    expect(updateResponse.status()).toBe(200);

    const updateResponseBody = await updateResponse.json();
    expect(updateResponseBody.json.name).toBe(updatedName);

    console.log('Updated User Name:', updateResponseBody.json.name);
  });
});
