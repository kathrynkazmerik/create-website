# CREATE counselling website

Source for [www.createcounselling.com](https://www.createcounselling.com), hosted on GitHub Pages.
Anything pushed to `main` is published to the live site automatically (usually within a minute or two).

It is a plain HTML/CSS site — no build step, no framework. Each page is one `index.html` file
in a folder named after its web address, so the URLs match the old Squarespace site.

| Page | File |
| --- | --- |
| Home | `index.html` |
| About | `about-2/index.html` |
| Services | `our-services/index.html` |
| Contact | `contact/index.html` |
| Articles list | `articles/index.html` |
| Each article | `articles/<article-name>/index.html` |

- **Styles** (colours, fonts, spacing) live in `assets/css/site.css`. The brand colours are at the top as `--coral` and `--peach`.
- **Images** live in `assets/img/`.
- **The header, menu and "Let's Talk!" footer are repeated in every page.** If you change one (say, add a menu item), change it in all of them.
- `home/` and `articles/category/*` only redirect old Squarespace links to the right page.

## Adding an article

1. Copy an existing article folder, e.g. `articles/blog-post-boundaries/`, to `articles/<new-article-name>/`.
2. Edit the title, description and body in the new `index.html`, and update the "previous/next" links at the bottom.
3. Add an image to `assets/img/` and a new entry at the top of `articles/index.html`.

Links between pages are relative (`../contact/`), so the site works both on the custom domain and on the `github.io` preview address.
