# BRIEF: Shubh Vivah, a scroll wedding invitation

## v2 (2026-11-25): client revision, supersedes the structure below

Client-directed. Five scenes on the client's own artwork, every one crossfading into the next:
1. Envelope + invitation (bg: cream arch with curtains). Royal champagne/gold-foil envelope with a
   blush liner and a maroon wax seal. Copy follows swapnil-ritu.invitationmedia.in: "You're Invited",
   "Tap the envelope to open our invitation", Ganesh invocation, Mangalam shloka, request line, names
   with parents and grandparents. No dates on this page.
2. Save the date (bg: floral gold frame, light). Gold-foil scratch card; at 45% cleared the date shows,
   confetti fires, then a countdown and an "Add to calendar" button appear.
3. Haldi, 4. Mehendi & Sangeet, 5. Shubh Vivah, each on its supplied artwork. The seven-pheras effect
   is removed. Reception, dress guide, venue tabs and RSVP are removed.
Fonts match the reference: Cinzel, Cormorant Garamond, Great Vibes (Alex Brush loaded), Tiro Devanagari Hindi.
Petals fall on one fixed layer across the whole site. v1 is archived in `/archive/v1`.

---

**Self-authored under explicit creative delegation.** The user asked for "a complete,
production-quality wedding card website… similar to nikhilandpriyanka.com", opened on
phones, designed "according to" a wedding card. No couple details were supplied, so
names, dates, venues and phone numbers are **placeholders** held in one `CONFIG`
block at the top of `app.js`.

Evidence (reference analysis of nikhilandpriyanka.com, 2026-11-25): an Astro site,
illustrated (not photographic) North-Indian wedding world. Sequence: layered hero with
lanterns and doves, invitation text with parents, countdown, four event chapters each
with its own colour world (Haldi, Baraat, Pheras, Reception), dress guide, venue tabs
with "Open in Maps", RSVP (name, phone with country code, accept/decline), credit footer.
Fonts there: Cormorant Garamond, Great Vibes, Cinzel. We keep the domain logic and
build a different structure, type and signature.

## The eight topics

1. **Vibe:** festive, warm, sacred, a little playful. References: a hand-printed
   Rajasthani invitation suite; marigold torans over a haveli door; a wax-sealed envelope
   from family.
2. **Journey (authored):** an envelope arrives, you break the seal, the card comes out;
   the formal invitation; the countdown; the four celebrations; what to wear; where;
   your reply goes back into the envelope.
3. **Energy:** quiet → bright (Haldi) → lively (Sangeet) → hushed and sacred (Pheras)
   → glamorous (Reception) → calm, practical → warm close.
4. **Feeling + the one moment:** see curve and peak below.
5. **The one thing no site does:** the envelope you open at the top is the same one
   your reply is sealed into at the bottom, stamped with *your* initial.
6. **Range:** maximalist-festive in the event chapters, editorial restraint on the
   paper (invitation, venue, RSVP). Not premium-minimal.
7. **One world or scenes:** distinct scenes. An invitation suite is a set of separate
   cards, each with its own colour.
8. **Assets:** none. No photography and no generation key. Hand-authored SVG
   illustration, which is the genuine idiom of Indian wedding stationery.

## Grammar

**Invitation suite** (new grammar, built on Chaptered editorial). Each chapter is one
card of a printed suite with its own ground, separated by hard cuts. Nav is a
wax-seal "suite index" that jumps between cards. The hero is the sealed envelope, and the
close is the reply card sealed back into it. Bans: continuous drift between grounds,
"scroll" cues, section counters (the only count on the page is *Phera 3 of 7*, which
is information), magnetic CTAs.

## Feeling curve

| # | Card | Feeling | What causes it |
|---|---|---|---|
| 1 | Envelope | Anticipation | A sealed envelope under an arch at dusk; the seal cracks under your thumb/scroll, the flap lifts, the card rises toward you (pin + scrub, layered planes) |
| 2 | Invitation | Warmth, being honoured | Ivory paper, the families' names, your presence requested; a toran sways in |
| 3 | Countdown | Quiet longing | One line and a ticking count; authored stillness before the colour |
| 4 | Haldi | Delight | A turmeric-yellow sun wipes the screen open, marigolds drift |
| 5 | Mehendi & Sangeet | Playfulness | Henna vines draw themselves along the edges as you scroll |
| 6 | Shubh Vivah | **Awe → tenderness (PEAK)** | The page holds still; you walk the couple, tied together, around the sacred fire seven times, one vow per round |
| 7 | Reception | Release, glamour | Midnight, stars, the line "The rituals are done. The night is ours." |
| 8 | Dress & Venue | Ease | Swipe the palettes; tabs; maps and calendar, compressed |
| 9 | RSVP + close | Belonging, resolve | Your reply folds into the envelope and is sealed with your initial |

**Peak:** "you scroll and the bride and groom walk round the fire seven times, and a vow
lights up each time." Lives in card 6; it gets the largest pinned span on the page
(≈4.2 viewport-heights vs 2.2 for the envelope). The quiet countdown sits two cards
before it, and the Sangeet card is livelier, so the hush of the peak lands by contrast.

**Tell-someone sentence:** "It's the site where you break the wax seal to open it, and
at the end your RSVP gets sealed back into the envelope with your own initial."

**Authored silence:** the countdown card is deliberately sparse. It is not dead scroll.
