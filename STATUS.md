# Project status

**Status:** Fresh foundation plus first interactive social-community slice committed. Local verification remains pending.

## Established
- Fresh implementation in `lawaty/M4F`; current product documentation is the requirements source.
- Legacy M4F code and architecture are not a foundation.
- Old Store is a selective reference for proven capabilities, not a UI, contract, or architecture template.
- Arabic/RTL-first responsive home page.
- Community feed uses one post model with post types, optional image URL, reactions, and comments.
- Post creation, reaction toggling, and comment addition have domain functions and focused unit tests.
- Demo feed includes seeded MLBB-oriented posts.

## Known limitations
- Build, lint, typecheck, tests, and browser behavior have not been run locally; do not treat this commit as verified.
- Feed data is stored in browser localStorage. It is not server persistence, authentication, or multi-user behavior.
- The current demo identity is shared by everyone using the same browser profile.
- Media is displayed from a direct HTTP(S) image URL; file upload and managed media storage are not implemented.
- Sharing currently copies the community URL, not a post-specific permalink.
- Light/dark/system theme and English locale switching are not implemented.

## Current slice
The community route is now a social-style feed. Users can create text posts, optionally attach an image by URL, react, and comment. The older discussion implementation remains in the repository as legacy prototype code and should be removed or migrated only after the new feed has been locally checked.
