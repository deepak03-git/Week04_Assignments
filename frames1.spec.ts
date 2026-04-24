

// - Interact with the Click Me button inside frame
// - Assert the text changed after clicking the button
// - Get the total count of frames present in the page
// - Interact with the Click Me button present inside the nested frames
// - Assert the text changed after clicking the button


import { test, expect } from '@playwright/test'
test('practice frames', async ({ page }) => {
    await page.goto("https://www.leafground.com/frame.xhtml")
    const allFrames = page.frames()
    const fframe = allFrames[1]
    const Interact = await fframe.locator("#Click")
    await Interact.click()
    await expect(Interact).toHaveText("Hurray! You Clicked Me.")
    console.log("Total count of frame : ", allFrames.length)
    const outrframe = page.frameLocator(`//h5[contains(text(), 'Click Me (Inside Nested frame)')]/following-sibling::iframe`)
    const inneframe = outrframe.frameLocator("#frame2")
    const but = inneframe.locator("#Click")
    await but.click()
    await expect(but).toHaveText("Hurray! You Clicked Me.")

})