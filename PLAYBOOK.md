# Ridgeliner Sites playbook

The lessons from this experiment that carry forward: what worked, what didn't, and what to skip next time.
It's written so that any future project (a different trade, a different product) can start from here instead of from zero.

> **Team coordination:** every agent working on this project (scheduled runs, Chat Claude, Claude Duet) must also read **TEAM.md** at the start of each session and update its docket and handoff log before finishing. TEAM.md holds the mission, who does what, Steffan's decisions and the to-do docket. This file holds the lessons learned.

Rules for keeping it:
- Lessons only. No prospect names, emails, phone numbers or other personal details (this repo is public).
- Each lesson says what was tried, the result in numbers, and the decision: **keep**, **drop**, or **retest**.
- Update it whenever a test finishes or something clearly works or fails. Rewrite stale lessons; don't just pile on.
- A lesson from one trade or audience is labeled with that audience, so it isn't over-applied elsewhere.

## Starting assumptions (Dec 11, 2026, untested)

- Audience: roofers, HVAC, plumbers and landscapers in Sun Belt states with 20+ Google reviews and no real website. Each trade has its own landing page and its own counts.
- Pricing (set for customer acquisition, not max profit; raise prices if demand is strong): website $497 one time; care plan $29/month; Google Business Profile tune-up $149, or $99 added to a website. Market check on Dec 11: entry-level freelancers charge about $500 to $1,500 for a small site; one-time profile optimization commonly runs $300 to $500.
- Channel: personal cold email from one new inbox (no budget for more), 15 to 30 a day, ramping slowly, two follow-ups max. Free inbound channels where possible.
- Deadline offer test: (A) 3 free months of care plan vs (B) $100 off ($397), both ending Dec 31.

## What worked (keep)

_Nothing proven yet._

## What didn't work (drop)

_Nothing proven yet._

## Open questions (retest)

- Lead yield (Dec 12, all trades): about 1 in 20 strong-review contractors had a business-published email and no working site. The best source was businesses whose own site is broken on phones (old Wix or Google Sites desktop layouts): they still print an email. Do no-website leads ever have findable emails at scale, or do they need another channel? **Retest.**

- Deliverability vs pitch (Dec 14, plumbing): 45 cold emails (20 about 36 hours old, 25 about 7 hours old) drew 0 preview page loads, not even from mail-security link scanners, and 0 replies. Zero clicks of any kind points at emails not being seen (spam or Promotions) before it points at the pitch. Next: a placement test to an inbox we control and a plainer first email (one link, short footer). **Retest.**
- Link rewriting (Dec 15, all audiences): the Gmail connector rewrites every link in outgoing mail (plain URLs, HTML links, bare domains) into a google.com/url redirect that shows Google's Redirect Notice page. 45 linked cold emails got 0 preview loads, not even from scanners. Check a sent message's raw body for rewritten links before any campaign; until there's another sending path, send cold email with no links and offer the link on reply (with a note about the notice page and the address spelled out). **Keep** (retest when a new sending path exists).
- Address in words (Dec 18, all audiences): the Gmail connector rewrites URLs and bare domains but leaves an address spelled out in words alone ("example (dot) com/page"), checked on a self-send and a real sent follow-up. Use it in cold email until a sending path that keeps real links exists, and verify on a self-send first. Result so far (Dec 19, plumbing): 93 emails carrying the address in words (43 about 27 hours old, 50 about 3 hours old) drew 0 preview page loads (still 0 at the end of Dec 19, with the Dec 18 sends about 31 hours old), so typing an address out is not something cold prospects do, or the emails aren't being read. Keep it (costs nothing), but don't expect views from it; the reply ask carries the weight. **Retest** with a real-link sending path.
- Keep every promise in an email word for word with the terms page (Dec 14): "you don't pay unless you like it" drifted from "full refund if we can't deliver what you approved", and payment comes first. **Keep.**

- Which deadline offer wins, A or B?
- Do previews get opened? Does opening one predict a reply?
- Which subject line style gets the most replies?
- Is roofing the right trade, or does HVAC respond better?

## Setup lessons

- The scheduled runs' own network can't reach ridgelinersites.com, Google or image hosts. Cloudflare's Browser Rendering REST API (through the Cloudflare connector: `POST /accounts/{id}/browser-rendering/content` or `/screenshot`) can. Use it to check that live previews load and to open business photos. To "see" a photo without pulling the image into the conversation, send the screenshot bytes to a Workers AI vision model (`@cf/mistralai/mistral-small-3.1-24b-instruct` worked Dec 12; llava is deprecated). The free tier allows about 1 request per 10 seconds. **Keep.**
- Photo links (lh3.googleusercontent.com) copied from stored or cached Google profile pages expire and return 403. Take photo links from the live profile page in the same run that uses them. **Keep.**

