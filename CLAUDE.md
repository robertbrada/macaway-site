# MacAway site — house rules

The site that sells MacAway, a menu bar app that locks your Mac when you walk away from it.
Astro with no client framework — nine pages, `/`, `/how-to-lock-your-mac`,
`/guides/automatically-lock-your-mac-when-you-walk-away`, `/lock-mac-with-airtag`,
`/alternatives/near-lock`, `/privacy`, `/terms`, `/thanks` and `/lost-key` — plus `worker/`, the Cloudflare Worker that takes the money and issues the licence keys.

## Wording

The page is read by people whose first language is not English. Write for them.

- **Short, ordinary words.** "It works without the internet", not "fully offline
  operation". "A flat battery", not "a depleted power source". If a word would make
  someone reach for a dictionary, it is the wrong word.
- **Say what the thing is, not what it is called.** Headings describe the section:
  "What the icon means", not "One look tells you if you're covered". Invented product
  phrases read as marketing and get skipped.
- **Actionable headings where there is a choice to make.** "Choose how it locks" beats
  "Two settings, one switch".
- **Second person, present tense.** "Your Mac locks itself", not "the Mac will be
  locked".
- **One idea per sentence.** Two short sentences beat one with a semicolon.
- **No em-dash pile-ups, no "simply", no "seamlessly", no "powerful".**

Headings that are currently right, as a reference for tone: *Forgot to lock your Mac?*
· *How it works* · *Unlock when you come back* · *Choose how it locks* · *What the icon means* ·
*Nothing leaves your Mac*.

**Careful, not complete.** Nothing on the page may be false, and nothing should hand a reader a
reason to doubt the app that the app does not deserve. The page does not have to list every
limit either: the edge cases live in the app repo's `docs/decisions.md`, not here. This matters
most in the FAQ, the privacy rows and `/privacy`.

## Design

- Clean, friendly, professional. Restraint over decoration — the app does one small
  thing, and the page should look like it.
- **Icons must carry meaning.** The drawings over the three steps of *How it works* tell the
  story on their own, so they belong. An icon chip beside a list item
  whose heading already says it is clutter, so it does not. The four places in *Where it helps*
  carried small green line icons from 2026-11-24, to catch the eye when they stood alone under
  the hero. Under the three drawings they made the section look busy, so they went
  (2026-12-22).
- **What it does comes straight after the hero**: two ruled groups with plain labels, *Locking*
  and *Unlocking and other features*. It lists what MacAway does on its own. What you do by
  hand (pausing one device, turning locking off for a while, sleep after locking, keyboard
  shortcuts) went on 2026-12-23. So did *Locks if your phone dies*, which the promises and the
  questions already say. Labels that sold, like "Stays out of your way", read as marketing
  (2026-12-22). A new feature gets a line only after it is checked against the app.
- **How it works ends in one quiet row** under a light rule: *Menu bar icon*, the six shields
  in a line with no box, a size below the steps, so the drawings stay what you look at.
- **Where it helps has a green band of its own, straight after How it works:** step 3 played
  out in four places. The label and one line on the left, four ruled rows on the right, each
  the place, what you do, then step 3's dotted trail and what your Mac does. Words only. Tried
  before, all on 2026-12-22: a strip under the hero pushed the feature list down, large type
  above the price was far too loud, a row under the steps, with an icon by each place, made
  How it works look overloaded, and on Unlock's white band it read as part of unlocking.
- **No uniform card grids.** Four identical rounded boxes each with a tinted icon square
  reads as filler. Hairline-divided rows in a two-column block read as considered.
- **The app is shown in light mode, in all three pictures of it:** the hero's menu, the settings
  panel and the gear menu (2026-12-28). The dark ones were the heaviest thing on the page and did
  not match the banner. They use the Mac's own font, macOS's blue and the `--app-*` colours in
  `tokens.css`, which are for these pictures only. The shield and the signal icons are the
  exception: they use the site's `--green`, because Apple's green, which the app shows, looked
  dull beside the logo. The hero's menu and the gear menu sit on `.mac-screen`, a slice of
  wallpaper in `base.css`, or a white menu is lost on a white band.
