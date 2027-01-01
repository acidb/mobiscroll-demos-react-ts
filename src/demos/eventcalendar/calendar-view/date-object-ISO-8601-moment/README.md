To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/date-object-ISO-8601-moment#).

## Demo description

Understanding how to work with dates inside the event calendar is essential.
You can pass dates to `data`, `marked`, `colors` and `labels` in three different formats.
The event calendar can work with **JavaScript date objects, ISO strings** and **Moment.js objects**.

## Implementation instructions

- Put a `Page` around a grid: a `div` with the class `mbsc-grid`, in it one with `mbsc-row`, and in that three with `mbsc-col-sm-12 mbsc-col-md-4`. Each column holds a `div` with the class `mbsc-form-group` with the title (`mbsc-form-group-title`), a `Button` in a `div` with `mbsc-button-group-block`, and an `Eventcalendar` of its own.
- Set `view: { calendar: { type: 'month', popover: true, count: true } }` for all three calendars. `count: true` shows the number of events on the days with events, in place of their titles. `popover: true` opens a popover with the events of the day when a day with events is clicked.
- The three formats that Mobiscroll accepts for `start`, `end` and any other date (also in `marked`, `colors` and `labels`) are a JavaScript `Date` object, an ISO 8601 string and a Moment.js object. In the `Date` object and in the array of Moment.js, the months count from 0: `4` is May.
- **JavaScript `Date` object**: pre-load `General orientation` from `new Date(2020, 4, 19, 7)` to `new Date(2020, 4, 19, 8)` with the color `#35bb5a`. The button adds an event from `new Date(2020, 4, 19, 10, 45)` to `new Date(2020, 4, 19, 11, 45)`. The date to open is `new Date(2020, 4, 19)`.
- **ISO 8601 string**: pre-load `Clever Conference` from `'2020-05-20T07:00:00'` to `'2020-05-20T08:00:00'` with the color `#a71111`. The button adds an event from `'2020-05-20T12:30:00'` to `'2020-05-20T13:00:00'`. The date to open is `'2020-05-20'`.
- **Moment.js object**: import `moment`, and pre-load `Product team mtg.` from `moment([2020, 4, 21, 7])` to `moment([2020, 4, 21, 8])` with the color `#913aa7`. The button adds an event from `moment([2020, 4, 21, 11])` to `moment([2020, 4, 21, 14])`. The date to open is `moment([2020, 4, 21])`. The calendar needs no other option for Moment.js objects.
- **Navigation**: keep the selected date of each calendar in state, in the format of its column. Pass it to `selectedDate`, and set it to `args.date` in `onSelectedDateChange`, so that it follows the user. Without that, setting the same ISO string again would change nothing, and the button would not bring the user back.
- **Adding an event**: keep the events of each calendar in state and pass them to `data`. In the click handler of the button, set a new array with the new event at its end, and set the selected date to the date of the column.
- The added events have the title `New Event` and no `color`, so they get the default blue.
- The three formats are interchangeable in `start`, `end` and `selectedDate`. Each calendar of this demo uses one format throughout, to show that each of them works from end to end.

## What this demo shows

- Shows three month-view event calendars, each with one event at the start, and with a button that adds another event.
- **Example columns** On a screen of at least 768px, three columns stand side by side; on a narrower one they are below each other. Each has a title, a button and a calendar, and each uses one of the supported date formats: `Date object`, `ISO 8601 date string` and `Moment.js object`.
- **Loaded events** Each calendar opens on the day of its first event: `General orientation` on May 19, `Clever Conference` on May 20 and `Product team mtg.` on May 21, 2020, all from 7:00 AM to 8:00 AM.
- **Button labels** The text of each button is the code of the event it adds: `start: new Date(2020, 4, 19, 10, 45)` and `end: new Date(2020, 4, 19, 11, 45)`, `start: '2020-05-20T12:30:00'` and `end: '2020-05-20T13:00:00'`, and `start: moment([2020, 4, 21, 11])` and `end: moment([2020, 4, 21, 14])`.
- **Button interaction** Hovering a button highlights it. Clicking it adds `New Event` to the calendar below it, in the format of its column, and brings that calendar back to the day of the event. Each click adds one more.
- **Event count** A day with events shows a label with their number: `1 event` at the start, `2 events` after a click on the button.
- **Day popover** Clicking a day with events, or its label, opens a popover that lists the events with their start and end times.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the cell selects the day and highlights the day number with a blue background.
- **Month navigation** The calendar supports swipe or drag navigation between months by clicking and dragging the calendar left or right.
- **Calendar header** The header of each calendar shows the month and year on the left, and blue month navigation arrows with a `Today` button between them on the right. The month and year label opens date navigation.

## Best for

- **Supported date inputs** Explaining which date formats the event calendar accepts for event-related data.
