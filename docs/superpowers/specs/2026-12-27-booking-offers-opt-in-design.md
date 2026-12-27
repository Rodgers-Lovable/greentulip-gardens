# Booking form offers opt-in

Date: 27 December 2026
Status: awaiting approval

## Goal

Let guests who enquire at `/book` agree to receive offers by email, and keep those who agree in a Resend contact list. The team can then invite them back a few times a year.

This is for repeat visits. It will not improve the venue's visibility on Google, and `/review` stays as it is.

## What the guest sees

An optional checkbox above the submit button, unticked by default:

> Email me occasional offers and event news from GreenTulip Gardens. I can unsubscribe at any time.

A small link to the privacy policy sits below it. The enquiry works the same way with or without the tick, and the box clears after a successful submission.

If the guest ticks it, their confirmation email gains one line: "You asked to receive our offers by email. If this was a mistake, reply and we will remove you." This also warns anyone whose address was typed in by somebody else.

## What the team sees

The enquiry notification gains a row: "Offers by email: Yes" or "No".

Campaigns are written and sent by hand in the Resend dashboard. Each one must contain Resend's unsubscribe link, so check for it in a test send. Aim for four to six a year.

## What gets saved

Only guests who tick the box are saved. Each contact holds:

| Field | Example |
|---|---|
| Email and name | From the form |
| `event_type` | Wedding & Ceremony |
| `event_date` | 2027-08-14 (preferred date, or check-in for accommodation) |
| `consent_at` | 2026-12-27T10:03:00.000Z |
| `consent_version` | booking-v1 |

`event_date` is the date requested. It does not prove the guest came, so campaigns must not thank people for a visit on the strength of it.

`consent_version` points to the exact checkbox wording, which is kept in the code. Any change to the wording gets a new version.

Phone number, budget and message are not copied to the list.

Each contact joins one of three Resend segments, based on event type:

- Weddings: Wedding & Ceremony
- Corporate: Team Building & Retreat
- General: everything else

A guest who enquires again for a different type of event can end up in two segments. Sending the same campaign to both would reach them twice.

## How it works

1. The form sends a new `marketingOptIn` true or false value to `/api/send-enquiry`. A missing value counts as false.
2. The team notification and guest confirmation go out as they do now.
3. If the box was ticked, the server creates the contact in Resend with its fields and segment.
4. If creating fails, the server tries to update an existing contact with that email and add the segment. A fresh tick also resubscribes someone who had unsubscribed.
5. If that fails too, the error is logged without the guest's details. The guest still sees success, because the enquiry reached the team. The team can add the contact by hand from the notification email.

Bots caught by the hidden field and callers over the rate limit never reach step 3.

## Code changes

- `src/lib/marketing.ts` (new): consent wording and version, segment choice, contact fields. No network calls.
- `src/lib/marketing-contacts.ts` (new): saves the contact to Resend.
- `src/lib/enquiry.ts`: the new field.
- `src/app/api/send-enquiry/route.ts`: calls the save step after the emails.
- `src/components/BookingForm.tsx` and `src/services/emailService.ts`: checkbox and payload.
- `src/app/` booking page: tells the form whether opt-in is switched on.
- `src/emails/`: notification row, confirmation line and plain text versions.
- `src/views/Privacy.tsx`: see below.
- `.env.example`: three segment IDs, `RESEND_SEGMENT_WEDDINGS`, `RESEND_SEGMENT_CORPORATE` and `RESEND_SEGMENT_GENERAL`.

The checkbox stays hidden unless all three segment IDs are set, so the code can go live before the Resend setup is finished.

## Privacy page

- Say what is saved when someone opts in, why, and that Resend stores it.
- Explain how to unsubscribe and how to ask for deletion.
- Replace the "Last updated" date, which currently always shows today, with a fixed one.

Have someone who knows Kenya's Data Protection Act check the wording before the first campaign.

## Setup in Resend

1. Create the three segments and copy their IDs into the environment variables.
2. Create the four custom properties above as text. Saving fails if they are missing.
3. Check the permission on the current API key. Saving contacts needs Full access; a Sending access key is refused. A Full access key can manage the whole Resend account, so keep it on the server only.

The free plan covers 1,000 contacts. The next plan was listed at $40 a month for 5,000 on 27 December 2026.

## Testing

- Unit tests for segment choice, contact fields and the default of no consent.
- Test submissions with the box ticked and unticked. Only the ticked one should appear in Resend.
- A second submission with the same email. Resend's documentation is unclear on what happens to an existing contact, so this must be checked against a real account.
- A submission with a wrong segment ID. The enquiry must still arrive.
- A test campaign, followed by a click on its unsubscribe link.

## Left out

Automatic emails, anniversary reminders, a database, marking visits as completed, WhatsApp messages, and guests who book by phone. Past enquirers will not be added, because they never agreed.

## How we will judge it

After three months, compare the number of opt-ins with the number of enquiries. Automatic emails are worth considering only if the list is growing and the team has sent at least one campaign.
