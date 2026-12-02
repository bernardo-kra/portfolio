# Thorough review — October 5, 2026

Items recorded for a later stage. Real-time updates are a separate task and do
not automatically resolve the points below.

- [x] **High — Google limit:** separate `/challenge` from login attempts.
      Opening the modal five times consumed the authentication limit without
      any sign-in attempt.
- [x] **High — duplication:** add a submission identifier and deduplication in
      the backend. If the message is saved and the response is lost, retrying
      could create another message.
- [x] **Medium — draft after sending:** also clear the draft if the component
      is closed or the conversation changes while the request is in flight.
- [x] **Medium — premature read:** mark only messages that were actually seen.
      Fetching does not confirm reading; the history confirms only the IDs
      visible while the tab is focused. Visitors can only confirm the owner's
      replies in their own conversation.
- [ ] **Medium — growth:** create per-conversation summaries and cursor-based
      pagination. The current list downloads the whole history, risking limits
      being exceeded and records being repeated if new messages arrive during
      offset-based pagination.
- [ ] **Medium — menu:** implement or remove "My Profile" and "Settings", which
      currently just close the menu.
- [ ] **Low — translation:** use the English locale for older dates in the list.

Reproduction: Chrome with mocked data confirmed the draft kept after sending,
early read receipts and resubmission without an identifier. Real routes with a
mocked Firebase confirmed `429` on the sixth Google preparation. The 49 tests
that existed then, lint and build passed, but did not cover these behaviors.

## Stage 1 — local fixes after publishing

Version `d653b77` was published. The fixes checked above belong to the next
stage: a separate limit for preparing Google sign-in, a UUID per submission with
per-user deduplication in a Firestore transaction, and a shared draft that is
cleared even after the conversation is closed. A retry with the same ID and
content returns the original message; changed content with that ID gets 409.
Older clients without an ID remain compatible, but have no deduplication. The
remaining items are still pending.
