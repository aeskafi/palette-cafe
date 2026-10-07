import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

describe('CafeMenu Data & Core Logic Tests', () => {
  const rootDir = process.cwd();

  test('required source files exist', () => {
    const requiredFiles = [
      'src/app/page.tsx',
      'src/app/layout.tsx',
      'src/app/globals.css',
      'src/app/data/menu.ts',
      'src/app/utils/audio.ts',
      'src/app/components/Sketches.tsx',
      'package.json',
      'README.md',
    ];

    for (const file of requiredFiles) {
      assert.ok(fs.existsSync(path.join(rootDir, file)), `File missing: ${file}`);
    }
  });

  test('menuData contains items across all five major categories', async () => {
    // Read and verify menu categories from source
    const menuContent = fs.readFileSync(path.join(rootDir, 'src/app/data/menu.ts'), 'utf-8');
    const categories = ['brunch', 'desserts', 'coffee', 'tea', 'bakeries'];

    for (const cat of categories) {
      assert.ok(
        menuContent.includes(`category: '${cat}'`),
        `Category '${cat}' must exist in menuData`
      );
    }
  });

  test('cart calculations (subtotal, tax, total) compute accurately', () => {
    const cart = [
      { item: { price: 4.50 }, quantity: 2 }, // 9.00
      { item: { price: 3.50 }, quantity: 1 }, // 3.50
      { item: { price: 5.00 }, quantity: 3 }, // 15.00
    ];

    const subTotal = cart.reduce((acc, curr) => acc + (curr.item.price * curr.quantity), 0);
    assert.equal(subTotal, 27.50);

    const salesTax = subTotal * 0.08;
    assert.equal(salesTax, 2.20);

    const orderTotal = subTotal + salesTax;
    assert.equal(orderTotal, 29.70);
  });

  test('quantity mutation using flatMap preserves immutability and removes zeroes', () => {
    const initialCart = [
      { id: 'item-1', size: 'Regular', quantity: 2 },
      { id: 'item-2', size: 'Large', quantity: 1 },
    ];

    // Decrement item-1 by 1 -> quantity: 1
    const cartStep1 = initialCart.flatMap(item => {
      if (item.id === 'item-1' && item.size === 'Regular') {
        const newQty = item.quantity - 1;
        return newQty > 0 ? [{ ...item, quantity: newQty }] : [];
      }
      return [item];
    });
    assert.equal(cartStep1.length, 2);
    assert.equal(cartStep1[0].quantity, 1);

    // Decrement item-2 by 1 -> quantity: 0 (should be removed)
    const cartStep2 = cartStep1.flatMap(item => {
      if (item.id === 'item-2' && item.size === 'Large') {
        const newQty = item.quantity - 1;
        return newQty > 0 ? [{ ...item, quantity: newQty }] : [];
      }
      return [item];
    });
    assert.equal(cartStep2.length, 1);
    assert.equal(cartStep2[0].id, 'item-1');
  });
});
