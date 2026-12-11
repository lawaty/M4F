# Next task

Implement the first functional vertical slice: community discussions.

## Expected behavior
- Render a discussion list from a typed application-level query, not hard-coded JSX content.
- Support opening a discussion detail and creating a discussion with validated title/body/category.
- Keep domain rules outside React components.
- Start with a small in-memory repository behind an interface if persistence is not configured; make the boundary replaceable.
- Add focused tests for validation and core behavior.
- Keep sample/demo data clearly identified as seed data.

## Constraints
- Follow the product documentation in https://m4f.drolez-apps.cloud/docs.
- Do not inherit old M4F source architecture.
- Do not begin the Store migration yet; finish a coherent first community slice first.
- Update STATUS.md and this file when the slice is complete.
