import test from "@playwright/test";

test('css locator', async({page}) => {

    await page.goto('https://leaftaps.com/opentaps/control/main')

    await page.locator('input').first().fill('democsr')

    await page.locator('input').nth(1).fill('crmsfa')

    await page.locator('.decorativeSubmit').click()

     await page.waitForLoadState('domcontentloaded')
      let pageTitle =  await page.title()
        console.log(pageTitle);

})