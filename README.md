# Dr. George Mohsen Physiotherapy & Rehabilitation Clinic

An original, bilingual (**Arabic RTL** & **English LTR**) clinical web application built using the **Clinical Biokinetics** design profile ([DESIGN.md](./DESIGN.md)) grounded in `slopless-ui-skills` engineering principles.

## Architecture & Clinical Design

- **Tech Stack**: Dependency-free Vanilla HTML5, CSS3, and Vanilla JavaScript (`index.html`, `styles.css`, `script.js`) paired with `Plus Jakarta Sans`, `IBM Plex Sans Arabic`, `IBM Plex Mono`, and crisp `1.5px`-stroke inline SVGs.
- **Light & Dark Clinical Themes**: Light-first neutral surfaces (`#FAFAFA` / `#FFFFFF` / `#F4F5F6`) with full dark-mode parity (`#0A0C0D` / `#111416`) and a single Medical Eucalyptus Teal brand accent (`#0F766E`).
- **Interactive Clinical Sections**:
  1. **Asymmetric Hero & Interactive Clinical Dossier (`#home`)**: Specialist availability badge, strict CTA hierarchy (WhatsApp primary, InstaPay & Call secondary), plus an interactive musculoskeletal region selector (`Spine & Disc`, `Shoulder & Neck`, `Knee & Sports`, `Nerve & Sciatica`) with live SVG anatomical targeting and protocol specs.
  2. **Hairline Stat Strip**: `tabular-nums` clinical telemetry showing session duration, active modalities, 3-phase care protocol, and live patient rating computed from reviews.
  3. **Clinical Approach (`#about`)**: Specialist biography and 4 hairline-divided clinical pillars.
  4. **Therapeutic Modalities (`#services`)**: `2×2` architectural bento grid (`MOD-01` through `MOD-04`) covering Electrotherapy & Ultrasound, Kinetic Rehab, Manual Therapy, and Thermal/Cryotherapy.
  5. **3-Phase Rehabilitation Pathway (`#pathway`)**: Assessment, Pain Control & Mobility, and Strength & Prevention.
  6. **Patient Outcomes & Moderation Ledger (`#reviews`)**:
     - Client-side device ownership (`authorDeviceId`) allowing visitors to edit or delete their own reviews.
     - Accessible `<dialog>` modals for Supervisor PIN unlock and review deletion confirmation.
     - Out-of-the-box `localStorage` persistence seeded with 6 physiotherapy reviews, plus an optional Firebase Realtime Database REST integration slot.

## Quick Customization (`CLINIC_CONFIG`)

Edit `CLINIC_CONFIG` at the top of `script.js`:

```js
const CLINIC_CONFIG = {
  phone: "+201112946114",
  whatsappNumber: "201112946114",
  instapayAddress: "georgefayeez@instapay",
  instapayPhone: "01112946114",
  instapayUrl: "",
  avatarUrl: "./assets/doctor-photo.jpg",
  supervisorCode: "****",
  firebaseDatabaseUrl: ""
};
```

- **`phone` & `whatsappNumber`**: Clinic phone number for `tel:` and `wa.me/` links.
- **`instapayAddress` & `instapayPhone`**: Displayed with 1-click copy buttons inside the InstaPay payment dialog (`#instapayDialog`); optionally set `instapayUrl` to a direct `https://ipn.eg/S/...` link to open externally instead.
- **`avatarUrl`**: Path or URL to the specialist's portrait (automatically falls back to `./assets/doctor-avatar.svg`).
- **`supervisorCode`**: PIN used in the accessible Supervisor Unlock dialog (`#supervisorDialog`).
- **`firebaseDatabaseUrl`**: Leave `""` for browser `localStorage`, or provide your Firebase Realtime Database URL (e.g. `https://your-project-default-rtdb.firebaseio.com`) for live REST sync across visitors.

## Local Preview & GitHub Pages

```bash
python -m http.server 8090
```

Live production site: https://ghobrialjamal.github.io/Dr-George-Mohsen/
