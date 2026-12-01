# HEBS Lagos 2027: launch record

## Authorisation (21 Nov 2026)

HEBS management's written launch decision to Veridion, 21 Nov 2026:

1. **Website launch approved**: the launch scope covers all 13 HEBS Lagos 2027 pages. Mrs. Shuler's separate written authorisation is to be documented if the owner approval process requires it.
2. **Website wording approved**: Veridion has authority to finalise the professional wording (Tickets introduction, Travel & Accommodation, Watch introduction, all standard descriptions), using approved facts and keeping the 2026 and 2027 venues distinct, with no invented facilities, room availability, opening dates or locations.
3. **Email**: enquiries@, sponsors@ and exhibitors@hebslagos.com are intended. They are not shown until a send-and-receive test passes. The information-only site may be prepared without a published address.
4. **Portal**: Base44 security v4.1 is active with payments frozen. No security control is disabled, the freeze is not lifted, and no sales open before the legal, technical and operational checks pass.

## What the launch commit records

- `lib/launch-2027-config.ts`:
  - `authorisation` (HEBS management, 21 Nov 2026);
  - `pages`: all 13;
  - `deferred`: NJS resort photography, the priority form, the QR code, partner inquiries;
  - `toBeAnnounced`: day opening hours, and the education and 2026-highlights register slots, which show approved 2026 photographs or a typographic panel.
- `lib/content/signoff-launch-2027.json`: the exact final text of every line approved under item 2, recorded as decision `launch:wording-2026-11-21`.
  - Before recording, Veridion corrected four lines that implied unverified facilities or stays: the pool terrace on the homepage, "a place to stay" twice, and the internal-review sentence in the Watch introduction.
  - Excluded on purpose: `pages.tickets.willSupportNote` (what registration will include). Those are commitments that stay withheld while sales and payments are closed.
