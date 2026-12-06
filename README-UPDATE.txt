Muhammad Khan — Portfolio, updated src folder (7 Dec 2026, v11)
===============================================================

WHAT THIS IS
------------
A replacement `src/` folder for your portfolio frontend — PLUS
the updated `index.html` and your M logo AND your new profile
photo for the `public/` folder.

HOW TO USE
----------
1. In your project folder, delete the old `src/` folder.
2. Copy the `src/` folder from this zip in its place.
3. Copy `index.html` from this zip over the one in your
   project root.
4. Copy `public/m-logo.png` AND `public/profile.jpg` from
   this zip into your project's `public/` folder (profile.jpg
   replaces the old photo).
5. Run:  npm install
         npm run dev        (opens at http://localhost:5173)
   Build for deploy:  npm run build
6. Your `public/MUHAMMAD_KHAN_RESUME.pdf` stays as it is.

WHAT CHANGED IN v11 (responsive + your new photo)
-------------------------------------------------
- YOUR NEW PHOTO: the hero now shows the studio portrait
  you sent (black suit, dark backdrop), cropped to a square
  on your face and shoulders so it fills the round frame
  nicely. This replaces the old photo from your previous
  site. The full portrait stays yours — only the cropped
  square is used on the site.
- RESPONSIVE — MOBILE, TABLET AND LAPTOP: the site was
  checked in a real browser at 390px (phone), 768px
  (tablet) and 1280px (laptop), with no horizontal scrolling
  at any size:
  · Phone: one column everywhere; Latest Work stacks one
    card per row; the heading and photo shrink so they fit
    side by side; the bottom nav scrolls sideways; buttons
    and the form are full width and easy to tap.
  · Tablet: two project cards per row; the heading and photo
    are full size; the bottom nav fits in full.
  · Laptop: three project cards in one row; everything else
    stays in the centred column, as before.
  Smaller side padding on phones, tighter spacing between
  sections, and no page can scroll sideways.
- GITHUB CHART FALLBACK: the contribution graph still loads
  when the connection allows it. If it cannot load, the site
  now shows a clean "View my recent work and repositories"
  card instead of a broken image.

KEPT FROM v2–v10
----------------
- Latest Work: simple bullet points only; tech with real
  brand icons; "View all on GitHub" is a navy button on the
  right of the "3 featured projects" row; each card links to
  its own GitHub repo.
- NJV logo: the exact file you sent, grey background
  removed.
- Frontend-only: the contact form sends by email, no backend
  needed. Connect a backend later by pasting its URL into
  `backendUrl:` in src/data/portfolio.js.
- Your gold M logo: browser tab icon (favicon) and in the
  footer next to your name.
- Hero heading: "Full Stack Developer · AI Engineer".
- About: two short paragraphs, academic tone.
- No Twitter/X anywhere (you have no account); the blue
  button is Chat on LinkedIn only.
- GitHub Activity shows only the contribution graph + link
  (stats boxes and repo list removed); the page makes no
  GitHub API calls.
- Contact matches your Sunjay screenshot: green "Schedule a
  Meeting" (opens an email until a Calendly/Cal.com link is
  pasted into `scheduling:` in src/data/portfolio.js), blue
  "Chat on LinkedIn", labelled Email and Message fields, and a
  full-width "Send Message" button; email, phone, location and
  live time shown underneath. The Name field stays because a
  backend (when connected) requires name + email + message.
- Footer: "Designed and Developed by [logo] [Muhammad Khan]".
- Same layout as sunjay.xyz for the rest of the site: one
  centred column (max 700px), Hero → About → Experience →
  Education → Skills → Certifications → Latest Work → GitHub
  Activity → Connect, with the floating bottom nav and dark
  mode.
- Skills with real brand icons; MUET logo in Education.
- Fonts: Sora headings + Plus Jakarta Sans body. Colours:
  deep navy ink (#0C1B2E) + royal blue (#1D4ED8, #93C5FD in
  dark mode); everything else black, white, and grey.
- No typing animation, counters, marquee, project filter /
  search / pop-ups, or gradient banners.
- All facts are from your resume only. The three GitHub
  project links were checked on 6 Dec 2026 and all return 200.
- `framer-motion` is no longer used. Verified: `npm run build`
  passes clean, and all three logos are bundled into the build.

FILES IN THIS ZIP
-----------------
src/                    — the whole site (App.jsx, main.jsx,
                          index.css, data/portfolio.js,
                          assets/muet-logo.png, njv-logo.png,
                          m-logo.png)
index.html              — tab title, description, theme colour,
                          favicon (copy to root)
public/m-logo.png       — your M logo (copy to public/)
public/profile.jpg      — your new studio portrait, cropped
                          square for the hero (copy to public/,
                          replaces the old photo)
README-UPDATE.txt       — this file
