# Simona Bednáriková · personal CV site

Static, bilingual (SK / ENG). Vite, plain JavaScript, GSAP, WebGL lily.

## Run it

    npm install        # first time only
    npm run dev        # then open http://localhost:5173
    npm run build      # production build into dist/

## Publish

    git add -A
    git commit -m "Update content"
    git push           # Vercel rebuilds the site automatically once the repo is connected

## Update the content

Nearly everything lives in **content.json**. Bilingual values look like `{"en": "...", "sk": "..."}`.
An empty `""` or a missing image shows a placeholder.

| To change | Do this |
|---|---|
| A job, school, book, skill | Copy an entry in `content.json` and edit it |
| A website | Add it under `websites`, then run `npm run screenshots` |
| Cat photos | `public/images/cats/gerduska-1.jpg` … `-3.jpg`, `kaji-1.jpg` … (1 = main photo) |
| Paintings | `public/images/paintings/painting-1.jpg` …, fill in `title`, `year`, `medium` |
| Book covers | `public/images/books/` with the names listed under `books` |
| Profile photos | `public/images/avatars/instagram.jpg`, `spotify.jpg`, `substack.jpg` |
| Zodiac art | `public/images/signs/aquarius.png`, `scorpio.png`, `libra.png`, `horse.png` |
| Spotify / Substack | Fill in `url` and `handle` under `links` |
| CV (English) | Overwrite `public/cv/Simona-Bednarikova-CV-en.pdf` |
| CV (Slovak) | Add `public/cv/Simona-Bednarikova-CV-sk.pdf` |
| Gerduška's age | Set `birthYear` and it updates itself (calendar year) |
| Clothing | Add `{"name": "...", "image": "images/clothing/x.jpg"}` under `favourites.clothing` |
| Fun projects | Add `{"title": "...", "url": "..."}` under `funProjects` |

Resize photos to about 1600 px on the long side before adding them, so the site stays fast.

**Everything in this repository is public.** Never add a file with your phone number or other private details.

## Where things are

    content.json        all text and links
    public/             CV, images, fonts, lily stills
    src/render.js       order of the sections (reorder or remove them here)
    src/sections/       one file per section
    src/styles/         tokens.css = colours, fonts, spacing
    src/lily/           the WebGL lily (scene = shape, renderer = drawing, index = scroll motion)
    src/lib/            language, age, lightbox, miniatures, animation
    scripts/            screenshots, lily stills, icons
