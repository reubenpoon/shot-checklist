# phone-checklist

The sailing shot checklist as an offline home-screen web app for the iPhone.

- Live at `https://reubenpoon.github.io/shot-checklist/` (GitHub Pages, public repo `reubenpoon/shot-checklist`, `noindex`).
- Ticks are saved on the phone only (`localStorage`). There is NO sync to rCRM or the laptop.
- The page is public: keep cabin numbers, booking numbers and anything private OUT of it.

## New sailing

1. Replace the `D` array, the title and the `<h1>` in `index.html` from the rCRM shot list (`list_shot_rows`).
2. Change the storage key `K` (for example `rad2612v1` to the new sailing) so old ticks do not carry over.
3. Bump `V` in `sw.js` (`shots-v1` to `shots-v2`), or the phone keeps showing the old saved copy.
4. Commit and `git push`. On the phone, open the icon once WITH internet, close it, open it again.

## Icons

`python3 make_icons.py .` redraws `icon-180.png` and `icon-512.png`.
