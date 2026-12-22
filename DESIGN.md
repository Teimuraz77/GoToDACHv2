# GoToDACH design

- Idea: Germany, Austria and Switzerland at night. 60 lights are the 60 companies of a sprint; scrolling plays the four steps.
- Colours (src/styles/global.css): night #05070d, slate #111725, line #2a3347, ivory #f4f1ea, mist #a9b2c4, copper #d98a54 (actions, setter offer), gold #ffd480 (results only).
- Type: Schibsted Grotesk; Onest for Cyrillic. Large headings at weight 500, no capitals-only labels.
- Homepage: src/components/NightHome.astro, copy in src/data/home.ts (EN, DE, RU), map in src/scripts/night-map.ts.
- Other pages: templates in src/components/*View.astro, styled under `body.sub` in global.css.
- Map data: borders Natural Earth, heights NOAA ETOPO, relief shading Natural Earth (all public domain). Heights are exaggerated about 25 times.
- Still pictures in public/map replace the live map on devices without fast graphics.
