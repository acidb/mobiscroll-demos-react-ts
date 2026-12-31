To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/customize-event-popover#).

## Demo description

The events listed in the popover can be customized in two ways:

- **Full event customization** *(like in this example)* - The calendar handles the rendering of events in the correct order. Styling the content, colors and everything else is your responsibility.
- **Content customization** - The calendar prints the `start` and `end` times, `allDay` and sets the appropriate `color`. Content like title and other fields can be shown.

You can provide styling to the `title` field and any other custom fields like `description`, `location`, `participants` ...

Pass a rendering function to the renderPopoverEventContent option. All original event fields along with computed fields like `isMultiDay`, `lastDay` are passed to the function. For a fully custom event rendering use the renderPopoverEvent option.

If you add custom markup you will want to add styling too. Use the `popoverClass` under the `view` option to tell the calendar what CSS class it should append to the popover container so that you can write specific CSS rules.

## Implementation instructions

- Set `view: { calendar: { labels: false, popover: true, popoverClass: 'custom-event-popover' } }`: `labels: false` suppresses inline labels so only a dot marker appears; `popover: true` opens the event list on day click; `popoverClass` adds a custom CSS class to the popover container for targeted styling.
- The demo loads its events as JSON from `https://node.mobiscroll.com/trial/custom-events/`.
- Load the events once, in `useEffect`, with `getJson(url, callback)`. Keep them in state, and pass them as `data`.
- Use `renderPopoverEventContent` to customize the content of each event row in the popover, while the calendar handles the order, the color and the times of the events, and the outer popover frame. For full control over the whole event, use `renderPopoverEvent` instead.
- It receives `data` with `data.title`, and `data.original` for any custom event fields — this demo uses `data.original.participant`, an integer from 1 to 3, to look up an assignee name and avatar image: 1 is "Barry L." with the image `m1.png`, 2 is "Hortense T." with `f1.png`, and 3 is "Carl H." with `m2.png`, all under `https://img.mobiscroll.com/demos/`.
- Render the title, and below it a row with the avatar, the name, and an "Add participant" button.
- The button is a `Button` with `color="primary"` and `variant="outline"`. Call `stopPropagation()` of the click event in its `onClick`, so that the click doesn't count as a click on the event and the popover stays open.
- Then open a `Toast` with the message `name + "'s event clicked"`, where `name` is the participant's name. Its `isOpen` is a state, which `onClose` sets back to `false`.
- CSS: the avatar has `width: 30px; height: 30px;`, the name `padding: 0 10px`, and the row `display: flex; align-items: center; padding-top: 10px; font-size: 13px;`. The button has `position: absolute; right: 10px; bottom: 8px; line-height: 20px; padding: 0 6px;`, which puts it below the times.
- The popover needs room for the row and the button: `.custom-event-popover.mbsc-ios .mbsc-popover-list` and the same with `.mbsc-windows` have `width: 340px`, and with `.mbsc-material` `width: 320px`. In the Material theme, `.custom-event-popover.mbsc-material .mbsc-popover-list .mbsc-event` also has `padding: 10px 14px`.
- Give the `Button` its class with `className`. A rule for it needs the selector `.my-event-btn.mbsc-button`, to win over the styles of the button.

## What this demo shows

- A compact month event calendar with custom content for the events shown in the popover.
- **Month grid** Days with scheduled events show a small marker below the day number.
- **Day hover state** Hovering over a day cell highlights the day number with a gray background.
- **Day selection** Clicking a day selects it and highlights the day number with a blue background.
- **Popover trigger** Clicking a day with an event marker opens a popover at the day cell, below it when there is room.
- **Popover content** The popover lists the events scheduled for the selected day.
- **Custom event layout** Each customized event includes a colored leading line, event title, assignee image, assignee name, and time information.
- **All-day events** All-day events display an `All-day` label instead of a time range.
- **Timed events** Time-specific events display the start and end time.
- **Event action** Each event includes a blue outlined `Add participant` button that highlights on hover and can be wired to a custom action. Clicking it shows a toast at the bottom center of the page, such as `Hortense T.'s event clicked`.
- **Calendar navigation** The calendar supports horizontal drag navigation for moving between months.
- **Header controls** The header shows the current month and year on the left side, while the right side includes previous and next navigation arrows (blue in the iOS theme), and a `Today` button for returning to the current date.

## Best for

- **Assigned work and people-based scheduling** Displaying assignees, avatars, and event ownership directly in the popover list.
- **Actionable event lists** Adding buttons or other controls to day-level event previews so users can trigger follow-up actions from the popover.
- **Compact month browsing** Letting users scan a month quickly, spot days with events, and open a lightweight detail view only when needed.
