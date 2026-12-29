To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/week-month-view-scrolling-direction#).

## Demo description

The calendar view can be customized with a couple of different parameters:

- **Month or week calendar** - switch between `month` and `week` through the `calendarType` option and set the number of months or weeks through the `pages` and `calendarSize` options
- **Set a month change direction** - specify `'horizontal'` or `'vertical'` in the `calendarScroll` option
- **Show week numbers** - set the `showWeekNumbers` to true and show a week counter starting from the first week of every year
- **Hide the outer days of a month** - set the `showOuterDays` to false in case you don't want to see days from previous and next months

## Implementation instructions

- Set `select: 'range'` and `controls: ['calendar']` on both datepickers; `display: 'inline'` embeds the calendars directly in the page for this demo.
- `calendarType` switches between `'month'` (default) and `'week'` view.
- The first calendar has `calendarType: 'month'`, `responsive: { xsmall: { pages: 1 }, small: { pages: 2 } }`, `showWeekNumbers: true`, and `showOuterDays: true`. The second one has `calendarType: 'week'`, `calendarSize: 2`, `showWeekNumbers: true`, and `calendarScroll: 'vertical'`.
- In month view, `pages` sets the number of months shown side by side (e.g. `pages: 1` or `pages: 2`). With the `responsive` option of the first calendar it is two from 576px, and one below that, where two don't fit. For an inline picker, the width of its own place on the page counts. In week view, `calendarSize` sets the number of weeks shown (e.g. `calendarSize: 1` or `calendarSize: 2`).
- `showWeekNumbers: true` adds a week-number column to the calendar grid; it defaults to `false`.
- `calendarScroll` sets the month/week paging direction to `'horizontal'` (default) or `'vertical'`.
- `showOuterDays` controls whether dates from the previous/next month appear at the grid edges. By default they are visible with horizontal scrolling and one month, and hidden with vertical scrolling or with several months, so the first calendar needs `showOuterDays: true`.
- All of these options can be changed at runtime, without recreating the picker.

## What this demo shows

- This demo shows independently configurable calendar view options for the date range picker, in two inline calendars below each other.
- **Month or week view** The first calendar shows two months next to each other, and one month where the page is narrow, as on a phone. The second one shows two weeks.
- **Week numbers** The `showWeekNumbers` option toggles a week counter column on the left side of the grid. Week numbers are hidden by default, and both calendars show them.
- **Scrolling direction** The `calendarScroll` option controls whether users move between pages horizontally, which is the default, or vertically. The months move horizontally, the weeks vertically, with up and down arrows in the header.
- **Outer days** The calendar can display days from the previous and next months at the edges of the grid, as the first calendar does. They are shown by default with horizontal scrolling and one month, and hidden by default with vertical scrolling or with several months. The `showOuterDays` option explicitly overrides either default.
- **Inline date range picker** This example embeds the date range picker directly in the page without an input by using inline display mode.
- **Start and end fields** Clickable `Start` and `End` fields appear above each calendar header. The active field has a white background, while the inactive field has a gray background. A clear button appears in the active field when it has a value.
- **Header navigation** The month and year label opens the month and year picker. When the first calendar shows two months, each month has its label, with the previous arrow on the left and the next arrow on the right. With one month, and in the second calendar, the label is in the upper-left corner and the arrows are on the right. The arrows move by one month in the first calendar, and by two weeks in the second.
- **Month view** A fixed weekday header shows abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Navigation by dragging** Drag the first calendar left or right to move between months, and the second one up or down to move between weeks.
- **Day cell states** Hovering over a day highlights its number with a gray background. The first selected day becomes the range start, and the second becomes the range end. Both are highlighted in blue, with a light blue band between them. The number of the current date is blue.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.

## Best for

- **Scrolling direction** Date range pickers that need horizontal month paging in compact interfaces or vertical month browsing in a scrolling layout.
- **Week-based planning** Workflows where users refer to dates by week number, such as weekly scheduling, reporting, or delivery planning.
- **Focused month views** Calendars that hide outer days to emphasize the current month and reduce visual clutter.
- **Continuous date context** Calendars that show outer days so users can see adjacent dates without changing months.
