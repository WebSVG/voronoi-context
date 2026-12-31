# Better results in Google

Opened 27 December 2026. [Implementation and checks](implementation.md)

Outcome: people who find the editor in Google see what it is, with a picture where Google shows one.

## Facts from Google's documentation

- The choice of the small picture beside a result is automatic, but a page can suggest one with `og:image`.
- A star or price line for an app needs real ratings shown on the page, so we don't have it and don't invent it.
- Videos are only listed for pages whose main content is the video.

## Next action, by the owner

In [Search Console](https://search.google.com/search-console), choose voronoi-editor.web.app, paste each address into the top field and click **Request indexing**. The daily quota was used up on 27 and 28 December 2026. The guide was still unknown to Google on 31 December.

- `https://voronoi-editor.web.app/`
- `https://voronoi-editor.web.app/app/guide.html`

`sitemap.xml` is online since 31 December 2026. Open **Sitemaps** there, enter `sitemap.xml` and click **Submit**. Google may take days or weeks, and a sitemap is no guarantee.

## Exit checks

- [x] Title, description, picture and main address are on both pages.
- [x] `sitemap.xml` and `robots.txt` are on Firebase.
- [ ] The sitemap is submitted in Search Console, by the owner.
- [ ] Indexing is requested for both addresses.
- [x] `favicon.ico` holds a picture larger than 48 pixels.
- [x] That icon file is on Firebase.
- [ ] Google shows the new title and icon. It can take days or weeks.
