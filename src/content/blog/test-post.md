---
title: "Test post: every part of a record on one page"
decision: "This post checks that the site builds and shows how each part of a record looks."
description: "A test post that shows the layout. Delete it before the first real post."
record: 0
pubDate: 2026-12-28
updatedDate: 2026-12-30
tags:
  - testing
keyFigure:
  value: "4.8 to 1"
  meaning: "The lowest contrast between text and the page on this site. The accessibility rule asks for at least 4.5 to 1."
  source: "measured on this site's colors, December 2026."
---

This page is a stand-in. It holds no real argument, only the pieces a record is made of, so that each one can be checked on a phone and on a wide screen. A real post opens with a question or a story in this spot.

## Context

A record starts with its one idea in the box above. The text under it explains why the idea matters, in plain words, with **key points in bold** and *names or terms in italics*. Links look [like this one](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

> A quote from someone else sits behind a line, so readers can see whose words they are.

## What the data says

The numbers below are real. They compare this site's text colors with its page color.[^1]

<figure>

![Bar chart of contrast with the page color. Ink 17.2, Body 12.4, Muted 6.7, Teal 5.2 and Amber 4.8 all pass the 4.5 needed.](../../assets/diagrams/test-post-contrast.svg)

<figcaption>fig. 1 · Contrast between each text color and the page. Higher is easier to read. · source: this site's colors, Dec 2026</figcaption>
</figure>

### The same numbers in a table

| Color | Used for | Contrast |
| --- | --- | ---: |
| Ink | Headings and main text | 17.2:1 |
| Body | Post text | 12.4:1 |
| Muted | Dates and captions | 6.7:1 |
| Teal | Links and record numbers | 5.2:1 |
| Amber | Data and key figures | 4.8:1 |

## Consequences

- A list shows what follows from the decision.
- Each point gets one line where it can.
- Code in a sentence looks like `npm run build`.

A longer piece of code gets its own box:

```js
const enough = 4.5;
const passes = 4.8 >= enough;
```

## Try this week

1. Open this page on your phone and read it to the end.
2. Turn it sideways and check that nothing is cut off.
3. Delete this post before the first real one goes live.

## Updates

- **2026-12-30:** Added the chart, the table and the other parts of a record to this test post.

## References

[^1]: W3C, "Understanding Success Criterion 1.4.3: Contrast (Minimum)", WCAG 2.2, <https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html>. Normal-size text needs at least 4.5 to 1.
