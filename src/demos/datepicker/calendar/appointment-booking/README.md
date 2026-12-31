To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/calendar/appointment-booking#).

## Demo description

Book single or multiple appointments depending on the use-case or set up recurring date and time selection. Limit the available dates with the `min` and `max` options. Make dates un-selectable with the `invalid` option.
Load pricing, available spots on demand and show it as [labels](https://demo.mobiscroll.com/react/calendar/dots-colors-labels#) that help people book the appointment.

The calendar can be displayed inline with one or more months or linked to an input. [Learn how to initialize the calendar.](https://demo.mobiscroll.com/react/calendar/usage-on-input-or-inline#)

- **Looking for flight or hotel booking?** [Check out the range picker →](https://demo.mobiscroll.com/react/range/flight-booking#)

## Related demos

- [Check out the range picker →](https://demo.mobiscroll.com/react/range/flight-booking#)

## Implementation instructions

- **Layout** All three calendars use `display: 'inline'`. The first and the third have `controls: ['calendar']` and `pages: 'auto'`, which shows one to three months, as many as fit the width.
- **Booking window** Use `min` and `max` to limit selection to the allowed booking range. The demo uses the current date and the same day six months later.
- **Unavailable dates** Use `invalid` to disable dates that are fully booked or otherwise unavailable.
- **Day labels** Use `labels` to display supporting day-level information such as pricing or remaining spots. The demo uses `{ start, title, textColor: '#e1528f' }` objects, with titles like `$125` or `4 SPOTS`.
- **Dynamic data loading** Load the availability and the prices when a page of the calendar is loading. The event fires at the start and again when the user moves to other months, and `firstDay` in its argument is the first day of the visible page. Set the `labels` and the `invalid` dates of the calendar when the data arrives. When the user moves on quickly, two requests overlap: keep the `firstDay` of the last event of each calendar, and skip an answer that belongs to an earlier one.
- Load the data in `onPageLoading` with `getJson(url, callback)`. Keep the labels and the invalid dates of each calendar in state (`useState`), and set them in the callback.
- The demo's data comes from `https://node.mobiscroll.com/trial/getprices/`, `https://node.mobiscroll.com/trial/getbookingtime/` and `https://node.mobiscroll.com/trial/getbookings/`, one for each calendar, with the `year` and the `month` (0 to 11) of `firstDay` in the query string. Each entry has a date `d`, and a `price` or the number of free spots `nr`. When the number is above 0, the entry becomes a label, otherwise an invalid date.
- **Date and time booking** Combine the calendar with a timegrid for date-and-time selection: `controls: ['calendar', 'timegrid']`, with `minTime: '08:00'`, `maxTime: '19:59'` and `stepMinute: 60` for hourly slots. To disable the taken time slots, add them to `invalid` as `{ start, end }` objects with a date and time. In the demo's data, each day has them in an `invalid` array.
- The calendar of the second example takes the space next to the time slots with `.booking-datetime .mbsc-datepicker-tab-calendar { flex: 1 1 0; min-width: 300px; }` in CSS. Without it, the calendar is so narrow that labels like `4 SPOTS` are cut.
- Three more CSS rules, with a class on an element around the three calendars, here `my-booking`: `.my-booking .mbsc-calendar-text { text-align: center; }` puts the labels in the middle of the days. `.my-booking .mbsc-timegrid-item { margin-top: 1.5em; margin-bottom: 1.5em; }` and `.my-booking .mbsc-timegrid-container { top: 30px; }` give the time slots more room.
- The class `booking-datetime` comes from the `cssClass` option of the second datepicker.
- **Multi-date booking** Set `selectMultiple` to `true` when the booking flow needs to allow selecting more than one date. The value is then an array of dates. The demo starts with three selected dates, the 11th, the 16th, and the 17th of the next month.
- To start with selected dates, keep the array in state and pass it as `value`. Set the state in `onChange` from `ev.value`, so that dates picked by hand are kept.

## What this demo shows

- Three inline appointment-booking examples that show different date-selection patterns.
- **Single-date booking** The first example shows an inline calendar with one to three months visible side by side, as many as fit the width.
- **Single-date booking** Past dates are disabled, and booking is limited to a six-month window starting from today.
- **Single-date booking** Some dates are unavailable because they are already booked.
- **Single-date booking** Each available day shows a price label below the date, such as `$125`.
- **Date and time booking** The second example pairs a single-month date picker with a time slot picker shown next to it.
- **Date and time booking** Users can browse dates from today up to six months ahead and then select from the available time slots for the chosen day. There is a slot for every hour, from 8:00 AM to 7:00 PM.
- **Date and time booking** Each available day shows how many spots are still available, such as `4 SPOTS`.
- **Date and time booking** Fully booked days are disabled, and taken time slots remain visible but cannot be selected.
- **Multi-date booking** The third example shows an inline calendar with multiple date selection enabled, also with one to three months side by side.
- **Multi-date booking** Each available day shows the number of available spots, and dates with no remaining availability are disabled.
- **Calendar header** All three examples include month labels and navigation arrows in the calendar header.

## Best for

- **Single-appointment booking** Consumer-facing flows where users need to choose one available date and see day-based pricing.
- **Date and time selection** Booking experiences where users pick a date first and then choose from the remaining time slots for that day.
- **Multi-visit booking** Flows that let people book multiple appointment dates in one interaction.
- **Availability-driven booking** Interfaces that need to show remaining capacity, disable fully booked dates, and surface useful day-level booking details.
- **Common appointment scenarios** Service bookings, home visits, consultations, demos, sales meetings, and similar scheduled appointments.
