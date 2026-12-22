/*
  The only file to edit when the project changes. index.html reads it and works out every figure itself.
  Keep it public-safe: no names, places, email addresses, diary text, file paths or device numbers.

  state   "built"     finished and in the app
          "building"  being worked on, or in the app but not finished
          "planned"   not started, or only an idea
  tests   unit, emulator, phone and iphone, each one of
          "passed"          checked, and it works
          "partly"          some of it is checked
          "not tested"      nobody has checked it yet (also used when a kind is left out)
          "not applicable"  this kind of test makes no sense here
          To add a short note, write ["partly", "What is missing"].
          Planned features need no tests.
*/
const STATUS = {
  updated: "2026-12-22",
  app: "You",
  about: "A personal app for goals, calendar, diary, countries visited, movement and phone use. Android first, iPhone later.",

  areas: [
    {
      name: "Goals",
      features: [
        {
          name: "Weekly goals",
          about: "A goal has a target for the week, such as 5 times.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Plus, minus and undo",
          about: "Add or take back one with a tap, and undo either.",
          state: "built",
          tests: { unit: "not tested", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Hours and own units",
          about: "Count hours, or a unit of your own such as km or pages.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Timed sessions",
          about: "Start and stop a session. It keeps running while the app is closed.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Forgotten sessions",
          about: "Stopping after more than 4 hours asks when the session really ended.",
          state: "built",
          tests: { unit: "not tested", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Edit entries",
          about: "Add, correct or delete entries by hand, with day, amount and times.",
          state: "built",
          tests: { unit: ["partly", "Sessions past midnight are covered."], emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "History and streaks",
          about: "A page for each goal: weeks in a row, best, average, the last 12 weeks and every day.",
          state: "built",
          tests: { unit: ["partly", "Weekly streaks are covered."], emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Pause a goal",
          about: "Put a goal aside for a while, keep its history, and resume it later.",
          state: "built",
          tests: { unit: "not tested", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Goal reminders",
          about: "A reminder at a set time each day until the week's target is reached.",
          state: "built",
          tests: { unit: "passed", emulator: ["passed", "A real notification arrived on time."], phone: ["not tested", "Also open: reminders after the phone restarts."], iphone: ["not applicable", "Reminders do not exist on iPhone yet."] },
        },
      ],
    },
    {
      name: "Calendar",
      features: [
        {
          name: "Day, week and month",
          about: "Three ways to see the calendar. It opens the way you last looked at it.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Agenda",
          about: "A list of what is coming up.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Plan by tapping",
          about: "Tap a free spot in the day or week to plan something there.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Move and undo",
          about: "Move an event to another day, and undo a change.",
          state: "built",
          tests: { unit: "not tested", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Repeating events",
          about: "Every day, weekday, week, month or year.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Change one or all",
          about: "For a repeating event: skip one, change one, or end the series.",
          state: "built",
          tests: { unit: ["partly", "Skipping one and ending the series are covered."], emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Event reminders",
          about: "A notification at the start, or up to a day before.",
          state: "built",
          tests: { unit: "passed", emulator: ["passed", "A real notification arrived on time."], phone: ["not tested", "Also open: reminders after the phone restarts."], iphone: ["not applicable", "Reminders do not exist on iPhone yet."] },
        },
        {
          name: "Now and next",
          about: "Shows what is on now and what comes after it.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Overlapping events",
          about: "Events at the same time are shown side by side.",
          state: "built",
          tests: { unit: "passed", emulator: ["passed", "Two events at the same time were seen side by side."], phone: "not tested", iphone: "not tested" },
        },
      ],
    },
    {
      name: "Movement",
      features: [
        {
          name: "Route and distance",
          about: "Records where you went and how far.",
          state: "built",
          tests: { unit: "passed", emulator: ["partly", "A simulated walk of 504 m was recorded as about 480 m."], phone: ["not tested", "Real accuracy and battery use are unknown."], iphone: ["not applicable", "Tracking does not exist on iPhone yet."] },
        },
        {
          name: "Stops",
          about: "Finds places where you stayed 10 minutes or more, which you can name.",
          state: "built",
          tests: { unit: "passed", emulator: ["not tested", "Not checked separately."], phone: "not tested", iphone: ["not applicable", "Tracking does not exist on iPhone yet."] },
        },
        {
          name: "Steps",
          about: "Counts steps for each hour of the day.",
          state: "built",
          tests: { unit: "passed", emulator: ["not tested", "The emulator has no step counter."], phone: ["not tested", "Real step counting has not been checked."], iphone: ["not applicable", "Tracking does not exist on iPhone yet."] },
        },
        {
          name: "Street map",
          about: "Shows the day's route and stops on a street map of the world.",
          state: "built",
          tests: { unit: ["partly", "Fitting every place on the map is covered."], emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Weekly activity charts",
          about: "The last 7 days of movement and screen time, compared with the week before.",
          state: "built",
          tests: { unit: ["partly", "Comparing weeks is covered."], emulator: ["partly", "Looked at, but choosing a day from a chart was not tested."], phone: "not tested", iphone: ["not applicable", "Tracking does not exist on iPhone yet."] },
        },
        {
          name: "Daily step goal",
          about: "A number of steps to reach each day.",
          state: "built",
          tests: { unit: "not tested", emulator: "passed", phone: "not tested", iphone: ["not applicable", "Tracking does not exist on iPhone yet."] },
        },
        {
          name: "Tracking on iPhone",
          about: "Location and steps on iPhone, as far as its system allows.",
          state: "planned",
        },
      ],
    },
    {
      name: "Diary",
      features: [
        {
          name: "Daily entry",
          about: "One short entry a day about what you did or how you feel.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Mood",
          about: "Add a mood to an entry if you like.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Evening ping",
          about: "A question at a random time between 18:00 and 22:00.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: ["not applicable", "The ping does not exist on iPhone yet."] },
        },
        {
          name: "Answer from the ping",
          about: "Write the entry in the notification, without opening the app.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: ["not applicable", "The ping does not exist on iPhone yet."] },
        },
        {
          name: "One-tap mood",
          about: "Save how you feel with a single tap, and undo it.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Write for other days",
          about: "Add or change the entry of an earlier day.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Mood overview",
          about: "Your usual mood, and your mood on each day.",
          state: "built",
          tests: { unit: "not tested", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Diary search",
          about: "Find entries by a word in them.",
          state: "built",
          tests: { unit: "not tested", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Memories",
          about: "What you wrote on this day a month ago and in earlier years.",
          state: "built",
          tests: { unit: "passed", emulator: ["partly", "Not seen on the emulator yet with entries from a month or years ago."], phone: "not tested", iphone: "not tested" },
        },
      ],
    },
    {
      name: "World",
      features: [
        {
          name: "Country map",
          about: "Tap any of 197 countries to mark that you have been there.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Visit dates",
          about: "A year, or a month and year, as many times as you like.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Percentages",
          about: "The share of the world and of each continent you have seen.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Country search",
          about: "Find a country by name.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Works offline",
          about: "The country map needs no internet.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Want to go",
          about: "Mark countries you would like to visit. Marking a visit fulfils the wish.",
          state: "built",
          tests: { unit: "not tested", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
      ],
    },
    {
      name: "Privacy and data",
      features: [
        {
          name: "Tracking switches",
          about: "Each kind of tracking is off until you turn it on.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: ["not applicable", "Tracking does not exist on iPhone yet."] },
        },
        {
          name: "Kept on the phone",
          about: "No account, no server, no analytics. Only the street map uses the internet.",
          state: "built",
          tests: { unit: "not applicable", emulator: ["not tested", "Built this way, but not checked by a test."], phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Delete all data",
          about: "Removes everything recorded, from inside the app.",
          state: "built",
          tests: { unit: "not tested", emulator: ["passed", "Includes the newest kinds of data."], phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Safe updates",
          about: "Updating the app keeps everything recorded with an older version.",
          state: "built",
          tests: { unit: "not tested", emulator: ["passed", "Updating from all three older versions of the stored data worked. For two of them, every old entry was compared and unchanged."], phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Backup and restore",
          about: "An encrypted copy of the data, in case the phone is lost.",
          state: "planned",
        },
      ],
    },
    {
      name: "App",
      features: [
        {
          name: "Today screen",
          about: "One day at a glance: goals, schedule, activity and diary.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Redesign",
          about: "A new look for all screens, from 22 December 2026.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "iPhone version",
          about: "The app can be made for iPhone, but tracking and reminders are missing there.",
          state: "building",
          tests: { unit: "not applicable", emulator: "not applicable", phone: "not applicable", iphone: ["not tested", "It compiles with all of the latest changes, but has not been run on an iPhone since the early versions."] },
        },
        {
          name: "New logo",
          about: "A new app icon. Three designs are ready to choose from.",
          state: "building",
          tests: { unit: "not applicable", emulator: "not applicable", phone: "not applicable", iphone: ["not applicable", "Not in the app yet, so there is nothing to test."] },
        },
      ],
    },
    {
      name: "Phone use",
      features: [
        {
          name: "Apps",
          about: "Which apps you opened, how often and for how long.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: ["not applicable", "An iPhone does not let an app see this."] },
        },
        {
          name: "Websites in Chrome",
          about: "Which pages you opened in Chrome.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: ["not applicable", "An iPhone does not let an app see this."] },
        },
      ],
    },
    {
      name: "Two people",
      features: [
        { name: "Connect two people", about: "Two phones linked, each person choosing what to share.", state: "planned" },
        { name: "Shared goals", about: "Both add to the same goal.", state: "planned" },
        { name: "Shared calendar", about: "One person plans something and the other sees it.", state: "planned" },
      ],
    },
  ],

  // Newest first.
  changes: [
    { date: "2026-12-22", text: "The new parts were tested on the Android emulator. Weekly charts and diary memories only partly." },
    { date: "2026-12-22", text: "Redesign of all screens." },
    { date: "2026-12-22", text: "Goals: history, weeks in a row, pausing and reminders." },
    { date: "2026-12-22", text: "Diary: mood overview, search, memories, one-tap mood and writing for other days." },
    { date: "2026-12-22", text: "World: countries you want to go to." },
    { date: "2026-12-22", text: "Weekly activity charts and a daily step goal." },
    { date: "2026-12-22", text: "Street map of the world added." },
    { date: "2026-12-22", text: "First personal version built." },
  ],

  questions: [
    "How should backup work, so that a lost phone does not mean lost data?",
    "Should two phones connect through a small server, or directly?",
    "How accurate is the route on a real phone, and how much battery does it use?",
    "Which of the three logo designs should the app get?",
  ],

  limits: [
    "Nothing has been checked on a real phone since the latest changes.",
    "Nobody has used the app for weeks at a time yet.",
    "Reminders after a phone restart have not been checked.",
    "There is no backup yet. If the phone is lost, so is the data.",
    "Android shows a permanent notification while location or steps are on.",
    "Website tracking works only in Chrome, cannot tell incognito tabs apart, and a Chrome update could break it.",
  ],

  decided: [
    "Planning inside the app through a Claude subscription: not for now, because that is not allowed.",
  ],
};
