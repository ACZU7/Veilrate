import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';
const html = readFileSync(new URL('./deposit.html', import.meta.url), 'utf8');
const implementation = html.split('<script id="math">')[1].split('</script>')[0];
const quote = runInNewContext(implementation + '\nquote');
test('£450 second photographer splits across deposit and balance', () => {
  const a = quote(2200,25), b = quote(2650,25);
  assert.equal(b.deposit,66250);
  assert.equal(b.deposit - a.deposit,11250);
  assert.equal(b.balance - a.balance,33750);
});
test('all whole deposit percentages conserve the estimate in pence', () => {
  for (let pct=0; pct<=100; pct++) {
    for (const pounds of [1, 1201, 2200, 2650, 19999998]) {
      const {total,deposit,balance} = quote(pounds,pct);
      assert.equal(total,pounds*100);
      assert.equal(deposit, Math.round(total*pct/100));
      assert.equal(deposit+balance,total);
    }
  }
});
