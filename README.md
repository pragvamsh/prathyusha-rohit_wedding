# Dr. Prathyusha ❤️ Rohit Kumar — Wedding Invitation Website

A premium Indian wedding invitation website built with **React + Vite + Tailwind CSS v4**.

---

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

The dev server opens at **http://localhost:5173**

---

## Project Structure

```
d:\invitation_card\
├── public/
│   ├── images/           ← Place ALL your wedding photos here
│   ├── music/            ← Place background music MP3 here
│   └── favicon.svg
├── src/
│   ├── components/       ← All page sections as components
│   │   ├── LoadingScreen.jsx
│   │   ├── EntryGate.jsx
│   │   ├── Navbar.jsx
│   │   ├── HeroSection.jsx
│   │   ├── FloatingPetals.jsx
│   │   ├── CoupleSection.jsx
│   │   ├── CountdownSection.jsx
│   │   ├── CeremonySection.jsx
│   │   ├── ReceptionSection.jsx
│   │   ├── GallerySection.jsx
│   │   ├── InvitationMessage.jsx
│   │   ├── ThankYouSection.jsx
│   │   └── MusicPlayer.jsx
│   ├── config/
│   │   ├── weddingImages.js  ← 🔑 UPDATE IMAGES HERE
│   │   └── weddingDetails.js ← Wedding information
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
└── README.md
```

---

## 📸 How to Add Your Wedding Photos

### Step 1 — Copy Photos to the Images Folder

Place all your wedding photos inside:

```
public/images/
```

**Recommended filenames** (rename your photos to match):

| Filename | Used For |
|---|---|
| `hero-couple.jpg` | Hero section background (large photo, ideally 1600×900) |
| `bride-portrait.jpg` | Bride's portrait card |
| `groom-portrait.jpg` | Groom's portrait card |
| `couple-1.jpg` | Gallery — Couple photo 1 |
| `couple-2.jpg` | Gallery — Couple photo 2 |
| `couple-3.jpg` | Gallery — Couple photo 3 |
| `couple-4.jpg` | Gallery — Couple photo 4 |
| `couple-5.jpg` | Gallery — Couple photo 5 |
| `bride-1.jpg` | Gallery — Bride photo 1 |
| `bride-2.jpg` | Gallery — Bride photo 2 |
| `groom-1.jpg` | Gallery — Groom photo 1 |
| `groom-2.jpg` | Gallery — Groom photo 2 |
| `bride-family.jpg` | Gallery — Bride's family photo |
| `groom-family.jpg` | Gallery — Groom's family photo |
| `prewedding-1.jpg` | Gallery — Pre-wedding photo 1 |
| `prewedding-2.jpg` | Gallery — Pre-wedding photo 2 |
| `wedding-bg.jpg` | Wedding ceremony section background |
| `reception-bg.jpg` | Reception section background |

### Step 2 — Update the Image Configuration File

Open **`src/config/weddingImages.js`** and update each path:

```js
// BEFORE (placeholder)
heroCouple: "https://images.unsplash.com/photo-...",

// AFTER (your actual photo)
heroCouple: "/images/hero-couple.jpg",
```

### Step 3 — Save and Refresh

The development server will hot-reload automatically. For production, run `npm run build` again.

---

## 🌐 Using External Image URLs (Optional)

If you have photos hosted online (Google Drive, Cloudinary, Imgbb, etc.), use the full URL directly:

```js
heroCouple: "https://i.ibb.co/xyz/my-photo.jpg",
bridePortrait: "https://res.cloudinary.com/your-cloud/image/upload/bride.jpg",
```

**To get a shareable direct link from Google Drive:**
1. Right-click your photo → "Get link" → "Anyone with the link"
2. Copy the file ID from the URL: `https://drive.google.com/file/d/**FILE_ID**/view`
3. Use: `https://drive.google.com/uc?export=view&id=FILE_ID`

---

## 🎵 Adding Background Music

1. Place your MP3 file in `public/music/wedding-music.mp3`
2. Open `src/components/MusicPlayer.jsx`
3. Find this line and update it:
   ```js
   const MUSIC_SRC = null; // Change to: "/music/wedding-music.mp3"
   ```
4. Save — the floating music button will now work

> **Note:** Audio will not autoplay. The user must click the music button to start. This is required by all modern browsers.

---

## 🗺️ Google Maps Directions Links

The "Get Directions" buttons currently use Google Maps search links. To use exact venue pins:

1. Find your venue on Google Maps
2. Click "Share" → "Embed a map" → Copy the link
3. Open `src/components/CeremonySection.jsx` and `ReceptionSection.jsx`
4. Replace the `href` in the directions button with your link

---

## 🌍 Deploying Online

### Vercel (Recommended — Free)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload the dist/ folder to Netlify
```

### Replit
1. Import this project to Replit
2. Set the run command: `npm run dev -- --host`
3. Click Run

---

## 🖼️ Image Variable Reference

| Variable | Section | Recommended Size |
|---|---|---|
| `heroCouple` | Hero background | 1600 × 900 px |
| `bridePortrait` | Couple section — Bride card | 400 × 500 px (portrait) |
| `groomPortrait` | Couple section — Groom card | 400 × 500 px (portrait) |
| `weddingBackground` | Ceremony section card | 800 × 600 px |
| `receptionBackground` | Reception section card | 800 × 600 px |
| `coupleGallery1–5` | Photo gallery — Couple | 800 × 600 px |
| `brideGallery1–2` | Photo gallery — Bride | 600 × 800 px |
| `groomGallery1–2` | Photo gallery — Groom | 600 × 800 px |
| `brideFamilyPhoto` | Photo gallery — Family | 800 × 600 px |
| `groomFamilyPhoto` | Photo gallery — Family | 800 × 600 px |
| `preWedding1–2` | Photo gallery — Pre-wedding | 800 × 600 px |
| `thankYouBackground` | Thank you section | 1600 × 900 px |

---

## 📱 Website Sections

1. **Loading Screen** — Animated loading with couple names
2. **Entry Gate** — Full-screen overlay with OM symbol and "Open Invitation" button
3. **Hero Section** — Background photo with couple names, Shubhamasthu greeting
4. **Couple Introduction** — Portrait photos, qualifications, hosts
5. **Countdown Timer** — Live countdown to 3 December 2026, 11:49 AM IST
6. **Wedding Ceremony** — Date, Muhurtham, Lagnam, Venue + Directions
7. **Reception** — Date, Time, Venue + Directions
8. **Photo Gallery** — Filterable grid with lightbox viewer
9. **Invitation Message** — Traditional blessing message
10. **Thank You / Footer** — Hosts' message with couple names

---

*Built with ❤️ for Dr. Prathyusha & Rohit Kumar's wedding — 3 December 2026*
