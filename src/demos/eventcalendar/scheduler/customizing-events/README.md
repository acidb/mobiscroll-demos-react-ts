To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/customizing-events#).

## Demo description

Above the built in rendering mode you can either customize the full event or just the content of the event. If we break up the event into pieces there are six fields that we are interested in:

- The event `start` and `end` time
- Whether it is an `allDay` event or not
- The event `color`
- The event `title`
- `bufferBefore`
- `bufferAfter`

The scheduler takes care of positioning the event container and everything else is your responsibility. You will have to place and provide styling to all event fields. Beside the ones mentioned above you'll be able to render other custom fields, like `description`, `location`, `participants` ... and add buttons, custom interactions.

Pass a custom rendering function to the renderSchedulerEvent option. All original event fields along with computed fields like `isMultiDay`, `lastDay` can be reached inside the function.

The before/after buffers can help you visualise delays or added minutes for tasks. For example travel time for meetings/appointments, check in/check out for flights.

The buffers can be customized through the `renderBufferBefore` and `renderBufferAfter` options.

## Implementation instructions

- Use a `responsive` config: `responsive: { xsmall: { view: { scheduler: { type: 'day' } } }, medium: { view: { scheduler: { type: 'week' } } } }`. `medium` starts at 768px. The width of the element around the calendar counts, not the width of the screen.
- Load the events once, from `https://node.mobiscroll.com/trial/multi-events/` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- Events carry two custom properties: `category` (integer 1–5, maps to a name and color via a local lookup) and `participants` (array of integer IDs, each mapping to a person's avatar image URL). Some events also have `bufferBefore` (travel time in minutes). They have no `color` of their own.
- The categories: 1 Project X (`#ff825d`), 2 Stakeholder Mtg. (`#bd75d0`), 3 Status Update (`#7f9230`), 4 Information Sharing (`#f14590`), 5 Team Building (`#64cad4`).
- The lookup needs an answer for an event without a category, too: return an empty name and an empty color.
- The participants: 1 Lisa, 2 Sharon, 3 Emily, 4 Rose with the images `f1.png` to `f4.png`, and 5 Matt, 6 Rick, 7 John, 8 Ethan with `m1.png` to `m4.png`, all under `https://img.mobiscroll.com/demos/`.
- Pass a custom event renderer to `renderSchedulerEvent`. The function receives a `data` object and returns JSX — branch on `data.allDay`.
- **All-day**: render a single element with `data.title` and the category color as background.
- **Timed**: render a card with the category color as background and as a `5px solid` left border. In it stands a wrapper with a half transparent white background, which makes the color of the card light. The wrapper holds a category badge (name and color from the lookup with `data.original.category`), `data.title`, the pre-formatted `data.start` and `data.end`, an "Edit" button, and an avatar image for each of `data.original.participants`.
- Render the Edit button as a `Button` with `color="dark"`, `variant="outline"`, and `cssClass="md-custom-event-btn"`. In its `onClick`, set a state that opens the toast. Render a `Toast` next to the calendar with `message="Edit clicked"`, `isOpen` and `onClose`, and set the state back to `false` in `onClose`, so that the next click can open it again.
- Pass a buffer renderer to `renderBufferBefore`. The function receives `args.original` (the event) and returns JSX.
- In the buffer, render a background element with diagonal stripes in the category color, `repeating-linear-gradient(-45deg, #fcfffc, #fcfffc 10px, COLOR 10px, COLOR 20px)`, a "Travel time" label, and the event's `bufferBefore` with the word "minutes".
- **CSS for the card**: `height: 100%`, `position: relative`, `box-sizing: border-box`, `overflow: hidden`, `font-size: 12px`, `font-weight: 600`, `border-radius: 0 10px 10px 0` and `box-shadow: 0 0 5px rgba(0, 0, 0, .3)`. The wrapper has `background: rgba(255, 255, 255, .5)`, `height: 100%`, `min-height: 135px`, and the same radius.
- **CSS for hover**: inside `.mbsc-schedule-event-hover` the wrapper gets `background: rgba(255, 255, 255, .3)`.
- **CSS for the content of the card**: the badge has `display: inline-block`, `max-width: 100%`, `margin: 10px`, `padding: 2px 10px`, `border-radius: 10px`, `color: #eee` and `white-space: nowrap` with `overflow: hidden`. The part below it has `padding: 0 10px`, the title has `color: initial` (without it, it gets the blue of the calendar's default event color), the time is `10px` in `#666` with `padding-top: 3px`. The avatars are `25px` wide and high with `margin: 0 2px`, in a container with `position: absolute`, `bottom: 5px` and `left: 10px`.
- **CSS for the button**: `.md-custom-event-btn.mbsc-button` gets `margin: 5px 0`, `line-height: 20px`, and `padding-top` and `padding-bottom` of `0`. Without it, the button is too high for the card.
- **CSS for the all-day bar**: `padding: 2px 10px`, `border-radius: 10px`, `font-size: 12px`, `font-weight: 600`, `color: #fff` and `opacity: .7`, inside `.mbsc-schedule-event-hover` `.8`. Inside `.mbsc-schedule-event-active` it gets `box-shadow: 0 4px 8px 0 rgba(0, 0, 0, .14), 0 1px 8px 0 rgba(0, 0, 0, .12), 0 1px 3px -1px rgba(0, 0, 0, .2)`.
- **CSS for the buffer**: `position: absolute`, `left: 0`, `right: 0`, `height: 100%`, `box-sizing: border-box`, `padding: 7px 4px`, `overflow: hidden`, `font-size: 10px`, `color: #000`, a radius of `10px` on the two upper corners, and its content centered with `display: flex`. The striped element is `position: absolute` with `top: 0`, `left: 0`, `width: 100%`, `height: 100%` and `z-index: -1`. Each of the two texts is `50px` wide with `padding: 0 3px` and centered, the minutes have `font-weight: 600`.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its whole time grid, and the header scrolls away with the page.

## What this demo shows

- A responsive scheduler: a week with seven day columns when the calendar is at least 768px wide, and a single day with a week strip for switching between the days when it is narrower. Both have a fixed all-day event row and a scrollable time grid of 24 hours.
- **Header navigation** The month and year label in the top left opens a small calendar for picking another date. The previous and next arrows on the right move between weeks, in the view of a single day between days, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **Week strip** The fixed strip below the header shows the days of the week. The current day is marked by a blue circle in the iOS and Material themes, and by a blue line above it in the Windows theme.
- **All-day events** All-day events are displayed in a dedicated row that stays fixed above the time grid, as rounded bars in the color of their category with the title in white, such as "Europe tour".
- **Time grid** The scheduler below the all-day row scrolls vertically through the hours. It opens at the current time.
- **Custom event rendering** Timed events are rendered as cards in the light color of their category, with a stripe in the full color on the left and rounded corners on the right. Each has a rounded label with the name of the category such as "Project X" or "Team Building", the event title in bold, the exact start and end time, an Edit button, and participant avatars in the bottom-left corner.
- **Edit interaction** Clicking the Edit button shows a toast at the bottom center of the screen with the text "Edit clicked".
- **Buffer rendering** Some events have a buffer area directly above them, with diagonal stripes in the event color and white. It shows "Travel time" and the length, such as "60 minutes", with the length in bold.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Event interactions** Hovering an event makes its color stronger. Clicking an all-day event selects it, and its bar gets a shadow.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label. A small blue dot on the line marks the current day.

## Best for

- **Custom scheduler event cards** Scheduler views that need event cards to match a product-specific visual style instead of using the default event rendering.
- **Project or category-based scheduling** Schedulers where color, labels, and visual accents help users distinguish projects, categories, teams, or statuses.
- **Detailed event summaries** Scheduling interfaces that need to show additional context inside each event, such as time ranges, custom fields, actions, and participants.
- **Travel or preparation buffers** Workflows where time before an event needs to be visualized separately, such as travel time, setup time, or check-in time.