- **Controls copied from the app should look like the app's.** The mode switch is
  content-width and centred with a 7-9px corner, not a full-width pill.
- **The questions on the home page answer only what the page has not said.** There were thirteen,
  and five of them repeated the price panel, the promises or the obvious (2026-12-30). Before adding
  one, look for the answer further up.
- A section that needs only a small label gets one `h2.eyebrow` rather than an eyebrow
  plus a headline that repeats it. Keeping it an `h2` keeps the document outline.
- Let a section's picture, heading and one subtitle do the work before adding anything
  else.
- Simple, predictable colour: a white band, a green-tinted band, a neutral grey band for
  the section the settings panel sits on, ink for text, one green that means
  "MacAway is doing its job", and amber only where the app itself uses amber: *Locking soon*.
  Modes have no colour of their own, because since 1.1.0 the app gives them none.
  Everything lives in `src/styles/tokens.css`; do not invent colours
  further down.
- Every icon the site declares is the header's shield, a green shield with a dark lock, never
  the app's own icon. `public/favicon.svg` copies `src/components/ShieldMark.astro` with the
  ink and green tokens written out. `public/favicon.ico` is rendered from that SVG with sharp,
  as 16, 32 and 48px PNGs packed into one ICO. `public/apple-touch-icon.png` is the same SVG,
  352px on a white 512px square, so it survives Google's circle and the iPhone's rounded corners.
  Change all four together. Google shows the largest icon a page offers: while the touch icon
  was the app's icon, search results showed a white shield on a green square (2026-12-22). The ICO exists because Google Search reads no SVG
  icon — its supported list is BMP, GIF, ICO, PNG, JPEG, PPM and TIFF — so without it the
  search result shows a blank globe. It is declared first, with `sizes="32x32"` so Chrome
  still takes the SVG and fetches only one file.
- Typeface is Satoshi, self-hosted in `public/fonts`. Nothing is loaded from a third
  party — the privacy page says so, so keep it true. It is under ITF's Free Font
  Licence, which forbids modification **including subsetting and format conversion**, so
  never "optimise" the woff2; ship it exactly as downloaded. See
  `public/fonts/satoshi-NOTICE.txt`. One exception: the pictures
  of the app and the hero's menu bar clock use the visitor's system font (`--app-font`), which on
  a Mac is the app's own. Nothing is loaded.
- **The hero menu hangs from a drawn slice of a Mac screen** (`Hero.astro`): a clear
  menu bar as macOS 26 draws it, with the shield centred over the menu, in the page's own
  tints. The menu itself can lag the app, numbers and all; the menu bar is what says "menu bar
  app".
- **`MenuPicture.astro` is that screen and menu,** shared by the hero and the pages people find
  through a search. Only the hero plays it.
- **The hero menu is a drawing, and it plays the app's first minute once.** The page around it
  sits still, so the picture moves to be looked at: the screen comes up, the menu opens from
  its icon showing "Off", then MacAway turns on. `src/assets/hero-menu.svg` is inlined.
  It was drawn over a render of the app's `MenuContentView` in light mode, one unit to a point,
  with the text as outlines, and without the Caffeine row. The parts that move are tagged by
  class (`m-track`, `m-knob`, `m-shield`, `m-title`, `m-row`, `m-signal`), and `m-off` tags the off
  shield and the word "Off". Keep those tags when the menu changes. An inline script sets `data-play` before the first
  paint, and once the picture is in view adds `shown`, `open` and `on` to `data-stage`; the
  CSS hangs off those. Without the script, or with reduced motion, the picture is simply there,
  on.
- **The snow on the Christmas price is the only other thing that moves,** and only until
  1 February. It falls in the price panel and is gone before the facts. With reduced motion
  the flakes stand still.
