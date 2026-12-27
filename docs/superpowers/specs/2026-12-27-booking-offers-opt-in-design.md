# Booking form offers opt-in

Date: 27 December 2026
Status: awaiting approval

## Revision, 27 December 2026

The owner changed two things. The sections below describe the result.

- The offers box is now opt-out. Ticking it means no offer emails. Guests who leave it unticked were told and did not opt out; they did not actively consent. The notice version is `booking-optout-v1`.
- A second, required box accepts the terms and privacy policy. It is separate from the offers choice and says nothing about marketing.

The file name keeps "opt-in" so existing links still work.

## Goal

Add guests who enquire at `/book` to a Resend contact list for offers by email, unless they opt out. The team can then invite them back a few times a year.

This is for repeat visits. It will not improve the venue's visibility on Google, and `/review` stays as it is.

## What the guest sees

An optional checkbox above the submit button, unticked by default:

> Don't send me offers or event news by email.

Muted text beneath it reads: "Otherwise we'll email you a few times a year. You can unsubscribe at any time." The enquiry works the same way with or without the tick.

Below it, a required checkbox, always shown and unticked by default:

> I have read and accept the Terms & Conditions and Privacy Policy.

Both names link to their pages and open in a new tab. The submit button stays disabled until this box is ticked, with the hint "Accept the terms to send your enquiry." Both boxes clear after a successful submission.

A guest who will be added gets one more line in their confirmation email: "We may email you occasional offers and event news. If you would rather not get them, reply to this email and we will remove you." This also warns anyone whose address was typed in by somebody else.

## What the team sees

The enquiry notification gains a row, "Terms accepted: Yes". It is the only record of acceptance.

When the offers feature is on, it also gains "Offers by email": "Yes, did not opt out", "No, opted out", or "No" if the box was never sent.

Campaigns are written and sent by hand in the Resend dashboard. Each one must contain Resend's unsubscribe link, so check for it in a test send. Aim for four to six a year.

## What gets saved

Only guests who saw the box and left it unticked are saved. Each contact holds:

| Field | Example |
|---|---|
| Email and name | From the form |
| `event_type` | Wedding & Ceremony |
| `event_date` | 2027-08-14 (preferred date, or check-in for accommodation) |
| `consent_at` | 2026-12-27T10:03:00.000Z |
| `consent_version` | booking-optout-v1 |

`event_date` is the date requested. It does not prove the guest came, so campaigns must not thank people for a visit on the strength of it.

`consent_version` points to the exact wording of the box and its helper text, which is kept in the code. Any change to the wording gets a new version. `consent_at` is when the enquiry was sent. The property names still say "consent" because they were already being set up in Resend; they record notice without an opt-out.

Phone number, budget and message are not copied to the list.

Each contact joins one of three Resend segments, based on event type:

- Weddings: Wedding & Ceremony
- Corporate: Team Building & Retreat
- General: everything else

A guest who enquires again for a different type of event can end up in two segments. Sending the same campaign to both would reach them twice.

## How it works

1. The form sends `termsAccepted` and, only if the offers box was shown, `marketingOptOut` to `/api/send-enquiry`.
2. The server rejects the enquiry with a 400 unless `termsAccepted` is exactly true.
3. The team notification and guest confirmation go out as before.
4. If the box was left unticked, the server updates the contact by email without touching `unsubscribed`, then adds the segment. Only if no contact exists does it create one. Any other error stops there.
5. If the box was ticked, the server marks an existing contact as unsubscribed. No contact is ever created.
6. If `marketingOptOut` is missing, it counts as opted out and no contact call is made.
7. Failures are logged without the guest's details. The guest still sees success, because the enquiry reached the team. The team can fix the contact by hand from the notification email.

Nothing here resubscribes anyone. Bots caught by the hidden field and callers over the rate limit never reach step 4.

A page loaded before this change does not send `termsAccepted`, so its submission fails until the guest reloads.

## Code changes

- `src/lib/marketing.ts` (new): notice wording and version, offers choice, segment choice, contact fields. No network calls.
- `src/lib/marketing-contacts.ts` (new): saves the contact to Resend.
- `src/lib/enquiry.ts`: the two new fields.
- `src/app/api/send-enquiry/route.ts`: calls the save step after the emails.
- `src/components/BookingForm.tsx` and `src/services/emailService.ts`: checkboxes and payload.
- `src/app/` booking page: tells the form whether offers are switched on.
- `src/emails/`: notification rows, confirmation line and plain text versions.
- `src/views/Privacy.tsx`: see below.
- `.env.example`: three segment IDs, `RESEND_SEGMENT_WEDDINGS`, `RESEND_SEGMENT_CORPORATE` and `RESEND_SEGMENT_GENERAL`.

The checkbox stays hidden unless all three segment IDs are set, so the code can go live before the Resend setup is finished.

## Privacy page

- Say that guests are added unless they tick the box, what is saved, and that Resend stores it.
- Explain how to stop the emails, that past unsubscribes are respected, and how to ask for deletion.
- Replace the "Last updated" date, which currently always shows today, with a fixed one.

Have someone who knows Kenya's Data Protection Act check the wording before the first campaign.

## Setup in Resend

1. Create the three segments and copy their IDs into the environment variables.
2. Create the four custom properties above as text. Saving fails if they are missing.
3. Check the permission on the current API key. Saving contacts needs Full access; a Sending access key is refused. A Full access key can manage the whole Resend account, so keep it on the server only.

The free plan covers 1,000 contacts. The next plan was listed at $40 a month for 5,000 on 27 December 2026.

## Testing

- Unit tests for segment choice, contact fields, the offers choice and the terms requirement.
- Test submissions with the box ticked and unticked. Only the unticked one should add a contact.
- A second submission with the same email, and one from an unsubscribed contact, who must stay unsubscribed. The code relies on Resend returning `not_found` when updating an unknown email. Check this against a real account.
- A submission with a wrong segment ID. The enquiry must still arrive.
- A test campaign, followed by a click on its unsubscribe link.

## Left out

Automatic emails, anniversary reminders, a database, marking visits as completed, WhatsApp messages, and guests who book by phone. Past enquirers will not be added, because they were never told.

## How we will judge it

After three months, compare the number of contacts added and unsubscribed with the number of enquiries. Automatic emails are worth considering only if the list is growing and the team has sent at least one campaign.
