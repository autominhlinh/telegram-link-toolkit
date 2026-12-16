// Browser and Node share the same narrow, offline grammar.
const TelegramLinks = (() => {
  'use strict';
  function fail(code) { throw new RangeError(code); }
  function publicLink(raw) {
    const s = raw.trim();
    const m = /^(?:@|(?:https:\/\/)?(?:t\.me|telegram\.me)\/)?([a-z][a-z0-9_]{3,30}[a-z0-9])(?:\/([1-9]\d{0,9}))?\/?$/i.exec(s);
    if (!m || /^(?:share|login|joinchat|proxy|socks|addstickers|addemoji|addlist|setlanguage|confirmphone|invoice|boost|giftcode|contact|resolve|privatepost|channel|msg_url|bg|addtheme|passport|voicechat|livestream|addcontact|folder|oauth)$/i.test(m[1])) fail('name');
    if (m[2] && Number(m[2]) > 2147483647) fail('post');
    const user = m[1].toLowerCase();
    return {user, post: m[2] || '', link: 'https://t.me/' + user + (m[2] ? '/' + m[2] : '')};
  }
  function botLink(raw, token = '') {
    const parsed = publicLink(raw);
    if (parsed.post || !parsed.user.endsWith('bot')) fail('bot');
    if (!/^[a-z0-9_-]{1,64}$/i.test(token)) fail('token');
    return parsed.link + '?start=' + token;
  }
  function shareLink(raw, message = '', campaign = '') {
    // Restrict the tool to public-looking HTTPS hosts. No lookup is performed.
    if (raw.length > 1024 || !/^https:\/\/[a-z0-9.-]+(?:[/?#]|$)/i.test(raw) ||
        /[\s\\\u0000-\u001f\u007f]/.test(raw)) fail('site');
    let url;
    try { url = new URL(raw); } catch { fail('site'); }
    const labels = url.hostname.split('.');
    if (labels.length < 2 || labels.some(x => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(x)) ||
        !/^[a-z]{2,63}$/.test(labels.at(-1)) || /[.](local|internal|localhost)$/i.test(url.hostname)) fail('site');
    if (message.length > 200) fail('long');
    if (campaign) {
      if (!/^[a-z0-9_-]{1,64}$/i.test(campaign)) fail('token');
      if ([...url.searchParams.keys()].some(k => /^utm_/i.test(k))) fail('utm');
      url.searchParams.set('utm_source', 'telegram');
      url.searchParams.set('utm_medium', 'social');
      url.searchParams.set('utm_campaign', campaign);
    }
    const params = new URLSearchParams({url: url.href});
    if (message) params.set('text', message);
    const link = 'https://t.me/share/url?' + params;
    if (link.length > 450) fail('long');
    return link;
  }
  return Object.freeze({publicLink, botLink, shareLink});
})();
if (typeof module !== 'undefined') module.exports = TelegramLinks;