- **The three drawings in *How it works* are one idea each** (`HowItWorks.astro`, parts in
  `src/components/how/`): a phone and a watch, the phone picked with a green tick, the Mac and the phone talking
  over Bluetooth, then the phone gone and MacAway's shield on a dark lock screen. The same
  MacBook and iPhone at the same scale in all three, in the page's tints, with nothing else on
  the screens and no words. A busier version with menus and windows read as clutter
  (2026-12-13). A chart of the signal, drawn with the app's real rule, is parked unused in
  `SignalChart.astro`.
- **`mailto:` on phones only.** On a desktop it opens a mail client plenty of people have
  never set up, so there the address is plain text to read and copy; under 720px it
  becomes a tappable link. `src/components/CopyEmail.astro` does both, and the address
  lives once, in `src/lib/links.ts`. No copy button — it read as clutter.
- An icon set beside text scales in `em` with that text, and is centred on the cap
  height of the first line, not on the line box. A fixed-pixel icon next to a heading
  that scales needs a different nudge at every breakpoint, which is how it ends up
  looking off.
- **`public/og.png`, the shared banner, shows the app's real menu,** so it goes stale when the
  menu changes. Redraw it at 1200x630 and raise the `?v=` in `Base.astro`, or X, Slack and
  Reddit keep showing the old one. The menu is `MenuContentView` from the app's repo, rendered in
  light mode with one device and cut off under the modes, because the whole dark menu was too
  heavy at the size LinkedIn shows it. Three things differ from the render: the blue switch, which
  renders grey outside the running app, the dark lock in the shield, which the app shows white in
  light mode, and the site's green in place of Apple's. No price, trial or version in it: it still said $14 after the price went
  up on 2026-12-12. Its headline and the line under it are the hero's, so change both together.

## Claims about the app

**Never state something about the app without checking the source.** The app is a
separate repo at `~/Documents/Personal/macaway` (Swift, `mac/Sources/MacAwayCore`). The
site's own older copy is not evidence.

Verified against 1.1.0 on 2026-11-10, and worth re-checking before you lean on any of it:

- **AirPods and an AirTag can be followed like a phone.** The app offers any Apple device macOS
  can name (`CentralController.noteCandidate`), and both answer `readRSSI` (V19 in the app's
  `docs/hardware-findings.md`). The owner followed both and they locked on 2026-12-23. An AirTag unlocked the Mac on
  2026-12-30. MacAway
  connects to each device it follows to read its signal, so never write that it "only listens".
- The app contacts one thing: its own update feed at `macaway.app/appcast.xml`, through
  Sparkle. Nothing else — no analytics, and the licence is checked on the Mac. Any claim that
  it "connects to nothing" is now wrong.
- **The password, only with auto-unlock on.** "Unlock when I come back" in the gear menu is
  off until turned on (`System/AutoUnlock.swift`). Turning it on asks for the login password
  and keeps it in the login keychain, not synchronised, so it never leaves the Mac. Turning it
  off deletes it. It is read only to type it at the lock screen. With it off, MacAway holds no
  password. Locking still goes through `SACLockScreenImmediate` in the private
  `login.framework`. "It never sees your password" is now wrong, unconditionally said.
- **Permissions.** `mac/Resources/Info.plist` declares only
  `NSBluetoothAlwaysUsageDescription`, and locking needs nothing else. Auto-unlock adds
  Accessibility, which has no plist key: macOS asks only when auto-unlock is turned on
  (`GuardController.turnOnAutoUnlock`). "One permission" is true of locking only.
  From 1.5.0 (released 2026-12-23), switching modes by Wi-Fi network adds
  Location: `NSLocationUsageDescription`, `NSLocationWhenInUseUsageDescription` and the
  `com.apple.security.personal-information.location` entitlement. macOS asks only when the rule
  is turned on (`GuardController.setModeByNetwork`). The app reads the network's name
  (`CWInterface.ssid`) and never asks for a position. Never write "does not ask for your
  location" again.
