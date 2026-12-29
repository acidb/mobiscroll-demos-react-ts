To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/calendar/month-change-direction-week-numbers-outer-days#).

## Demo description

The calendar view can be customized with a couple of different parameters:

- **Set a month change direction** - specify `'horizontal'` or `'vertical'` in the `calendarScroll` option
- **Set the first day of the week** - specify the first day of the week using the `firstDay` option, where Sunday is 0, Monday is 1, etc.
- **Show week numbers** - set the `showWeekNumbers` to true and show a week counter starting from the first week of every year
- **Hide the outer days of a month** - set the `showOuterDays` to false in case you don't want to see days from previous and next months

## Implementation instructions

- Use `controls: ['calendar']` and `display: 'inline'`, with `calendarScroll: 'horizontal'`, `showWeekNumbers: true`, and `showOuterDays: true`.
- `calendarScroll` controls the month-change direction; accepts `'vertical'` or `'horizontal'` (defaults to `'horizontal'`).
- **Also possible, not in this demo:** `firstDay` sets the first day of the week, `0` for Sunday, `1` for Monday, and so on. Left unset (default), the locale decides.
- `showWeekNumbers` toggles the week-number column; off by default.
- `showOuterDays` toggles display of the outer (previous/next month) days. Its default value depends on other options: visible with horizontal scrolling and one month, hidden with vertical scrolling or with several months.
- `calendarScroll`, `firstDay`, `showWeekNumbers`, and `showOuterDays` can all be updated at runtime by changing the option.

## What this demo shows

- The demo presents independently configurable calendar view options for the date picker. It is an inline month calendar with horizontal scrolling, week numbers, and the days of the previous and next months.
- **Scrolling direction** The `calendarScroll` option controls whether users move between months horizontally, which is the default and what the demo uses, or vertically.
- **First day of the week** The `firstDay` option sets which day appears in the first column of the calendar grid. When it is not set, as in the demo, the calendar follows the locale default, such as Sunday for `en-US` or Monday for `de-DE`.
- **Week numbers** The `showWeekNumbers` option toggles a week counter column on the left side of the grid. Week numbers are hidden by default, and the demo shows them.
- **Outer days** The calendar can display days from the previous and next months at the edges of the grid, as the demo does. They are shown by default with horizontal scrolling and one month, and hidden by default with vertical scrolling or with several months. The `showOuterDays` option explicitly overrides either default.

## Best for

- **Scrolling direction** Date pickers that need horizontal month paging in compact interfaces or vertical month browsing in a scrolling layout.
- **Regional calendars** Date pickers that need the first day of the week to match a locale, workplace convention, or regional calendar format.
- **Week-based planning** Workflows where users refer to dates by week number, such as weekly scheduling, reporting, or delivery planning.
- **Focused month views** Calendars that hide outer days to emphasize the current month and reduce visual clutter.
- **Continuous date context** Calendars that show outer days so users can see adjacent dates without changing months.
