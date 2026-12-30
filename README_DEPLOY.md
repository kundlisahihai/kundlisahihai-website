# Kundli Sahi Hai — Website + PWA Deployment Guide (₹0 Hosting)

## 1. config.js में Supabase Public Key डालें (वैकल्पिक लेकिन अनुशंसित)
1. Supabase Dashboard -> **Project Settings** -> **API** खोलें।
2. **Project API Keys** में से केवल **`anon` / `publishable`** key कॉपी करें (`service_role` कभी न डालें)।
3. `config.js` में `SUPABASE_ANON_KEY: ""` के अंदर पेस्ट करके सेव करें।

## 2. GitHub पर अपलोड करें
1. GitHub (`kundlisahihai`) पर नया रिपॉजिटरी बनाएँ: `kundlisahihai-website`
2. इस फ़ोल्डर की सभी फ़ाइलें (`index.html`, `config.js`, `manifest.json`, `sw.js`, `icon.svg`) अपलोड करें।

## 3. Render Static Site पर ₹0 में लाइव करें
1. [dashboard.render.com](https://dashboard.render.com) -> **New +** -> **Static Site**।
2. `kundlisahihai-website` चुनें।
3. **Publish Directory** में `.` (डॉट) लिखें और **Create Static Site** दबाएँ।
4. लाइव होने पर Settings -> **Custom Domains** में `kundlisahihai.com` जोड़ें।
