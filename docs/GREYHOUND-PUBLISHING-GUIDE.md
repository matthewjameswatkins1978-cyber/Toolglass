# Publishing Interactive Simon Cartridges in Toolglass (Editorial Guide for Pip)

Greyhound 0.1 is a resident static magazine component (`components/GreyhoundExhibit.tsx`). It adds zero hosting cost, requires no backend, sets no cookies or tracking, requires no reader account, and ships only a **458-byte gzip** loader on inactive articles.

---

## Five-Step Publication Workflow

1. **Create a Simon Cartridge:** Author a `.simon` exhibit in the Simon repository (`EXHIBIT_MANIFEST`: `gfx.segment`, `anim.keyframe`, `music.tone`).
2. **Export & Qualify Assets:** Export the deterministic `simon.cartridge.v1` JSON, static SVG/PNG poster, and (for audiovisual exhibits) 48 kHz `.wav` audio (`<= 30 s`, `<= 8 MiB` total prepared media) and `.cues.json` data.
3. **Supply the Exhibit Descriptor:** Place the exhibit folder in `public/greyhound/exhibits/<slug>/` with `<slug>.exhibit.json` (`schema: "greyhound.exhibit.v1"`) pinning exact `sha256:...` digests and byte counts. Run the build-time validator:
   ```bash
   node scripts/validate-greyhound-exhibits.mjs
   ```
   *(Keep `public/greyhound/.gitattributes` with `* -text` so Git never alters LF line endings on SHA-256-pinned files.)*
4. **Add `<GreyhoundExhibit />` to the Article:** Import `GreyhoundExhibit` into your article page:
   ```tsx
   <GreyhoundExhibit
     id="my-exhibit"
     title="Exhibit Title"
     description="Short reader-facing summary of what the live cartridge computes."
     attribution="Author · Seed · MIT"
     descriptorPath="/greyhound/exhibits/my-exhibit/my_exhibit.exhibit.json"
     posterPath="/greyhound/exhibits/my-exhibit/poster.svg"
     posterWidth={640}
     posterHeight={480}
     posterAlt="Accessible description of the static poster."
     fallbackSummary="Plain-text fallback summary when JavaScript is disabled."
     fallbackMediaPath="/greyhound/exhibits/my-exhibit/audio.wav"
     downloads={[
       { label: 'Static SVG poster', path: '/greyhound/exhibits/my-exhibit/poster.svg' },
     ]}
   />
   ```
5. **Verify Static Export & Preflight:** Build the static magazine and GitHub Pages directory:
   ```bash
   npm run build
   npm run prepare:pages
   node scripts/editorial-preflight.mjs
   ```
   `prepare-pages.mjs` copies both `public/greyhound/*` and `/articles/<slug>/index.html` into `dist/pages/` for static deployment.

---

## Editorial Guarantees & Instant Rollback

- **No Arbitrary Reader Code:** Greyhound never accepts URL-supplied or user-pasted cartridges; every executable bundle and cartridge is pinned by SHA-256 in the repository.
- **Opaque Isolation (Profile B):** Live exhibits run inside an opaque `sandbox="allow-scripts"` `srcdoc` iframe (`origin === "null"`, `connect-src 'none'`) and a classic Blob Web Worker. They cannot read Toolglass DOM, cookies, storage, or network.
- **Accessible Fallback:** Desktop Chrome and Edge are qualified for live playback in 0.1. If activation fails or a reader uses an unsupported browser/device, Greyhound fails closed to the static poster, attribution, and downloadable WAV/MIDI/SVG/MP4 links.
- **Rollback:** Player files live under `public/greyhound/0.1.0/`. To disable live activation on any article immediately, remove `<GreyhoundExhibit />` (leaving static artwork/audio) or revert `playerVersion`.
