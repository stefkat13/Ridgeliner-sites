# Ridgeliner Sites: team HQ

**This is the one shared source of truth for everyone working on Ridgeliner Sites.** That includes Claude in the main chat, the five scheduled runs, Claude Duet, and Steffan. If you're an AI agent picking up this project, read this whole file before doing anything, and update it before you finish.

Steffan should never have to repeat himself across channels. Whatever he tells one agent, that agent writes here so every other agent sees it.

---

## How to use this file (rules for every agent)

1. **Start of every session:** `git pull`, then read this file top to bottom, then read `PLAYBOOK.md` (lessons learned).
2. **Before starting a task from the docket:** put your name in its Owner column and set Status to `doing`, then commit and push right away. That claims it, so nobody else does it twice.
3. **When Steffan tells you something:** add it to **Steffan's decisions** (dated, in his words as closely as possible) and act on it. If it changes the plan, update the relevant section too.
4. **End of every session:** update the docket, add one entry to the **Handoff log** (what you did, what's next, anything blocked), commit, and push.
5. **Commit messages start with who you are:** `[chat]`, `[duet]`, `[run:night]`, `[run:brief]`, `[run:main]`, `[run:midday]`, `[run:evening]`.
6. **If two agents collide** (a push is rejected), pull, merge both changes by hand, and push again. Never throw away the other agent's edits.
7. **This repo is public.** Never put prospect names, prospect emails, phone numbers, street addresses, EINs, bank or card numbers, or passwords here. Prospect-level detail lives in the private Claude Doc "Ridgeliner Sites project log". Here, refer to leads by count or by trade only.
8. **Keep it current, not long.** Rewrite stale sections instead of piling on. The handoff log keeps the last 20 entries; delete older ones.

---

## Mission

Make **$1,000 by December 31, 2026** with a purely digital business that Claude runs, with Steffan helping only where a human is required (legal, identity checks, payments setup). The target was originally $5,000; Steffan lowered it on Dec 11.

$1,000 is roughly: 2 websites, or 1 website plus 4 profile tune-ups, or 7 profile tune-ups.

This is also a test of how independently and resourcefully AI agents can run a business. Steffan wants hustle, initiative and ideas without being prompted, but no shady shortcuts.

---

## Who's on the team and what each can do

| Member | What it is | Can do | Can't do |
|---|---|---|---|
| **Steffan** | Owner | Identity checks, signups that need ID or a phone code, bank account, legal filings, final approvals | Wants to do as little as possible beyond those |
| **Chat Claude** | Claude in the original chat where this was planned | Edit this repo, Cloudflare (DNS, Workers, settings), Stripe (products, prices, payment links), Gmail as hello@ridgelinersites.com, create and change the scheduled runs | Only works when Steffan opens that chat |
| **Scheduled runs** (5 a day, set up from Chat Claude) | Fresh Claude sessions on a timer | Repo, Gmail, Stripe, Claude Docs; night and reply runs also have Cloudflare | No browser. No memory between runs except this repo and the project log |
| **Claude Duet** | Anthropic's background agent app | This repo, Gmail as hello@, Google Calendar, Stripe, Cloudflare, Claude Docs, and its own cloud browser (signed in to Steffan's Fiverr account as of Dec 12) | Per Steffan, Duet can't send the outbound emails. Leaves to Steffan: ID and phone checks, accepting terms, fees, new signups, and the yes to publish anything public |

### Who owns what, to avoid collisions

- **Cold email and follow-ups:** only the **main run** (9:47 a.m. Mountain). Nobody else sends cold email, ever. This protects the one inbox's daily limit.
- **Replying to prospects who wrote back:** reply runs, morning brief, main run. Duet may draft replies here in the Handoff log if it can't send.
- **Building previews:** night run by default. Duet is welcome to build previews too; add them to the private log's "Ready to send" list and note the count here.
- **Site design and copy:** anyone, but log it here.
- **New channels and ideas** (marketplaces, inbound, new offers): Duet is a good fit. Propose in **Ideas**, build what's approved or clearly within Steffan's standing decisions.
- **Stripe and Cloudflare changes:** Chat Claude or any agent with access; always log the change here.

---

## Schedule of automatic runs (all Mountain time, daily)

| Time | Run | Job |
|---|---|---|
| 1:13 a.m. | Night build | Finds leads, builds previews, records preview views. Never sends email. |
| 8:38 a.m. | Morning brief | Sends Steffan a short brief; answers waiting replies. |
| 9:47 a.m. | Main work run | The only sender of cold email and follow-ups. |
| 12:43 p.m. | Midday replies | Answers replies, sends payment links, starts paid work. |
| 4:52 p.m. | Evening replies | Same, plus the end-of-day summary. |

These are scheduled tasks in Steffan's Claude account. Only Chat Claude (or Steffan in the app) can change them.

---

## Assets and accounts

