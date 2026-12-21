const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
new vm.Script(script);
const context = vm.createContext({ document: { getElementById: () => ({}) } });
vm.runInContext(script.slice(0, script.indexOf('let tickets;')), context);
const check = expression => vm.runInContext(expression, context);

assert.equal(check("score('Fallen wire near the road').category"), 'Safety hazard');
assert.equal(check("score('ବିଦ୍ୟୁତ ନାହିଁ').category"), 'Outage');
assert.equal(check("score('Please help').category"), 'Other');
assert.equal(check("similarity(words('one two'), words('one two'))"), 1);
assert.equal(check(`(() => {
  const first = create('Power cut since morning', 'Web', 'North');
  const second = create(first.text, 'App', 'North');
  addDuplicate(second, [first]);
  return second.duplicateOf === first.id && second.status === 'review';
})()`), true);
assert.equal(check(`(() => {
  const first = create('Power cut since morning', 'Web', 'North');
  const second = create(first.text, 'App', 'South');
  addDuplicate(second, [first]);
  return second.duplicateOf === null;
})()`), true);
console.log('Workbench checks passed.');