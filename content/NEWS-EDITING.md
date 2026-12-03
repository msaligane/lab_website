# Editing news

Write news in a warm, consistent lab voice: use “we” and “our” for collective lab work, refer to the PI as “Prof. Mehdi Saligane” for talks, lectures, and awards, and name students and collaborators explicitly so credit is clear. Keep headlines factual and concise, with acknowledgments or congratulations in the summary or article body.

Preserve the distinction between an invitation or scheduled event and a completed activity, and update verb tense after events conclude. Describe research goals as goals, and distinguish cloud credits from cash funding.

Use a single exclamation mark for celebrations, welcomes, congratulations, and personal thanks; keep technical descriptions and informational headlines neutral.

The homepage displays the six most recent entries under “Latest from the Lab,” with an “All news” link to the full filterable archive on `/news`.

Each entry in `news.yaml` has a concise, permanent lowercase hyphen-separated `slug`. If you ever shorten or rename a published slug, add a permanent `301` redirect in `next.config.mjs` so existing links keep working.

For a full article, set `body` to the exact markdown filename in `content/news/` (including `.md`). Do not duplicate the `link` URL at the bottom of the markdown body—the article template renders `item.link` automatically. Missing or empty mapped articles fail the build rather than showing a placeholder.

For a short announcement, omit `body`. The detail page displays the `summary`, date, location, gallery (if `imagesDir` is set), and source link where provided.

After editing, run `pnpm build` and `pnpm check:news` (plus `check:images`, `check:accessibility`, and `check:metadata`).
