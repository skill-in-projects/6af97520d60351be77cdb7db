# Project notes

## What the app is for
7 Boom & Coupon is a short car game for phones (built from Lane Dash). The player steers a car across three lanes and dodges red barriers. Every 7 seconds of survival wins a demo discount coupon for a store near them. Coupons go into a wallet, where the player can redeem one (it is deleted when redeemed, for the cashier).

## Main screens
- **Home** (`/`): the app name, a Play button, a Wallet link and the rules. All text in Hebrew.
- **Play** (`/#/play`): a welcome pop-up in Hebrew on opening, the road (canvas), a seconds timer, Start/Restart button, Left/Right buttons for touch screens, and a congrats pop-up with a coupon each time 7 seconds are reached. Keyboard: arrow keys or A/D to steer, Space or Enter to start.
- **Wallet** (`/#/wallet`): the list of coupons won, newest first. Each coupon has a "מימוש הקופון" button at the bottom that deletes it.

## API endpoints
None. The game and the wallet run entirely in the browser.

## Saving
- The wallet is saved in the browser's local storage (key `seven-boom-wallet`), in `src/coupons.js`. Each phone or browser keeps its own wallet; clearing browser data empties it.
- Coupons are demo text (`COUPONS` in `src/coupons.js`).

## Decisions
- One coupon per 7 seconds survived in a run. Reaching 7 seconds pauses the game with a congrats pop-up; "המשך לשחק" resumes it.
- Crashing ends the run; the player restarts with the button or Space.
- Three lanes, obstacles come from the top, speed rises slowly with distance.
- Wallet redeem deletes the coupon straight away (no confirmation).
