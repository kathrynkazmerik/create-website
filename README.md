# CREATE counselling website

Source for [www.createcounselling.com](https://www.createcounselling.com), hosted on GitHub Pages.
Anything pushed to `main` is published automatically (usually within a minute or two) at
https://www.createcounselling.com/ (the domain is registered with Squarespace and its DNS points to GitHub Pages; the `CNAME` file sets the custom domain, so keep it). Email (MX) records stay at Squarespace: never remove them when changing DNS.

It is a plain HTML/CSS site: no build step, no framework. Each page is one `index.html` file
in a folder named after its web address.

| Page | File |
| --- | --- |
| Home | `index.html` |
| Counselling & art therapy | `our-services/index.html` |
| Groups & presentations | `groups/index.html` |
| Held Between the Lines (book club) | `held-between-the-lines/index.html` |
| Author (coming soon) | `author/index.html` |
| About | `about-2/index.html` |
| Contact & fees | `contact/index.html` |

- **Styles** (colours, fonts, spacing) live in `assets/css/studio.css`. The colours and fonts are the variables at the top.
- **Scripts** (mobile menu and the rotating CREATE headline) live in `assets/js/studio.js`.
- **Images** live in `assets/img/`. `kathryn-art.jpg` is Kathryn's watercolour, edited to sit on the page colour.
- **The header, menu, watercolour filters and footer are repeated in every page.** If you change one (say, add a menu item), change it in all of them.
- **Redirects:** `home/`, `substack/`, `rooted-and-becoming/` and the old `articles/` pages only send visitors on to the right page.

Links between pages are relative (`../contact/`), so the site works both on the custom domain and on the `github.io` address.

## Substack posts on the Book Club page

The "From the Substack" squares on `held-between-the-lines/` are drawn by `assets/js/posts.js`
from `assets/data/substack.json`. With no posts, the section stays hidden.

To update them (Kathryn says "I posted to Substack"), run `python3 scripts/update_substack.py`.
It reads `https://heldbetweenthelinesyyc.substack.com/feed` and saves the six latest posts to
that file; then publish as usual. This can't run as a GitHub Action, because Substack refuses
requests from GitHub's servers.