- **When it unlocks** (`GuardController.considerUnlocking`, `App/ReturnEvidence.swift`): only
  after a followed device has read away while the screen was locked, then no device reads away
  and the strongest reads −60 dBm or better. One try per lock, and the gear menu says so if it
  failed. The strongest device can be a phone left on the desk, so do not promise that *you*
  must be close: promise that a device had to leave and come back.
- A followed device going quiet counts as away whatever the cause
  (`App/FollowedDevice.swift`). But when the Mac's *own* Bluetooth is unavailable,
  nothing counts as away (`App/GuardController.swift`) — so "if it can't tell, it locks"
  is true of the device and must not be widened to the Mac.
- **Modes**, from `App/LockMode.swift`: a Mac starts with Normal (−80 dBm, 15 s) and Strict
  (−65 dBm, 5 s), and the user renames, retunes, adds and removes them. Home and In public
  are gone. The slider ends (-60 to -95 dBm), the ten waits and the unlock line (-65 to -50 dBm, -60 to
  start, the same in both modes) are `LockSettings`'.
  `src/components/LockPanel.astro` mirrors all of it; if they change in the app, change them
  here.
- The menu says *Not protected* when macOS waits a minute or more before asking for the
  password after a lock (`System/PasswordGracePeriod.swift`). True, but not on the page: it
  invites the question of whether a lock holds.
- `src/components/GearMenu.astro` copies the gear menu item for item from
  `MenuContentView.settingsMenu`. Change it when that menu changes.

## Search engines

`docs/seo.md` logs what was done for search, the accounts, the backlog and what waits on Robert.
The `seo` skill (`~/.claude/skills/seo`) holds the checklist and a checker for the live site.
Add to the log whenever a title, description, page, share image or icon changes.

After a deploy that adds or changes pages, tell Bing, Seznam and the other IndexNow engines:
`python3 -I ~/.claude/skills/seo/scripts/indexnow.py https://macaway.app 26b346568e77d21fafcb7360c5ea3dbf --sitemap`.
It needs `public/26b346568e77d21fafcb7360c5ea3dbf.txt`, so keep that file.

Decided on 2026-12-23, after another agent's SEO proposal:

- The title and the meta description carry the words people search for: *lock your Mac
  automatically when you walk away*, and the four devices. A keyword line
  under the H1 was proposed and turned down, because it was jargon and broke the hero.
- The H1 names the problem, "Forgot to lock your Mac?", and the line under it answers it. It
  replaced "Walk away / Your Mac locks" on 2026-12-28, because the title already says that. The
  green line goes under "lock", never under a word like "unlocked": green means safe.
- **No FAQPage schema.** Google stopped showing FAQ results in Search on 7 May 2026 (its own
  changelog), so it would change nothing and be a second copy of the questions.
  The SoftwareApplication schema stays built from `pricing.ts`. Google shows it as a result with
  a price only once there are reviews, so leave out `aggregateRating` until real ones exist.
- **Competitors are never named on the home page.** The one exception is the footer's *Near Lock
  alternative* link, to the page that compares the two (2026-12-30). Every fact about the other
  app needs a source and a date. EU rules allow comparative advertising only when it is objective
  and can be checked. A page that compares apps on sale today must
  include ProximityLock, the closest match.
- **The Near Lock page compares Near Lock and MacAway, and names no other app.** A section on other
  apps was written twice and taken out (2026-12-30). As a list of what they offer, it sold them. As
  *Why MacAway and not another app*, it sounded pushy. Say what MacAway does, and let the reader
  compare.
- Turned down: separate pages for coworking and for offices. They repeat *Where it helps*, and
  Google rates pages written for each variant of a search badly. A footer full of links went
  for the same reason.

## The worker

