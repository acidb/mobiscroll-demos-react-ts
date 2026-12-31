To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/calendar/customizing-header#).

## Demo description

You can customize how the header of calendar looks and how the components are arranged. Besides that you can also add custom functionality, like a segmented control that lets people switch between week and month view.

Use the `renderCalendarHeader` option for passing a custom header layout. There are predefined components - shorthands if you will - that can be used to assemble the header:

- **Navigation component** - `<CalendarNav />`
- **Today button** - `<CalendarToday />`
- **Previous month button** - `<CalendarPrev />`
- **Next month button** - `<CalendarNext />`

## Implementation instructions

- Use `controls: ['calendar']` and `display: 'inline'`; the compact multi-row examples (the first, the fourth, and the fifth) add `calendarType: 'week'` and `calendarSize: 2`.
- **Default header**: no extra option needed — it renders the nav label on the left and the prev/next arrows on the right.
- **Custom arrangement**: pass `renderCalendarHeader`, a function returning custom markup that composes the predefined header components — `CalendarNav` (the month and year label), `CalendarPrev`, and `CalendarNext` — in any order/position. The demo uses `CalendarPrev`, `CalendarNav`, `CalendarNext`.
- **Today button**: include `CalendarToday` alongside the prev/next controls inside the same custom header markup. The demo puts `CalendarNav` first, and then a `div` with `CalendarPrev`, `CalendarToday`, and `CalendarNext`.
- The header is a flex row. In the demo, the centered part gets a CSS class with `display: flex; flex: 1 0 auto; justify-content: center`: the label in the custom arrangement, and the segmented control in the view switch. The `div` with the Today button has the same with `justify-content: flex-end`, which puts it on the right.
- The segmented control of the view switch is smaller than usual. With the class `custom-view` on the centered part around it: `.custom-view .mbsc-segmented { margin: 0; }`, `.custom-view .mbsc-segmented .mbsc-segmented-button { padding: 0 1px; }` and `.custom-view .mbsc-segmented .mbsc-icon { font-size: 20px; }`. In the Material and Windows themes the control also has `padding: 0 2px` (`.custom-view .mbsc-segmented.mbsc-material, .custom-view .mbsc-segmented.mbsc-windows`), and in the Windows theme its buttons have no border (`.custom-view .mbsc-segmented-button.mbsc-windows { border: 0; }`).
- In the Material theme the label next to the view switch is smaller, too: `.custom-view-nav .mbsc-calendar-title.mbsc-material { font-size: 16px; }`, with the class `custom-view-nav` on the label.
- **View switch**: `calendarType` can be switched at runtime between `'week'` and `'month'`. `calendarSize` stays `2`, so the calendar shows two weeks or two months.
- Keep the type in state (`useState('week')`), and pass it to the datepicker as `calendarType`. In the custom header, put a `SegmentedGroup` between `CalendarNav` and the previous/next buttons, with a `Segmented` for `'week'` and one for `'month'`. Pass the state to the group as `value`, and update it in `onChange` from `event.target.value`.
- The two buttons have an `icon` instead of a text: `material-date-range` for the week and `material-event-note` for the month.
- **Selected-date preview**: set `headerText` to a template string containing `{value}` (e.g. `'You selected {value}'`) — it's substituted with the current selection and rendered above the calendar header automatically, no custom renderer needed.
- **Also possible, not in this demo: no header.** To hide the header entirely, give the datepicker a class of your own (e.g. `my-calendar`) and add `.my-calendar .mbsc-calendar-header { display: none; }`; an empty custom header is not enough, it leaves an empty band as tall as the header. Pair with a compact layout when month/year navigation isn't needed.
- The class `my-calendar` comes from the `cssClass` option of the datepicker.

## What this demo shows

- The Datepicker calendar header can use the default layout or a custom arrangement. The demo shows five inline calendars below each other, each with another header.
- **Default header**: Displays the current month and year with previous and next navigation controls.
- **Month and year navigation**: Clicking the month and year label opens a picker for navigating directly to a specific month or year.
- **Previous and next controls**: Pages the calendar by as much as it shows: one month in the second and the third calendar, two weeks in the others. The fourth calendar moves by two months after a switch to the month view.
- **Custom header arrangement**: Centers the month and year label and places the previous and next buttons on opposite sides using predefined calendar components.
- **Today button**: Adds a `Today` button between the navigation buttons in their default positions.
- **Week and month views**: Adds a segmented control with week and month icons for switching the calendar dynamically between the two views, two weeks or two months.
- **Selected date preview**: Displays the currently selected date above the header, for example `You selected 12/31/2026`. Before a date is selected, it is the current date.

## Best for

- **Compact date pickers**: Hide the header when month and year navigation is unnecessary or space is limited.
- **Long-range date selection**: Open the month and year picker to reach dates that would require many previous or next navigation steps.
- **Current-date workflows**: Add a Today button when users frequently need to return to the current date.
- **Flexible date browsing**: Let users switch between week and month views when they need both a focused and a broader calendar view.
- **Selection confirmation**: Show the selected date in the header when users need a clear preview of their current choice.
- **Custom header layouts**: Rearrange the built-in navigation controls to fit the date picker's available space and surrounding interface.
