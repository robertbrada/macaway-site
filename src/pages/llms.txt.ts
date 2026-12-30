import type { APIRoute } from 'astro';

import { AIRTAG_PAGE, AUTO_LOCK_GUIDE, CONTACT_EMAIL, NEAR_LOCK_PAGE } from '../lib/links';
import {
  CHRISTMAS,
  CHRISTMAS_PRICE,
  DOWNLOAD_URL,
  PRICE,
  REFUND_DAYS,
  TRIAL_DAYS,
} from '../lib/pricing';

// Built from pricing.ts so the price here cannot drift from the price on the page.
const body = `# MacAway

MacAway is a proximity lock for the Mac: it locks your Mac when you walk away from it. It follows an iPhone, Apple Watch, AirPods
or AirTag you already carry, over Bluetooth, and locks the screen when that device moves out of
range or stops answering.

## Facts

- macOS 13 or later. One build for Apple silicon and Intel.
- ${PRICE} once, tax included. No subscription. ${CHRISTMAS.percentOff}% off until ${CHRISTMAS.until}, so ${CHRISTMAS_PRICE}.
- ${TRIAL_DAYS}-day trial, no card.
- Full refund within ${REFUND_DAYS} days.
- One purchase covers every Mac you own.
- Not on the Mac App Store: locking the screen instantly needs a private macOS API.

## How it works

The Mac is the Bluetooth central and measures the distance itself. Nothing is installed on the
device and it needs no app: any iPhone, Apple Watch, AirPods or AirTag on the same Apple ID
works. There is no account and no server, and the only thing the app contacts is its own
update feed.

When MacAway cannot tell where you are, it locks. That is deliberate. A false lock costs one
click; a missed lock costs your screen.

How far you can walk and how long it waits are set by modes. A Mac starts with two, Normal and
Strict, and you can rename them, change their numbers or add your own.

MacAway can also unlock the Mac when you come back. This is off until you turn it on, and works
only after a device it follows has gone away and come back.

## Privacy

Everything MacAway remembers stays on your Mac. To lock, it needs only Bluetooth. Any other
permission is for an extra that is off until you turn it on. If you turn on unlocking, it keeps
your login password in the Mac's keychain and asks for Accessibility so it can type it. Turning
unlocking off deletes the password. If you turn on switching modes by Wi-Fi network, it asks for
Location, because macOS shares a network's name only with apps allowed to use it. MacAway never
asks where the Mac is.

## Links

- Home: https://macaway.app
- How to lock your Mac by hand or with a timer: https://macaway.app/how-to-lock-your-mac/
- How to lock your Mac automatically when you walk away: https://macaway.app/${AUTO_LOCK_GUIDE}
- Lock your Mac with an AirTag: https://macaway.app/${AIRTAG_PAGE}
- MacAway and Near Lock compared: https://macaway.app/${NEAR_LOCK_PAGE}
- Privacy: https://macaway.app/privacy
- Terms: https://macaway.app/terms
- Lost licence key: https://macaway.app/lost-key${DOWNLOAD_URL ? `\n- Download: ${DOWNLOAD_URL}` : ''}
- Support: ${CONTACT_EMAIL}
`;

// Served as a static file, which loses this charset, so a browser shows a no-break space as
// "Â ". Plain spaces keep the file ASCII.
export const GET: APIRoute = () =>
  new Response(body.replaceAll('\u00a0', ' '), {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