`wrangler.jsonc` carries `assets` for the built pages and `main` for `worker/`, so the worker
runs only for paths with no file behind them.

- `/buy` asks Stripe for a Checkout Session and redirects to it. Deliberately not a Payment
  Link: a link cannot set `cancel_url`, so leaving checkout dropped people on stripe.com.
  It also sets `allow_promotion_codes`, without which Checkout shows no code field at all.
  Stripe never says whether codes work under Managed Payments. They do: checked on the live
  checkout on 2026-10-06, where a 30% code took $14.00 to $9.80.
- While `CHECKOUT_DISCOUNT` runs, `/buy` puts its coupon on every checkout and leaves the code
  field out, because Stripe refuses both on one checkout. Checked in the sandbox on 2026-12-12:
  30% took $19.00 to $13.30, and with the end date past, $19.00 and the code field came back.
- **The price includes tax** (`tax_behavior: inclusive`, D-047 and D-063 in the app's
  `docs/decisions.md`), and the page says so under the price and in the buying steps. Other apps
  add tax at checkout, so this matters to buyers. Say "no tax is added", never "nothing is
  added": Stripe offers the buyer's own currency at its rate plus 4% (CZK 285.52 against $11.99,
  seen on the live checkout on 2026-12-22). A new price must stay inclusive.
- `/api/licence?session_id=…` refuses anything unpaid, then returns the key. `/thanks` fetches
  it and shows it.
- `/api/stripe-webhook` verifies Stripe's signature and emails the same key through Resend.

The key is a function of the Checkout Session id, so one purchase always yields one key and
nothing has to be stored: there is no customer list and no order table here. Of everything
Stripe hands over, only `customer_details.email` is read; the buyer's name and home address are
left alone, and the privacy page says so.

`worker/licence.ts` has to keep matching `Licence.swift` in the app's repo. `npm test` checks it
against the same vector that repo's own tests pin, so a drift fails loudly rather than shipping
keys the app rejects.

Four secrets, set with `wrangler secret put` and never readable afterwards: `STRIPE_SECRET_KEY`
(restricted — Checkout Sessions write, Prices and Products read, which is all the worker calls),
`STRIPE_WEBHOOK_SECRET`, `LICENCE_PRIVATE_KEY` (PKCS#8, because Workers refuse a raw private
key) and `RESEND_API_KEY`. `CHECKOUT_PRICE_ID` and the two addresses are plain vars in
`wrangler.jsonc`, and the live price must be swapped together with the live secret key.

## Counting clicks

PostHog counts page views and clicks. `src/lib/analytics.ts` is all of it, started from
`Base.astro` so every page has it.

- **One listener counts every link, button and FAQ question**, so a new button is counted
  without a call being added for it. `data-track="download"` names that element's event
  `download_clicked`; anything without one is `link_clicked`. `data-track-place` is how the
  Download buttons are told apart.
- **No autocapture, no session replay, and no cookie**, whatever the PostHog project's own
  settings say. `persistence: 'memory'` is why the site needs no consent banner; the cost is
  that someone counts as new on every page load, so visitor counts are really visit counts.
- **Every address is cut at the first `?`.** `/thanks` carries the Stripe session id, and the
  licence key is worked out from that id. The scrubbing goes by the look of the value, not by
  a list of property names, because PostHog sends the address under several. `utm_*` arrives
  separately and survives, so campaigns still work.
- Without `PUBLIC_POSTHOG_KEY` nothing is loaded and nothing is sent, and PostHog drops out of
  the build. Set it in Cloudflare's build settings, or in `.env.local` to try it locally.
- **The privacy page says what is counted.** Change it whenever this changes.

## Building

`npm run dev` serves on 4321. `npm run build` and `npm test` are the gates — `npm run check`
needs `@astrojs/check`, which is not installed. Node runs the TypeScript tests directly, so
there is no test framework to install. Deploying is a push: Cloudflare builds `main`.
