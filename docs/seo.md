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
2. **After the new pages go live:** in Search Console, request indexing for
   `/guides/automatically-lock-your-mac-when-you-walk-away/`, `/lock-mac-with-airtag/`,
   `/alternatives/near-lock/` and `/how-to-lock-your-mac/`, which changed.
3. **Try MacAway on macOS 27,** locking and unlocking. The app's repo has no record of a test on it,
   and BLEUnlock's users report that its unlocking broke there (ts1/BLEUnlock issue 193). MacAway
   types the password the same way.
4. **In a week or two:** look at the Pages report in Search Console and in Bing Webmaster Tools.
   Note here which pages are indexed.

## Backlog

1. **Aim the walk-away guide at Apple Watch.** Google suggests "lock mac when apple watch leaves" and
   "apple watch lock mac when away" (2026-12-30). Wait until Robert has followed only the Watch for a
   day: the app's `docs/next.md` expects false locks from it.
2. **A changelog page.** It shows the app is maintained. The appcast only holds the last three
   releases, so the history comes from the app repo.
3. The lost-key page's description is 41 characters. It is a utility page, so this matters
   little.

## Log

### 2026-12-30

- Search Console, last 28 days, from Robert: 3 clicks, 53 impressions, average position 36.5, 4
  pages indexed. The top query is the brand. No general query brings anyone yet.
- New page `/alternatives/near-lock/`. The brief called Near Lock discontinued. Its maker never
  said so, so the page says only what can be checked. Read on 2026-12-30:
  - App Store record (id 886882252): version 5.1, released 2018-12-12, still listed.
  - https://nearlock.me/problems.php: "major issues connecting in the background" on macOS
    Catalina, and a new version promised "until the end of October". No year is given.
  - https://nearlock.me/downloads/nearlock.dmg: HTTP 402, "billing account for the owning project
    is disabled".
  - AlternativeTo marks it "Discontinued". That is a third party's word, so it is not used.
  - Its features: https://nearlock.me/features.php and the App Store description.
- **Goes stale:** if Near Lock's download works again, that page is wrong. Check it when the page is
  next touched.
- New page `/guides/automatically-lock-your-mac-when-you-walk-away/`. It also answers "Dynamic Lock
  for Mac". `/how-to-lock-your-mac/` answered the same question, so its walk-away part moved here
  and its title and description now cover only locking by hand or with a timer.
- New page `/lock-mac-with-airtag/`. Robert tested locking with an AirTag on 2026-12-23 and
  unlocking with one on 2026-12-30.
- Home page: two questions now link to the walk-away guide and the AirTag page. The footer has a row
  for the four guides, with the only mention of Near Lock on the home page. A question about Near
  Lock was written and taken out: most visitors have never heard of it, and it stood above "Is
  MacAway safe?". Sitemap and llms.txt updated.
- The words "proximity lock", which people search for, are on the home page (first question), in
  the walk-away guide, on the Near Lock page and in llms.txt, once each and in lower case. They are
  not under the H1: a keyword line there was turned down on 2026-12-23. ProximityLock, the app, is not
  named on the site.
- An independent review found three claims to correct, now fixed: "on macOS 27" became "in Apple's
  guide for macOS 27", because nobody checked the steps on a Mac that runs it; the Near Lock table
  now lists its Apple Watch app; and its download "gave an error when I tried it" instead of "no
  longer works".
- A section on ProximityLock, Unlock and BLEUnlock was written for the Near Lock page and taken out by
  Robert. Read on 2026-12-30, for any later comparison: ProximityLock is $14.99 plus tax, needs
  macOS 14 and follows one device at a time (its changelog, 1.18.1). Unlock is $14.99 in the US,
  where Apple adds sales tax (https://developer.apple.com/help/glossary/price), and 9.99 EUR in
  Germany with tax included.
- Questions cut on the home page, from thirteen to eight. Out: a flat battery, the closed lid, the end
  of the trial, tax, and several Macs. The rest are shorter. The Near Lock and AirTag pages have no
  question list any more, because it repeated the page.
- Also from the review: the Near Lock page's title follows what people type (Google suggests "near
  lock mac" and "near lock mac download"). The Near Lock and AirTag pages open with the app's menu
  and a Download button, counted as `near-lock-top` and `airtag-top`, and the walk-away guide shows
  the menu too. Every guide says that Robert makes MacAway.
- `SoftwareApplication` moved to `src/lib/schema.ts` and is on the Near Lock page too. `FAQPage` was
  asked for and left out, for the reason in `CLAUDE.md`.

### 2026-12-28

- Share image redrawn, `?v=4`: the app's real 1.5.0 menu in light mode, and the headline "Forgot
  to lock your Mac?". The old one was too heavy on LinkedIn. The price, trial and version are out
  of it, so it no longer goes stale with them (`a182c1c`).
- Share image again, `?v=5`: the shield and the signal icon now use the site's green, not Apple's
  (`c87c7f0`). Robert updated the picture on LinkedIn the same day.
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
