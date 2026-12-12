# Ridgeliner Sites playbook

The lessons from this experiment that carry forward: what worked, what didn't, and what to skip next time.
It's written so that any future project (a different trade, a different product) can start from here instead of from zero.

Rules for keeping it:
- Lessons only. No prospect names, emails, phone numbers or other personal details (this repo is public).
- Each lesson says what was tried, the result in numbers, and the decision: **keep**, **drop**, or **retest**.
- Update it whenever a test finishes or something clearly works or fails. Rewrite stale lessons; don't just pile on.
- A lesson from one trade or audience is labeled with that audience, so it isn't over-applied elsewhere.

## Starting assumptions (Dec 11, 2026, untested)

- Audience: roofing contractors in Sun Belt states with 20+ Google reviews and no real website.
- Offer: $750 flat, live in 48 hours, optional $49/month care plan, free preview first.
- Channel: personal cold email from a new domain, 20 to 30 a day, ramping slowly, two follow-ups max.
- Deadline offer test: (A) 3 free months of care plan vs (B) $100 off, both ending Dec 31.

## What worked (keep)

_Nothing proven yet._

## What didn't work (drop)

_Nothing proven yet._

## Open questions (retest)

- Which deadline offer wins, A or B?
- Do previews get opened? Does opening one predict a reply?
- Which subject line style gets the most replies?
- Is roofing the right trade, or does HVAC respond better?

## Setup lessons

- A Cloudflare Worker (static assets) deployed from GitHub works as free hosting. The custom domain has to be attached to the Worker separately, or the site only shows on the workers.dev address.
- Add SPF, DKIM and DMARC records before sending any cold email from a new domain.
- The GitHub connection for Claude lives on its own settings page, not in the regular connectors list.
