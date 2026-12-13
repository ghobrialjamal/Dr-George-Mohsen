# Dr. George Mohsen Physiotherapy Clinic Website

A responsive, bilingual (**Arabic RTL** & **English LTR**) static website for **Dr. George Mohsen (`د. جورج محسن`) — Physiotherapy & Rehabilitation**, engineered as a clean, modular Vanilla HTML5 / CSS3 / JavaScript implementation.

## Design System & Architecture

- **Tech Stack**: Zero-dependency static HTML5, CSS3, and Vanilla JavaScript (`index.html`, `styles.css`, `script.js`), plus Google Fonts (`Cairo` 400/600/700/800) and Font Awesome `6.4.0`.
- **Color Palette**:
  - Primary Navy: `#023e8a`
  - Medical Blue: `#0077b6` / Cyan Stop: `#0096c7`
  - Light Surface Tints: `#f4f8fb`, `#f0f9ff`, `#e0f2fe`, `#dbeafe`, `#bae6fd`
  - WhatsApp CTA Gradient: `linear-gradient(135deg, #198754, #0096c7)`
  - InstaPay CTA Gradient: `linear-gradient(to top right, #3b1d82, #b5179e)`
  - Neutrals & Semantic Accents: `#ffffff`, `#f8fafc`, `#f1f5f9`, `#e2e8f0`, `#cbd5e1`, `#475569`, `#334155`, `#0f172a`, Star Gold `#f59e0b`, Supervisor Green `#15803d` / `#dcfce7`, Delete Red `#dc2626` / `#fef2f2`.
- **Page Sections**:
  1. **Sticky Navbar**: Clinic avatar & title, section anchor links (`Home`, `About`, `Services & Devices`, `Patient Reviews`, `Contact`), live `Arabic / English` language toggle pill, WhatsApp CTA button, and CSS-driven mobile slide-down drawer (`<= 900px`).
  2. **Hero (`#home`)**: Full-width animated medical background with translucent blue gradient overlay, glassmorphic specialty badge (`backdrop-filter: blur(6px)`), headline, subtitle, and three action buttons (WhatsApp, InstaPay, Direct Call).
  3. **About (`#about`)**: Two-column specialist profile card and clinical biography with four highlight boxes.
  4. **Services & Equipment (`#services`)**: Four responsive cards covering Electrotherapy & Ultrasound (`Ultrasound / TENS`), Exercise & Mobility Rehab, Manual Therapy, and Thermal/Cryotherapy.
  5. **Patient Reviews (`#reviews`)**:
     - Client-side device ownership (`authorDeviceId`) so visitors can edit or delete their own reviews via a 3-dots menu (`⋮`).
     - Supervisor moderation mode (`#supervisorBtn`) unlocked by PIN to edit or delete any review.
     - Interactive 1–5 star picker and review submission form.
     - Out-of-the-box `localStorage` persistence seeded with 6 physiotherapy reviews, with an optional Firebase Realtime Database REST sync slot.

## Quick Customization (`CLINIC_CONFIG`)

Open `script.js` and edit the `CLINIC_CONFIG` object at the top of the file:

```js
const CLINIC_CONFIG = {
  phone: "+201200000000",
  whatsappNumber: "201200000000",
  instapayUrl: "https://ipn.eg/",
  avatarUrl: "./assets/doctor-avatar.svg",
  supervisorCode: "1234",
  firebaseDatabaseUrl: ""
};
```

- **`phone` & `whatsappNumber`**: Clinic phone number (`tel:` and `wa.me/` links).
- **`instapayUrl`**: Direct InstaPay payment link.
- **`avatarUrl`**: Path or URL to the doctor's portrait (falls back automatically to `./assets/doctor-avatar.svg`).
- **`supervisorCode`**: PIN entered in the `للمشرف فقط` / `Supervisor Only` prompt to manage all reviews.
- **`firebaseDatabaseUrl`**: Leave `""` for local browser storage + seeded reviews, or set to your Firebase Realtime Database URL (for example `https://your-project-default-rtdb.firebaseio.com`) to enable live REST synchronization (`GET`/`POST`/`PATCH`/`DELETE` on `/reviews.json` and `/reviews/<id>.json`).

## Local Preview & GitHub Pages Deployment

1. Preview locally using any static file server:
   ```bash
   python -m http.server 8090
   ```
   Then open `http://localhost:8090/`.
2. To deploy on **GitHub Pages**, push `index.html`, `styles.css`, `script.js`, `README.md`, and `assets/` to your repository's `main` branch and enable **Settings → Pages → Deploy from a branch (`main` / `/root`)**.
