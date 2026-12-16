# softwarelab.co.in – website

Plain HTML + CSS + JavaScript. No build step. Hosted on GitHub Pages (`CNAME` = softwarelab.co.in).

```
index.html        the page: Stock Manager first (features, industries, #apps Android APK + install guide + Play Protect,
                  security, FAQ), then #more-products = Cricket Score Manager kept separate, footer "by Bhavesh Suthar"
404.html          "page not found"
css/style.css     styles
js/main.js        menu, product tabs, animations, copy SHA-256, iPhone note on APK buttons
assets/           logos, icons, social image, Inter font
```

## APK files
APKs are NOT stored in this repo (GitHub's 100 MB file limit). They are attached to the GitHub Release `apps-2026-12`
and `index.html` links to them:
https://github.com/bhaveshsuthar07/softwarelab-website/releases/tag/apps-2026-12

## New app version
Build the APK, rename it like `stock-manager-v1.5.0.apk`, upload it, then in `index.html` change in the app card:
link, version, size and the SHA-256 (`sha256sum file.apk` on Linux/macOS, `certutil -hashfile file.apk SHA256` on Windows).
Keep the same signing key for every build, so the installed app updates instead of asking to uninstall.

## Product links
* Stock Manager: https://sms.softwarelab.co.in (register `/register`, sign in `/login`, forgot password `/password/forgot`)
* Cricket Score Manager: https://csm.softwarelab.co.in

## Contact email
`bhsuthar1998@gmail.com` – in `index.html` (contact section and JSON-LD).
