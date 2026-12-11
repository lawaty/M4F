# Next task

Verify the new social feed locally and fix any issues before expanding the product.

## Verification
- Install dependencies.
- Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`.
- Manually test create post, optional image URL, reaction toggle, comments, refresh persistence, and mobile layout.
- Check browser console and image loading.

## After verification
- Replace the localStorage adapter with server-side persistence once the initial database choice is made.
- Introduce authenticated author identity before enabling real multi-user interactions.
- Add managed media upload/storage behind a media-storage interface.
- Decide whether to remove the old discussion-specific files after confirming no remaining imports.
- Add post-specific detail/permalink and sharing behavior when needed.

## Constraints
- Product requirements: https://m4f.drolez-apps.cloud/docs
- Do not inherit old M4F source architecture.
- Do not begin Store migration before identity and Benefits contracts are defined.
- Keep one coherent community post model; do not create a separate parallel forum.
- No GitHub Actions workflow unless explicitly requested.
