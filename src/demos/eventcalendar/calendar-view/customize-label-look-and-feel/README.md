To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/customize-label-look-and-feel#).

## Demo description

You can customize the look of the labels and show additional content besides the `event.title`. There are two approaches you can take:

- **Only customize the content of the labels** - For this you will want to use the renderCalendarEventContent option. The `color` and positioning of the label will be handled by the calendar. The `title` and any other custom fields you want to show inside the label is your responsibility.
- **Fully customize how the labels look** *(like in this example)* - Use the renderCalendarEvent option. All original event fields along with computed fields like `isMultiDay`, `lastDay` can be leveraged for constructing the render function. With the `renderCalendarEvent` you will have full control over how the labels are styled including things like `color`, `title` and any custom fields.

## Implementation instructions

- Set `view: { calendar: { labels: true } }` for a month grid with inline event labels.
- Give the container of the calendar a height, for example `height: 100%` when all of its parents have a height too. The calendar fills it, and shows as many labels as fit. Without a height, the weeks keep their minimum height: on a wide screen, a day then has room for two rows only.
- Use the full label renderer, `renderCalendarEvent`, to take complete control over each label's markup and styling. For lighter customization where the calendar handles color and positioning automatically, use `renderCalendarEventContent` instead — only the inner content is replaced.
- It receives a `data` object with computed fields alongside the original event. Branch by `data.isMultiDay`: multi-day events get one element with `data.original.color` as its background, black text, and `data.original.title` as text; single-day events get a small dot with that color as its background, followed by an element with the title.
- CSS: the dot has `position: absolute; left: 0; top: 7px; width: 5px; height: 5px; border-radius: 50%;`, without it there is no dot. The title beside it has `margin-left: 8px`, and the title of a multi-day event `padding-left: 5px`.
- A custom label doesn't cut its text: a long title runs over the next day. To cut it at the end of the day, give the title `overflow: hidden; text-overflow: ellipsis; white-space: nowrap;` (the demo doesn't).
- The demo loads its events as JSON from `https://node.mobiscroll.com/trial/events/?vers=5`.
- Load the events once, in `useEffect`, with `getJson(url, callback)`. Keep them in state, and pass them as `data`.
- In `onEventClick`, keep `args.event.title` in state, and open a `Toast` with it as the `message`. Its `isOpen` is a state too, which `onClose` sets back to `false`.

## What this demo shows

- A desktop month view event calendar with a full month grid layout.
- **Event labels** Days with events display labels directly inside the month cells.
- **Custom label rendering** The demo shows labels with a fully customized visual appearance: events that span more than one day are bars in the strong color of the event, with the title in black at their beginning. Events of a single day, all-day and timed ones, are marked with a small colored dot at the left and the event title next to it, without a time.
- **Overflow handling** The number of visible event labels depends on the available vertical space in the day cell. When a day has more events than fit, an `X more` label takes the place of the rest, where `X` is their number. Clicking it opens a popover that lists all the events of that day, in the default look.
- **Event selection** Clicking an event label selects its day and shows a toast with the event title at the bottom center of the page.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Month navigation** The month view can be changed by clicking and dragging the calendar left or right.
- **Header controls** The header shows the current month and year on the left, with blue previous and next navigation arrows plus a `Today` button on the right.

## Best for

- **Branded calendar experiences** Products that need event labels to match a custom visual style instead of the default calendar appearance.
- **Category-based event display** Use cases where color and custom label design help users quickly distinguish event types, statuses, or teams.
- **Richer event summaries** Calendars that need to show more than the event title, such as custom fields or additional context inside the label.
