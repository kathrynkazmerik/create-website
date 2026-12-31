# Instructions for Claude

## Publishing workflow
Kathryn has authorized Claude to publish changes to this site without asking first:
- Make changes on a working branch.
- Push the branch, open a pull request into `main`, and merge it on her behalf.
- Merging to `main` publishes the live site (GitHub Pages), so check pages in a browser before merging.
- Afterwards, tell her what changed and give her the live URL (https://www.createcounselling.com/).

## Substack posts
When Kathryn says she posted to Substack, run `python3 scripts/update_substack.py`, check the Book Club page in a browser, and publish the updated `assets/data/substack.json` with the workflow above.
