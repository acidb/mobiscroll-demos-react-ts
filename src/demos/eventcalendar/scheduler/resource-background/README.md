To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/resource-background#).

## Demo description

Easily highlight resources or columns by adding a simple `background` color or craft a more specific look with the `cssClass` property of the resources data.

The output could be a custom background to individual resources or columns and it can be used for multiple purposes. For example:

- Different styling for certain columns, like thicker border acting as separator.
- Resource selection, where the selected resource has a different background.
- Setting different backgrounds for the resource titles and grid columns.

- **Interested in highlighting date ranges only?** [Explore this example &#8594;](https://demo.mobiscroll.com/react/scheduler/colored-cell-background#)

## Related demos

- [Explore this example &#8594;](https://demo.mobiscroll.com/react/scheduler/colored-cell-background#)

## Implementation instructions

- Use `view: { scheduler: { type: 'day' } }` with `groupBy: 'date'`. Resources appear as columns below the date; time slots run vertically. The CSS of this demo needs this grouping. With `groupBy: 'resource'`, the date is repeated below each resource, and Mobiscroll puts the `cssClass` of a resource only on the group around its cells, so the rules below match nothing.
- Define 7 resources in the `resources` option, with `id` 1 to 7, a `name` and a `color`, which the events take over: the first one `#e20000`, B `#1dab2f`, C `#4981d6`, D `#e25dd2`, E `#4981d6`, F `#d6d145`, G `#34c8e0`. Resources C and F carry only `id`, `name`, and `color` with no special styling.
- The name of the first resource is `Resource A - Full column background - with "background" property`.
- The names of the others: `Resource B - Thicker borders with "cssClass" property`, `Resource C`, `Resource D - Resource only background with "cssClass" property`, `Resource E - Different backgrounds with "cssClass" property`, `Resource F`, `Resource G - Grid only background with "cssClass" property`.
- Define 9 events inline in the `data` option, all for today, each with a `title`, a `start`, an `end` and a `resource`. The first resource: "Event 1" 8–10. Resource B: "Event 7" 4–10 and "Event 10" 10–12. Resource C: "Event 2" 9–15. Resource D: "Event 9" 12–14 and "Event 3" 14–21. Resource E: "Event 4" 7–12. Resource F: "Event 6" 11–20. Resource G: "Event 8" 15–18. The demo has no "Event 5".
- **`background` property** (the first resource): set a CSS color string directly on the resource object — `background: 'rgba(71, 251, 34, 0.37)'`. Mobiscroll spans this color across the full column: the resource label, the all-day cell and the grid.
- **`cssClass` property** (Resources B, D, E and G): Mobiscroll puts the class on the label, on the all-day cell and on the grid column of the resource. Use compound selectors combining the custom class with Mobiscroll's zone classes to target specific areas of a resource column:
- `.mbsc-schedule-resource` — resource label cell only (leaves the grid column unaffected)
- `.mbsc-schedule-column` — grid time-slot column only (leaves the label unaffected)
- `.mbsc-schedule-all-day-item` — the all-day row cell for the resource
- `.mbsc-schedule-resource.mbsc-schedule-col-width` — the label again, with a stronger selector (used for the border rules)
- Resource B, `cssClass: 'md-col-tick-border'`: `.md-col-tick-border.mbsc-schedule-all-day-item, .md-col-tick-border.mbsc-schedule-column, .md-col-tick-border.mbsc-schedule-resource.mbsc-schedule-col-width { border-left: 4px solid #ccc; border-right: 3px solid #ccc; }`, and `.md-col-tick-border.mbsc-schedule-all-day-item::after { border-right: 4px solid #ccc; }`
- Resource D, `cssClass: 'md-resource-only-bg'`: `.md-resource-only-bg.mbsc-schedule-resource { background: rgba(255, 166, 0, 0.7); }`
- Resource E, `cssClass: 'md-diff-custom-bg'`: one rule for each zone lets each zone carry a distinct background pattern independently, see the next three steps.
- Label of Resource E: `.md-diff-custom-bg.mbsc-schedule-resource { opacity: 0.8; background-image: repeating-linear-gradient(45deg, #ffd6d6 25%, transparent 25%, transparent 75%, #ffd6d6 75%, #ffd6d6), repeating-linear-gradient(45deg, #ffd6d6 25%, #ffefef 25%, #ffefef 75%, #ffd6d6 75%, #ffd6d6); background-position: 0 0, 10px 10px; background-size: 20px 20px; }`
- Grid of Resource E: `.md-diff-custom-bg.mbsc-schedule-column { background-image: radial-gradient(#ae8a8a 20%, transparent 20%); background-color: #f9f9f9; background-position: 0 0, 10px 10px; background-size: 20px 20px; }`
- All-day cell of Resource E: `.md-diff-custom-bg.mbsc-schedule-all-day-item { background: repeating-linear-gradient(-45deg, #fcfffc, #fcfffc 10px, #eefbec 10px, #eefbec 20px); }`
- Resource G, `cssClass: 'md-colum-only-bg'`: `.md-colum-only-bg.mbsc-schedule-column { background: rgba(0, 128, 128, 0.8); }`
- Load this CSS after the CSS of Mobiscroll. The border rule of the grid column is as strong as the one of the library, so the last one wins.
- Put the CSS into a file, and import the file in the component.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its 24 hours, and the header scrolls away with the page.

## What this demo shows

- A desktop daily scheduler with date navigation, multiple resources, and a vertically scrollable time grid for the selected day.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows on the right move between days, and the Today button between them jumps back to the current date. The arrows are blue in the iOS theme.
- **Day header** The short weekday name and the selected date are shown below the main navigation, above the resources.
- **All-day row** The dedicated row for all-day events stays fixed above the time grid. The demo has no all-day events.
- **Resource strip** Seven resources are displayed across the scheduler. Resources C and F use the default appearance, while all other resources have customized backgrounds. The names of these say how they are styled, such as `Resource B - Thicker borders with "cssClass" property`.
- **Resource background styles** The first resource uses a green background across the entire column. Resource B uses thicker borders to visually separate it from adjacent resources. Resource D customizes only the resource header background with an orange color. Resource E applies different background styles to the resource header (a pink checkerboard), the all-day section (pale green stripes), and the scheduler grid (dots) independently. Resource G customizes only the scheduler grid background, in teal.
- **Time grid** The scheduler grid scrolls vertically through the 24 hours of the selected day. It opens at the current time.
- **Timed events** Timed events are displayed as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold. The events have the colors of their resources.
- **Current time** A horizontal blue line marks the current time across the scheduler, and the time stands at its left end.
- **Event interaction** Hovering over an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Highlighting resource states**: Indicate availability, maintenance, occupancy, priority, or other statuses using customized resource backgrounds.
- **Differentiating resources**: Visually separate teams, departments, meeting rooms, equipment, vehicles, or staff with resource-specific styling while preserving the standard scheduling experience.
- **Custom resource branding**: Apply independent styling to the resource header, all-day section, and scheduler grid to match branding or emphasize contextual information.
- **Improving schedule readability**: Use background colors and custom CSS to make resource-heavy schedulers easier to scan without modifying event data or scheduling behavior.