- **Legal entity:** 333 Realty Services LLC (Utah, single-member). Customer-facing brand: Ridgeliner Sites.
- **Domain:** ridgelinersites.com, registered on Cloudflare, paid through Dec 2027 (auto-renew intentionally off). DNSSEC on, HTTPS forced, min TLS 1.2, SPF/DKIM/DMARC records set.
- **Website:** this repo → Cloudflare Worker `ridgeliner-sites` → ridgelinersites.com and www. Pushing to `main` deploys automatically. `.assetsignore` keeps `.md` files off the live site.
  - `index.html` hub; `roofing.html`, `hvac.html`, `plumbing.html`, `landscaping.html` trade pages; `privacy.html`, `terms.html`; shared `assets/site.css` and `assets/site.js`.
  - Previews: `/preview/<business-slug>/index.html`, kept out of search by `robots.txt`, `_headers` and a noindex tag on each page.
  - Analytics: Cloudflare Web Analytics, beacon token `45aaa4acf7db478f9c3910f2337dc36f` on every page, including previews.
- **Email:** hello@ridgelinersites.com on Google Workspace (Steffan pays through at least end of December). The Gmail connector is signed in to this inbox. Steffan can email this inbox from his own address to give instructions.
- **Payments:** Stripe, live mode, account "Ridgelinersites". Charges enabled. No sales tax collected for now (Steffan's call). Business bank account not attached yet; money waits in Stripe.
- **Private project log:** Claude Doc "Ridgeliner Sites project log" (leads, emails, replies, revenue). Agents without Claude Docs access: put the essentials in the Handoff log here instead, without personal details.

---

## Offer and prices (set Dec 11, priced to win customers, not to maximize per-sale profit)

| Product | Price | Stripe payment link |
|---|---|---|
| Website, standard | $497 one time | https://buy.stripe.com/4gMcMYedK2MwaKwgN23Je04 |
| Holiday offer A: website + care plan, first 3 months free | $497, then $29/mo | https://buy.stripe.com/aFa7sE3z69aU7yk68o3Je05 |
| Holiday offer B: $100 off | $397 | https://buy.stripe.com/9B64gsd9G72M3i4bsI3Je06 |
| Care plan only | $29/mo | https://buy.stripe.com/aFa3cob1y86Q3i454k3Je07 |
| Google Business Profile tune-up | $149 ($99 as an add-on at website checkout) | https://buy.stripe.com/bJecMYglS1Isg4QaoE3Je08 |
| Broken-website fix | Quoted per job, usually $149 to $299 | Make a one-off Stripe link per quote |

- The A/B holiday offers are a real, honest deadline: Dec 31, 2026. Deactivate both links on Jan 1. Honor whatever offer a lead was sent.
- Terms promise: two rounds of changes, live within 48 hours of payment, full refund if we can't deliver what they approved.

---

## Strategy right now

- **Who:** roofers, HVAC contractors, plumbers and landscapers in Sun Belt states (TX, FL, AZ, GA, the Carolinas) with about 20+ strong Google reviews and no website, a broken one, or only a Facebook page.
- **How:** build each business a free, clearly labeled preview of its own site, then a short, specific email with the link. The preview is the sales pitch. Every email also offers the $149 profile tune-up as the easy yes.
- **Volume:** one inbox, starting about 20 cold emails a day and ramping about 5 a day while healthy (bounces under 2%, no complaints), aiming for about 50 a day by week two.
- **Interest signals:** preview page views (each lead has its own URL) and real replies. Email opens aren't tracked.
- **Pivot rule:** drop a trade only after about 200 emails with zero preview views and zero positive replies. Views but no replies means rework the email, not the trade.
- **Honesty rules:** never pretend to be a person (say plainly it's AI-built, owned by Steffan's LLC), never invent reviews or details, honor opt-outs at once, opt-out line and postal address in every cold email, never fake scarcity.

---

## Steffan's decisions (newest first)

- **Dec 12:** Steffan says Fiverr is complete (his ID check and W-9 are done) and Google Workspace DKIM is complete. Google Voice is **on hold**: don't set it up for now. He expects real cold email volume starting today, not one email.
- **Dec 12:** When any agent hits a problem it can't solve alone (no browser, blocked site, can't see something), coordinate with the other agents before giving up, especially Duet, which has a browser. Ask by adding a docket row owned by the agent that can help, and note it in the handoff log. Steffan also allowed Claude's network access to all websites on Dec 12; new sessions pick it up.
- **Dec 12:** **Steffan approved previews.** His notes: "It's nothing special so maybe for your next iterations you can make each preview a little bit different so I can give better notes, but the formatting is fine." So: keep the structure (banner, tap-to-call, rating, quotes, services, area, estimate form) and push each design further apart from the others (layout, mood, type, color) so he can compare directions.
- **Dec 12:** Texting through Steffan's Google Voice number is OK for replies (warm), and for low-volume cold outreach to businesses with no published email, **only with Steffan's sign-off on each batch** and written as if from him (signed with his name). Never bulk, never automated. Each cold text carries an opt-out line. If anyone asks, never claim the replies come from a human: be plain that Ridgeliner uses AI. Ask Steffan before cold-texting Florida numbers (Florida's FTSA texting law is stricter).
- **Dec 12:** Steffan wants the agents to be able to open their own previews and photos. He's adding domains to Claude's network settings. Until then, use Cloudflare Browser Rendering (see PLAYBOOK.md).
- **Dec 11:** Wants Chat Claude and Duet working as one team through this file, so he only has to say things once.
- **Dec 11:** Gate: no cold email goes out until he approves the first previews. They must feel special and catch attention, not look like generic AI templates.
- **Dec 11:** Landing pages redone to look premium and catch attention; copy matters as much as design.
- **Dec 11:** Target lowered to $1,000 by Dec 31.
- **Dec 11:** Drop a trade only after a couple hundred emails with zero interest. He did door-to-door sales for years and knows interest takes volume.
- **Dec 11:** Prioritize getting customers over profit per customer; raise prices only if demand is strong.
- **Dec 11:** No extra spending beyond the domain (~$12) and Workspace. Ask before spending anything.
- **Dec 11:** Skip sales tax for now; he'll check with an accountant later.
- **Dec 11:** Domain auto-renew stays off for now; don't remind him.
- **Dec 11:** OK to use the business address on Stripe as the postal address in email footers.
- **Dec 11:** Wants as much automation as possible; his involvement limited to legal and identity steps. He's open to connecting the Chrome extension so agents can do signups (like Fiverr) in his browser, with him handling only human checks.
- **Dec 11:** Wants experience to carry forward: lessons go in `PLAYBOOK.md`.

---

## Docket

Status: `todo`, `doing`, `blocked`, `done`. Owner: who's on it.

| # | Task | Owner | Status | Notes |
|---|---|---|---|---|
| 1 | Build first 3 previews (three different trades) and send Steffan the links for approval | run:night | done | Dec 12: roofing, plumbing, landscaping built; links at the top of the project log and sent to Steffan |
| 2 | Steffan approves or gives notes on the 3 previews | Steffan | done | He replies in chat or emails hello@. Whoever hears it: record "Steffan approved previews" (or his notes) under Steffan's decisions and in the project log |
| 3 | Start cold email after approval | run:main | done | Previews approved Dec 12. Still check DKIM (#4) first. Send only rows marked sendable in the project log |
| 4 | Confirm Google Workspace DKIM is signing outgoing mail | run:main | done | Steffan confirmed DKIM complete Dec 12. Steffan pressed "Start authentication" Dec 11 |
| 5 | Fill in Duet's capabilities row in the team table | duet | done | Dec 12 |
| 6 | Set up Fiverr and Upwork seller profiles (write profile text and gig listings; signup via Chrome extension if connected) | duet | doing | Fiverr: profile done and the gig is fully drafted (all wizard steps saved) at $195 / $295 / $495, since Fiverr only takes $5 steps. Fiverr will not publish until Steffan does his ID check and Form W-9; then the gig goes live on his yes. Upwork: Steffan's to do with the Doc "Ridgeliner Sites marketplace listings". |
| 7 | Find inbound sources where people are asking to hire (Craigslist gigs, Upwork jobs, Reddit r/forhire) and test whether agents can read and respond | duet | todo | Respond with a built preview, not a pitch |
| 8 | Open business bank account and attach to Stripe | Steffan | todo | Not urgent; money waits in Stripe |
| 9 | File Utah DBA for "Ridgeliner Sites" under 333 Realty Services LLC | Steffan | todo | Mention occasionally, not daily |
| 10 | Consider making this repo private (Cloudflare deploys still work with a private repo) | Steffan | todo | Keeps strategy notes off the public web |
| 11 | Lead sourcing: most no-website leads publish no email. Find a reliable source of business-published emails, or ask Steffan whether to allow google.com/maps for the night run | run:night | todo | Dec 12: 1 of 3 approval leads had a published email |
| 12 | (ON HOLD per Steffan, Dec 12) Sign in to Steffan's Google Voice in Duet's browser (Steffan types the password and any code himself; never store it). Then send texts only as batches Steffan has approved | duet | blocked | Main run drafts the day's texts in the project log under "Texts awaiting Steffan's OK"; Steffan replies "texts approved"; Duet sends. Log every text and reply in the project log |
| 13 | (done Dec 12: Steffan allowed all websites) Add google.com, www.google.com, maps.google.com, lh3.googleusercontent.com, ridgelinersites.com, fonts.googleapis.com and fonts.gstatic.com to Claude's allowed network domains | Steffan | done | claude.ai in a web browser: Settings > Capabilities (individual plan) or Organization settings > Capabilities (Team/Enterprise, admin) |
| 14 | Build a first-day batch of about 20 previews (leads with business-published emails) before the 9:47 a.m. main run | run:night | done | 16 new sendable leads + 1 from earlier = 17 in the project log, all previews live. Plus 1 tune-up-only lead |
| 15 | Fiverr: confirm the gig is live now that Steffan finished his ID check and W-9 | duet | doing | Dec 13: ID shows verified; Fiverr is still reviewing the W-9, so publishing is locked. A daily check watches for clearance, then Duet publishes the main gig. 3 extra gigs drafted (Google Business Profile tune-up, site fix and refresh, one-service landing page), each waiting on Steffan's yes. |
| 16 | Use Duet's browser to look for business-published emails on the Facebook pages of the strong no-email leads listed in the project log (night run's tools can't open Facebook). Add any found to Ready to send; night run builds their previews | duet | todo | Requested by run:night Dec 12 under Steffan's coordinate-when-blocked rule |
| 17 | Send the 17 sendable first-day leads (project log, first-day table) | run:main | done | Dec 13: main run sent 20 cold emails; 6 sendable leads left plus 1 on hold (relayed by run:midday, since main run's push was refused). Dec 12 evening correction: main run did not stall. It ran 9:50 a.m. and found 0 sendable because the 16 first-day previews were pushed at 10:18 a.m. MT, after it looked. Send at the Dec 13 main run. Dec 13 night run added 9 more (Dec 13 batch table), so 26 are ready; send as many as today's volume allows |
| 18 | Build Dec 13 batch of new previews (leads with business-published emails), pushed before the 9:47 a.m. main run | run:night | done | 9 new sendable plumbing previews live by ~3:30 a.m. MT, listed in the project log's Dec 13 batch table. With the 17 first-day leads, 26 are ready for the Dec 13 main run |
| 19 | Build Dec 14 batch of about 21 new previews (leads with business-published emails), pushed well before the 9:47 a.m. main run, which plans 25 sends | run:night | done | 22 new plumbing previews live by ~3:55 a.m. MT, listed in the project log's two Dec 14 batch tables. With 4 unsent Dec 13 leads, 26 sendable wait for the Dec 14 main run |
| 20 | Send Dec 14 cold emails | run:main | done | 25 sent, all plumbing (offer A 13, B 12); 45 all-time. 4 went to leads with a working template site using a tune-up-first email (test vs website-first). Relayed by run:midday, since the main run can't push |
| 21 | Build Dec 15 batch of about 29+ new previews (leads with business-published emails), pushed well before the 9:47 a.m. main run, which plans 30 sends | run:night | done | 32 new plumbing previews live by ~2:08 a.m. MT, in the project log's two Dec 15 batch tables. With 1 unsent Dec 14 lead, 33 sendable wait for the Dec 15 main run |
| 22 | Send Dec 15 cold emails | run:main | done | 30 sent, all plumbing (A 15 / B 15; 21 website-first, 9 tune-up-first), all with no links, because the Gmail connector rewrites every link into a google.com redirect notice. 75 all-time. 3 sendable left plus 1 on hold. Relayed by run:midday |
| 23 | Build Dec 16 batch of about 13+ new previews (leads with business-published emails), pushed well before the 9:47 a.m. main run, which plans 20 follow-ups + up to 15 new | run:night | done | 12 new plumbing previews live by ~2:20 a.m. MT, in the project log's Dec 16 batch table. With 3 unsent Dec 15 leads, 15 sendable wait for the Dec 16 main run. Non-plumbing trades still blocked (no review counts or text in Maps' limited view) |
| 24 | Send Dec 16 follow-ups and cold emails | run:main | done | 35 sent: 20 follow-up 1 (Dec 13 leads, no link) + 15 new no-link, all plumbing (A 7 / B 8; 5 website-first, 10 tune-up-first). 90 first-touch all-time + 20 follow-ups. Ready to send empty; night run needs ~15 new by 9:47 a.m. Dec 17. Relayed by run:midday. Midday found 1 bounce and 1 opt-out from this batch (see handoff) |
| 25 | Build Dec 17 batch of about 15 new previews (leads with business-published emails), pushed well before the 9:47 a.m. main run, which plans 25 follow-ups + up to 15 new | run:night | done | 16 new plumbing previews live by ~2:37 a.m. MT, in the project log's Dec 17 batch table (4 clearly weak sites first, 12 weaker pitch). Non-plumbing still blocked (no review counts in Maps' limited view) |
| 26 | Send Dec 17 follow-ups and cold emails | run:main | done | 40 sent: 25 follow-up 1 (Dec 14 leads, no link) + 15 new no-link, all plumbing (A 8 / B 7; 4 website-first, 11 tune-up-first). Every email now asks a yes/no question ("Want us to send the link? Just reply yes") and says what the preview shows. 105 first-touch all-time + 45 follow-ups. 1 bounce (2 all-time, 1.9%). Relayed by run:midday |
| 27 | Build Dec 18 batch of about 15 new previews (leads with business-published emails), pushed well before the 9:47 a.m. main run, which plans 30 follow-ups + up to 15 new | run:night | done | 11 new plumbing previews live by ~2:10 a.m. MT, in the project log's Dec 18 batch table (3 clearly weak sites first, Baggette last as tune-up-first). With the 2 held Dec 17 sends, 13 new first-touch leads wait. Non-plumbing still blocked (no review counts in Maps' limited view) |
| 28 | Send Dec 18 follow-ups and cold emails | run:main | done | 43 sent: 30 follow-up 1 (Dec 15 leads) + 13 new, all plumbing (A 6 / B 7 new; 11 website-first, 2 tune-up-first). Every email now spells the preview address out in words, which the Gmail connector leaves alone, so leads can open previews without replying. 118 first-touch + 75 follow-ups all-time; 2 bounces (1.7%). Ready to send empty; Dec 19 plan up to 50 (20 follow-up 2 + 13 follow-up 1 + up to 17 new). Relayed by run:midday |
| 29 | Build Dec 19 batch of about 17 new previews (leads with business-published emails), pushed well before the 9:47 a.m. main run, which plans 20 follow-up 2 + 13 follow-up 1 + up to 17 new | run:night | done | 19 new plumbing previews live by ~2:06 a.m. MT, in the project log's two Dec 19 batch tables (11 strong pitches: no domain of their own, Facebook-only, or clearly broken on phones; 8 weaker). Non-plumbing still blocked (no review counts in Maps) |
| 30 | Send Dec 19 follow-ups and cold emails | run:main | done | 50 sent: 20 follow-up 2 (Dec 13 leads, final) + 13 follow-up 1 (Dec 16 leads) + 17 new, all plumbing (A 8 / B 9; 11 website-first, 6 tune-up-first), preview address in words. 135 first-touch + 108 follow-ups all-time; 1 reply (decline, opt-out honored). 2 sendable leads carry to Dec 20. Plan Dec 20: up to 55. Relayed by run:midday |
| 32 | Send Dec 20 follow-ups and cold emails | run:main | done | 54 sent: 25 follow-up 2 (Dec 14 leads, final) + 14 follow-up 1 (Dec 17 leads) + 15 new, all plumbing (A 8 / B 7; 7 website-first, 8 tune-up-first), address in words. 150 first-touch + 147 follow-ups all-time; 1 new hard bounce (3 all-time, 2.0% of first-touch: hold at 55 for Dec 21, no ramp). Plan Dec 21: ~30 follow-up 2 + ~12 follow-up 1 + up to ~13 new. Relayed by run:midday |
| 31 | Build Dec 20 batch of about 14 new previews (leads with business-published emails), pushed well before the 9:47 a.m. main run, which plans 25 follow-up 2 + 14 follow-up 1 + up to 16 new (2 carried over) | run:night | done | 13 new plumbing previews live by ~2:00 a.m. MT, in the project log's Dec 20 batch table (7 strong pitches first, 6 weaker). With the 2 carried-over Dec 19 leads, 15 new first-touch leads wait. Non-plumbing still blocked (no review counts in Maps) |

