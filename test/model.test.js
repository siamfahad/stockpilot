import test from 'node:test';
import assert from 'node:assert/strict';
import {demoItems,status,totals,validateItem,csv} from '../model.js';
test('stock statuses and seeded SKU count',()=>{assert.equal(status({quantity:0,minimum:1}),'Out of stock');assert.equal(status({quantity:4,minimum:4}),'Low stock');assert.equal(status({quantity:5,minimum:4}),'In stock');assert.equal(totals(demoItems).skus,12);assert.equal(totals(demoItems).alerts,3);});
test('valid data and duplicate SKU protection',()=>{assert.ok(demoItems.every(i=>!validateItem(i)));assert.ok(validateItem(demoItems[0],demoItems));assert.equal(validateItem(demoItems[0],demoItems,demoItems[0].id),'');assert.ok(validateItem({...demoItems[0],quantity:-1}));});
test('CSV spreadsheet injection protection',()=>{assert.match(csv([{...demoItems[0],name:'=HYPERLINK("bad")'}]),/"'=HYPERLINK/);assert.match(csv(demoItems),/SKU/);});
