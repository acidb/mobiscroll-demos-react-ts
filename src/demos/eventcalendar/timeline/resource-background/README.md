To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/resource-background#).

## Demo description

Easily highlight rows by adding a simple `background` color or craft a more specific look with the `cssClass` property of the resources data.

The output could be a custom background to individual rows and it can be used for multiple purposes. For example:

- Changing the background color for parent and child resources, like different color for different levels.
- Different styling for certain rows, like thicker border acting as separator.
- Resource selection, where the selected resource has a different background.
- Setting different backgrounds for the resource titles/grid rows/sidebar

- **Interested in highlighting date ranges only?** [Explore this example &#8594;](https://demo.mobiscroll.com/react/timeline/colors-invalids-css-class#)

## Related demos

- [Explore this example &#8594;](https://demo.mobiscroll.com/react/timeline/colors-invalids-css-class#)

## Implementation instructions

- Use `view: { timeline: { type: 'month' } }` — a full-month view with one column per day.
- Define 7 resources in the `resources` option, each demonstrating a different row-styling technique, with `id` 1 to 7, a `name` and a `color`, which the events take over: A `#e20000`, B `#1dab2f`, C `#4981d6`, D `#e25dd2`, E `#4981d6`, F `#d6d145`, and the seventh `#34c8e0`. Include a mix of resources with `background`, `cssClass`, and no extra styling to show the contrast.
- The names of the first six: `Resource A - Row background with "background" property`, `Resource B - Thicker borders with "cssClass" property`, `Resource C`, `Resource D - Resource background with "cssClass" property`, `Resource E - Different backgrounds with "cssClass" property`, `Resource F`.
- The name of the seventh is `Resource H - Grid background with "cssClass" property`.
- Add 6 events to the `data` option, spread across the current month, each assigned to a different resource: "Event 1" on resource 1 from the 2nd to the 5th, "Event 2" on resource 3 from the 10th 9:00 to the 15th 15:00, "Event 3" on resource 4 from the 12th to the 14th, "Event 4" on resource 5 from the 15th 7:00 to the 20th 12:00, "Event 5" on resource 6 from the 3rd to the 10th, "Event 6" on resource 7 from the 10th 8:00 to the 11th 20:00. Event 1, Event 3 and Event 5 start and end at midnight. Resource 2 has none.
- Use `renderSidebar` to render the resource name with a " Sidebar" suffix for each row: a function that receives the `resource` and returns `<div>{resource.name} Sidebar</div>`. So all three row zones (resource label, grid, sidebar) are visible and their background styling is apparent.
- There are two resource-level styling mechanisms, `background` and `cssClass`.
- **`background` property** (Resource A): set a CSS color value (`background: 'rgba(108, 166, 166, 0.37)'`) directly on the resource object. Mobiscroll applies it as a background color spanning the full row — resource label column, grid area, and sidebar column.
- **`cssClass` property** (Resources B, D, E and the seventh): Mobiscroll applies the class to each of the three row zone elements. A rule with this class alone applies to all three. To target only one zone, use a compound CSS selector: `.mbsc-timeline-resource` is the resource label column, `.mbsc-timeline-sidebar-resource` the sidebar column.
- `.mbsc-timeline-row` is on all three zones, not only on the grid area. So for a background of the grid only, color the day cells inside it (`.mbsc-timeline-day`), or write the `.mbsc-timeline-row` rule first, and the rules of the label and the sidebar after it.
- Resource B, `cssClass: 'md-tick-border'`: `.md-tick-border { border-top: 2px solid currentColor; border-bottom-width: 3px; }`
- Resource D, `cssClass: 'md-resource-only-bg'`: `.md-resource-only-bg.mbsc-timeline-resource { background: rgba(255, 166, 0, 0.7); }`
- Resource E, `cssClass: 'md-diff-custom-bg'`, three rules in this order. The grid: `.md-diff-custom-bg.mbsc-timeline-row { background-image: radial-gradient(#ae8a8a 20%, transparent 20%); background-color: #f9f9f9; background-position: 0 0, 10px 10px; background-size: 20px 20px; }`
- Then the label: `.md-diff-custom-bg.mbsc-timeline-resource { background: repeating-linear-gradient(-45deg, #fcfffc, #fcfffc 10px, #eefbec 10px, #eefbec 20px); }`
- Then the sidebar: `.md-diff-custom-bg.mbsc-timeline-sidebar-resource { opacity: 0.8; background-image: repeating-linear-gradient(45deg, #ffd6d6 25%, transparent 25%, transparent 75%, #ffd6d6 75%, #ffd6d6), repeating-linear-gradient(45deg, #ffd6d6 25%, #ffefef 25%, #ffefef 75%, #ffd6d6 75%, #ffd6d6); background-position: 0 0, 10px 10px; background-size: 20px 20px; }`
- The seventh resource, `cssClass: 'md-row-only-bg'`: `.md-row-only-bg .mbsc-timeline-day { background: rgba(0, 128, 128, 0.8); }`
- Load this CSS after the CSS of Mobiscroll. Some of these rules are as strong as those of the library, so the last ones win.
- Put the CSS into a file, and import the file in the component.
- The timeline fills the height that it gets, and its rows share it. When the rows don't fit, they scroll inside it, and the header stays in place. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the timeline is only as high as its rows.

## What this demo shows

- A desktop monthly timeline where days are arranged horizontally and resources are listed as rows on the left.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows on the right move between months, and the Today button between them jumps back to the current date. The arrows are blue in the iOS theme.
- **Month view** The strip below the header shows the days of the selected month, with the current date highlighted.
- **Resource strip** Seven resources are displayed across the timeline. Resources C and F use the default appearance, while all other resources have customized backgrounds. The names of these say how they are styled, such as `Resource B - Thicker borders with "cssClass" property`.
- **Resource background styles** Resource A uses a gray-green background across the entire row. Resource B uses thicker borders above and below to visually separate it from adjacent resources. Resource D customizes only the resource label background with an orange color. Resource E applies different background styles to the resource label (pale green stripes), the timeline grid (dots), and the sidebar (a pink checkerboard) independently. The last resource, Resource H, customizes only the timeline grid background, in teal.
- **Sidebar** Resource names are also rendered in a right-side sidebar, each followed by the word `Sidebar`.
- **Event cards** Six events stand between the 2nd and the 20th of the current month, in the color of their resource, with the event title, and the start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Date positioning** Events are positioned by their assigned resource and exact date range. The timeline opens at the current day, so the events can stand outside of the visible part.
- **Event interaction** Hovering over an event highlights it.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline scrolls horizontally through the days, and vertically when the rows don't fit. The resource names and the sidebar stay in place.

## Best for

- **Highlighting resource states**: Indicate availability, maintenance, occupancy, priority, or other statuses using customized resource backgrounds.
- **Differentiating resources**: Visually separate teams, departments, meeting rooms, equipment, vehicles, or staff with resource-specific styling while preserving the standard scheduling experience.
- **Custom resource branding**: Apply independent styling to the resource label, the timeline grid, and the sidebar to match branding or emphasize contextual information.
- **Improving schedule readability**: Use background colors and custom CSS to make resource-heavy timelines easier to scan without modifying event data or scheduling behavior.
