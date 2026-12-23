# Project overview

A page that shows what the app can do, what has been tested and what is planned. Open `index.html` in a browser.

## Update it

1. Edit `status.js`: change states and test results, move what is done off the `roadmap`, add a line to `changes`, and
   set `updated` to today. New pictures go in `pictures/` as WebP, 640 wide, and show made-up data only.
2. Reload the page. All figures are worked out from `status.js`. A red box at the top names anything misspelled.

There is no build step. The data is a script rather than JSON because browsers do not let a page opened from disk
read a JSON file.

## The map, strong and weak, working together

- The **map** is made from the features. How mature each one is follows from its `state` and `tests`, so there is nothing to
  keep up to date: a built feature that passed on the emulator "works on the emulator", and one that passed on a phone is "proven".
- The map is drawn by `map.js`. A new area needs an `icon` (one of `ICONS` there), and a `short` name when its own is long.
  `homes` in `together` says in which area a part lives, so that the map knows which areas use each other.
- Each area has a `level`, and `best` and `weak` in one sentence each. That is a judgement. Look at it again when an area changes.
  "strong": complete enough to rely on, and it does something special. "good": useful, with gaps you would notice.
  "early": a first version, or its core is not proven yet. "none": not started.
- `verdict` holds the strong and weak sides of the whole app.
- `together` holds how parts use each other. Only add a link without a `state` if it is really in the app: check the code.
  When a "planned" or "missing" one is built, remove its `state`.

## What can be tracked, and why

`life.js` holds everything in a life that could be recorded (`areas`), what to add first (`first`), what people get from it
(`worth`), what makes it good to use (`lessons`, `moments`), and what to leave alone (`leave`). Its first lines explain the words.

- When something is built, set it to `"now"` in `areas`, take it out of `first`, and set its line in `moments` to `true`.
- Every figure from research needs a `source` that was opened and says so. "sure" tells how well it is shown: a link between two
  things is `"only linked"`, never more.
- These things are not counted as features: they are what could be, not what was promised.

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
