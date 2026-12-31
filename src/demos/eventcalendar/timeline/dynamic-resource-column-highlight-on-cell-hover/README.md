To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/dynamic-resource-column-highlight-on-cell-hover#).

## Demo description

Highlight the resource row and date column on cell hover to improve usability by clearly showing where the user is interacting.

This is achieved using the `onCellHoverIn` and `onCellHoverOut` lifecycle events. These track the hovered cell and update the resources with a custom `cssClass`, which highlights the resource row. A popup is also shown on hover, displaying relevant information about the cell like the date and resource name.

The column highlight is applied using the `renderCell`, `renderSidebar`, `renderTimelineDay`, and `renderDayFooter` callbacks, where conditional markup is returned to highlight the vertical column.

This makes it easy to implement custom hover interactions that match your design and UX goals.

## Implementation instructions

- Use `view: { timeline: { type: 'month', resolutionHorizontal: 'day' } }` — a monthly view with one column per day.
- Define 15 resources (A–O) with `id`, `name`, and `color`.
- Add 10 events spread across the current month, most of them several days long, each with `start`, `end`, `title`, and `resource`.
- Track the date of the currently hovered cell (set on hover in, cleared on hover out).
- **Row highlight** via `cssClass` on resource objects, as the next two steps say. The class gets on the cell of the resource name, on the row, and on the cell of the sidebar.
- `onCellHoverIn`: set the state that is passed as `resources` to a new array, in which the resource whose `id` matches `args.resource.id` has a `cssClass` of your own, such as `'my-row-hover'`, and all others an empty one. Keep `args.date` and the resource in state too.
- `onCellHoverOut`: set the state to a new array in which all `cssClass` values are empty, and clear the date and the resource.
- **Column highlight** via custom content that compares each cell's date to the hovered date, with `getTime()` of both:
- `renderCell`: when `args.date` matches the hovered date, return an empty `<div>` with a class of your own, such as `my-col-hover`, that covers the whole cell; otherwise return `null`.
- `renderTimelineDay` and `renderDayFooter`: always render a custom day content div showing `formatDate('D DDD', args.date)`. When the date matches the hovered date, add `my-col-hover` to the div's class.
- `renderSidebar`: renders the resource name with a " Sidebar" suffix. It turns the sidebar on the right on.
- **Tooltip popup** (`Popup`, `display: 'anchored'`, `showOverlay: false`, `scrollLock: false`, `focusOnClose: false`): in `onCellHoverIn`, set its `anchor` in state to `args.domEvent.target`, and open it with `isOpen`. In `onCellHoverOut`, set `isOpen` back to `false`. It shows the `name` of the hovered resource and `formatDate('MMM DD, YYYY', date)`.
- **CSS**: give the calendar a class with `cssClass`, such as `my-highlight`. `.my-highlight .my-row-hover` and `.my-highlight .my-col-hover` share the same background `rgba(220,220,220,0.25)`.
- `.my-col-hover` also has `position: absolute`, `inset: 0`, and `pointer-events: none`, so that it fills the cell and doesn't get in the way of the mouse. The day content has `height: 30px`, `line-height: 30px`, `font-size: 14px`, and `text-align: center`.
- The sidebar gets its width from `.my-highlight .mbsc-timeline-sidebar-col { width: 170px }`. The popup's content has `padding: 5px` and `font-size: 14px`, with the name in bold and the date in `#888`.

## What this demo shows

- A desktop monthly timeline with days arranged horizontally and resources listed as rows.
- **Header navigation** The month and year label opens date navigation, the previous and next arrows move between months, and the Today button returns to the current date.
- **Month view** The timeline displays the days of the selected month as horizontal date columns, with headers such as "23 Wed".
- **Footer** The bottom strip repeats the days of the selected month.
- **Resources** 15 resources, Resource A to Resource O, are shown as separate timeline rows on the left.
- **Sidebar** Resource names are also rendered in a right-side sidebar, such as "Resource A Sidebar".
- **Cell hover** Hovering a timeline cell highlights both the resource row and the date column in light gray, making the active cell context clear.
- **Hover popup** A popup appears on cell hover with contextual information, including the resource name and date, such as "Resource B" and "Dec 23, 2026". It closes when the pointer leaves the cells.
- **Column highlight** The highlighted date column is applied across the timeline body, day header, and footer.
- **Row highlight** The highlighted row goes from the resource name on the left through the timeline body to the sidebar.
- **Event cards** Events appear as colored cards with a colored stripe, bold event title, and exact start and end time.
- **Date positioning** Events are positioned by their assigned resource and date range.
- **Event interaction** Events highlight on hover. Creating, moving, resizing and deleting events is not turned on.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through dates and resources.

## Best for

- **Resource timelines** Applications that need to show many resources against a shared monthly timeline.
- **Context-heavy scheduling** Scheduling interfaces where users need clear row and column feedback for the cell under the pointer.
- **Operational dashboards** Planning views that benefit from contextual hover details without opening a full editor.
- **Asset management** Interfaces for tracking equipment, rooms, vehicles, or other assignable resources over time.
- **Workforce scheduling** Staff planning views where resource names, dates, and scheduled work need to stay easy to follow.
