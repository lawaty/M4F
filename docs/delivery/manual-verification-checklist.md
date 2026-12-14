# M4F Manual Verification Checklist

**Purpose:** A practical browser walkthrough for the frontend application with mock adapters. This is a checklist, not evidence that any journey has passed. Run it on the product owner's machine after installing dependencies and building the static export (`npm run build`) and serving `out/` with the deployment static host (OpenLiteSpeed). See [Application Implementation Baseline](application-implementation-baseline.md) for the actual route map and implemented behavior.

## Before starting

- Start with a clean browser profile if you want to verify first-time registration and onboarding.
- Use one browser profile for the ordinary member journey. mock data is stored in that browser's local storage.
- Registration and password recovery are simulated locally. The verification/reset code is displayed in the UI; no email is sent.
- Use the shared user-facing identity/persona selector in the application header to inspect role-specific screens. Selecting a persona is a development simulation, not real sign-in or authorization.
- Do not expect data to synchronize across browsers, devices, or users.

## 1. Public discovery and account

- [ ] As a visitor, open the Community feed, Explore, Guides, and a public member profile.
- [ ] Try to like, comment, follow, save, or publish while signed out. Confirm the UI gates the action and preserves the intended route where sign-in is required.
- [ ] Register with a display name, email, and password. Try mismatched passwords, a duplicate email, and a duplicate display name.
- [ ] On Verify, use the displayed mock code. Try an incorrect code, wait for expiry in a separate run, and exercise resend cooldown and email correction.
- [ ] Complete onboarding. Refresh midway through and confirm the last incomplete step resumes. Skip only optional steps.
- [ ] Sign out and sign in again. Confirm the app restores the pending destination after onboarding is complete.
- [ ] Exercise forgot-password using the displayed mock reset code. Confirm the updated password works and the old local session is invalidated.

## 2. Profile and preferences

- [ ] Edit display name, bio, Player ID, and self-reported rank.
- [ ] Confirm the display name refreshes in the shared shell, composer, community feed, Explore results, topic feeds, and post discussion attribution.
- [ ] Set the profile private and confirm another mock identity fixture cannot view its private fields.
- [ ] Re-enable public visibility; independently toggle Player ID and rank visibility.
- [ ] Change Light/Dark/System theme and reload.
- [ ] Disable one notification kind, generate that event, and confirm it is suppressed.
- [ ] Sign out, then use the explicit local-data closure flow only if you intend to clear this browser's M4F mock data.

## 3. Community publishing and discussion

- [ ] Browse category filters and For You / Following / Latest feed modes.
- [ ] Publish text-only content with a category, intent, and multiple canonical topics.
- [ ] Publish an image using a supported PNG/JPEG/WebP/GIF file at or below the 2 MB limit. Confirm preparation progress, cancellation, alt-text entry, and preview.
- [ ] Try an unsupported image type and an image larger than 2 MB. Confirm the error is recoverable.
- [ ] Add a remote image/video URL and verify the unsupported/local-video limitation is communicated.
- [ ] Edit and delete a post as its author. Confirm another persona cannot see those owner actions.
- [ ] Add a comment, edit it, and delete it as its author. Confirm other authors' comments are not editable.
- [ ] Open a post detail URL directly and use the return-to-feed link.
- [ ] As a second persona, comment on a post. Confirm the post owner receives a notification that opens that exact post.

## 4. Questions and analysis

- [ ] Publish a Question. Add answers from another persona.
- [ ] Try accepting an answer as a non-author; confirm it is denied/hidden.
- [ ] Accept an answer as the post author, resolve the question, and reopen it. Confirm reopening clears the accepted answer.
- [ ] Publish an Analysis Request. Add analysis contributions, conclude it as the author, and reopen it.
- [ ] Confirm analysis contributions do not use the accepted-answer workflow.
- [ ] Confirm reply/accepted-answer notifications open the originating post.

## 5. Explore, topics, and saved library

- [ ] Search for a seeded topic, a post phrase, a guide title, and a seeded member.
- [ ] Follow/unfollow a canonical topic and a member.
- [ ] Open a topic detail page and confirm only matching content is shown.
- [ ] Save a post and an official guide; confirm both appear in Saved and can be unsaved.
- [ ] Search for an unknown phrase and confirm each empty result section is understandable.

## 6. Official guide governance

Use the shared user-facing identity/persona selector in the application header:
- [ ] As Guide Author, create multiple drafts, switch between them, edit, save, and submit one for review.
- [ ] Change a draft without saving, then switch drafts or create another. Confirm the discard warning.
- [ ] Open the same authoring workspace in two tabs. Edit in both and confirm a cross-tab conflict requires an explicit choice.
- [ ] As Guide Reviewer, review a submitted revision and request changes with a reason. Confirm the author receives a notification.
- [ ] Confirm an author cannot review their own guide.
- [ ] As Guide Author, revise and resubmit the guide.
- [ ] As Guide Reviewer, approve it; as Guide Publisher, publish the approved revision.
- [ ] Confirm the public reader displays the article body, author/reviewer attribution, and revision metadata.
- [ ] Retire a published guide and confirm it no longer appears as an active published resource.

## 7. Team application and governance

