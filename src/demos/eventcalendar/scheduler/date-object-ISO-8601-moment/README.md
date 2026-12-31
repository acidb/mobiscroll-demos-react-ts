To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/date-object-ISO-8601-moment#).

## Demo description

Understanding how to work with dates inside the scheduler is essential.
You can pass dates to `data`, `marked`, `colors` and `labels` in three different formats.
The scheduler can work with **Javascript date objects, ISO strings** and **Moment.js objects**.

## Implementation instructions

- Put a `Page` around a grid: a `div` with the class `mbsc-grid`, in it one with `mbsc-row`, and in that three with `mbsc-col-sm-12 mbsc-col-md-4`. Each column holds a `div` with the class `mbsc-form-group` with the title (`mbsc-form-group-title`), a `Button` in a `div` with `mbsc-button-group-block`, and an `Eventcalendar` of its own.
- Use `view: { scheduler: { type: 'week' } }` for all three calendars.
- The three formats that Mobiscroll accepts for `start`, `end` and any other date (also in `colors` and `invalid`) are a JavaScript `Date` object, an ISO 8601 string and a Moment.js object. In the `Date` object and in the array of Moment.js, the months count from 0: `4` is May.
- **JavaScript `Date` object**: pre-load `General orientation` from `new Date(2020, 4, 19, 7)` to `new Date(2020, 4, 19, 8)` with the color `#35bb5a`. The button adds an event from `new Date(2020, 4, 19, 10, 45)` to `new Date(2020, 4, 19, 11, 45)`. The date to open is `new Date(2020, 4, 19)`.
- **ISO 8601 string**: pre-load `Clever Conference` from `'2020-05-20T07:00:00'` to `'2020-05-20T08:00:00'` with the color `#a71111`. The button adds an event from `'2020-05-20T12:30:00'` to `'2020-05-20T13:00:00'`. The date to open is `'2020-05-20'`.
- **Moment.js object**: import `moment`, and pre-load `Product team mtg.` from `moment([2020, 4, 21, 7])` to `moment([2020, 4, 21, 8])` with the color `#913aa7`. The button adds an event from `moment([2020, 4, 21, 11])` to `moment([2020, 4, 21, 14])`. The date to open is `moment([2020, 4, 21])`. The calendar needs no other option for Moment.js objects.
- **Navigation**: keep the selected date of each calendar in state, in the format of its column. Pass it to `selectedDate`, and set it to `args.date` in `onSelectedDateChange`, so that it follows the user. Without that, setting the same ISO string again would change nothing, and the button would not bring the user back.
- **Adding an event**: keep the events of each calendar in state and pass them to `data`. In the click handler of the button, set a new array with the new event at its end, and set the selected date to the date of the column.
- The added events have the title `New Event` and no `color`, so they get the default blue.
- The three formats are interchangeable in `start`, `end` and `selectedDate`. Each calendar of this demo uses one format throughout, to show that each of them works from end to end.
- The demo sets no height, so the calendar takes the height of its container, and without one it is as high as its 24 hours. Limit it with the `height` option or with the height of its container: then the hours scroll inside it, and the header with the days stays in place.

## What this demo shows

- Shows three weekly schedulers, each with one event at the start, and with a button that adds another event.
- **Example columns** On a screen of at least 768px, three columns stand side by side; on a narrower one they are below each other. Each has a title, a button and a weekly scheduler, and each uses one of the supported date formats: `Date object`, `ISO 8601 date string` and `Moment.js object`.
- **Loaded events** Each scheduler opens on the day of its first event: `General orientation` on May 19, `Clever Conference` on May 20 and `Product team mtg.` on May 21, 2020, all from 7:00 AM to 8:00 AM.
- **Button labels** The text of each button is the code of the event it adds: `start: new Date(2020, 4, 19, 10, 45)` and `end: new Date(2020, 4, 19, 11, 45)`, `start: '2020-05-20T12:30:00'` and `end: '2020-05-20T13:00:00'`, and `start: moment([2020, 4, 21, 11])` and `end: moment([2020, 4, 21, 14])`.
- **Button interaction** Hovering a button highlights it. Clicking it adds `New Event` to the scheduler below it, in the format of its column, and brings that scheduler back to the day of the event. Each click adds one more.
- **Header navigation** The month and year label in the top left of each calendar opens date navigation. The previous and next arrows on the right move between weeks, and the Today button between them jumps to the current date.
- **Week view** The strip below the header displays the days of the selected week, Sunday to Saturday. When the week of today is shown, the current date is highlighted by a blue circle.
- **All-day row** A row for all-day events stands above the time grid. The events of this demo are all timed, so it is empty.
- **Time grid** The scheduler grid shows all hours of the selected week. The demo sets no height, so each scheduler is as high as its 24 hours, and the page scrolls.
- **Timed events** Timed events are displayed in the grid as colored cards with a colored stripe on the left, the event title in bold, and the start and end time below the title. In the narrow columns, long titles and times are cut.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** When the week of today is shown, for example after a click on the Today button, a blue current-time line goes across the time grid, with a small blue dot at the current day and the time in a label on the time scale.
- **Event interaction** Hovering over an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Supported date inputs** Explaining which date formats the scheduler accepts for event-related data.
