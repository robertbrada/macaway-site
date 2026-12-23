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
| Google Search Console | set up | 2026-10-14 | Domain property, TXT record on the Cloudflare zone. Sitemap: Robert was asked to submit it on 2026-12-16; not confirmed. |
| Bing Webmaster Tools | not set up | | Also how the site gets into DuckDuckGo |
| IndexNow | not set up | | Cloudflare Crawler Hints will not do it: the site is served by a Worker |
| Brave, Apple | nothing to set up | | |

## Waiting on Robert

1. **Search Console:**
   - Open Sitemaps and check that `https://macaway.app/sitemap.xml` is listed with Success. If
     not, submit it.
   - In URL Inspection, request indexing for `https://macaway.app/` (new title, new
     description) and `https://macaway.app/how-to-lock-your-mac/` (new page).
2. **Bing Webmaster Tools:** sign in at bing.com/webmasters, add macaway.app (importing it from
   Search Console saves the verification), and submit the sitemap.

## Backlog

1. **Shorten the home page's meta description.** It is 217 characters, so Google cuts off "14
   days free, then $14.99 once". Aim for 160 or fewer.
2. **Internal links lose their trailing slash.** `link()` in `src/lib/links.ts` strips it, so
   `/privacy`, `/terms` and `/how-to-lock-your-mac` each answer with a redirect to the address
   with the slash. Keep the slash for page paths. Mind `link(BUY_PATH)`, which the worker serves.
3. **IndexNow:** add a key file to `public/`, then send the sitemap with
   `~/.claude/skills/seo/scripts/indexnow.py` after each deploy.
4. **A page for an AirTag on your keys.** Since 2026-12-23 it is tested: the owner followed an
   AirTag and AirPods and both locked the Mac. Nobody else sells this angle clearly.
5. **A comparison page,** once Search Console shows which competitor names people search for.
   Every fact about the other app needs a source and a date, and ProximityLock must be in it.
6. **A changelog page.** It shows the app is maintained. The appcast only holds the last three
   releases, so the history comes from the app repo.
7. The lost-key page's description is 41 characters. It is a utility page, so this matters
   little.

## Log

### 2026-12-23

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
  redirecting internal links and the lost-key description (Backlog 1, 2 and 7).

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
