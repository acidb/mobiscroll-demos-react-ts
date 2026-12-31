To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/agenda/show-empty-days#).

## Demo description

By default, the agenda doesn't render days with no events. However, in some cases, you might want to display headers for empty days,
especially when you want to add extra functionalities for those days or make it easier to schedule future events.
In such cases, you can use the `showEmptyDays` property under the `view.agenda` option.

- **Interested in how to customize the day headers?** [Check out this example →](https://demo.mobiscroll.com/react/agenda/customizing-day-header#)

## Related demos

- [Check out this example →](https://demo.mobiscroll.com/react/agenda/customizing-day-header#)

## Implementation instructions

- Use `view: { agenda: { type: 'month', showEmptyDays: true } }`. The `showEmptyDays` option inside `view.agenda` causes the agenda to render a day header for every day in the range, even when no events fall on that day (by default those days are hidden).
- The demo loads its events as JSON from `https://node.mobiscroll.com/trial/timeline-events/`.
- Load the events once, in `useEffect`, with `getJson(url, callback)`. Keep them in state, and pass them as `data`.
- The calendar fills the height that it gets and scrolls inside it.
- Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page. Without a height, the whole page scrolls, and the day headers don't stay in view.

## What this demo shows

- Shows a month agenda view where events are listed below the header and grouped by date.
- **Empty days:** Dates without events are rendered as day headers too, which makes every day of the month visible in the agenda. An empty day is a header with nothing below it.
- **Header navigation:** The month and year label opens date navigation. The previous and next arrows move between months, and the Today button returns to the current date.
- **Agenda list:** Events for the visible month appear below the header, grouped under their date headers.
- **Sticky day headers:** As the agenda scrolls vertically, the current day header stays visible while its events appear underneath.
- **Events:** Events appear as agenda cards with a colored strip on the left and the event title beside it.
- **Timed events:** Start and end times are shown on the right side of timed events. All-day events show `All-day` there.
- **Event hover:** Hovering over an event highlights it.
- **Event selection:** Clicking an event selects it and applies a selected highlight.

## Best for

- **Monthly agenda overviews:** Showing a full month of agenda content while keeping events grouped by date.
- **Planning future work:** Keeping empty dates visible so users can identify available days for adding or scheduling future events.
- **Date-based workflows:** Supporting interfaces where every day in the range matters, even when some days do not have events yet.
- **Custom day actions:** Leaving empty day headers visible when the app needs to attach extra functionality to days without events.
- **Scrollable agendas:** Presenting longer agenda lists with sticky date headers so users can keep their place while scrolling.
