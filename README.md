# phone-checklist

The sailing shot checklist as an offline home-screen web app for the iPhone.

- Live at `https://reubenpoon.github.io/shot-checklist/` (GitHub Pages, public repo `reubenpoon/shot-checklist`, `noindex`).
- Ticks are saved on the phone only (`localStorage`). There is NO sync to rCRM or the laptop.
- The page is public: keep cabin numbers, booking numbers and anything private OUT of it.

## New sailing

1. Replace the `D` array, `B5`, the title and the `<h1>` in `index.html` from the rCRM shot list (`list_shot_rows`).
   - `D` is `[dayTitle, [[groupTitle, [shot, ...]], ...], "YYYY-MM-DD"]` (date empty for "Any day"; the date drives Today and opens-on-today).
   - Each shot is `[text, areaKey, videoKey, badge?]`. `areaKey` is a key of `A` (ship areas in display order; add one for a port), `videoKey` a key of `VD` (videos and Shorts in display order, from the rCRM section), and the optional `badge` a short red label for a shot that can only happen on one day ("Embark day", "Debark"). rCRM has no area field, so areas are assigned from the shot text. A shot starting "Thumbnail" gets the gold must-get marker automatically.
   - `B5` holds each day's lock screen Big 5 text, keyed by day index, copied from the `Shot List Wallpapers/<sailing>/` script. No cabin or booking numbers (the page is public).
   - `INFO` holds each shot's detail panel, keyed by id: `{kind, type, video, framing, notes}`, copied VERBATIM from the matching rCRM rows (`photoVideo`, `shotType`, `videoLabel`, `framing`, `notes`), cabin numbers replaced with "your cabin". A Sonnet subagent can build it as JSON and the page takes it inline.
   - Checkbox ids are positional (`c{day}_{group}_{shot}`): once he has ticked anything, only APPEND shots, or his ticks move to the wrong shot.
2. Change the storage key `K` (for example `rad2612v1` to the new sailing) so old ticks do not carry over. Everything else is stored under the same prefix: `skip`, `add` (shots added on board), `fold`, `view`, `hide`, `seen`.
3. Bump `V` in `sw.js` (`shots-v3` to `shots-v4`), or the phone keeps showing the old saved copy.
4. Commit and `git push`. On the phone, open the icon once WITH internet, close it, open it again.

## Icons

`python3 make_icons.py .` redraws `icon-180.png` and `icon-512.png`.
