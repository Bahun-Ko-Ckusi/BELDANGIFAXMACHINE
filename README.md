# Beldangi Fax Machine LC

Website for Beldangi Fax Machine LC, an independent game studio in Shelburne, Vermont making
**Toadstool**.

Live: https://beldangifaxmachine.com (custom domain, `CNAME` file)

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Start-up film as the loader, then Toadstool with one screenshot, about the studio, contact |
| `contact.html` | Contact form (FormSubmit) |
| `terms.html` | Terms of Service for Toadstool and this site |
| `privacy.html` | Privacy Policy |
| `404.html` | Not-found page |
| `toad-stool/` | The Toadstool site, at https://beldangifaxmachine.com/toad-stool/ |
| `grow.js` | Grows the mushrooms on the first screen while the page scrolls by. The page never waits for them. A phone gets one, picked at random |
| `logo.js` | Prints the frog out of a logo under the mouse. The Toadstool site has the same file |
| `styles.css` | All styling: black and white like the logo, colour only comes from the game's pictures |
| `media/` | `startup.mp4` (our start-up film), `trip.mp4` (the frog dancing for ever), `grow/` (the game's mushrooms from pin to open cap, 72 pictures to a sheet, and `grow.json` with the place of each picture), `print.webp` and `print_small.webp` (the frog printing out of the logo), the logo, and game pictures |

The logo, the start-up film and the dancing frog are made in the game's project by `tools/build_company_intro.py web FOLDER`
(VectorCraft, AniCraft and SoundCraft), so change them there and copy them over.

The film plays when somebody arrives or reloads. It cannot be skipped. `startup.mp4` has no sound in it, because phones stop a
film with sound that starts by itself; `startup.m4a` plays next to it. Most browsers hold the sound back until the first touch,
click or key, and then it comes in with the film. A phone in battery saving mode plays no films, so it gets `startup.webp`
(and `trip.webp` for the dancing frog). It does not play for people who come
back from another page here, follow a link to one section, or asked their device for less motion, and the site opens by
itself if the film cannot play or stands still for a few seconds.

The Steam button on the home page goes to the store page of app 5671740. Steam shows its front page there until
the store page is public. After that, change "Coming soon on" if the game is out.

No build step. Edit, commit, push. After a change in `styles.css` or in a picture or film, count up the `?v=` behind it in every page (and in
`tools/build_legal.py`), or people who were here before see the old one. GitHub Pages serves `main` at the repo root.

When the terms or privacy policy change, update the "Last updated" date at the top
of that page.

## Legal pages

`terms.html` and `privacy.html` on this site and on the Toadstool site are generated
from one script, so the two never say different things. Edit the text in
`tools/build_legal.py`, then run it from this folder:

```
python3 tools/build_legal.py toad-stool .
```

and commit both repos. Update `UPDATED` at the top of the script whenever the text changes.
