import {test} from '@playwright/test'
test("launching",async ({page})=>
{
    await page.goto("https://demoapps.qspiders.com/ui/checkbox?scenario=1&sublist=0")
    await page.locator('#domain_a').check()
    await page.locator('#mode_a').check()
    await page.locator('#mode_e').check()
    await page.locator('#mode_g').click()
})