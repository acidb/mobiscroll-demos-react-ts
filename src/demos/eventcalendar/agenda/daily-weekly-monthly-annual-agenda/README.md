To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/agenda/daily-weekly-monthly-annual-agenda#).

## Demo description

Use the `agenda` object inside the `view` option to configure the agenda. `type` and `size` can be set as follows:

- **day** - `agenda: { type: 'day', size: 20 }` can be configured for a single day or a range of days
- **week** - `agenda: { type: 'week', size: 3 }` can be configured for a single or multiple weeks
- **month** - `agenda: { type: 'month' }` can be configured for one or more months
- **year** - `agenda: { type: 'year' }` can be configured for one or more years

- **Interested in combining this with a calendar view?** [Check out the previous example →](https://demo.mobiscroll.com/react/agenda/daily-agenda-with-week-calendar#)

## Related demos

- [Check out the previous example →](https://demo.mobiscroll.com/react/agenda/daily-agenda-with-week-calendar#)

## Implementation instructions

- Create three Eventcalendar instances, each with a different `view`: `{ agenda: { type: 'day' } }`, `{ agenda: { type: 'week' } }`, and `{ agenda: { type: 'month' } }`.
- Put the three instances into Mobiscroll's grid: `mbsc-grid`, in it `mbsc-row`, and in it three columns with the classes `mbsc-col-sm-12 mbsc-col-md-4`. In each column, a `mbsc-form-group` holds the title (`mbsc-form-group-title`) and the calendar below it.
- Render the grid inside a `Page` component: it gives the titles the look of the theme.
- For other ranges, add `size` to the `agenda` object to list several days, weeks or months, for example `view: { agenda: { type: 'day', size: 20 } }`, or use `type: 'year'`. The demo doesn't set them.
- The demo loads its events as JSON from `https://node.mobiscroll.com/trial/events/?vers=5`.
- Load the events once, in `useEffect`, with `getJson(url, callback)`. Keep them in state, and pass the same array as `data` to all three instances.

## What this demo shows

- Shows three agendas side by side: a daily, a weekly and a monthly one. In each, events are listed below the header for its date range.
- **Layout:** The titles above the agendas are `Daily agenda`, `Weekly agenda` and `Monthly agenda`. The agendas stand side by side when the window is at least 768px wide, and below each other when it is narrower.
- **Default range:** The agendas open at the current day, the current week and the current month.
- **Header navigation:** The label in the top left of each header shows the range: a date such as `Dec 30, 2026`, the first and the last day of the week, or the month and the year. Clicking it opens date navigation.
- **Date navigation:** The previous and next arrows move an agenda by its own range, a day, a week or a month, while the Today button jumps back to the current date. Each agenda is navigated on its own.
- **Agenda list:** The area below each header lists events for the selected range, grouped by date.
- **Events:** Events appear as agenda cards with a colored strip on the left and the event title beside it.
- **Timed events:** Start and end times are stacked on the right side of timed event cards. All-day events show the all-day label there.
- **Event interaction:** Hovering over an event highlights it.
- **Event selection:** Clicking an event selects and highlights it.

## Best for

- **Agendas for different ranges:** Listing the events of a single day, a week or a month, each in the same compact format.
- **Side by side overviews:** Pages that show the events of today next to those of the week and the month.
- **Schedule review:** Browsing upcoming events in a compact list format instead of a calendar grid.
- **Longer-term overviews:** Reviewing the events of a whole month in one list.
- **Agenda-focused interfaces:** Building event list views where date navigation and event scanning are more important than grid-based scheduling.
