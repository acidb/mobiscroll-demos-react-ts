To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/show-more-all-labels#).

## Demo description

Labels on the event calendar go hand in hand with the height of the event calendar rows (representing weeks). By default (`labels: true`), the calendar renders as many labels as fit and keeps the row heights equal. The row height is liquid and determined by the height of the calendar.

If you would like to render all labels, then passing `labels: 'all'` will do just that. This can make the row heights variable.

Alternatively a maximum number of labels can be set by passing a number to the `labels` property of the `view.calendar` option.

If there are more events than the number of labels for a particular day, an "x more" label will help users list out all events for the day. With a number, a single extra event is shown itself, in place of "1 more".

By default the width of the labels fill the day cells (`eventDisplay: 'fill'`) but alternatively `eventDisplay: 'exact'` can be used to display the labels with exact times.

## Implementation instructions

- Render six separate event calendars arranged in two rows of three to demonstrate all `labels` variants side by side. The first row shows month views; the second row shows week views.
- The three `labels` values used across both rows are `'all'`, `3` and `true`.
- `labels: 'all'` — every event label is rendered; week row heights grow dynamically to fit all events.
- `labels: 3` — at most 3 labels per day cell; extra events are hidden behind an `X more` indicator that opens a popover on click. A single extra event is shown itself, in place of `1 more`.
- `labels: true` — shows as many labels as fit the cell at equal row height; extras are hidden behind `X more`. The row height comes from the height of the calendar.
- Month view configs: `view: { calendar: { type: 'month', labels: 'all' } }`, `view: { calendar: { type: 'month', labels: 3 } }`, `view: { calendar: { type: 'month', labels: true } }`.
- Week view configs: `view: { calendar: { type: 'week', labels: 'all' } }`, `view: { calendar: { type: 'week', labels: 3 } }`, `view: { calendar: { type: 'week', labels: true } }`.
- To show the labels at their exact times in place of filling the days, set `eventDisplay: 'exact'` in the same `calendar` object. The demo doesn't set it: its labels have the default, `'fill'`.
- Layout: an `mbsc-grid` with two `mbsc-row`, and in each row three columns with `mbsc-col-sm-12 mbsc-col-md-4`. In each column, an `mbsc-form-group` holds the title (`mbsc-form-group-title`) and the calendar.
- Put the grid into a `Page`: the theme styles the titles only inside a page.
- All six calendars show the same events, loaded once as JSON from `https://node.mobiscroll.com/trial/events/?vers=5`.
- Load the events once, in `useEffect`, with `getJson(url, callback)`. Keep them in state, and pass the same array as `data` to all six calendars.

## What this demo shows

- Six event calendars with event labels inside the day cells, which demonstrate side by side how label count and row height settings affect event visibility.
- **Layout** On wide screens, three month views stand in the first row, and three week views in the second. Below 768px, all six stand below each other.
- **Titles** The three calendars of each row have the titles "All labels", "Up to 3 labels", and "Labels fitting the row".
- **Event labels** Day cells with events show one or more labels, with different colors and styles used to distinguish all-day, multi-day, and timed events.
- **Label interaction** Hovering over an event label highlights it, and clicking it selects it.
- **All labels** Every label is visible, and the weeks have different heights: a week with a busy day is higher than the others.
- **Up to 3 labels** A day shows at most three labels. A busy day also has an `X more` label below them.
- **Labels fitting the row** All weeks of the month have the same height, and a day shows as many labels as fit. In these small calendars that is one row in the iOS theme, so a day with several events shows only its `X more` label. In the month, two rows fit in the Windows theme and three in Material, so such a day also shows one or two labels. In the week, it is one row in all three themes.
- **Long events** When an event of several days doesn't fit on one of its days, its bar is left out in that whole week, and `X more` counts it on its other days too. So a day with a single event can show `1 more`.
- **More events popover** `X` in the `X more` label is the number of the events that are not shown. Clicking it opens a popover that lists all the events of that day.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Calendar header** Each calendar has its own header, which shows the current month and year on the left, and navigation arrows (blue in the iOS theme) with a `Today` button between them on the right. The arrows move by a month or by a week.

## Best for

- **Monthly planning views** Showing multiple events directly in month cells when users need a compact overview of busy days.
- **Dense event calendars** Comparing how different label display strategies work when days can contain many all-day or timed events.
- **Choosing a label setting** Seeing the same events with all labels, a fixed number, or as many as fit, in a month and in a week, before deciding on one for an app.
