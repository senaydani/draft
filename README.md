[README.md](https://github.com/user-attachments/files/35759290/README.md)
# One String, Many Voices

**A complete, responsive, research-led web StoryMap prototype about the Cantor Arts Center's masinqo (2012.226.a) and its companion bow (2012.226.b).**

## Start here

**Easiest:** Open `single-file.html` in any modern browser. It contains the HTML, CSS, JavaScript, and two Cantor object images in one file; **no installation or internet connection is required to display and interact with the page**. External research links require internet access.

**For development:** Edit these files:

```text
index.html                 The complete nine-chapter narrative and page structure
styles.css                 Color, typography, layout, responsive design
script.js                  All interactive behavior and editorial data
assets/cantor-masinqo.webp   Extracted from the user-provided Cantor PDF
assets/cantor-bow.webp      Extracted from the user-provided Cantor PDF
docs/BUILD_GUIDE.md       Chapter-by-chapter ArcGIS / custom web adaptation
single-file.html           Standalone generated convenience copy
```

Run a local server if your code editor requires one:

```bash
cd masinqo-storymap
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your web browser. Or publish the folder to a static site host such as GitHub Pages / Netlify / Vercel. There are no external JavaScript packages, build steps, cookies, or analytics.

**Important:** After editing `index.html`, `styles.css` or `script.js`, use the multi-file website for the most recent work. `single-file.html` is a snapshot, not live-synced to the separate files.

## What is already built

1. **Cover / encounter:** Full-screen opening with the two **actual Cantor catalog photos**, exhibition title, navigation and reading progress.
2. **Chapter 01 – Two objects, one instrument:** Museum object photographs, identification, dimensions, original wording vs interpretive context toggle.
3. **Chapter 02 – Anatomy:** Custom SVG illustration of the masinqo and bow; functioning selector for bow, string, resonator, peg and bridge.
4. **Chapter 03 – Geographies of evidence:** Interactive schematic map with Gura Valley, Gondar and Addis Ababa; each stop gives a research explanation and direct source link.
5. **Chapter 04 – Azmari / Enzata:** Performer identity, Gondar-specific ethnography, terminology, social stigma, and the significance of self-designation.
6. **Chapter 05 – Performance:** Four interactive scenes explaining wedding, drinking-house, ceremony and work settings, emphasizing performers and audiences.
7. **Chapter 06 – Wax and gold:** Visitor chooses an interpretation of a documented example from Kawase; the site reveals a verified reading and its linguistic caveat.
8. **Chapter 07 – Public voices:** Praise, social satire and commentary cards based on documented examples.
9. **Chapter 08 – Living archive:** Link to Smithsonian Folkways recording, documentary timeline, and explicit limits of recording-based evidence.
10. **Chapter 09 – Reconsider the label:** Working draggable compare slider with museum identification and a proposed interpretive label; known/unknown provenance and closing reflection.
11. **Research and credits:** Sources, permissions cautions, and editorial questions.

The nine **numbered** chapters correspond to items 2–10 above. The cover and threshold are unnumbered.

## Design specification

- **Palette:** Ink `#211e1b`, deep wood `#63412c`, terracotta `#9c543d`, parchment `#f8f5ed`, sand `#ede2d0`, gold `#d3ac70`.
- **Type:** Georgia / Iowan Old Style for title and editorial passages; system UI sans-serif for body, metadata, and controls. No externally supplied fonts.
- **Content column:** max `1220px`, narrow editorial text max `800px`.
- **Responsive:** desktop two-column presentations; single-column on phones; sticky header and mobile menu.
- **Motion:** modest entrance transitions; honors `prefers-reduced-motion`.
- **Accessibility:** semantic headings, fieldset legend, buttons for interactions, keyboard-accessible comparison slider, alt text and external source links.

## Accuracy and rights: read before publishing

This is a **working educational prototype**, not a peer-reviewed exhibition or an official Cantor publication.

- The object photos are **small images extracted from the supplied Cantor PDFs**. Replace them with approved high-resolution imagery before publishing publicly, and confirm the applicable usage permissions. The prototype does not bundle external recordings.
- The Cantor record provided for **2012.226.b** labels it **"Bow"**, *not explicitly "weapon"*. Verify the asserted weapons classification in a separate source before publishing that claim.
- The research does not prove that the Cantor objects were made or performed with in Gondar, Gura, or Addis Ababa. The geographical map identifies **places where research and recordings provide context**, not the objects' historical route.
- The term **Enzata** is used according to Kawase's **specific Gondar-area** research. It should not be imposed on every masinqo player or region.
- The instrument diagram is a **general schematic**, not an exact 3D reconstruction or condition report. Verify finer details of the Cantor object directly from high-resolution images or curatorial examination.
- The wax-and-gold example is **a short English synopsis of a documented example**, not a fresh translation. The explanatory pun works in Amharic, not English.
- The original maker, initial player, date within the wide range 1880–1980, original locality, and full collecting circumstances remain **unknown in the supplied published records**.
- Each individual audio sample, video, photograph, archival illustration, and translation needs proper attribution, access, and rights review. The Smithsonian link opens the **official site** rather than republishing its track.
- The archive reference timeline is a history of **documentation**, not a chronology claiming the origin of the instrument or genre.

## Moving to ArcGIS StoryMaps

ArcGIS StoryMaps supports native **sidecars, multimedia, map tours, swipe comparisons and timelines**. It does not support arbitrary full-page HTML/CSS/JavaScript pasted directly into the standard StoryMaps builder. To reproduce this project there, use native StoryMaps blocks and embed your externally hosted custom interactions (instrument explorer, wordplay reveal, and comparison widget) as needed. See `docs/BUILD_GUIDE.md` for exact per-chapter recommendations.

Useful documentation:

- Sidecars: https://doc.esri.com/en/arcgis-storymaps/latest/author-and-share/add-sidecars.html
- Audio: https://doc.esri.com/en/arcgis-storymaps/latest/author-and-share/add-audio.html
- Embeds: https://doc.esri.com/en/arcgis-storymaps/latest/author-and-share/add-embeds.html

## Testing carried out

This prototype was checked in headless Chromium at 1440px desktop and 390px phone widths. Confirmed interactive changes for parts, map stops, scenes, wax-and-gold answer, compare slider, and mobile navigation. No page JavaScript errors in the tested scenario; no horizontal overflow at 390px. The `docs/` folder includes sample screenshots. Browser rendering is not guaranteed identical across all devices.
