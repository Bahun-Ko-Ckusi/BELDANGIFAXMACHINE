# Beldangi Fax Machine LC

Website for Beldangi Fax Machine LC, an independent game studio in Shelburne, Vermont making
**Toadstool**.

Live: https://beldangifaxmachine.com (custom domain, `CNAME` file)

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Start-up film, Toadstool, screenshots, about the studio, contact |
| `contact.html` | Contact form (FormSubmit) |
| `terms.html` | Terms of Service for Toadstool and this site |
| `privacy.html` | Privacy Policy |
| `404.html` | Not-found page |
| `styles.css` | All styling: black and white like the logo, colour only comes from the game's pictures |
| `media/` | `startup.mp4` (our start-up film) and `trip.mp4` (its endless last part), the logo, and game pictures |

The logo and both films are made in the game's project by `tools/build_company_intro.py web FOLDER`
(VectorCraft, AniCraft and SoundCraft), so change them there and copy them over.

The Steam button on the home page goes to the store page of app 5671740. Steam shows its front page there until
the store page is public. After that, change "Coming soon on" if the game is out.

No build step. Edit, commit, push. After a change in `styles.css`, count up the `?v=` behind it in every page (and in
`tools/build_legal.py`), or people who were here before see the new page with the old styles. GitHub Pages serves `main` at the repo root.

When the terms or privacy policy change, update the "Last updated" date at the top
of that page.

## Legal pages

`terms.html` and `privacy.html` on this site and on the Toadstool site are generated
from one script, so the two never say different things. Edit the text in
`tools/build_legal.py`, then run it from your home folder:

```
python3 BELDANGIFAXMACHINE/tools/build_legal.py toadstoolweblink BELDANGIFAXMACHINE
```

and commit both repos. Update `UPDATED` at the top of the script whenever the text changes.
