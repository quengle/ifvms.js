# ZVM for Quengle

The `quengle` branch is upstream (https://github.com/curiousdannii/ifvms.js, 6ac63e6) with our changes, one commit each,
marked `quengle:` in the source.

- `zvm.js`: what Quengle's page loads, built from `../src`. After a change: `node quengle/build.mjs`, and commit both.
  `--check` says whether they match. Not minified, so an error names its line. No packages needed.
- `zvm_dispatch.js`, `zvm.css`: from Lectrote's `ifvms/` (erkyrath/lectrote a7ce301). The dispatch layer is the one from
  before AsyncGlk and matches Quixe's synchronous glkapi. Upstream's (since 8b88044) won't work with it.

Our changes (`git log 6ac63e6..quengle`):
- `sound_effect` (245) and Arcturus' `draw_image` (EXT 0x80,
  https://github.com/ByteProject/Arcturus/blob/main/docs/08-arcimage-interpreters.md) call the host when it sets
  `e.sound_effect` / `e.draw_image` (host.js, Web/zvm.js).
- the v3 status line says `Moves:`, as Infocom's interpreters and Frotz, and is redrawn when the window changes size.
- a quote box drawn while the last one still shows stays up until the player has seen it (Trinity's sundial).
- versions 1 and 2 (the first releases of Zork I and II).
- an empty stack popped gives the last local (Zork I release 2's leaflet).
- object 0 has no parent, sibling, child or properties (Curses asks).
- object 0 can't be moved, moved into, removed or given attributes (a warning, nothing done, as Frotz); a sibling
  chain without the object ends the search instead of looping (strictz hung the game).

To take a newer upstream: merge its master into `quengle`, build, and run the z-code walkthroughs (Scripts/walkthrough.py in Quengle's repo).
