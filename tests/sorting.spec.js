import { test, expect } from '@playwright/test';
import { login } from './helpers';

test('ordenar produtos por preço menor para maior e maior para menor', async ({ page }) => {
    await login(page);

    const productSort = page.locator('[data-test="product-sort-container"]');
    const productPrices = page.locator('[data-test="inventory-item-price"]');

    await productSort.selectOption('lohi');

    const pricesLowToHigh = await productPrices.allTextContents();
    const numbersLowToHigh = pricesLowToHigh.map(price => Number(price.replace('$', '')));

    const sortedLowToHigh = [...numbersLowToHigh].sort((a, b) => a - b);

    expect(numbersLowToHigh).toEqual(sortedLowToHigh);

    await productSort.selectOption('hilo');

    const pricesHighToLow = await productPrices.allTextContents();
    const numbersHighToLow = pricesHighToLow.map(price => Number(price.replace('$', '')));

    const sortedHighToLow = [...numbersHighToLow].sort((a, b) => b - a);

    expect(numbersHighToLow).toEqual(sortedHighToLow);
});

test('ordenar produtos de A a Z e de Z a A', async ({ page }) => {
    await login(page);

    const productSort = page.locator('[data-test="product-sort-container"]');
    const productNames = page.locator('[data-test="inventory-item-name"]');

    await productSort.selectOption('az');

    const namesAZ = await productNames.allTextContents();
    const sortedAZ = [...namesAZ].sort();

    expect(namesAZ).toEqual(sortedAZ);

    await productSort.selectOption('za');

    const namesZA = await productNames.allTextContents();
    const sortedZA = [...namesZA].sort().reverse();

    expect(namesZA).toEqual(sortedZA);
});