# Telegram Link Toolkit

Make a link for a public Telegram post, pass a start label to a bot or share a web page. Export a printable QR code without uploading the destination.

[Download ZIP](https://github.com/autominhlinh/telegram-link-toolkit/archive/refs/heads/main.zip) · [Tiếng Việt](README.vi.md) · [Telegram link reference](https://core.telegram.org/api/links)

![Offline public link and QR preview using a sample handle](preview.png)

## Try it offline

1. Extract the ZIP, keep the files together and open `index.html` in a modern browser.
2. Try the public post example with `t.me/sample_channel/42`. Check that the result reads `https://t.me/sample_channel/42`. Replace the sample with your own public destination before sharing.
3. Check the entire generated URL, then copy it or download the PNG. Scan a test print with your phone and verify the destination before distributing it.

| Use case | Enter | Result |
| --- | --- | --- |
| Promote a public post | `t.me/sample_channel/42` | A canonical HTTPS post URL |
| Label a bot entry point | `@sample_demo_bot` and `spring_26` | A bot link with `?start=spring_26` |
| Share a website | `https://example.org/news` and an optional message | A Telegram share link that lets the sender choose the chat |

Use [bot start](https://core.telegram.org/bots/features#deep-linking) for a label your bot understands. Use the optional campaign field in [Share a page](https://core.telegram.org/widgets/share) to add `utm_source=telegram`, `utm_medium=social` and your campaign name to the website URL. Existing UTM fields prevent adding another set. Leave the field blank to preserve them.

## Scope and privacy

The parser accepts a conservative subset of Telegram links. It expects standard 5–32 character handles beginning with a letter, optional positive post IDs, and bot names ending in `bot`. Start labels and campaign names use 1–64 ASCII letters, digits, underscores or hyphens. Short collectible handles, private invitations, phone numbers, arbitrary Telegram query strings and thread paths are outside scope. Share targets must use HTTPS with a domain. The resulting share link is capped at 450 characters.

The toolkit makes no network requests while generating links. There is no account, analytics, saved history or server-side lookup. A syntactically accepted destination can still be unavailable, unsafe or controlled by someone else. Never enter secrets or signed URLs. Both the QR and the clipboard contain the full link. If your browser blocks clipboard access, select the link manually. Opening a link or scanning a QR may contact an external site.

## Use the library

Node.js 22+ can run the pure link functions directly. No install or build step is required.

```js
const { publicLink, botLink, shareLink } = require('./links.js');
console.log(publicLink('@sample_channel').link);
console.log(botLink('sample_demo_bot', 'spring_26'));
console.log(shareLink('https://example.org/news', 'Open day', 'spring'));
```

Run `node --test links.test.js` before contributing. Use fictional inputs in issues and tests. The example handles are illustrative and their ownership has not been checked.

[Report a formatting problem](https://github.com/autominhlinh/telegram-link-toolkit/issues/new) · [Contribute an example](CONTRIBUTING.md)

## Related project

I also work on [TgramLink](https://tgramlink.com/), a directory for people looking for Telegram communities. Its [promotion options](https://tgramlink.com/advertise) are a separate commercial service. Neither link includes your input. This independent tool is unaffiliated with Telegram.

## License

[MIT](LICENSE). The bundled [QR Code Generator](https://github.com/kazuhikoarase/qrcode-generator) by Kazuhiko Arase is [MIT licensed](vendor/LICENSE.txt). The unmodified `dist/qrcode.js` from [qrcode-generator 2.0.4](https://www.npmjs.com/package/qrcode-generator/v/2.0.4) has SHA-256 `79ec86f82856005b1c887905cfccfcfbec3821ca61c7fd5a952faa5f778f791c`.
