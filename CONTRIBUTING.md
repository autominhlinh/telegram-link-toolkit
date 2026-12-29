# Contribute a link example

Start with the smallest input that produces the wrong URL. Add one accepted and one rejected case to [the link tests](links.test.js). Run `node --test links.test.js` and try the same example in `index.html` offline. Check both English and Vietnamese labels.

For bot links, confirm the start label keeps its case. For share links, check that an existing campaign field is preserved. Before printing, decode the generated QR code and compare the entire destination with the preview.

[Report a formatting problem](https://github.com/autominhlinh/telegram-link-toolkit/issues/new) with a fictional handle, a sample label and the expected output. Keep private invite links, phone numbers, real campaign data and QR images out of public issues.
