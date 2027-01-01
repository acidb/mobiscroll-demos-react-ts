To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/day-cell-aggregate-information#).

## Demo description

This demo showcases an advanced event calendar implementation with extensive day cell customization using the `renderCalendarDay` , which completely overrides the default cell rendering.

The calendar provides a comprehensive visual overview of scheduling density and workload management through custom 
aggregate data visualization with stress-level indicators, weather information, and color-coded backgrounds.

This approach prevents the calendar from rendering individual event labels, allowing full control over the cell content.
Each day cell displays aggregate information calculated from the actual events, received by the custom template.

Users can navigate smoothly from the monthly or weekly overview to a detailed daily schedule by clicking on a day cell, 
which highlights the selected day and loads all events. A convenient back button allows a quick return to the previous view.
Each cell of the month view also includes an add button for creating new appointments, and events can be added by dragging or double-clicking in the week or day view.

## Implementation instructions

- Start in the month view with `view: { calendar: { type: 'month' } }`, and support switching to two scheduler views: `view: { scheduler: { type: 'week', allDay: false, startTime: '08:00', endTime: '17:00' } }`, and the same with `type: 'day'`. The switch is a segmented control in the custom header.
- With each view, change the CSS class of the calendar too: `my-cells my-month`, `my-cells my-week` or `my-cells my-day`. The CSS below needs it.
- Keep the `view`, the `cssClass`, the name of the selected view and the date in state. Pass the date as `selectedDate`, and set it in `onSelectedDateChange` from `args.date`: opening a day is setting this state and the view.
- Enable `clickToCreate`, `dragToCreate`, `dragToMove`, `dragToResize`, and `eventDelete` for full event management in the scheduler views. Use `extendDefaultEvent` to give the events that users create there the title "New appointment", `type: 'appointment'` and the color `#656d49`, so they are counted correctly in the cells.
- In `onEventCreated`, add the new event to the state that is bound to `data`: `(prevEvents) => [...prevEvents, args.event]` in its setter. Without it, the calendar shows a new event only until `data` changes the next time.
- In `onEventDeleted`, take the event out of the same state, with `filter((event) => event.id !== args.event.id)`. Otherwise a deleted event comes back when `data` changes.
- Tag each event with a custom `type` property (`'meeting'` for internal and `'appointment'` for client meetings) so per-day counts can be split by category in the custom cells. Every event that is not a `'meeting'` counts as a client meeting.
- The demo has 21 events in `data`, all between 8 AM and 5 PM, a meeting with the color `#634b67` and an appointment with `#656d49`. Five are today (three meetings, such as "Team Retrospective" from 8:00 to 10:00, and two appointments, such as "Solutions Presentation" from 12:00 to 13:00), so today is red. Two meetings are yesterday, a meeting and an appointment tomorrow, and the others on five days of the current month: the 2nd (one meeting, two appointments), the 9th (one meeting, two appointments), the 15th (one meeting), the 18th (two appointments) and the 22nd (one meeting).
- Two of the 21 are weekly meetings: "Fresh start meeting" with `start: '09:00'`, `end: '10:00'` and `recurring: { repeat: 'weekly', weekDays: 'MO' }`, and "Weekly wrapup" from `'16:00'` to `'16:30'` with `weekDays: 'FR'`.
- Use `renderCalendarDay` to fully replace each calendar cell, and pass the same function as `renderSchedulerDay` for the day headers of the week and the day view.
- It receives an object with the `date` and the `events` of that day. Count the two types, and take the emoji and the background color from the number of all events (0: none; 1–2: 😃 and `#6ece86`; 3–4: 😐 and `#d89c6a`; 5 or more: 😫 and `#d6727a`). Create a random weather for each date (☀️ with 24–30 °C, 🌤️ with 20–25, ☁️ with 17–22 or 🌧️ with 15–20), and keep it, so that it doesn't change with the next render.
- Render four lines: the day label (the date formatted with `'DDD D, MMM'`) with the emoji behind it, the weather ("☀️ 25°C"), and the two counts ("Internal mtgs: 1" in `#634b67`, "Client mtgs: 2" in `#656d49`). Below them comes a button with only a plus icon. Leave the background color out in the day view.
- The plus button is a `Button` with `icon="plus"` and no text. `icon` makes it round (in the iOS and Material themes), `startIcon` would make it wider.
- Build the header in `renderHeader`: a `CalendarNav`, a `div` with the "Back to calendar" `Button` (`startIcon="close"`, `color="secondary"`) and a `SegmentedGroup` with two `Segmented` items (Calendar, `value="month"`, and Week view, `value="week"`), then `CalendarPrev`, `CalendarToday` and `CalendarNext`. Pass the name of the selected view as the `value` of the group, and switch the view in its change event from `event.target.value`.
- The two items of the switch have the icons `material-date-range` (Calendar) and `material-event-note` (Week view).
- In `onCellClick`, check with `args.domEvent.target.closest('.my-add')` whether the click target is the plus button (give it this class). If so, add the event `{ title: 'New appointment', start, end, color: '#ecee8d' }` from 09:00 to 10:00 of `args.date`, and show a toast with `'Appointment added to '` and the formatted date. Otherwise, when the month view is selected, open the day view for `args.date`.
- A click on a day header of the week view is no cell click: open the day in an `onClick` of the element that `renderSchedulerDay` returns, when the week view is selected.
- Add the event by a new array in the state behind `data`. The toast is a `Toast`, with `message` and `isOpen` in state, and `onClose` sets `isOpen` back to `false`.
- Keep the name of the previous view when the day view opens, so the "Back to calendar" button returns to whichever view (month or week) the user was in before.
- CSS for the cells: `.my-cells .mbsc-calendar-week-days, .my-cells .mbsc-calendar-labels { display: none; }` hides the row of the weekday names and the event labels, which the calendar would show over your cells. `.my-cells .mbsc-calendar-cell { min-height: 120px; }` and `.my-cells .mbsc-schedule-header-item { min-height: 120px; padding: 0; cursor: pointer; }` give the cells and the day headers their height. `.my-cells .mbsc-calendar-day-outer { opacity: .7; }` fades the days of the other months.
- The element around the summary fills its cell with `position: absolute; inset: -1px; overflow: hidden; padding: 10px; text-align: left; line-height: 25px; white-space: nowrap;`. Its hover color is an `:after` with `content: ''; position: absolute; inset: -1px; pointer-events: none;`, and on hover `background: rgba(51, 51, 51, .2)`. The day label and the counts have `font-weight: 600`, the counts also `font-size: 15px`.
- The plus button (`.my-add.mbsc-button`) has `position: absolute; bottom: 5px; right: 5px; font-size: 10px; display: none;`, and `.my-month .my-add { display: block; }` shows it in the month view. The back button (`.my-back.mbsc-button`) has `height: 32px; margin: 0; padding: 0 12px; display: none;`, and `.my-day .my-back { display: block; }` shows it in the day view. The back button also has the class `mbsc-button-block`, which makes it as wide as the `div` around it. Its text is smaller, `.my-back .mbsc-button-txt { font-size: 14px; line-height: 32px; }`, and so is its icon, `.my-back .mbsc-icon { width: 18px; height: 18px; line-height: 18px; font-size: 14px; }`.
- In the day view, hide the other days of the week (`.my-day .mbsc-schedule-header-item:not(.mbsc-selected)`), the view switch and the `:after` of the summary with `display: none`, and center the summary with `text-align: center`. `.my-day .mbsc-schedule-header-item.mbsc-selected { border: 0; }` removes the line that the iOS and Windows themes draw at the left of the day header.
- In the header, the title has `width: 200px`, and the `div` in the middle the class `mbsc-flex-1-0` with `max-width: 350px; margin: 0 auto;`. The segmented control has `.my-cells .mbsc-segmented { margin: 0; }` (in the iOS theme, its own styles win over a class of your own alone), and in the Material and Windows themes also `padding: 0`.
- When the calendar is narrow, it has the class `mbsc-calendar-width-sm`: the summary then has `font-size: 14px`, and the counts `font-size: 12px`.

