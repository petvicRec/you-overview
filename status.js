/*
  The only file to edit when the project changes. index.html reads it and works out every figure itself.
  Keep it public-safe: no names, places, email addresses, diary text, file paths or device numbers.
  Pictures must show made-up data only.

  areas     What the app consists of. Each has a summary, pictures and features.
    state   "built"     finished and in the app
            "building"  being worked on, or in the app but not finished
            "planned"   agreed, but not started
            "missing"   a gap: people would expect it, but nobody has decided on it yet
    size    "small", "medium" or "large": a rough guess at the work, for what is not built
    tests   for what is built: unit, emulator, phone and iphone, each one of
            "passed"          checked, and it works
            "partly"          some of it is checked
            "not tested"      nobody has checked it yet (also used when a kind is left out)
            "not applicable"  this kind of test makes no sense here
            To add a short note, write ["partly", "What is missing"].
  direction Where the app could go: the big ideas, what similar apps do well, and rules for choosing.
  roadmap   What comes now, next and later.
  ideas     Things the app could do one day, in groups. They do not count as missing.
*/
const STATUS = {
  updated: "2026-12-23",
  app: "You",
  about: "One private place for a life: plans, goals, gym, diary, places and things to do. Everything recorded stays on the phone. Android first, iPhone later.",

  areas: [
    {
      name: "Today",
      summary: "Opens first. What matters now in large letters, the day as one line, goals as rings to tap, and one tap for how it was.",
      pictures: ["today", "calm", "add", "voice"],
      features: [
        {
          name: "Add anything in one line",
          about: "Write “Dinner Friday 19:30” or “Gym 4 times a week”. The app shows what it understood, and you save it.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: "passed" },
        },
        {
          name: "Speak instead of typing",
          about: "Say it, and the phone writes it down by itself. Sound is never sent anywhere. English only.",
          state: "built",
          tests: { unit: "not applicable", emulator: ["passed", "With a computer voice, by Android's own recogniser. Gemini on the phone itself, on a Pixel 10 or newer, could not be tested on an emulator."], phone: "not tested", iphone: ["not applicable", "Speaking does not exist on iPhone yet."] },
        },
        {
          name: "The day's schedule",
          about: "What is on now or comes next, the whole day as one line, and the events. What is over is folded into one row.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: "passed" },
        },
        {
          name: "Goals at a glance",
          about: "Each goal is a ring. Tap it to add to it or to start a session. Without goals there is no such part.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: "passed" },
        },
        {
          name: "Activity figures",
          about: "Steps, distance and screen time, each with its last seven days.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: ["not applicable", "Tracking does not exist on iPhone yet."] },
        },
        {
          name: "Any other day",
          about: "A strip of days at the top leads to the ones before and after.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        { name: "Home screen widget", about: "Goals and the next event without opening the app.", state: "missing", size: "medium" },
        { name: "First-run introduction", about: "The first day starts empty. A short start would show what to set up.", state: "missing", size: "small" },
      ],
    },
    {
      name: "Goals",
      summary: "What you want to do every day, week or month, counted in times, sessions, hours or a unit of your own.",
      pictures: ["goals", "goal", "monthly"],
      features: [
        {
          name: "Goals per day, week or month",
          about: "Such as 8 glasses a day, the gym 5 times a week, or dinner with friends twice a month.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: "passed" },
        },
        {
          name: "Progress you can count",
          about: "A ring with one piece for each time, a mark for every day, how long is left, and whether you are on track.",
          state: "built",
          tests: { unit: ["partly", "Being on track or behind is covered."], emulator: "passed", phone: "not tested", iphone: "passed" },
        },
        {
          name: "Plus, minus and undo",
          about: "Add or take back one with a tap, and undo either.",
          state: "built",
          tests: { unit: "not tested", emulator: "passed", phone: "not tested", iphone: "passed" },
        },
        {
          name: "Hours and own units",
          about: "Count hours, or a unit of your own such as km or pages.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: ["partly", "Shown correctly, but making such a goal was not tried."] },
        },
        {
          name: "Timed sessions",
          about: "Start and stop a session. It keeps running while the app is closed.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: ["partly", "Starting and stopping works. Closing the app in between was not tried."] },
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
          about: "A page for each goal: how many in a row, best, average, the last 14 days, 12 weeks or 12 months, and every day.",
          state: "built",
          tests: { unit: ["partly", "Weekly streaks are covered."], emulator: "passed", phone: "not tested", iphone: ["partly", "Looked at only."] },
        },
        {
          name: "Pause a goal",
          about: "Put a goal aside for a while, keep its history, and resume it later.",
          state: "built",
          tests: { unit: "not tested", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Goal reminders",
          about: "A reminder at a set time each day until the target is reached.",
          state: "built",
          tests: { unit: "passed", emulator: ["passed", "A real notification arrived on time."], phone: "not tested", iphone: ["not applicable", "Reminders do not exist on iPhone yet."] },
        },
        { name: "Changing a target keeps the past", about: "A new target is also used for the time before it, which changes old results. The app says so.", state: "missing", size: "small" },
        { name: "Own order and groups", about: "Goals are listed in the order they were made.", state: "missing", size: "small" },
        { name: "A note on an entry", about: "Such as which exercise, or how it went.", state: "missing", size: "small" },
      ],
    },
    {
      name: "Counters, journeys and gym",
      summary: "Count anything you like, follow something big over months with photos, and log your workouts.",
      pictures: ["journey", "gym", "workout"],
      features: [
        {
          name: "Counters",
          about: "Coffees, push-ups, anything: today, in total and since when. No goal needed.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: ["partly", "Looked at only."] },
        },
        {
          name: "Journeys",
          about: "Something you work on for months, such as the gym or a language, with its goals and its own page.",
          state: "built",
          tests: { unit: "partly", emulator: "passed", phone: "not tested", iphone: ["partly", "Looked at only."] },
        },
        {
          name: "Photos over time",
          about: "The same picture every so often, then slide between before and after, or play them all.",
          state: "built",
          tests: { unit: "not applicable", emulator: ["passed", "With made-up photos."], phone: "not tested", iphone: ["partly", "Looked at only."] },
        },
        {
          name: "Workouts",
          about: "Routines, sets and weights with last time next to them, a rest timer, and over a hundred exercises.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: ["partly", "Looked at only."] },
        },
        {
          name: "Your best",
          about: "The most you can lift per exercise, how it grows, goals for it, and which muscles you trained.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: ["partly", "Looked at only."] },
        },
      ],
    },
    {
      name: "Calendar",
      summary: "What you have planned, by day, week, month or as a list, with colours, repeats and reminders.",
      pictures: ["week", "agenda", "month"],
      features: [
        {
          name: "Day, week and month",
          about: "Three ways to see the calendar. It opens the way you last looked at it.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: "passed" },
        },
        {
          name: "Agenda",
          about: "A list of what is coming up.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: "passed" },
        },
        {
          name: "Plan by tapping",
          about: "Tap a free spot in the day or week to plan something there.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: "passed" },
        },
        {
          name: "Move and undo",
          about: "Move an event to another day, and undo a change.",
          state: "built",
          tests: { unit: "not tested", emulator: "passed", phone: "not tested", iphone: ["partly", "Deleting and undoing works. Moving was not tried."] },
        },
        {
          name: "Repeating events",
          about: "Every day, weekday, week, month or year.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: ["partly", "Shown correctly, but making one was not tried."] },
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
          tests: { unit: "passed", emulator: ["passed", "A real notification arrived on time."], phone: "not tested", iphone: ["not applicable", "Reminders do not exist on iPhone yet."] },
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
        { name: "Events over several days", about: "A trip has to be entered once for each day.", state: "missing", size: "medium" },
        { name: "Search", about: "Finding when something was, or will be.", state: "missing", size: "small" },
        { name: "Place of an event", about: "Where it is, with a tap to open the way there.", state: "missing", size: "small" },
        { name: "Every second week, or chosen days", about: "Repeats are daily, on weekdays, weekly, monthly or yearly.", state: "missing", size: "small" },
        { name: "Whole names in the week view", about: "Names now wrap and shrink, but three events at the same time still show only a letter or two.", state: "missing", size: "small" },
        { name: "Events from other calendars", about: "Showing what is already in the phone's own calendar.", state: "missing", size: "medium" },
      ],
    },
    {
      name: "Things to do",
      summary: "A public list of events as a street of canal houses: every lit window is something to do.",
      pictures: ["street", "event", "ask"],
      features: [
        {
          name: "Events per day and city",
          about: "Seven cities. Yellow windows are free, white ones need a ticket. Works offline with the last list.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: "passed" },
        },
        {
          name: "Plan a day",
          about: "Fills the free parts of a day with ideas that fit your calendar. Change any of them, then put them in the calendar.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: ["partly", "Looked at only."] },
        },
        {
          name: "Ask about events",
          about: "“Something free on Sunday evening”. Answered on the phone itself, with its own AI where it has one.",
          state: "built",
          tests: { unit: "passed", emulator: ["partly", "The app's own answers passed. Google's AI does not run on an emulator, so a stand-in was used for it."], phone: "not tested", iphone: ["passed", "With Apple's AI, on a simulated iPhone."] },
        },
      ],
    },
    {
      name: "Diary",
      summary: "Every day fills itself with what happened. Add a line about what you did or how you feel, asked at the times you choose, and your moods become a pattern you can see.",
      pictures: ["diary", "day", "moments", "checkins", "checkin", "popup", "answer"],
      features: [
        {
          name: "The day writes itself",
          about: "Every day is there without writing: a few sentences, the figures, and places, workouts and plans hour by hour.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: ["not tested", "Only compiled for it."] },
        },
        {
          name: "Written by the phone's own AI",
          about: "Turns the facts of a day into natural sentences. Anything that is not in the facts is refused, and nothing is saved until you want it.",
          state: "built",
          tests: { unit: "passed", emulator: ["partly", "Google's AI does not run on an emulator, so a stand-in was used for it."], phone: "not tested", iphone: ["not tested", "Apple's AI wrote six made-up days well, but on a computer, not in the app."] },
        },
        {
          name: "Daily entry",
          about: "One short entry a day about what you did or how you feel.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: "passed" },
        },
        {
          name: "Mood",
          about: "Add a mood to an entry if you like.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Your own check-ins",
          about: "Choose what you are asked, on which days, and whether you answer with words, a mood or both.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: ["not applicable", "Check-ins do not exist on iPhone yet."] },
        },
        {
          name: "Random or set time",
          about: "At a surprise moment between two times, different every day, or at a time you set.",
          state: "built",
          tests: { unit: "passed", emulator: ["passed", "Both kinds arrived on time with the app closed, and a set one after a restart."], phone: "not tested", iphone: ["not applicable", "Check-ins do not exist on iPhone yet."] },
        },
        {
          name: "Answer in the notification",
          about: "Tap a face for your mood. Write or speak on a small card that opens over whatever is on screen.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: ["not applicable", "Check-ins do not exist on iPhone yet."] },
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
          tests: { unit: "not tested", emulator: "passed", phone: "not tested", iphone: ["partly", "Looked at only."] },
        },
        {
          name: "Diary search",
          about: "Find entries by a word in them.",
          state: "built",
          tests: { unit: "not tested", emulator: "passed", phone: "not tested", iphone: "passed" },
        },
        {
          name: "Memories",
          about: "What you wrote on this day a month ago and in earlier years.",
          state: "built",
          tests: { unit: "passed", emulator: ["partly", "Not seen on the emulator yet with entries from a month or years ago."], phone: "not tested", iphone: ["partly", "Seen with an entry from a month ago."] },
        },
        { name: "Look back by question", about: "All answers to one question together, over the months.", state: "missing", size: "small" },
        {
          name: "Photo of the day",
          about: "Once a day, at a moment you do not choose, the phone asks for a picture of now. Both cameras, and all days in one place.",
          state: "built",
          tests: { unit: "passed", emulator: ["passed", "With the emulator's made-up cameras."], phone: "not tested", iphone: ["partly", "Looked at only."] },
        },
        { name: "Tags", about: "Such as friends, work or sport, to see what goes with a good day.", state: "missing", size: "medium" },
      ],
    },
    {
      name: "World",
      summary: "Every country on one map: where you have been, when, and where you want to go.",
      pictures: ["world"],
      features: [
        {
          name: "Country map",
          about: "Tap any of 197 countries to mark that you have been there.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: "passed" },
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
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: "passed" },
        },
        {
          name: "Country search",
          about: "Find a country by name.",
          state: "built",
          tests: { unit: "passed", emulator: "passed", phone: "not tested", iphone: "passed" },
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
          tests: { unit: "not tested", emulator: "passed", phone: "not tested", iphone: ["partly", "Shown correctly, but marking one was not tried."] },
        },
        { name: "A timeline of trips", about: "Visits are shown for each country, but not in the order you made them.", state: "missing", size: "small" },
        { name: "Exact dates of a visit", about: "A visit has a year and a month, but no days.", state: "missing", size: "small" },
      ],
    },
    {
      name: "Movement",
      summary: "Where you went, how far, how many steps, and where you stayed.",
      pictures: ["movement"],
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
          tests: { unit: ["partly", "Fitting every place on the map is covered."], emulator: "passed", phone: "not tested", iphone: "passed" },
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
        { name: "Tracking on iPhone", about: "Location and steps, as far as its system allows.", state: "planned", size: "large" },
        { name: "Walking, cycling or driving", about: "All movement counts as the same kind of distance.", state: "missing", size: "large" },
        { name: "Correct a route", about: "A wrong reading cannot be removed on its own.", state: "missing", size: "medium" },
        { name: "A map of all time", about: "Everywhere you have been on one map, not only one day.", state: "missing", size: "medium" },
      ],
    },
    {
      name: "Phone use",
      summary: "Which apps and websites you used, how often and for how long.",
      pictures: ["phone"],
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
        { name: "Limits", about: "Being told when an app has had enough of your day.", state: "missing", size: "medium" },
        { name: "Kinds of apps", about: "Social, work or video together, instead of one app at a time.", state: "missing", size: "small" },
        { name: "Other browsers", about: "Only pages in Chrome are recorded.", state: "missing", size: "medium" },
      ],
    },
    {
      name: "Privacy and data",
      summary: "Everything recorded stays on the phone. Each kind of tracking has its own switch.",
      pictures: ["settings"],
      features: [
        {
          name: "Tracking switches",
          about: "Each kind of tracking is off until you turn it on.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: ["not applicable", "Tracking does not exist on iPhone yet."] },
        },
        {
          name: "Kept on the phone",
          about: "No account, no server, no analytics. The internet is used only for the street map and a public list of events.",
          state: "built",
          tests: { unit: "not applicable", emulator: ["not tested", "Built this way, but not checked by a test."], phone: "not tested", iphone: "not tested" },
        },
        {
          name: "Delete all data",
          about: "Removes everything recorded, from inside the app.",
          state: "built",
          tests: { unit: "not tested", emulator: ["passed", "Nothing is left in the file either."], phone: "not tested", iphone: "passed" },
        },
        {
          name: "Safe updates",
          about: "Updating the app keeps everything recorded with an older version.",
          state: "built",
          tests: { unit: ["partly", "The stored names are guarded."], emulator: ["passed", "Updating from all seven older versions of the stored data worked. Every value was compared and unchanged."], phone: "not tested", iphone: ["passed", "From the previous version of the stored data. Every value was unchanged."] },
        },
        {
          name: "Ready for years of data",
          about: "Stays quick as the data grows, and a crash does not damage it.",
          state: "built",
          tests: { unit: "not applicable", emulator: ["passed", "Ten years of heavy made-up use, and stopping the app in the middle of saving."], phone: "not tested", iphone: "not tested" },
        },
        { name: "Backup and restore", about: "An encrypted copy of the data, in case the phone is lost.", state: "planned", size: "medium" },
        { name: "App lock", about: "Fingerprint or face before the diary and places can be seen.", state: "missing", size: "small" },
        { name: "Export", about: "Your data as files other programs can read.", state: "missing", size: "small" },
        { name: "Delete old data by itself", about: "Such as places older than a year.", state: "missing", size: "small" },
      ],
    },
    {
      name: "Platforms",
      summary: "Android first, iPhone later, from the same code.",
      pictures: [],
      features: [
        {
          name: "Android version",
          about: "The whole app. Made for Android 8 and later.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: "not applicable" },
        },
        {
          name: "Smooth movement",
          about: "Pages slide and fade, rings and bars grow, and nothing blinks while it loads.",
          state: "built",
          tests: { unit: "not applicable", emulator: ["passed", "Opens in about 0.1 seconds. Of 100 pictures, 97 or more are on time when scrolling and changing tabs, and 94 when swiping through weeks."], phone: "not tested", iphone: "not tested" },
        },
        {
          name: "iPhone version",
          about: "Goals, calendar, diary and countries work as on Android. Tracking, reminders, check-ins and speaking are missing there.",
          state: "building",
          tests: { unit: "not applicable", emulator: "not applicable", phone: "not applicable", iphone: ["passed", "On a simulated iPhone, not a real one."] },
        },
        {
          name: "App icon",
          about: "A sloth having tea in a bamboo forest, with its own versions for notifications and icons that follow the wallpaper.",
          state: "built",
          tests: { unit: "not applicable", emulator: "passed", phone: "not tested", iphone: ["passed", "On a simulated iPhone, not a real one."] },
        },
        { name: "Reminders on iPhone", about: "Reminders and check-ins exist only on Android so far.", state: "missing", size: "medium" },
        { name: "Checked with a screen reader", about: "Everything has a spoken label, but nobody has used the app with one. Very large text was looked at and fits.", state: "missing", size: "small" },
      ],
    },
    {
      name: "Two people",
      summary: "Two phones linked. Each person chooses what the other can see.",
      pictures: [],
      features: [
        { name: "Connect two people", about: "Two phones linked, without the data being readable by anyone in between.", state: "planned", size: "large" },
        { name: "Shared goals", about: "Both add to the same goal.", state: "planned", size: "medium" },
        { name: "Shared calendar", about: "One person plans something and the other sees it.", state: "planned", size: "medium" },
        { name: "Choose what to share", about: "For each person and each kind of data, and stop at any time.", state: "planned", size: "medium" },
      ],
    },
  ],

  // What the pictures show, for people who cannot see them.
  pictures: {
    add: "Adding: one line, and what the app understood of it",
    voice: "Speaking: the words appear in the line while you talk",
    today: "Today: what comes next, the day as a line, and goals as rings to tap",
    calm: "Today with nothing planned and no goals: only the sloth, the diary and activity",
    goals: "Goals: what counts for today and for this week, with every day marked",
    goal: "One goal: weeks in a row, the last 12 weeks and every day",
    monthly: "A monthly goal: every day of this month, and the last 12 months",
    week: "Calendar: a week with coloured events",
    agenda: "Calendar: a list of what is coming up",
    month: "Calendar: a month, with the chosen day below",
    diary: "Diary: today so far, told by the app itself, and a small face for the mood of every day",
    day: "One day of the diary: a photo, a few sentences made from the day, how it was, and its figures",
    world: "World: countries visited in the colours of an atlas, wishes dashed",
    movement: "Movement: steps of the last 7 days and places",
    phone: "Phone: screen time and the most used apps",
    checkins: "Check-ins: three questions, each with its own time",
    checkin: "One check-in: the question, when to ask it, how to answer and on which days",
    popup: "A check-in in the notifications, with a face for each mood",
    answer: "Answering: a small card over whatever is on screen, to write or speak",
    journey: "A journey: how long you have been at it, before and after, and its goals",
    gym: "The gym: routines, muscles trained in the last 7 days, and your best",
    workout: "A workout: sets to tick off, the rest timer, and a new best",
    street: "Things to do: a street where every house is a day, and the plan for that day",
    event: "One event: a poster, when, where and what it costs",
    ask: "Asking what to do, answered on the phone",
    moments: "A photo for every day",
    settings: "Settings: a switch for each kind of tracking",
  },

  // The pictures at the top.
  shelf: ["street", "today", "diary", "workout", "world"],

  // Where the app could go. Examples are made up.
  direction: {
    lead: "The app already records a life. Next, the parts should know about each other, so that you type less and understand more. The examples below are made up.",
    big: [
      { name: "What makes a good day", question: "What is good for me?",
        about: "Every Sunday one page: what you reached, how you felt, and one or two things that go together. Only said once there are enough days to mean it.",
        example: "8 of your 10 best days had a workout or a long walk. Thursday evening is still free.", uses: ["Diary", "Goals", "Gym", "Phone use"] },
      { name: "You", question: "Who am I, lately?",
        about: "A page that is a portrait instead of a list of figures: what you are into, where you have been, who you spend time with, your bests and firsts. It draws itself from everything else.",
        example: "This year: 3 new countries, 41 climbs, 12 books, and 68 evenings with friends.", uses: ["World", "Gym", "Counters", "Photos"] },
      { name: "People", question: "Who matters to me?",
        about: "The people in your plans and diary, each with a birthday, the last time you met, photos together and gift ideas. No contact list to fill in.",
        example: "You last saw your sister five weeks ago. You both like markets, and there is one on Saturday.", uses: ["Calendar", "Diary", "Things to do"] },
    ],
    similar: [
      { name: "Exist", good: "Finds what goes together, such as mood and activity, and reports it once a week.", take: "The Sunday page, in plain sentences.", leave: "Needs a paid account online." },
      { name: "Gyroscope", good: "Health, places and mood in one good-looking report.", take: "A report you want to look at.", leave: "A score for your health. A life is not a grade." },
      { name: "Perfice", good: "Tracks anything, can stay on the device, and shows what affects what.", take: "Counters that take part in the comparisons.", leave: "You set everything up yourself." },
      { name: "Pixel Journal", good: "Suggests what to write, from workouts, photos, sleep and calendar.", take: "The draft of the day, made on the phone.", leave: "It knows nothing of your goals, counters or gym progress." },
      { name: "Apple Journal", good: "Starts an entry from recent places, photos and activities.", take: "Beginning from something, never from an empty page.", leave: "Only on Apple devices." },
      { name: "Day One", good: "“On this day” brings old entries back.", take: "More memories, with their photos and places.", leave: "Many features need a subscription." },
      { name: "Polarsteps", good: "Follows a trip by itself and makes a travel book of it.", take: "Trip pages.", leave: "Only for travelling." },
      { name: "Dex", good: "Reminds you of people you would otherwise lose touch with.", take: "People, filled in by your plans and diary.", leave: "Built around contacts and work." },
      { name: "Sofa", good: "Books, films, shows, games and podcasts in one calm list.", take: "A library of what you love.", leave: "Everything is added by hand." },
      { name: "Samsung Now Brief", good: "The day at a glance.", take: "Its overview of the day’s events.", leave: "Reviewers find much of the rest irrelevant. Better silent than filler." },
    ],
    rules: [
      { name: "It fills itself, or takes one tap.", why: "People stop using trackers when keeping up becomes a chore." },
      { name: "It answers a question you really ask.", why: "A chart without a question is decoration." },
      { name: "It joins the parts there are.", why: "Five tabs stay five. New things appear where you already look." },
      { name: "It is quiet.", why: "It speaks up when there is something you can do, never to fill a space." },
      { name: "It is kind.", why: "No life score, and no guilt about a missed day." },
      { name: "It stays on the phone.", why: "The more it knows about you, the more this matters." },
    ],
  },

  roadmap: {
    now: [
      { name: "A week on a real phone", why: "Steps, route, cameras and battery use can only be judged there. Everything below also needs real days to work with." },
      { name: "Backup and restore", why: "The app now holds photos, workouts and a diary. Losing the phone must not mean losing them." },
    ],
    next: [
      { name: "Goals that fill themselves", why: "The first step to typing less: a workout, a walk or a place counts by itself." },
      { name: "The Sunday page", why: "Week in review and what makes a good day, in one place." },
      { name: "Home screen widget", why: "One tap for a goal, a counter or a mood, without opening the app." },
      { name: "App lock", why: "The diary and places deserve more than the phone's own lock." },
    ],
    later: [
      { name: "You", why: "The portrait. Worth making once there are a few months to draw it from." },
      { name: "People", why: "Birthdays, last time together, and plans with them." },
      { name: "A library of what you love", why: "Books, films, series, anime and games." },
      { name: "Ask about your life", why: "Every part answers one question, on the phone itself." },
      { name: "Two people", why: "Shared goals and a shared calendar. Needs a safe way to connect two phones." },
      { name: "Tracking on iPhone", why: "Location, steps and reminders, as far as its system allows." },
    ],
  },

  // pick: true marks the ones suggested to try first.
  ideas: [
    { group: "Less typing", name: "Goals that fill themselves", why: "Arriving at the gym counts as a visit, and a walk adds its kilometres.", size: "medium", pick: true },
    { group: "Less typing", name: "Sleep, weight and heart rate", why: "Read from the phone's own health store, if a watch, a scale or another app records them.", size: "medium" },
    { group: "Less typing", name: "Find time for goals", why: "Four gym visits a week, and three free evenings: the calendar suggests when.", size: "medium" },
    { group: "Less typing", name: "Bedtime, estimated", why: "The last and first use of the phone show roughly when you slept.", size: "small" },
    { group: "Understand yourself", name: "Week in review", why: "Every Sunday, one page: goals reached, moods, steps, and what stood out.", size: "medium", pick: true },
    { group: "Understand yourself", name: "What makes a good day", why: "Compares your moods with exercise, steps, screen time and people.", size: "medium", pick: true },
    { group: "Understand yourself", name: "Ask about your life", why: "“When was I last at the dentist?” “How was my summer?” Answered on the phone, with the days it comes from.", size: "large" },
    { group: "Understand yourself", name: "Search everything", why: "One search for events, diary, places, workouts and photos.", size: "medium" },
    { group: "Understand yourself", name: "Usual days", why: "How long you spend at work, on the way and at home in a normal week.", size: "medium" },
    { group: "Who you are", name: "You", why: "A portrait on one page: interests, places, people, bests. It draws itself.", size: "large", pick: true },
    { group: "Who you are", name: "Firsts and records", why: "First time in a city, longest walk, heaviest lift. Noticed and kept by the app.", size: "small" },
    { group: "Who you are", name: "Chapters", why: "Stretches of life, such as a home, a job or a summer, each with its photos, places and moods.", size: "medium" },
    { group: "Who you are", name: "Life in weeks", why: "Every week of your life as a dot, coloured by its chapter.", size: "small" },
    { group: "Who you are", name: "Year in review", why: "Twelve months on one page, in December.", size: "medium" },
    { group: "Who you are", name: "A letter to yourself", why: "Write it now. It opens on the day you choose.", size: "small" },
    { group: "People", name: "People", why: "Who is in your plans and diary, when you last met, and your photos together.", size: "large" },
    { group: "People", name: "Birthdays and gift ideas", why: "Note an idea when you hear it. It comes back in time.", size: "small" },
    { group: "People", name: "Cheer each other on", why: "A small sign when the other one reaches a goal.", size: "small" },
    { group: "What you love", name: "A library of what you love", why: "Books, films, series, anime and games: finished, liked, and what is next.", size: "large" },
    { group: "What you love", name: "Events you would like", why: "Things to do puts first what fits your interests and what you enjoyed before.", size: "medium" },
    { group: "What you love", name: "Things to try, with a dice", why: "A list of hobbies and plans. Roll it when you do not know what to do.", size: "small" },
    { group: "What you love", name: "Favourite places", why: "Cafés, parks and viewpoints you go back to, with a word of your own.", size: "medium" },
    { group: "The world", name: "Trip pages", why: "A country, its days, the route, photos and diary together.", size: "large" },
    { group: "The world", name: "Cities and regions", why: "Finer than countries, for places you go often.", size: "large" },
    { group: "The world", name: "Share a picture of your map", why: "The world map as an image, made on the phone.", size: "small" },
    { group: "Plans and habits", name: "Goals with a date", why: "Such as running 10 km by June, with the steps on the way.", size: "medium" },
    { group: "Plans and habits", name: "Goals not to exceed", why: "Such as at most two takeaways a week.", size: "small" },
    { group: "Plans and habits", name: "Quiet hours", why: "A reminder to put the phone away in the evening.", size: "small" },
    { group: "Plans and habits", name: "Ask your phone's assistant", why: "“What is on today?” answered from the app, where the phone allows it.", size: "medium" },
  ],

  // Newest first.
  changes: [
    { date: "2026-12-23", text: "The day writes itself: every day in the diary fills itself, hour by hour, with a few sentences to keep or change." },
    { date: "2026-12-23", text: "New on this page: where the app could go next, and what similar apps teach." },
    { date: "2026-12-23", text: "Things to do: a street of events in seven cities, ideas for a free day, and questions answered on the phone." },
    { date: "2026-12-23", text: "A style of its own: brush strokes and pen lines, faces for moods, an atlas of the world, and the sloth in quiet places." },
    { date: "2026-12-23", text: "The gym: routines, workouts, a rest timer, new bests and a map of your muscles." },
    { date: "2026-12-23", text: "Photo of the day, at a moment you do not choose." },
    { date: "2026-12-23", text: "Journeys with photos over time, and counters for anything." },
    { date: "2026-12-23", text: "Today redesigned: one headline for what matters now, the day as a line, and goals as rings to tap." },
    { date: "2026-12-23", text: "The app has a new icon: a sloth having tea." },
    { date: "2026-12-23", text: "New check-in notification: faces for moods, and a card to write or speak your answer. Speech is understood by Gemini on phones that have it." },
    { date: "2026-12-22", text: "Calmer goal lists: one round button in the same place in every row, and a quiet minus." },
    { date: "2026-12-22", text: "Checked on a simulated iPhone. Forms now fit above its keyboard, and cut-off words and the world map were fixed." },
    { date: "2026-12-22", text: "Goals can count for a day, a week or a month, and show whether you are on track." },
    { date: "2026-12-22", text: "Every screen polished: calmer movement, swiping through the calendar, larger text fits, and a much faster start." },
    { date: "2026-12-22", text: "Storage checked: ten years of data, every older version, crashes. A copy is kept before each change of format." },
    { date: "2026-12-22", text: "Add anything by writing or saying one line. Shorter forms, with the keyboard ready." },
    { date: "2026-12-22", text: "Your own check-ins: any question, at a random or set time, answered in the notification." },
    { date: "2026-12-22", text: "Clearer screens: named buttons, times picked on a clock, and less to look at." },
    { date: "2026-12-22", text: "This page shows what is missing, a roadmap, ideas and pictures." },
    { date: "2026-12-22", text: "The new parts were tested on the Android emulator. Weekly charts and diary memories only partly." },
    { date: "2026-12-22", text: "Redesign of all screens, with charts, thinner lines and larger figures." },
    { date: "2026-12-22", text: "Goals: history, weeks in a row, pausing and reminders." },
    { date: "2026-12-22", text: "Diary: mood overview, search, memories, one-tap mood and writing for other days." },
    { date: "2026-12-22", text: "World: countries you want to go to." },
    { date: "2026-12-22", text: "Weekly activity charts and a daily step goal." },
    { date: "2026-12-22", text: "Street map of the world added." },
    { date: "2026-12-22", text: "First personal version built." },
  ],

  questions: [
    "Is there a watch, ring or scale that records sleep, heart rate or weight?",
    "Which interests matter most: books, films, anime, music, games or something else?",
    "How should backup work, so that a lost phone does not mean lost data?",
    "Should two phones connect through a small server, or directly?",
    "How accurate is the route on a real phone, and how much battery does it use?",
  ],

  limits: [
    "Nothing has been checked on a real phone since the latest changes.",
    "Nobody has used the app for weeks at a time yet.",
    "There is no backup yet. If the phone is lost, so is the data.",
    "Android shows a permanent notification while location or steps are on.",
    "Website tracking works only in Chrome, cannot tell incognito tabs apart, and a Chrome update could break it.",
  ],

  decided: [
    "Planning inside the app through a Claude subscription: not for now, because that is not allowed.",
  ],
};
