To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/calendar/quarter-year-view#).

## Demo description

Create a calendar with quarter views that can be navigated quarter by quarter or switch to a year view on the fly. Show any relevant information with [labels or add background colors](https://demo.mobiscroll.com/react/calendar/dots-colors-labels#) to days along with [week counters](https://demo.mobiscroll.com/react/calendar/month-change-direction-week-numbers-outer-days#).

## Implementation instructions

- Use `controls: ['calendar']`, `display: 'inline'`, and `calendarSize: 3` so the quarter view always renders three months in a grid.
- **Quarter view**: `calendarType: 'month'` combined with `calendarSize: 3` renders the current quarter's three months in a multi-month grid.
- **Year view**: setting `calendarType` to `'year'` renders all 12 months of the year in one layout; `calendarSize` is left at `3` and has no effect in year mode.
- Set `refDate: '1970-01-01'` so the calendar's month grouping always aligns quarter boundaries to January, April, July, and October. Without it, the three months would start with the current one.
- Build a custom header with `renderCalendarHeader`, containing `CalendarNav`, a `SegmentedGroup` with five `Segmented` options (`q1` to `q4` and `year`), `CalendarPrev`, and `CalendarNext`.
- To center the segmented control, its wrapper has `flex: 1 1 auto; width: 0` in CSS, so that it takes the space between the label and the arrows and leaves the arrows on the screen when there is little of it. The control itself (`.mbsc-datepicker .quarter-year-header-picker .mbsc-segmented`, with the class of the wrapper) has `max-width: 280px; margin: 0 auto`.
- Switching to another option sets `calendarType` (`'month'` for a quarter, `'year'` for the year), and then calls the datepicker's `navigate(date)` method with a date of that quarter in the year that is shown, e.g. `new Date(year, 3, 1)` for Q2. For the year view, the demo uses a date of the month that is shown. `navigate` only turns the page, so the selected date stays as it is.
- Keep the selected option in state, pass it as `value` to the `SegmentedGroup`, and compute `calendarType` from it. In `onChange` of the group, set the state from `event.target.value` and call `navigate(date)` on the `ref` of the datepicker: `calendarRef.current.navigate(date)`.
- When the page of the calendar changes, read `firstDay` from the event's argument to determine which quarter or year is now visible, and keep it for the next switch. In the quarter view, select the option of that quarter (`'q' + (Math.floor(date.getMonth() / 3) + 1)`); in the year view, `Year` stays selected. The same expression gives the option for the current date at the start.
- Handle it in `onPageChange`. The demo updates the state in a `setTimeout`.
- The value starts with the current date: keep it in state, pass it as `value`, and update it in `onChange` from `event.value`.
- Pass `showWeekNumbers: true` to display the week-number column alongside each month grid.

## What this demo shows

- A date picker calendar with a segmented control for switching between quarter and year views.
- **Header and segmented control:** The centered segmented control provides `Q1`, `Q2`, `Q3`, `Q4`, and `Year` options. It sits between the year quick navigation label on the left and the previous and next navigation arrows on the right.
- **Quarter view:** The current quarter is selected by default, displaying its three months in a compact multi-month grid. The arrows move by one quarter, and the segmented control follows.
- **Year view:** Selecting `Year` displays all 12 months of the year in a single layout. The arrows then move by one year.
- **Month calendars:** Each month has a fixed weekday header with the first letters of the day names from Sunday through Saturday and a date grid below it. On the left side the week numbers are displayed for each row.
- **Day cell states** Hovering a day highlights the day number with a gray background. Selecting a day highlights the day number with a blue background. The current date is highlighted by default and remains blue when the user selects another date.

## Best for

- **Quarterly planning:** Choosing dates for quarterly milestones, reviews, or deadlines while keeping the full three-month period visible.
- **Annual planning:** Finding and selecting dates for yearly programs, renewal cycles, or recurring business activities with all 12 months available in one view.
- **Seasonal scheduling:** Selecting dates for campaigns, enrollment periods, or other activities organized around a particular quarter or season.
- **Long-range date selection:** Moving between an annual overview and a focused quarter view when the target date may be several months away.