- Forms stay closed (`FORMS_OPEN` all false). Production booking links stay closed (`PRODUCTION_PORTAL` awaiting Desktop's acceptance). Ticket prices are shown with sales closed.

## Release instruction (21 Nov 2026, late)

HEBS management's explicit instruction: "PROCEED WITH THE HEBS LAGOS 2027 INFORMATION-ONLY WEBSITE LAUNCH." It covers all 13 pages, the final wording, the 2026 recap film, Travel & Accommodation and the design, and authorises pushing the release branch, merging into master and deploying to hebslagos.com once all production safety gates pass.

It is given within HEBS management's authorised project responsibilities and is **not** recorded as Mrs. Shuler's written approval. No binding legal restriction on publication was identified. Mrs. Shuler's own written authorisation remains a records item under the owner approval process.

Kept disabled: public registration, ticket sales, payments (portal EV_PAYMENTS_FROZEN), email-dependent forms, unverified email addresses, unapproved legal documents and unverified NJS information.

## Rollback

Set `HEBS_2027_WITHHOLD=on` in production and redeploy: every 2027 address returns to a missing page and the 2026 site is unaffected. See docs/launch/LAUNCH-2027.md.

## Corrections, 22 Nov 2026 (private branch website/2027-corrections)

HEBS management's instruction after the directive compliance audit:
- **Venue imagery:** the 2026 photographs from NJS Royale Events Center (Lekki) no longer appear beside NJS Beach Resort.
  - The "Beauty meets paradise" section is text-led: verified facts, a link to njsbeachresort.com, and a note that photographs follow.
  - The "Luxury Destination Experiences" card is text-led.
  - "Entertainment and Celebrations" no longer says "at the resort".
- **Social links:** the official Instagram and Facebook accounts published on the live HEBS site appear on Contact and in the footer (`lib/site/social-2027.ts`).
- **Directive section G:** the homepage has its own Education & Masterclasses block.
- **Hero buttons:** the hero carries "Become a sponsor".
- **Wording:** recorded as decision `correction:wording-2026-11-22`.

Not deployed. Production changes need separate authorisation.

## Contact emails, 23 Nov 2026 (branch website/2027-contact-emails)

The instruction from HEBS management after the Microsoft 365 mailboxes passed testing:
- **Mail flow:** enquiries@ and sponsors@hebslagos.com are Microsoft 365 shared mailboxes. On 23 Nov 2026 both passed real external tests: an outside message was received, and a message sent from the mailbox arrived with the HEBS sender name. Recorded in `MAIL_FLOW` (`lib/site/contacts-2027.ts`).
- **Published, as mailto links:**
  - enquiries@hebslagos.com, for general enquiries, tickets and visitor support;
  - sponsors@hebslagos.com, for sponsorships, exhibitors and corporate partnerships.
- **Where they appear:** Contact, Sponsorship, Exhibitors and the 2027 footer.
- **Not published:** exhibitors@ and tickets@ are not configured mailboxes and are marked provisional.
- **Forms:** every form stays closed. The sponsor and exhibitor lines say the online form is closed and give the email address.
- **Wording:** recorded as decision `correction:contact-email-2026-11-23` (`lib/content/signoff-contact-2027.json`).
- **Unchanged:** HEBS 2026 pages and their email addresses, Microsoft 365, DNS and MX/SPF/DKIM, and Resend.

Not deployed. Production changes need separate authorisation.

## Ticket catalogue, 23 Nov 2026 (branch website/2027-ticket-catalogue)

The final management decision on pricing: 2027 uses the same amounts as HEBS Lagos 2026, with the 2026 Base44 portal catalogue as the source of truth.
- **Tickets, with the portal's names:**

  | Ticket | Early Bird | Standard |
  |---|---|---|
  | 1-Day Pass | ₦15,000 | ₦15,000 |
  | 2-Day Pass | ₦25,000 | ₦25,000 |
  | 3-Day All-Inclusive | ₦75,000 | ₦75,000 |
  | VIP Package | ₦640,000 | ₦960,000 |

- **Withdrawn:** the ₦560,000 VIP planning figure.
- **Entry fees:** ₦50,000 for each of the 13 competitions (unchanged, `lib/competitions.ts`).
- **Typography:** hyphens in ticket names are set in Jost so they read clearly (D5).
- **Wording:** recorded as decision `correction:ticket-catalogue-2026-11-23` (`lib/content/signoff-tickets-2027.json`).
- **Unchanged:** sales, payment, registration and the HEBS 2026 pages.

Not deployed. Production changes need separate authorisation.

## Venue name, decision V-1, 29 Nov 2026 (branch website/2027-venue-v1)

Lex (owner), decision V-1 of 29 Nov 2026: the official venue name for HEBS Lagos 2027 is **NJS Royale Beach Resort**. It supersedes decision D9 ("NJS Beach Resort", 11 Nov 2026). Mrs. Shuler's own directive of 28 Oct 2026 already uses "NJS Royale Beach Resort", as does the resort's website, njsbeachresort.com.
- **Source of truth:** `VENUE.name` in `lib/editions/2027.ts`, source "Lex (owner), decision V-1, 29 Nov 2026 (supersedes D9)".
- **What changes:** only the name, in every 2027 line that states it: the hero and closing lines, the destination section, the Experience, Exhibitors, Travel and About pages, the film note, page descriptions, and the Event JSON-LD `location.name`.
- **Wording:** recorded as decision `correction:venue-name-2026-11-29` (`lib/content/signoff-venue-2027.json`, 16 lines). Each line is the earlier approved wording with only the name changed. The earlier approvals stay as the record of what was approved then.
- **Unchanged:** the njsbeachresort.com link and its label, the 2026 venue names in the 2026 photo and film captions, and every HEBS 2026 page.
- **Earlier records:** "NJS Beach Resort" in older entries of this record and in other design notes is the name as it stood at the time.

Not deployed. Production changes need separate authorisation (W1-B).

## Booking portal and "Book Tickets", W-1 PR-2 option (b), 1 Dec 2026 (branch website/2027-book-tickets-v1)

Lex (owner), 1 Dec 2026 (W-1 PR-2, option (b)): the 2027 website links to the production booking portal **https://book.hebslagos.com**. This branch is published only with the guest portal opening, launch step L-10, so the website never offers booking while the portal is closed. It depends on PR #21 (venue name).
- **Portal:** `PRODUCTION_PORTAL` approved with value `https://book.hebslagos.com`, source "Lex (owner), W-1 PR-2 option (b), 1 Dec 2026"; `PRODUCTION_PORTAL_HOSTS` = `book.hebslagos.com` (`lib/integrations/booking-2027.ts`).
  - Links: `/2027/tickets`, `/2027/booking` and `/2027/compete?category=<contract code>` for each competition.
  - No test dataset, sandbox or preview token is ever added.
- **Payment:** `TICKET_SALES.payment` = true. The approved initial payment method is NGN bank transfer on the booking portal (`lib/integrations/registration-2027.ts`).
- **Wording:** recorded as decision `correction:booking-portal-2026-12-01` (`lib/content/signoff-booking-2027.json`, 17 lines):
  - "Book Tickets" (main ticketing call to action) and "Find my booking" (the existing link beside it);
  - "Register for this competition" on each of the 13 competition rows;
  - the Tickets introduction and prices note, corrected because sales are open and the payment method is approved.
- **Unchanged:** prices, the 13 competitions and their codes, every HEBS 2026 page, and the older `PORTAL_2027.tickets` route (closed).
- **Accepted:** the shorter /2027/experience page description from PR #21 (Lex, 1 Dec 2026).

Not merged or deployed. Merge only in launch step L-10, after the guest portal is open.
