# Session: an ad for a singer at /vocalist

- **Date:** 2026-12-15
- **Session:** `80a7ebcd-ccf5-4c19-ab1d-31a353518e27`
- **Branch:** `quickfix-vocalist-page`

## Orientation

The owner wanted a `/vocalist` route that reads as a job description for a singer, because the band is
moving from instrumental to singer-fronted. It is built and merged to `main` as version 0.1.3 (PR #6).
It has not been deployed.

## Decisions

- **The page is unlisted.** The owner wants to share the link and have nothing navigate there yet. We
  added `noindex` as part of that.
- **The copy leads with "front person" and "vocal showcase".** The owner asked for this after the first
  draft, which had read as a band adding a member.
- **The Bad Plus is framed as an example of the idea only.** The owner was firm that the band sounds
  completely different and is not trying to sound like them.
- **No money talk**, by the owner's instruction.
- **Covers credited as covers.** We noticed that two songs called originals on the site share titles
  with known songs; the owner confirmed they are covers.

## Considered and rejected

- A "we're looking for a singer" banner on the home page. The owner does not want a link from the main
  page.

## Open threads

- Gigs are to be determined, so the page says so. Update it when there are dates.
- The site tagline and description still say "progressive jazz rock" with no mention of a singer. They
  will need a look once someone joins.

## Pointers

- [The page's design](../designs/vocalist-page.md)
- [STATUS](../planning/STATUS.md)
