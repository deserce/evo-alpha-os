import test from 'node:test';
import assert from 'node:assert/strict';
import { chanlunLabLink } from '../src/lib/chanlunLabLink.ts';
const lab = 'https://example.chatgpt.site';
test('only stock code is sent to the configured lab', () => {
  assert.equal(chanlunLabLink(lab, '600519', true), 'https://example.chatgpt.site/?symbol=600519');
  assert.equal(chanlunLabLink(lab, '000001', true), 'https://example.chatgpt.site/?symbol=000001');
});
test('link is disabled for ordinary accounts or missing configuration', () => {
  assert.equal(chanlunLabLink(lab, '600519', false), null);
  assert.equal(chanlunLabLink(undefined, '600519', true), null);
});
test('strict symbol and origin validation rejects injected parameters and unsafe links', () => {
  for (const s of ['600519&account=1','600519.SH','abc','600519?x=1']) assert.equal(chanlunLabLink(lab, s, true), null);
  for (const url of ['http://example.chatgpt.site','https://example.chatgpt.site.evil.invalid','javascript:alert(1)','https://user:pw@example.chatgpt.site','https://example.chatgpt.site/?secret=x','https://example.chatgpt.site/#x','https://example.chatgpt.site:444','https://example.chatgpt.site/custom']) assert.equal(chanlunLabLink(url,'600519',true),null);
});
