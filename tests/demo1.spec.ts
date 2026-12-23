import {test} from '@playwright/test'
test('demo launching',async({page})=>
{
    await page.goto("https://demoapps.qspiders.com/ui/radio?sublist=0")
    await page.locator('[value="Upi"]').check()
    await page.locator('[value="credit"]').check()
    await page.locator('[value="home"]').check()
    await page.locator('#btn').click()
})