- Lead research (Dec 12, night run): Google Maps, Facebook and most directory pages can't be read by the scheduled runs. Old Google Business Profile pages at business.google.com/v/... can, and they show the real rating, review count and review text. Search them with `site:business.google.com <trade> <state>`. **Keep.**
- Finding a business-published email is the bottleneck: on Dec 12, 1 of 3 strong no-website leads had one. Budget most lead time for emails, or find another channel for leads without one. **Retest.**

- Lead research (Dec 13, night run, network open): Google Maps loads for the scheduled runs but in its "limited view". Plumber searches still show review counts and one review snippet per business; roofing, HVAC and landscaping searches show only the star rating. Searching the same town with different keywords ("water heater plumber", "drain cleaning", "emergency plumber" ...) surfaces different real review snippets for the same business, which is how to get 2 to 3 quotes. Spoofing a desktop browser to get the full view was refused as unauthorized access, so don't. Google web search returns a robot check. **Keep** (plumbing); non-plumbing trades need another source of review counts and quotes. **Retest.**
- Email yield (Dec 13): of about 2,200 plumber listings scanned in about 250 towns, 9 became sendable leads. Best sources: listings whose website is a Facebook page or a free Wix, Square, Google Sites or Jobber page (these print an email about half the time). A phone-width check that only measures page width gives many false positives (most "too wide" sites look fine on a phone); trust no viewport tag, HTTP-only plus an old layout, or an error page instead, and look at a phone screenshot before calling a site broken. **Keep.**
- Facebook business pages were readable without login early in the Dec 13 run, then began showing a login wall. Don't try to get around it. **Retest.**
- Competitors are doing the same thing: search results for some no-website plumbers already show other people's spec sites on pages.dev. Speed and quality of the preview matter. **Keep in mind.**
- Run timing (Dec 12): the night run's batch landed in the repo at 10:18 a.m. MT, 30 minutes after the 9:47 a.m. main run checked, so a full day of sending was lost and the midday run misread it as a stalled main run. Lead batches must be pushed before the main run fires; check `git log` times before calling a run stalled. **Keep.**
- Check the sender display name on the first sent message (Dec 13): a Google Workspace account sends under its user's personal name unless the name is changed, which can make cold email look like it comes from a person. Set the brand name before sending, or say plainly in the footer that the email is made with AI. **Keep.**
- Scheduled tasks only get repo access if they were created from a chat that attached the repo (Dec 13: brief and main runs couldn't push; midday and night could). Write handoffs into the private project log as a fallback and let a run that can push relay them. **Keep.**
- Counting preview views (Dec 13): Web Analytics (GraphQL `rumPageloadEventsAdaptiveGroups`, siteTag `c8bb39e464bf40d3b60d97980691dd76`) counts only real browsers that run the beacon, so it's the clean prospect signal. Zone request logs (`httpRequestsAdaptiveGroups`, path like `/preview/%`) also show our own runs' curl checks and vulnerability scanners; filter out `curl/*` and 404s before calling anything a view. **Keep.**
- Lead scanning at scale (Dec 14, night run, plumbing): a Playwright script that reads the Maps results feed (name, rating, review count, phone, website link, one review snippet) covered about 450 towns in about 25 minutes. Of about 10,000 listings, about 2,900 plumbers had 20+ reviews at 4.5+ with a website link; an automated check (curl for emails, viewport tag, HTTP-only, error codes, free-builder hosts) flagged 34 with a published email and a weak site; 22 survived a phone screenshot and 2+ quotes. So budget about 20 towns per sendable lead. Run at most about 6 browsers at once: 20+ ran the machine out of memory and killed jobs. **Keep.**
- Don't load a preview URL before its deploy has finished (Dec 14): Cloudflare's edge cached the 404 and kept serving it after the deploy landed. If it happens, purge those URLs (zone purge_cache by file, both apex and www). Check deploy status first, then load. **Keep.**
- Builder subagents (Dec 14): giving each of several parallel agents 3–4 leads with full data (rating, count, verbatim quotes, email, site URL) plus a written brief and an assigned design direction produced distinct, checked previews in about 7–12 minutes per batch. List the fonts already used so designs don't repeat. **Keep.**
- Lead research (Dec 15, night run, plumbing): a Google Maps place page opened in the runs' browser now shows the full review list (text, first names, owner replies, review-topic counts) plus the review summary, so 3 verbatim quotes per lead come from one page load. A new search keyword ("plumbing company" instead of "plumber") surfaced mostly new businesses in the same towns. Yield: about 330 towns, 6,400 listings, 32 sendable (about 10 towns per lead). **Keep.**
- A phone screenshot that shows "upstream request failed" or a blank page can be our own proxy failing, not their site (Dec 15: 3 of 3 such sites loaded fine on a retry). Retry before calling a site broken, and never tell a lead their site is down from one failed load. **Keep.**
- Parallel builder agents repeat display fonts unless each gets the full list of fonts already used, including the current batch (Dec 15: one font landed on 3 pages built at the same time). Give each agent its own short list of fonts to pick from. **Keep.**
- Lead scanning memory (Dec 16, night run): 6 Maps browser tabs plus a 24-thread site checker running at the same time ran the machine out of memory and killed the scan at a quarter done. Run the Maps scan (4 tabs) and the site checker (12 threads) one after the other, not together. **Keep.**
- Non-plumbing trades (Dec 16, night run): Maps' limited view again showed roofing, HVAC and landscaping listings and place pages with a star rating only (no review count, no review text), while plumber pages showed both. 3 nights in a row now; non-plumbing needs another source of counts and quotes before it can meet the quality bar. **Retest.**
- Bounces can arrive a minute or more after the last send (Dec 16: the main run logged 0 bounces, but a 550 "no such user" landed a minute after its send and was only caught by the midday run). Search the inbox for mailer-daemon a few minutes after the last send, or leave the bounce count to the next run. **Keep.**
- Long Maps scans (Dec 17, night run): even 4 tabs in one browser ran out of memory after about 140 towns and failed the other 280. Relaunching the browser every 30 towns with 2 workers finished all 280 with 3 errors. Run the site checker in the background and write results line by line, since a 10-minute command limit kills it otherwise. **Keep.**
- Weak-site flags from a plain HTTP fetch (Dec 17, plumbing): of 26 sites flagged "no mobile layout" or "plain http", 6 were bot-check pages and about 10 looked fine on a phone; only about 1 in 3 flagged sites was really weak. A new keyword ("plumbing contractor") over 417 towns gave about 10,800 listings, 660 with a published email and some weakness, and 16 sendable after phone screenshots. Always judge from the phone screenshot. **Keep.**
- Review text on place pages (Dec 18, night run, plumbing): on about 1 in 3 Maps place pages the Reviews tab loads only the topic chips, with no review cards. The Overview tab still shows 3 full reviews under "Review summary" (read the main panel's text after scrolling and clicking "More"), which is enough for 3 quotes; skip leads where neither shows text. A new keyword ("plumbing repair service") over 321 towns gave about 9,700 listings, 79 with an email and some weakness, 11 built (about 30 towns per lead, lower than earlier keywords). **Keep.**
- The Gmail connector hides the spam folder (Dec 18): `in:spam` returns no threads, only a count of messages "omitted as spam" (6 total, 2 in the last 2 days). So a run can't say "spam empty" or rescue a prospect reply filed as spam; report the omitted count instead and have a human check the folder now and then. **Keep.**
- New keywords and where the leads are (Dec 19, night run, plumbing): "plumbing service" over 291 Sun Belt towns plus a partial "water heater repair" pass gave about 12,000 unique listings, about 1,900 sites checked, and 19 sendable (about 1 per 600 listings). In the Southeast (GA, NC, MS, LA), several strong-review plumbers sit on free Jobber (jobbersites.com) or Square pages with their own gmail/yahoo address; those are strong "no domain of your own" pitches and look fine on phones, so don't require a broken layout for them. Most email hits on Texas sites were the designer's or font foundry's address in the page code; check that the email belongs to the business. **Keep.**
- Builder agents stretch facts (Dec 19): even with "use only packet facts", one agent added a surname taken from the business name to a first-name-only reviewer, and another reworded a review line and still credited it to Google. After builds, grep each headline's names and claims against the packet, and keep any line credited to a review word for word. **Keep.**
- A Cloudflare Worker (static assets) deployed from GitHub works as free hosting. The custom domain has to be attached to the Worker separately, or the site only shows on the workers.dev address.
- Add SPF, DKIM and DMARC records before sending any cold email from a new domain.
- The GitHub connection for Claude lives on its own settings page, not in the regular connectors list.