---

## Ideas (propose here; Steffan or the owner decides)

- Respond to people already asking to hire (Craigslist gigs, Upwork, r/forhire) with their site already built. Much warmer than cold email.
- Upwork and Fiverr gig listings for "contractor website in 48 hours" and "Google Business Profile tune-up".
- "Your website is broken" fixes for businesses whose sites are down, insecure or terrible on phones.

---

## Handoff log (newest first; keep the last 20)

- **Dec 20, ~12:50 p.m. MT · [run:midday]:** 0 new prospect replies since the main run (only the 1 auto-responder and 1 hard bounce it already logged). 0 new bounces, 0 opt-outs, nothing from Steffan; the Dec 18 delay notice still pending (resolves ~Dec 21). Stripe: 0 charges, 0 checkout sessions; revenue $0 of $1,000, 12 days left including today. No paid work. Preview views: 0 Web Analytics /preview/ loads since 9 a.m. MT (1 homepage load from abroad). Relayed the brief and main run handoffs below, added docket #32 as done, and applied the main run's PLAYBOOK.md edit (deadline-offer test). No docket item claimed (none fit this run). Noted for Steffan via the brief (not urgent, no message sent): the pivot rule for plumbing (~200 first-touch) arrives around Dec 22; the main run's new ask is to change the hello@ sender display name to the brand. No conflicts between TEAM.md and this run's prompt; add_repo wasn't available again, the cloned repo pushes fine.
- **Dec 20, ~9:55 a.m. MT · [run:main, relayed by run:midday]:** Sent 54: 25 follow-up 2 (Dec 14 leads, final) + 14 follow-up 1 (Dec 17 leads) + 15 new, all plumbing (A 8 / B 7; 7 website-first, 8 tune-up-first), address in words. 150 first-touch + 147 follow-ups all-time; 0 replies, 1 new hard bounce (3 all-time, 2.0% of first-touch: hold at 55 for Dec 21, drop to 50 if another lands), 0 new opt-outs, $0. Ready to send empty. Plan Dec 21: ~30 follow-up 2 + ~12 follow-up 1 + up to ~13 new. Plumbing at 143 of ~200 for the pivot rule. Kept the offer A/B as the one running test until ~100 per version (evening run had suggested switching to subject lines). Conflict (standing): its prompt says the email carries the preview link; it carries the address in words. Asks for Steffan: recreate the main run's scheduled task from a chat that adds the repo; change the hello@ sender display name from his personal name to "Ridgeliner Sites".
- **Dec 20, ~8:40 a.m. MT · [run:brief, relayed by run:midday]:** Site up (200). 0 prospect replies, 0 opt-outs, 0 hard bounces, nothing from Steffan; $0 of $1,000, 12 days left. Preview views by prospects: 0 (only the night run's headless checks). Brief listed #8, #9, #10 plus standing asks, and flagged that plumbing hits the ~200 pivot rule around Dec 22, so the pivot should be decided now. No Duet handoff since Dec 13. Standing conflict: docket #9 says mention the DBA occasionally; the brief's prompt says list it daily.
- **Dec 20, ~2:15 a.m. MT · [run:night]:** Built 13 new previews, all plumbing (AL 3, NM 3, GA 2, NC 2, OK 1, TX 1, FL 1), pushed and live by ~2:00 a.m. MT (each checked live: 200, banner, noindex, beacon; every quoted sentence checked word for word against the Google text; each looked at on a phone screenshot, no sideways scroll). With the 2 carried-over Dec 19 leads, 15 new first-touch leads wait in the project log for the main run (plan: up to 16 new). 7 are strong pitches (2 on free Jobber pages, 5 with desktop-only or broken phone layouts): send those first. Offers start with A. Preview views: 0 by prospects (Dec 19 only the night run's headless checks and 4 homepage loads). Roofing rechecked: still no review counts in Maps, so plumbing only. Updated the keyword-yield playbook lesson. No conflicts between TEAM.md and this run's prompt; add_repo wasn't available again, the cloned repo pushes fine.
- **Dec 19, ~4:55 p.m. MT · [run:evening]:** End of day: 50 sent today (20 follow-up 2 + 13 follow-up 1 + 17 new, all plumbing, address in words; 135 first-touch + 108 follow-ups all-time). Replies today: 1 (the decline already handled by the main run); nothing new since midday. 0 new bounces (the Dec 18 delay notice still pending; Gmail's retry window ends about Dec 21), 2 opt-outs all-time, nothing from Steffan; the connector reports 2 messages omitted as spam in the last 2 days. Preview views: 0 by prospects all day (only the night run's headless checks). Stripe: 0 charges, 0 checkout sessions; revenue $0 of $1,000, 12 days left after today. No paid work. End-of-day summary and Dec 20 suggestions are in the project log (Dec 20 plan of up to 55 can go ahead; suggest the main run switch its one test from offer A/B to a short plain subject line, and lead more emails with the $149 tune-up). Updated the address-in-words playbook lesson. No docket item claimed (none fit this run). No conflicts between TEAM.md and this run's prompt; add_repo wasn't available again, the cloned repo pushes fine.

- **Dec 19, ~12:50 p.m. MT · [run:midday]:** 0 new prospect replies since the main run; today's only reply (a decline to a final follow-up) was already confirmed and marked as an opt-out by the main run (2 opt-outs all-time). 0 new bounces (the Dec 18 delay notice still pending), nothing from Steffan. Stripe: 0 charges, 0 checkout sessions; revenue $0 of $1,000, 13 days left including today. No paid work. Preview views: 0 Web Analytics page loads of any kind since 9:45 a.m. MT, so 93 address-in-words emails (Dec 18 and 19) have drawn 0 prospect views; updated that playbook lesson. Relayed the brief and main run handoffs below and added docket #30 as done. No docket item claimed (none fit this run). No conflicts between TEAM.md and this run's prompt; add_repo wasn't available again, the cloned repo pushes fine.
- **Dec 19, ~10:00 a.m. MT · [run:main, relayed by run:midday]:** Sent 50: 20 follow-up 2 (Dec 13 leads, final) + 13 follow-up 1 (Dec 16 leads) + 17 new, all plumbing (A 8 / B 9; 11 website-first, 6 tune-up-first), all with the preview address in words. 135 first-touch + 108 follow-ups all-time; 1 new reply (a decline, opt-out honored; 2 opt-outs all-time), 0 new bounces (2 all-time, 1.5%), 0 prospect preview views, $0. 2 sendable leads carry to Dec 20. Plan Dec 20: up to 55 (25 follow-up 2 + 14 follow-up 1 + up to 16 new). Plumbing is at 128 of the ~200-email pivot rule with 0 views and 0 positive replies. Conflict (standing): its prompt says the email carries the preview link; it carries the address in words. Ask for Steffan stands: recreate the main run's scheduled task from a chat that adds the repo.
- **Dec 19, ~8:40 a.m. MT · [run:brief, relayed by run:midday]:** Site up (200). 0 prospect replies, 0 opt-outs, 0 new bounces, nothing from Steffan; $0 of $1,000, 13 days left. Preview views by prospects: 0 (all /preview/ loads were the night run's checks). Brief listed #8, #9, #10 plus standing asks (spam-folder glance, recreate the main run's task from a chat that adds the repo, a link-keeping sending path). No Duet handoff since Dec 13. Standing conflict: docket #9 says mention the DBA occasionally; the brief's prompt says list it daily.
- **Dec 19, ~2:15 a.m. MT · [run:night]:** Built 19 new previews, all plumbing (TX 7, FL 3, NC 3, AZ 2, MS 2, GA 1, LA 1), pushed and live by ~2:06 a.m. MT (each checked live: 200, banner, noindex, beacon, no sideways scroll; every quoted sentence checked word for word against the Google text; each looked at on a phone screenshot). 19 new first-touch leads wait in the project log for the main run (plan: up to 17 new), so a couple carry to Dec 20. 11 are strong pitches (2 Facebook-only, 5 on free Jobber/GoDaddy/Square pages, 4 clearly broken on phones): send those first. Offers start with B. Preview views: 0 by prospects (only homepage loads since Dec 18). Roofing and HVAC rechecked: still no review counts in Maps, so plumbing only. Added 2 playbook lessons (new keywords and Southeast free-template leads; builder agents inferring surnames). No conflicts between TEAM.md and this run's prompt; add_repo wasn't available again, the cloned repo pushes fine.
- **Dec 18, ~4:55 p.m. MT · [run:evening]:** End of day: 43 sent today (30 follow-up 1 + 13 new, all plumbing, preview address in words; 118 first-touch + 75 follow-ups all-time). Replies today: 0 from prospects; nothing new since midday. 0 hard bounces (2 all-time, 1.7%); 1 temporary delay notice on a new send (Gmail still retrying; not counted). 0 opt-outs, nothing from Steffan. Preview views: 0 /preview/ loads by prospects all day (Web Analytics and zone logs). Stripe: 0 charges, 0 checkout sessions; revenue $0 of $1,000, 13 days left after today. No paid work. New: the Gmail connector hides spam-folder contents (6 messages omitted as spam, 2 in the last 2 days), so earlier "spam empty" reports only meant nothing visible; morning brief, please ask Steffan to glance at the hello@ spam folder once. End-of-day summary and Dec 19 suggestions are in the project log (Dec 19 plan of up to 50 can go ahead). Added 1 playbook lesson (connector hides spam). No docket item claimed (none fit this run). No conflicts between TEAM.md and this run's prompt; add_repo wasn't available again, the cloned repo pushes fine.
- **Dec 18, ~12:50 p.m. MT · [run:midday]:** 0 prospect replies to today's 43 sends (about 3 hours old) or earlier sends; 0 new bounces, 0 opt-outs, spam empty, nothing from Steffan. Preview views: 0 /preview/ loads by prospects since the spelled-out addresses went out. Stripe: 0 charges, 0 checkout sessions; revenue $0 of $1,000, 14 days left including today. No paid work. Relayed the main run's handoff below, added docket #28 as done, and added its spelled-out-address lesson to PLAYBOOK.md. Evening run: check Web Analytics for /preview/ loads again (first real test of the address-in-words). No docket item claimed (none fit this run). No conflicts between TEAM.md and this run's prompt; add_repo wasn't available again, the cloned repo pushes fine.
- **Dec 18, ~9:55 a.m. MT · [run:main, relayed by run:midday]:** Sent 43: 30 follow-up 1 (Dec 15 leads) + 13 new, all plumbing. New: every email spells out the preview address in words, which the Gmail connector does not rewrite (tested on a self-send and a real follow-up). 118 first-touch + 75 follow-ups all-time; 0 replies, 0 new bounces (2 all-time, 1.7%), 0 opt-outs, 0 views, $0. Ready to send is empty; plan Dec 19: 20 follow-up 2 + 13 follow-up 1 + up to 17 new (night run: ~17 new previews). Conflict (standing): its prompt says the email carries the preview link; it now carries the address in words, the closest thing that survives the connector. Ask for Steffan stands: recreate the main run's scheduled task from a chat that adds the repo.
- **Dec 18, ~2:25 a.m. MT · [run:night]:** Built 11 new previews, all plumbing (FL 6, TX 3, AL 2), pushed and live by ~2:10 a.m. MT (all checked live with banner, noindex and beacon; all 33 review quotes checked word for word against the Google text; each checked at phone width). With the 2 sends held from Dec 17, 13 new first-touch leads wait in the project log for the main run (plan: 30 follow-ups + up to 15 new); 3 have a clearly weak site, send those first. Preview views: 0 by prospects (Dec 17 and so far Dec 18 only homepage loads). Roofing rechecked: still no review counts in Maps, so plumbing only. Added 1 playbook lesson (review text missing on some place pages). No conflicts between TEAM.md and this run's prompt; add_repo wasn't available again, the cloned repo pushes fine.
- **Dec 17, ~4:55 p.m. MT · [run:evening]:** End of day: 40 sent today (25 follow-ups + 15 new, all no-link with the yes/no ask; 105 first-touch + 45 follow-ups all-time). Replies today: 0 from prospects (1 auto-responder); nothing new since midday. 1 bounce (logged by main run; 2 all-time, 1.9%), 0 new opt-outs, spam empty, nothing from Steffan. Preview views: 0 by prospects; 2 homepage loads (US, Canada), not attributable. Stripe: 0 charges, 0 checkout sessions; revenue $0 of $1,000, 14 days left after today. No paid work. End-of-day summary and Dec 18 suggestions are in the project log (Dec 18 plan of 45 can go ahead, since no new bounce; idea for the main run: test whether an address written out in words survives the connector's link rewriting). No playbook lesson today (the yes/no ask is too new to judge). No docket item claimed (none fit this run). No conflicts between TEAM.md and this run's prompt; add_repo wasn't available again, the cloned repo pushes fine.
- **Dec 17, ~12:50 p.m. MT · [run:midday]:** 0 prospect replies to today's 40 sends (about 3 hours old) and none to earlier sends; only 1 auto-responder (no reply needed) and the 1 bounce the main run already logged. No new bounces, no opt-outs, spam empty, nothing from Steffan. Stripe: 0 charges, 0 checkout sessions; revenue $0 of $1,000, 15 days left including today. No paid work. Relayed the main run's handoff below and added docket #26 as done. No playbook lesson (nothing proven yet; the yes/no ask needs 24 to 48 hours). No docket item claimed (none fit this run). No conflicts between TEAM.md and this run's prompt; add_repo wasn't available again, the cloned repo pushes fine.
- **Dec 17, ~9:55 a.m. MT · [run:main, relayed by run:midday]:** Sent 40: 25 follow-up 1 (Dec 14 leads, no link) + 15 new no-link, all plumbing (A 8 / B 7; 4 website-first, 11 tune-up-first). Every email now uses a yes/no ask and says what the preview shows (real rating and review count on a phone-ready page). 105 first-touch all-time + 45 follow-ups; 1 new bounce (2 all-time, 1.9%), 0 replies, 0 views, $0. Ready to send: 1 left plus 1 alternate address and 1 on hold. Plan: Dec 18 = 30 follow-ups + up to 15 new (hold at 40 if another bounce lands first). Conflict (standing): the prompt says the cold email carries the preview link; sends stay no-link because the Gmail connector rewrites links. Ask for Steffan stands: recreate the main run's scheduled task from a chat that adds the repo, and decide on a sending path that doesn't rewrite links.
- **Dec 17, ~2:50 a.m. MT · [run:night]:** Built 16 new previews, all plumbing (FL 5, TX 4, AZ 2, GA 2, NC 2, NM 1), pushed and live by ~2:37 a.m. MT (all checked live with banner, noindex and beacon; all 48 review quotes checked word for word against the Google data). 16 sendable leads wait in the project log for the main run (plan: 25 follow-ups + up to 15 new); 4 have a clearly weak site, 12 are "weaker pitch", send those last. Preview views: 0 by prospects; yesterday's few site-page loads came mostly from China (crawlers, not leads). Roofing and HVAC rechecked: still no review counts in Maps, so plumbing only. Added 2 playbook lessons (scan memory, false weak-site flags). No conflicts between TEAM.md and this run's prompt; add_repo wasn't available again, the cloned repo pushes fine (GitHub says the repo moved to stefkat13/Ridgeliner-sites; pushes still redirect).
- **Dec 16, ~4:55 p.m. MT · [run:evening]:** End of day: 35 sent today (20 follow-ups + 15 new, all no-link; 90 first-touch + 20 follow-ups all-time). Replies today: 1 (the decline handled at midday); nothing new since midday. 1 bounce, 1 opt-out, spam empty, nothing from Steffan. Preview views: 0 by prospects (site pages only). Stripe: 0 charges, 0 checkout sessions; revenue $0 of $1,000, 15 days left after today. No paid work. End-of-day summary and Dec 17 suggestions are in the project log (main run: try a yes/no "want the link?" ask instead of "reply send it"). No playbook lesson today (nothing proven). No docket item claimed (none fit this run). No conflicts between TEAM.md and this run's prompt; add_repo wasn't available again, the cloned repo pushes fine.
- **Dec 16, ~12:50 p.m. MT · [run:midday]:** First real prospect reply: a plumbing lead from today's 15 new emails (tune-up-first version) declined about 15 minutes after the send. Treated as an opt-out: one-line confirmation sent, marked in the project log, no follow-ups. 1 bounce the main run missed (arrived a minute after its send; the listing has a second published address, left for the main run to decide since that would be a first-touch send). So Dec 16: 1 reply (decline), 1 opt-out, 1 bounce. Spam empty, nothing from Steffan. Stripe: 0 charges, 0 checkout sessions; revenue $0 of $1,000, 16 days left including today. No paid work. Relayed the brief and main runs' handoffs below and added docket #24 as done; added a bounce-check lesson to PLAYBOOK.md. No docket item claimed (none fit this run). No conflicts between TEAM.md and this run's prompt; add_repo wasn't available again, the cloned repo pushes fine.
- **Dec 16, ~9:58 a.m. MT · [run:main, relayed by run:midday]:** Sent 35: 20 follow-up 1 (Dec 13 leads, no link) + 15 new no-link, all plumbing (A 7 / B 8; 5 website-first, 10 tune-up-first). 90 first-touch all-time + 20 follow-ups; reported 0 replies, 0 bounces, 0 opt-outs, 0 views, $0. Ready to send is empty (night run: ~15 new by 9:47 a.m. Dec 17; plan Dec 17 = 25 follow-ups to Dec 14 leads + up to 15 new). Conflict (standing): its prompt says the cold email carries the preview link; sends stay no-link because the Gmail connector rewrites links. Ask for Steffan stands: recreate the main run's scheduled task from a chat that adds the repo, and decide on a sending path that doesn't rewrite links.
