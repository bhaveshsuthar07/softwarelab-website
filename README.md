# softwarelab.co.in – website

Plain HTML + CSS + JavaScript. No build step. Hosted on GitHub Pages (`CNAME` = softwarelab.co.in).

```
index.html        the page (section #apps = Android APK downloads + install guide + Play Protect)
404.html          "page not found"
css/style.css     styles
js/main.js        menu, product tabs, animations, copy SHA-256, iPhone note on APK buttons
downloads/        stock-manager-v1.4.0.apk (120 MB), cricket-score-manager-v1.8.0.apk (98 MB)
assets/           logos, icons, social image, Inter font
```

## APK files and GitHub's 100 MB limit  (read before pushing)
GitHub refuses any single file larger than 100 MB in a repository:
* `cricket-score-manager-v1.8.0.apk` = 102,603,712 bytes – just under the limit (push works, GitHub shows a warning).
* `stock-manager-v1.4.0.apk` = 125,483,653 bytes – **over the limit, the push will be rejected.**

Do this once for the Stock Manager APK (and, to keep things simple, for both):
1. Delete the `downloads/` folder from the repo (keep the files on your computer).
2. GitHub → your website repo → **Releases** → *Draft a new release* → tag `apps-2026-12` → drag both APK files in → *Publish release*.
3. Right-click each file in the release → copy link. It looks like
   `https://github.com/<user>/<repo>/releases/download/apps-2026-12/stock-manager-v1.4.0.apk`.
4. In `index.html` replace `downloads/stock-manager-v1.4.0.apk` and `downloads/cricket-score-manager-v1.8.0.apk`
   with those links (2 buttons + 2 `downloadUrl` lines in the JSON-LD at the top). Commit and push.

Other hosting (cPanel, nginx, Netlify paid, own server): upload the folder as it is – the APKs in `downloads/` work directly.
For nginx add: `location ~* \.apk$ { types { application/vnd.android.package-archive apk; } }`

## New app version
Build the APK, rename it like `stock-manager-v1.5.0.apk`, upload it, then in `index.html` change in the app card:
link, version, size and the SHA-256 (`sha256sum file.apk` on Linux/macOS, `certutil -hashfile file.apk SHA256` on Windows).
Keep the same signing key for every build, so the installed app updates instead of asking to uninstall.

## Product links
* Stock Manager: https://sms.softwarelab.co.in (register `/register`, sign in `/login`, forgot password `/password/forgot`)
* Cricket Score Manager: https://csm.softwarelab.co.in

## Contact email
`bhsuthar1998@gmail.com` – in `index.html` (contact section and JSON-LD).
