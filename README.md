# Project overview

A page that shows what the app can do, what has been tested and what is planned. Open `index.html` in a browser.

## Update it

1. Edit `status.js`: change states and test results, add a line to `changes`, and set `updated` to today.
2. Reload the page. All figures are worked out from `status.js`. A red box at the top names anything misspelled.

There is no build step. The data is a script rather than JSON because browsers do not let a page opened from disk
read a JSON file.

## What the words mean

| State | Meaning |
|---|---|
| `built` | Finished and in the app |
| `building` | Being worked on, or in the app but not finished |
| `planned` | Not started, or only an idea |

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
