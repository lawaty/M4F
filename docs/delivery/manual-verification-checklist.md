# M4F Manual Verification Checklist

**Purpose:** Verify the frontend application with its configured mock adapters. This checklist is a browser walkthrough, not evidence that any journey has passed. Run it after installing dependencies, building the static export, and serving `out/`. See [Application Implementation Baseline](application-implementation-baseline.md) for routes and implementation boundaries.

## Test setup

- Use a clean browser profile when testing first-time registration and onboarding.
- The application has one configured mock account. Sign out to inspect visitor behavior and sign in normally to inspect authenticated behavior.
- The configured mock account represents an approved team member with Community and Knowledge contribution capabilities. Store management, coaching operations, and other capability combinations are covered by isolated test fixtures rather than a product selector.
- Alternate identities and permission combinations are verified through automated tests; there is no scenario selector in the application.
- Mock data is stored in the current browser profile. It does not synchronize across browsers, devices, or users.
- Verification and recovery codes are supplied by mock adapters. No email is sent.

## 1. Public discovery and account

- [ ] Sign out and open Community, Explore, Guides, and a public member profile.
- [ ] Try to like, comment, follow, save, or publish while signed out. Confirm the UI gates the action and preserves the intended destination where sign-in is required.
- [ ] Register with a display name, email, and password. Try mismatched passwords, duplicate email, and duplicate display name.
- [ ] On Verify, use the displayed mock code. Try an incorrect code, an expired code in a separate run, resend cooldown, and email correction.
- [ ] Complete onboarding. Refresh midway and confirm the last incomplete step resumes. Skip only optional steps.
- [ ] Sign out and sign in again. Confirm the app restores the pending destination after onboarding.
- [ ] Exercise password recovery using the displayed mock reset code. Confirm the updated password works and the previous local session is invalidated.

## 2. Profile and preferences

- [ ] Edit display name, bio, Player ID, and self-reported rank.
- [ ] Confirm the display name refreshes in the shell, composer, feed, Explore results, topic feeds, and post discussion attribution.
- [ ] Change public/private profile visibility and independently toggle Player ID and rank visibility.
- [ ] Change Light/Dark/System theme and reload.
- [ ] Disable one notification kind, generate that event, and confirm it is suppressed.
- [ ] Use the explicit local-data closure flow only when you intend to clear this browser's M4F mock data.

## 3. Community publishing and discussion

- [ ] Browse category filters and For You / Following / Latest feed modes.
- [ ] Publish text-only content with a category, intent, and multiple canonical topics.
- [ ] Publish a supported PNG/JPEG/WebP/GIF image at or below the 2 MB limit. Confirm preparation progress, cancellation, alt-text entry, and preview.
- [ ] Try an unsupported image type and an image larger than 2 MB. Confirm recoverable errors.
- [ ] Add a remote image/video URL and verify the local-video limitation is communicated.
- [ ] Edit and delete a post as its author.
- [ ] Add a comment, edit it, and delete it as its author.
- [ ] Open a post detail URL directly and use the return-to-feed link.
- [ ] Verify cross-member ownership and notification behavior in the automated application/UI tests; the browser composition intentionally uses one current mock identity.

## 4. Questions and analysis

- [ ] Publish a Question, add an answer, accept it as the author, resolve the question, and reopen it.
- [ ] Confirm reopening clears the accepted answer.
- [ ] Publish an Analysis Request, add analysis contributions, conclude it, and reopen it.
- [ ] Confirm analysis contributions do not use the accepted-answer workflow.
- [ ] Confirm reply and accepted-answer notifications open the originating post.
- [ ] Verify non-author and unauthorized attempts are rejected by application/domain tests.

## 5. Explore, topics, and saved library

- [ ] Search for a seeded topic, post phrase, guide title, and member.
- [ ] Follow/unfollow a canonical topic and a member.
- [ ] Open a topic detail page and confirm only matching content is shown.
- [ ] Save a post and an official guide; confirm both appear in Saved and can be unsaved.
- [ ] Search for an unknown phrase and confirm each empty result section is understandable.

## 6. Official guide authoring and governance

- [ ] Create multiple guide drafts, switch between them, edit, save, and submit one for review.
- [ ] Change a draft without saving, then switch drafts or create another. Confirm the discard warning.
- [ ] Open the same authoring workspace in two tabs. Edit in both and confirm a cross-tab conflict requires an explicit choice.
- [ ] Review a submitted revision and request changes with a reason. Confirm the author notification is created.
- [ ] Confirm an author cannot review their own guide using the seeded guide authored by another member and the authorization tests.
- [ ] Revise and resubmit a guide; approve it; publish the approved revision.
- [ ] Confirm the public reader displays article body, author/reviewer attribution, and revision metadata.
- [ ] Retire a published guide and confirm it no longer appears as an active published resource.

## 7. Team applications and governance

- [ ] Inspect the seeded applicant queue, review multiple applications, and add an internal note.
- [ ] Record approve/request-information/reject decisions with reasons.
- [ ] Confirm reviewer-only notes are excluded from applicant-facing projections in automated tests.
- [ ] Confirm approved applicants must accept the code of conduct before membership activation.
- [ ] Add a team member, change membership status, grant/revoke an individual capability, and inspect the audit trail.
- [ ] Confirm suspension/revocation removes privileged access and reinstatement is explicit.
- [ ] Record an evidence-backed reputation decision and reverse it with a reason. Confirm negative feedback alone does not apply a penalty.

## 8. Moderation

- [ ] Inspect the report queue and dismiss, warn, or remove reported content with a reason.
- [ ] Confirm removed content disappears from relevant feed/discovery surfaces.
- [ ] Confirm reporter and affected-author notifications are created where applicable.
- [ ] Confirm there is no automatic reputation penalty.
- [ ] Verify report creation and unauthorized moderator actions in automated tests.

## 9. Coaching and Store

- [ ] Submit a coaching request, cancel it while permitted, accept/decline it, schedule a future appointment, reschedule, and complete it.
- [ ] Try to schedule a past appointment.
- [ ] Confirm coaching requests are inquiries, not confirmed provider bookings.
- [ ] Request a Store quote with numeric Player ID and Server ID. Try invalid recipient values.
- [ ] Correct recipient details before quote issuance.
- [ ] Issue different prices/currencies for separate quotes. Confirm draft values do not leak between requests.
- [ ] Accept/decline a quote. Confirm only an accepted quote creates an order.
- [ ] Exercise simulated payment failure and retry. Confirm no real payment occurs.
- [ ] Advance an order through permitted fulfillment states and inspect the timeline.

## 10. Notifications and safety boundaries

- [ ] Open the notification popover with keyboard only. Check focus entry, Tab/Shift+Tab containment, Escape close, and focus restoration.
- [ ] Mark one notification read and mark all read. Switch All/Unread filters.
- [ ] Follow contextual reply/answer notifications and confirm they open the originating post.
- [ ] Follow guide/team/Store notifications and confirm their feature destinations remain correct.
- [ ] Confirm malformed notification destinations cannot navigate to external websites.
- [ ] Confirm local data remains local to the current browser.

## Not provided by the frontend

Production authentication, secure sessions, email delivery, server authorization, shared database state, cross-device synchronization, durable media upload/storage, video upload/transcoding, push notifications, payment processing, shipping/fulfillment provider calls, and real coaching availability/booking are not implemented. Benefits amounts, reputation thresholds, discount rules, prices, and eligibility policies remain unconfigured where product decisions have not been made.
