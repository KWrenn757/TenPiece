# TenPiece — independent prototype 0.1.0

**Record however you want. Edit however you want. Publish no more than ten seconds.**

## Start on Windows
1. Extract the ZIP to its own folder.
2. Double-click **Start-TenPiece.cmd**. Node.js 18 or newer is required (already used for The Quiet Room).
3. Keep the command window open. Chrome/default browser should open at http://127.0.0.1:5180.
4. If your browser doesn't open, enter that address manually.

No npm install or account needed. Alternatively, open PowerShell in the extracted folder and run `npm.cmd start`. It uses port 5180 so it can run beside The Quiet Room on port 5173.

## Try it
- Play the clearly labeled, original silent demo. It is not a real social post.
- Create a piece by uploading MP4/WebM or another browser-supported video, select the start/end, preview your range, add an optional caption, and publish.
- A direct upload must be 10 seconds or less. Longer footage is rendered into a new shorter video using browser media capture; the resulting duration is measured before saving. The trimming recorder caps media at 9.8 seconds to allow small recording overhead. A clip that cannot be verified is rejected.
- Edit your profile, like, comment, save, download and delete your own pieces.
- Optional camera recording uses browser camera/microphone permission only after you click Record with camera, with a roughly ten-second recording timer. Final publishing still checks length.

## Scope
This is a desktop/mobile-responsive **local prototype**, not an online public platform. Each browser stores video blobs in IndexedDB and profile/interactions in localStorage. No signup, remote accounts, multi-user following, messages, shared feed, server-side uploads, moderation, or cloud syncing. Clearing browser storage or switching origin may remove access to stored content. Download any important videos for backup. The server is bound to localhost. Camera and audio-retention paths need real-device validation; media encoding compatibility depends on the browser. Desktop Chrome is recommended. Long videos are limited to 250 MB for this prototype. No domain registration or trademark filing has occurred; TenPiece is a working name.

## Development
All source files are in public/. Node's built-in HTTP server handles local video byte ranges. No third-party runtime packages. Run `npm.cmd test` for unit tests. The original demo is silent and made from brand motion graphics, not third-party footage.

## Next phase
A real social platform requires shared accounts, object storage, server-side duration validation, secure upload handling, video transcoding, rate limits, privacy/abuse reporting and moderation before public launch.
