'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {publicLink, botLink, shareLink} = require('./links.js');
for (const s of ['@Sample_Channel','sample_channel','HTTPS://t.me/Sample_Channel/','telegram.me/sample_channel']) {
  test('Normalize '+s, () => assert.equal(publicLink(s).link,'https://t.me/sample_channel'));
}
test('Post ID', () => assert.deepEqual(publicLink('t.me/ExampleFeed/42'), {
  user:'examplefeed',post:'42',link:'https://t.me/examplefeed/42'
}));
for (const bad of ['@abc','@5abcd','_abcd','bad name','@abcde_', 'a'.repeat(33),'t.me/abcde/0','t.me/abcde/2147483648',
  'https://t.me/+sample','t.me/joinchat/sample','http://t.me/sample','https://t.me@localhost/name',
  'https://t.me.evil.example/sample','t.me/share/url','t.me/proxy','t.me/sample?start=x','https://t.me/sample#draft',
  't.me/sample/%32','t.me/sample/../../other','t.me/sample/42/123','@vídụ1','<script>']) {
  test('Reject unsupported public input '+bad, () => assert.throws(() => publicLink(bad),RangeError));
}
test('Bot label is case sensitive', () => assert.equal(botLink('@ExampleBot','Ab-_12'),'https://t.me/examplebot?start=Ab-_12'));
test('64 characters accepted', () => assert.ok(botLink('sample_bot','X'.repeat(64))));
for (const [name,token] of [['normal','abc'],['examplebot/5','123'],['testbot',''],['testbot','&x=1'],['examplebot','a'.repeat(65)]]) {
  test('Invalid bot '+name+' '+token.length, () => assert.throws(() => botLink(name,token),RangeError));
}
test('Round trip UTF-8 and nested parameters', () => {
  const page = 'https://example.org/vi?a=1&b=2#ok';
  const msg = 'Tiếng Việt & + %?';
  const outer = new URL(shareLink(page,msg));
  assert.equal(outer.origin+outer.pathname,'https://t.me/share/url');
  assert.equal(outer.searchParams.get('text'),msg);
  assert.equal(outer.searchParams.get('url'),page);
  assert.equal(outer.searchParams.size,2);
});
test('Campaign tags belong to the page, not the outer URL', () => {
  const outer = new URL(shareLink('https://example.org/a?x=2#b','','launch'));
  assert.equal(outer.searchParams.size,1);
  assert.equal(outer.searchParams.get('url'),'https://example.org/a?x=2&utm_source=telegram&utm_medium=social&utm_campaign=launch#b');
});
for (const args of [['https://example.org/?UTM_Source=x','','test'],['https://example.org','','with space'],['http://example.org'],
  ['https://user@localhost'],['https://127.0.0.1'],['file:///sample'],['javascript:void(0)'],['https://localhost'],['https://example.org','x'.repeat(201)]]) {
  test('Unsupported share '+args[0]+' '+(args[2] || ''), () => assert.throws(() => shareLink(...args),RangeError));
}
test('Missing bot token', () => assert.throws(() => botLink('sample_bot'), RangeError));
