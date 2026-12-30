# phone-checklist

The sailing shot checklist as an offline home-screen web app for the iPhone.

- Live at `https://reubenpoon.github.io/shot-checklist/` (GitHub Pages, public repo `reubenpoon/shot-checklist`, `noindex`).
- Ticks are saved on the phone only (`localStorage`). There is NO sync to rCRM or the laptop.
- The page is public: keep cabin numbers, booking numbers and anything private OUT of it.

## New sailing

1. Replace the `D` array, `INFO`, the title and the `<h1>` in `index.html` from the rCRM shot list (`list_shot_rows`).
   - `D` is `[dayTitle, [[groupTitle, [shot, ...]], ...], "YYYY-MM-DD"]` (date empty for "Any day"; the date drives Today and opens-on-today).
   - Each shot is `[text, areaKey, videoKey, badge?]`. `areaKey` is a key of `A` (ship areas in display order; add one for a port), `videoKey` a key of `VD` (videos and Shorts in display order, from the rCRM section), and the optional `badge` a short red label for a shot that can only happen on one day ("Embark day", "Debark"). rCRM has no area field, so areas are assigned from the shot text. A shot starting "Thumbnail" gets the gold must-get marker automatically.
   - `INFO` holds each shot's detail panel, keyed by id: `{kind, type, video, framing, notes}`, copied VERBATIM from the matching rCRM rows (`photoVideo`, `shotType`, `videoLabel`, `framing`, `notes`), cabin numbers replaced with "your cabin" and other people's names replaced with a role (guest, child). A Sonnet subagent can build it as JSON and the page takes it inline.
   - Checkbox ids are positional (`c{day}_{group}_{shot}`): once he has ticked anything, only APPEND shots, or his ticks move to the wrong shot.
2. Change the storage key `K` (for example `firenze2612v1` to the new sailing) so old ticks do not carry over. Everything else is stored under the same prefix: `skip`, `add` (shots added on board), `fold`, `view`, `hide`, `seen`.
3. Bump `V` in `sw.js` (`shots-v7` to `shots-v8`) and `VER` in `index.html` to match (shown at the bottom of the page), or the phone keeps showing the old saved copy.
4. Commit and `git push`. On the phone, open the icon once WITH internet, close it, open it again.

Mid-sailing, never delete or reorder a shot in `D`: add new ones as a new day group at the end (the Day view shows the last group first), hide a replaced one by adding its id to `GONE`, and tick footage-confirmed ones once with `SEED`. Empty both sets when `K` changes for a new sailing.

## Icons

`python3 make_icons.py .` redraws `icon-180.png` and `icon-512.png`.

## Quick tips page (`tips/`)

A second home-screen app ("Tips", gold icon) at `https://reubenpoon.github.io/shot-checklist/tips/`: every rCRM quick tip, filtered by Rating x When x Area (pick chips from several rows to cross them), grouped by Area, When, Rating or Category.

- `tips/index.html` is GENERATED. Edit `tips/template.html`, then `python3 tips/build.py --bump` (reads `Claude/Quick Tips (Live).csv`, bumps `tips-vN` in `tips/sw.js` and the page's `VER` together), commit, `git push`. Refresh it before each sailing so new tips are on the phone.
- `tips/tags.json` is `{tip id: [area, when]}` for to-film tips, assigned by judgment (rCRM has no area or sea-day field). `build.py` lists to-film tips that are not in it (area then guessed from the category): have a Sonnet subagent tag those and add them. Area keys are `AREAS` in `build.py`; when keys are `sea portday emb deb any home`.
- A day filter (Sea day, Port day, Embark, Debark) also shows the Any day tips, day-only ones first.
- Phone-only state under the `qt1` prefix: `tick` (filmed, with the date), `kill` (his kill flag), `note` (his own note per tip, written in the i panel), `star` (shortlist), `add` (new ideas), `filt`, `group`, `open` (groups and the Filters card start CLOSED, his ask; this holds the ones he opened), `hide`. Ids are rCRM ids, so everything survives a data refresh. Nothing syncs live: after the sailing he taps "Save my changes as a file" (the iOS share sheet, Save to Dropbox) or "Copy my changes", and a session applies the FILMED, KILL, MY NOTES and NEW IDEAS sections to rCRM by tip id (the file ends in a `DATA {json}` line), following the quick-tip rules in `carnival-video-triage` `references/rcrm-posting-rules.md`.
- Public page: Source shows in the i panel as "Suggested by", exactly as rCRM has it (his ruling 2026-12-11, asked and answered); `build.py` leaves out verified-source text and URLs, and scrubs emails and cabin numbers from notes.
- Both pages share one origin, so they share cache storage and localStorage. `tips/sw.js` deletes only `tips-` caches. The shot checklist's `sw.js` deletes only `shots-` caches (since v7).
