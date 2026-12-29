To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/adding-event-start-end#).

## Demo description

Use the range picker for a new event creation. Let people pick start and end dates when adding events.

Dynamically switch between date only and date-time entry based on an "all-day" switch by changing the `controls` to `['date']` or `['datetime']`.

- **Interested in an event calendar solution?** [Check out the event calendar →](https://demo.mobiscroll.com/react/eventcalendar/#)

## Related demos

- [Check out the event calendar →](https://demo.mobiscroll.com/react/eventcalendar/#)

## Implementation instructions

- Set `select: 'range'` with `controls: ['datetime']` (or `['date']` for all-day) on a single datepicker instance to collect a start and end date/time pair.
- Bind the picker to two separate fields via `startInput`/`endInput` instead of a single value input.
- Keep the two `Input` components in state, with the state setters as their `ref`: `<Input ref={setStart} />` and `startInput={start}`. The picker then gets them as soon as they are rendered.
- Toggling an "all-day" switch changes `controls` between `['datetime']` and `['date']` at runtime.
- Keep the all-day switch in state (`checked`, and `ev.target.checked` in `onChange`), and compute the `controls` prop from that state.
- The picker only manages the date/time range itself — title, location, busy/free, and notes are ordinary form fields with no picker-option equivalent: text inputs, a segmented control with two options, and a textarea.

## What this demo shows

- Shows a mobile form for creating calendar events with a date range picker.
- **Event details** Fields for the title, location, all-day status, start and end date and time, availability, and notes.
- **Initial values** The start and end fields are empty at first, for the user to complete. The all-day switch is off, and `Show as busy` is selected.
- **All-day events** A toggle switches between timed and all-day events, changing the picker controls from date and time to date only. Dates that are already selected stay, and the fields show them without the time.
- **Availability** A segmented control sets the event status to busy or free.
- **Date and time selection** Clicking the start or end field opens the same wheel-style picker. With a mouse it opens in a popup next to the field, on touch devices at the bottom of the screen (in the iOS theme). The date is on one wheel, next to the wheels for the hour, the minute, and AM/PM. For all-day events there are a month, a day, and a year wheel.
- **Range editing** The start and end values can be edited independently while both remain visible in the picker for context. The `Start` and `End` fields at the top of the picker switch between them, and it opens with `Start` active.
- **Picker actions** On touch devices, `Cancel` discards date and time changes, while `Set` confirms them. With a mouse there are no buttons, because a selection goes into the field at once.

## Best for

- **Calendar event creation** Mobile forms for adding or updating calendar events.
- **Appointment scheduling** Editors that collect event details, date ranges, and availability.
- **Meeting editors** Workflows for switching between timed and all-day meetings.
