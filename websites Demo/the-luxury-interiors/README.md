# The Luxury Interiors — Static Site

Project scaffold for a premium, product-focused website built with HTML, Tailwind CSS, Vanilla JS, GSAP and AOS. The contact form posts to a Google Apps Script which appends to Google Sheets and sends an email.

Files created:

- `index.html` — single-page layout with sections (Home, Collections, Services, Gallery, Testimonials, Contact).
- `assets/css/custom.css` — small custom styles.
- `assets/js/main.js` — interactions, animations, form submission (replace `SCRIPT_URL`).
- `google-apps-script/apps-script.gs` — Google Apps Script to append leads to a Google Sheet and send email (set `SHEET_ID` and `OWNER_EMAIL`).

Quick setup:

1. Create a Google Sheet and add header row: `Timestamp | Name | Phone | Email | Project Type | Budget | Message`.
2. Open Apps Script (Extensions → Apps Script) and paste `google-apps-script/apps-script.gs`.
3. Replace `SHEET_ID` (from sheet URL) and `OWNER_EMAIL` in the script.
4. Deploy → New deployment → Select "Web app" → Execute as: `Me` → Who has access: `Anyone` (or `Anyone, even anonymous`) → Deploy and copy the Web app URL.
5. Replace `SCRIPT_URL` in `assets/js/main.js` with your Web app URL.
6. Host the static site on Hostinger or Vercel (upload files or connect repo). For Vercel, a basic static deployment works out of the box.

Notes & tips:

- Ensure Apps Script deployment access allows anonymous calls if you don't want OAuth popups.
- Images are external Unsplash URLs; replace with your optimized product imagery.
- Update contact phone/email in `index.html` and WhatsApp link as needed.
- For SEO, update meta tags and add structured data if desired.
