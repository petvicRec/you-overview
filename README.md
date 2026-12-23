# Project overview

A page that shows what the app can do, what has been tested and what is planned. Open `index.html` in a browser.

## Update it

1. Edit `status.js`: change states and test results, move what is done off the `roadmap`, add a line to `changes`, and
   set `updated` to today. New pictures go in `pictures/` as WebP, 640 wide, and show made-up data only.
2. Reload the page. All figures are worked out from `status.js`. A red box at the top names anything misspelled.

There is no build step. The data is a script rather than JSON because browsers do not let a page opened from disk
read a JSON file.

## What the words mean

**Complete** is the number of `built` features divided by all of them. `ideas` are not counted. `direction` holds the big ideas, what similar apps teach, and the rules for choosing.

| State | Meaning |
|---|---|
| `built` | Finished and in the app |
| `building` | Being worked on, or in the app but not finished |
| `planned` | Agreed, but not started |
| `missing` | A gap: people would expect it, but nobody has decided on it yet |

| Test result | Meaning |
|---|---|
| `passed` | Checked, and it works |
| `partly` | Some of it is checked. Does not count as passed |
| `not tested` | Nobody has checked it. Also used when a result is left out |
| `not applicable` | This kind of test makes no sense here. Not counted at all |

The four kinds of test are `unit` (small automatic checks of the calculations), `emulator` (scripts using the app on a
simulated Android phone), `phone` (a real Android phone) and `iphone`.

Use `not applicable` sparingly: it takes a test out of the score. If a test could be done but has not been, it is
`not tested`.

The page may be public, so keep names, places, diary text, file paths and device numbers out of `status.js`.
