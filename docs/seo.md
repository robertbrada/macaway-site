# SEO log: macaway.app

What has been done for search on this site, what is waiting, and what was turned down. The
`seo` skill (`~/.claude/skills/seo`) keeps it. The rules for wording, claims and the decisions
on what not to do are in `CLAUDE.md`, under *Search engines*.

Check the live site with:

```bash
python3 -I ~/.claude/skills/seo/scripts/check_page.py https://macaway.app/ --all
```

## Accounts

| Service | State | Since | Notes |
|---|---|---|---|
| Google Search Console | set up | 2026-10-14 | Domain property, TXT record on the Cloudflare zone. Sitemap submitted, and indexing requested for `/` and the guide, on 2026-12-23. |
| Bing Webmaster Tools | set up | 2026-12-23 | Sitemap submitted. Also how the site gets into DuckDuckGo |
| IndexNow | set up | 2026-12-23 | Key file `public/26b346568e77d21fafcb7360c5ea3dbf.txt`. Send the sitemap after each deploy that changes pages (command in `CLAUDE.md`). Crawler Hints would not do it: the site is served by a Worker. |
| Brave, Apple | nothing to set up | | |

## Waiting on Robert

1. **Links from other sites.** For a new domain these help indexing most, and they are the
   only way into Brave. Done: the portfolio, both GitHub repos and LinkedIn. Still to do:
   - AlternativeTo: submitted on 2026-12-23, waiting for approval. Once it is up, list it as an
     alternative to Near Lock, BLEUnlock and Unlock.
   - MacUpdate: submitted on 2026-12-23, waiting for approval.
   - Product Hunt when there is time.
2. **In a week or two:** look at the Pages report in Search Console and in Bing Webmaster Tools.
   Note here which pages are indexed.

## Backlog

1. **A page for an AirTag on your keys.** Since 2026-12-23 it is tested: the owner followed an
   AirTag and AirPods and both locked the Mac. Nobody else sells this angle clearly.
2. **A comparison page,** once Search Console shows which competitor names people search for.
   Every fact about the other app needs a source and a date, and ProximityLock must be in it.
3. **A changelog page.** It shows the app is maintained. The appcast only holds the last three
   releases, so the history comes from the app repo.
4. The lost-key page's description is 41 characters. It is a utility page, so this matters
   little.

## Log

### 2026-12-28

- Share image redrawn, `?v=4`: the app's real 1.5.0 menu in light mode, and the headline "Forgot
  to lock your Mac?". The old one was too heavy on LinkedIn. The price, trial and version are out
  of it, so it no longer goes stale with them (`a182c1c`).
- Share image again, `?v=5`: the shield and the signal icon now use the site's green, not Apple's.
- The home page's H1 and the line under it now use the share image's words: "Forgot to lock your
  Mac?" and "MacAway locks it for you when you walk away." The title and the description, which
  carry the search words, are unchanged.

### 2026-12-23
- Robert submitted the sitemap in Search Console, requested indexing for `/` and
  `/how-to-lock-your-mac/`, and set up Bing Webmaster Tools with the sitemap.
- `macaway-releases` and `homebrew-tap` on GitHub: the Website field is now
  https://macaway.app, and both READMEs link it and name all four devices.
- Robert added macaway.app to *Vybrané* (Featured) on his LinkedIn profile, as a card with the
  share image. MacAway submitted to AlternativeTo and MacUpdate.

- Another agent's SEO proposal was reviewed. What was taken and turned down is in `CLAUDE.md`,
  *Search engines*.
- Home page title now "MacAway: lock your Mac automatically when you walk away". The meta
  description names iPhone, Apple Watch, AirPods and AirTag and the price. New first question:
  "Does macOS lock my Mac when I walk away?" (`a72cc77`)
- *What it does* lists only what MacAway does on its own, seven features in two groups
  (`c617979`).
- New page `/how-to-lock-your-mac/`: the ways macOS locks a Mac, then how to make it lock when
  you walk away. Linked from the footer, the sitemap and llms.txt (`90d5506`).
- The checker's first run: everything passes except the home page's description length, the
  redirecting internal links and the lost-key description.
- Fixed two of those. The home description is 152 characters, so Google shows all of it. Page
  links keep their trailing slash, so they no longer redirect (`link()` in `src/lib/links.ts`).
- IndexNow set up: key file in `public/`, all 5 sitemap pages sent after the deploy (202,
  accepted). The checker now passes on the live site, apart from the lost-key description.

### 2026-12-22

- Favicon: `favicon.ico` (16, 32, 48) and a 512px `apple-touch-icon`, all the header's green
  shield. Google shows the largest icon a page offers, and it had been showing the app's icon
  (`806ab7f`).

### 2026-12-12

- Share image redrawn for the new price and 1.4.0, `?v=` raised (`2510b83`). It had shown the
  old $14 price.

### 2026-10-14

- Search Console set up as a Domain property. Google showed a blank globe because it reads no
  SVG icon, so a `favicon.ico` was added (`c89ad44`).

### 2026-10-06

- Share image (1200x630) and Open Graph tags, the sitemap, and the `SoftwareApplication` schema
  built from `pricing.ts` (`116b62f`, `469c722`, `b7ccbfd`).

### 2026-10-04

- Site opened to search engines, except `/thanks`, which shows a buyer's licence key
  (`b0a2d48`). `llms.txt` added (`63542be`).