Use the shared user-facing identity/persona selector in the application header:
- [ ] As an ordinary member, submit an application with evidence.
- [ ] As an applicant, revise a request for more information and withdraw a pending application.
- [ ] As Application Reviewer, inspect multiple applicants, add an internal note, and record approve/request-information/reject decisions with reasons.
- [ ] Switch back to the applicant and confirm reviewer-only notes are not visible.
- [ ] For an approved applicant, complete the code-of-conduct acceptance step. Confirm activation grants no blanket capabilities.
- [ ] As an administrator, add a team member, change membership status, grant/revoke a capability, and inspect the audit trail.
- [ ] Confirm a suspended/revoked member loses privileged access and that reinstatement is an explicit action.
- [ ] As Reputation Reviewer, record an evidence-backed decision and reverse it with a reason. Confirm no automatic penalty is applied from negative feedback.

## 8. Moderation

- [ ] As a verified member, report another author's post with a reason. Try reporting your own post.
- [ ] As Moderator, inspect the report queue and dismiss, warn, or remove content with a reason.
- [ ] Confirm removed content disappears from relevant feed/discovery surfaces.
- [ ] Confirm the reporter and affected author receive the appropriate local notification where applicable.
- [ ] Confirm there is no automatic reputation penalty.

## 9. Coaching and Store

Use the shared user-facing identity/persona selector in the application header:
- [ ] As a member, submit a coaching request and cancel it while permitted.
- [ ] As Coach, accept/decline a request, schedule a future appointment, and complete it. Try a past appointment.
- [ ] Confirm requests are inquiries, not confirmed provider bookings.
- [ ] As a member, request a Store quote with numeric Player ID and Server ID. Try invalid recipient values.
- [ ] Correct recipient details before quote issuance.
- [ ] As Store Manager, issue different prices/currencies for two separate quotes. Confirm draft values do not leak between requests.
- [ ] As member, accept/decline a quote. Confirm only an accepted quote creates an order.
- [ ] Exercise simulated payment failure and retry. Confirm no real payment occurs.
- [ ] As Store Manager, advance the order through permitted fulfillment states and inspect the timeline.

## 10. Notifications and safety boundaries

- [ ] Open the notification popover with keyboard only. Check focus entry, Tab/Shift+Tab containment, Escape close, and focus restoration.
- [ ] Mark one notification read and mark all read. Switch All/Unread filters.
- [ ] Follow a contextual reply/answer notification and confirm it opens the originating post.
- [ ] Follow guide/team/Store notifications and confirm their feature destinations remain correct.
- [ ] Confirm an unknown or malformed notification destination cannot navigate to an external website.
- [ ] Confirm local data remains local to the current browser.

## Not represented by this application

- Production authentication, secure sessions, email delivery, server authorization, shared database state, cross-device synchronization, durable media upload/storage, video upload/transcoding, push notifications, payment processing, shipping/fulfillment provider calls, and real coaching availability/booking.
- Benefits amounts, reputation thresholds, discount rules, prices, and eligibility policy remain unconfigured where product decisions have not been made.
- English/LTR parity and complete automated UI/E2E coverage remain unfinished. Do not mark a journey verified until it has been run and its result recorded.


## Additional checks after the 2026-12-13 source pass

- [ ] Open Explore with an empty query. Confirm All shows browseable posts, players, topics, and guides; then search and confirm results narrow across tabs.
- [ ] Save a guide authored in the local Guide Workspace after it is published. Confirm it appears in Saved alongside seeded official guides.
- [ ] In Saved, remove a post and a guide; reload and confirm each removal persisted for the current mock member.
- [ ] Edit only the caption/body of a post from both feed and detail. Confirm its separate title remains unchanged.
- [ ] Change the pending registration email using a valid address, an address containing whitespace, and an invalid domain. Confirm registration and email correction apply the same validation.
- [ ] Mark one notification read, then simulate blocked/unavailable browser storage if testing that adapter. Confirm a failed save does not leave the item visually marked as successfully read.
- [ ] In Profile, simulate unavailable storage for privacy/theme/notification preference writes. Confirm the displayed selection remains at the last persisted value and an error is shown.
- [ ] In Team moderation, review two open reports with different reasons; confirm the reason fields are independent and a closed report has no decision controls.
- [ ] Open a public Guide Reader as a visitor and as a verified member. Confirm public reading works and save/remove controls are gated correctly.


## Additional Guide Library and Team roster checks
- [ ] Open Guides as a visitor. Confirm published guide cards expose configured category, freshness, hero/role/patch metadata and a working reader entry.
- [ ] Try saving a guide as a visitor and confirm the sign-in/verification gate is shown; switch to an eligible member and confirm save/remove state.
- [ ] As a team administrator, inspect a member with only `guide:author`. Confirm no moderation, Store, or other capability is implied by membership.
- [ ] Attempt roster membership/capability changes with an empty reason. Confirm mutation controls remain disabled; supply a reason and verify the expected action and audit entry.
- [ ] Inspect a suspended member. Confirm reinstatement/revocation controls are explicit and capability changes remain unavailable until active.
- [ ] English/LTR parity is intentionally deferred. Do not expose or test a locale switch in this application pass.