## What this demo shows

- A full-month Eventcalendar with fully customized day cells that show daily summary content instead of individual event labels.
- **Day cell content** Each day cell shows the short day name, date, short month name, an optional status emoji when at least one event is scheduled, a weather icon with temperature (random values), and separate counts for internal and client meetings.
- **Color coding** Days with no events use a white background, days with 1-2 events use green, days with 3-4 events use orange, and days with more than 4 events use red background.
- **Hover behavior** Hovering a day cell darkens it.
- **Add action** In the month view, each day cell includes a circular (+) add button in the lower-right corner. Clicking it creates a client meeting on that date from 9:00 to 10:00 AM with the title "New appointment", updates the counts, and shows a toast such as "Appointment added to Tue 8, Dec".
- **Day view drill-down** Clicking a day cell of the month, or a day in the header of the week view, opens a daily scheduler for the selected date, from 8 AM to 5 PM.
- **Daily scheduling** In the daily scheduler, users can create time-specific events by double-clicking or clicking and dragging on the time grid.
- **Custom day header** The daily scheduler header repeats the daily summary information of the day, centered and without the background color. In place of the view switcher, the header of the calendar has a Back to calendar button with an X icon that returns to the previous view, month or week.
- **Header layout** The Eventcalendar header shows the current month and year on the left, a segmented Calendar or Week view switcher in the center, and previous, Today, and next navigation controls on the right.
- **Week view** Switching to Week view opens a weekly scheduler for the week of the selected date, with the seven day summaries in a row above the time grid.
- **Weekly scheduling** In the weekly scheduler, users can create time-specific events by double-clicking or clicking and dragging on the time grid.
- **Weekly summaries** The day headers of the week use the same customized daily summary cells as the month view, without the add button.

## Best for

- **Workload overview** Reviewing scheduling density across the month with color-coded daily summaries instead of individual event labels.
- **Meeting-heavy planning** Tracking internal and client meeting counts side by side for each day.
- **Operational context** Combining schedule volume with supporting signals like weather and status indicators across monthly, daily scheduler, and weekly scheduler views.
- **Progressive drill-down** Starting from a high-level monthly overview and opening day or week scheduling views when time-specific event management is needed.
