To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/agenda/full-event-customization#).

## Demo description

Above the built in rendering mode you can either customize the full event or just the content of the event. If we break up the event into pieces there are four fields that we are interested in:

- The event `start` and `end` time
- Whether it is an `allDay` event or not
- The event `color`
- The event `title`

If you would like to keep the styling of the `start/end` times, `allDay` and `color` you will want to [customize the content only](https://demo.mobiscroll.com/react/agenda/event-content-customization#), not the full event. In case of the full event customization the agenda takes care of positioning the event container and everything else is your responsibility.

You will have to place and provide styling to all event fields. Beside the ones mentioned above you'll be able to render other custom fields, like `description`, `location`, `participants` ...

Pass a rendering function to the renderAgendaEvent option. All original event fields along with computed fields like `isMultiDay`, `lastDay` are available in the function.

## Implementation instructions

- Use `view: { agenda: { type: 'month' } }`.
- The demo loads its events as JSON from `https://node.mobiscroll.com/trial/agenda-events/`.
- Load the events once, in `useEffect`, with `getJson(url, callback)`. Keep them in state, and pass them as `data`.
- The events have two custom fields: `img` (the file name of the image) and `location` (string).
- Use `renderAgendaEvent` for full event customization. The function returns the content of the whole event.
- The agenda handles the positioning of the event container. Rendering the times, the all-day text, the color and the title is up to your code.
- It receives a `data` object with: `title`, `start` and `end` (formatted time strings), `allDay` (`true` for an all-day event, `false` for the others), `original` (the full event object including the custom fields), `isMultiDay`, and `lastDay` (the word "End" on the day a timed event of several days ends, and empty on all other days and for all-day events).
- `start` and `end` are empty for an all-day event: write your own text, such as "All-day", when `data.allDay` is `true`. A timed event of several days has its `start` only on the day it starts, and its `end` only on the day it ends.
- Render a thumbnail image, the event title, and two columns side by side: the location (`data.original.location`) and the start time (`data.start`), each under its label. The address of the image is `https://img.mobiscroll.com/demos/` followed by `data.original.img`.
- Use the flex classes of Mobiscroll for the layout: `mbsc-flex mbsc-flex-1-1` on the element around everything, `mbsc-flex-1-1` on the part beside the image, `mbsc-flex` on the row of the two columns, and `mbsc-flex-1-1` on the location, so that the time stands at the right edge.
- CSS: the image has `width: 100px; margin-right: 10px; border-radius: 6px;`, without the width it is shown in its own size. The title has `font-size: 17px; font-weight: 600; padding-bottom: 10px;`, the labels `font-size: 12px; font-weight: 600; color: #aaa;`, both columns `line-height: 1.4`, and the location also `margin-right: 40px`.
- The calendar fills the height that it gets and scrolls inside it.
- Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page. Without a height, the whole page scrolls, and the day headers don't stay in view.

## What this demo shows

- Shows a monthly agenda view with events listed and grouped by date.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows and the Today button on the right move between months and jump back to the current date.
- **Agenda list** The area below the header lists events for the selected month. Events in the agenda are grouped by date.
- **Sticky day headers** As the agenda scrolls vertically, each day stays visible with a sticky date header while its events appear underneath.
- **Custom event cards** Each event appears as a rich list item with a thumbnail image on the left, a bold title, and the location and the start time below it, under the small gray labels "Location" and "Time".
- **Custom layout** A full event template controls the agenda item layout, including its media and event details. The colored strip and the end time of the default look are not there.
- **Event interaction** Hovering an event highlights it.

## Best for

- **Event guides** Pair event imagery with titles, locations, and start times in a scannable agenda.
- **Community calendars** Help people distinguish local events quickly using visual, location, and time details.
- **Conference schedules** Present sessions with recognizable imagery, venue details, and start times.
- **Travel itineraries** Organize scheduled stops and activities with location, time, and visual context.
- **Activity planners** Make planned activities easier to identify when several events appear on the same date.
- **Mobile event discovery apps** Support compact event browsing with the key details visible in each agenda item.
