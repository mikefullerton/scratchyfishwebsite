# The /vocalist page

The band is moving from instrumental and groove-oriented to fronted by a singer, with the same core
sound. `/vocalist` is the ad for that singer. Code: `websites/main/src/app/vocalist/page.tsx`
(commit `01be53c`, PR #6).

## Reached only by its link

The owner shares the URL directly, and for now it is "not something you'd navigate to". So:

- No menu item, no link or banner on any page, and no entry in `app/sitemap.ts`.
- `robots` is `noindex, follow`, so search engines do not list it either. The owner asked for no
  navigation; `noindex` was our reading of that.
- The page has its own title and description, because the link preview is how most people meet it.

To make it public later, add it to `navigation.json` and the sitemap and drop the `robots` override.

## What the ad says, and must keep saying

- It seeks a **front person**. It is a vocal showcase backed by a band with deep jazz roots.
- The material is jazz-influenced covers of songs people recognize instantly (Radiohead, David Bowie,
  Echo & the Bunnymen, Tears for Fears), played so the listener hears them anew and is moved.
- The Bad Plus with Wendy Lewis is the **closest example of the idea**, not a sound to copy. The page
  says outright that the band sounds completely different.
- Playing an instrument helps but is not required. A few instrumentals may stay in the set.
- Rehearsal is Wednesdays, 6–9pm, in Campbell, CA. Gigs are to be determined.
- **No mention of money**, by the owner's instruction.
- **No links to the band's own recordings.** The recent recordings are not published on the web; the
  page asks anyone interested to request one. (The page first embedded two of the band's videos and
  linked `/video`; both were removed on 2026-12-19.)

## Covers are credited as covers

The Jekyll content called "Bedbugs and Ballyhoo" and "Dodge the Dodo" original compositions. The owner
confirmed both are covers (Echo & the Bunnymen; Esbjörn Svensson Trio). The two posts, `videos.json`
and `bio.json` were corrected.

## Shared pieces

`VideoItem` (`components/Cards.tsx`) is the video card that `/video` and `/vocalist` both use.
`CONTACT_EMAIL` (`lib/content.ts`) is the one copy of the public address.
