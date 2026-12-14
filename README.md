# softwarelab.co.in – website

Plain HTML + CSS + JavaScript. No build step, no framework, works on any web host.

```
index.html        the page
404.html          "page not found"
css/style.css     all styles (fonts, colours, layout, animations, mobile)
js/main.js        menu, scroll animations, number count-up, "notify me" form
assets/logo/      SoftwareLab, Stock Manager and CSM logos (SVG)
assets/img/       favicons, app icons, social share image (og-image.png)
assets/fonts/     Sora + IBM Plex Sans (served from your own site, no Google request)
favicon.svg / favicon.ico / site.webmanifest / robots.txt / sitemap.xml
```

## Put it online
Upload everything in this folder to the web root of softwarelab.co.in (cPanel `public_html`, Hostinger, Netlify,
Vercel, GitHub Pages, Cloudflare Pages – all work). On a Linux server with nginx:

```nginx
server {
    server_name softwarelab.co.in www.softwarelab.co.in;
    root /var/www/softwarelab;
    index index.html;
    error_page 404 /404.html;
    location ~* \.(css|js|svg|png|ico|woff2)$ { expires 30d; add_header Cache-Control "public"; }
}
```
Then turn on HTTPS: `sudo certbot --nginx -d softwarelab.co.in -d www.softwarelab.co.in`.

## Things to change in one place
* **Contact email** – `bhsuthar1998@gmail.com` in `index.html` (contact + footer) and `CONTACT` in `js/main.js`.
* **Stock Manager links** – `http://148.113.59.232:8017/register` and `/login` in `index.html`. When the app gets its
  own address (for example `https://sms.softwarelab.co.in`), search and replace `http://148.113.59.232:8017`.
* **CSM "Notify me"** opens the visitor's email app with a ready message to you (no server needed).
