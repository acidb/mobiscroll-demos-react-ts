To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/calendar/week-to-month#).

## Demo description

If you want to enable switching between week & month view, you can do it by adding a segmented control to the header and dynamically change the `calendarType` option. If you are not looking for dynamic switching you can configure a [week calendar](https://demo.mobiscroll.com/react/calendar/week-view#) or a [month calendar](https://demo.mobiscroll.com/react/calendar/multiple-months#).

## Implementation instructions

- Use `controls: ['calendar']`, `display: 'inline'`, `calendarType: 'week'`, and `calendarSize: 1` as the starting (week) view.
- Pass `renderCalendarHeader`, a function returning custom markup with `CalendarNav`, the segmented control, and `CalendarPrev`/`CalendarNext`.
- `calendarType` can be switched at runtime between `'week'` and `'month'` to switch between the compact weekly layout and the full month grid. `calendarSize` stays as configured: it is the number of weeks in the `'week'` type and the number of months in the `'month'` type, so `1` gives one week or one month.
- Keep the type in state (`useState('week')`), and pass it to the datepicker as `calendarType`. In the custom header, put a `SegmentedGroup` between `CalendarNav` and the previous/next buttons, with a `Segmented` for `'week'` and one for `'month'`. Pass the state to the group as `value`, and update it in `onChange` from `event.target.value`.
- The two buttons have an `icon` instead of a text: `material-date-range` for the week and `material-event-note` for the month.

## What this demo shows

- A date picker calendar with a view switcher for changing between week and month views.
- **Header and segmented control** A segmented control provides icon-based week and month options. It sits between the month and year quick navigation label and the previous and next navigation arrows.
- **Week view** The week view is selected by default and displays the current week below the header.
- **Month view** Selecting the month option displays a full month. A fixed weekday header shows abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Navigation** Drag the calendar left or right, or use the arrows, to move between weeks in the week view and between months in the month view.
- **Day cell states** Hovering over a day highlights its number with a gray background. Selecting a day highlights its number with a blue background. The current date is highlighted by default and remains blue when another date is selected.
- **Adjacent months** In the month view, dates from the previous and next months use a muted style. Selecting one navigates the calendar to the corresponding month.

## Best for

- **Appointment booking** Let users focus on dates in the current week or switch to a month view to compare availability across a longer period.
- **Travel and accommodation date selection** Support quick near-term date choices while allowing users to scan dates across the full month.
- **Delivery and service scheduling** Help users choose an upcoming day in week view or review a broader set of available dates in month view.
- **Responsive date selection** Provide both a compact weekly layout and a broader monthly overview from the same calendar header.
