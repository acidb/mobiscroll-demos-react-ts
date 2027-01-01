To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/resource-grouping-hierarchy#).

## Demo description

Resources can be fixed to the top through the `fixed` property of the resource object. The fixed resources
have to be placed before any other resource in the order of resources.

Resources can be placed into collapsible groups that can be collapsed or expanded on load through the `collapsed` property of the resource object.
Parents have a slightly different styling compared to child elements that spans across the entire timeline.
While the height of the rows are the same for all resources, these can be
[customized with CSS](https://demo.mobiscroll.com/react/timeline/setting-row-height#), the same way as seen in this example.

The hierarchy can be of multiple levels. Event creation, drag & drop is enabled for parent and child resources alike, that can be turned off through the
`eventCreation` property of the `resource` object. In this demo it is turned off for the groups.

The width of the resource column adjusts dynamically as resources are expanded or collapsed to fit their content.
The default increment step can be modified with a CSS rule, without affecting the algorithm's behavior:

```css
.md-resource-grouping-hierarchy .mbsc-timeline-resource-depth-step {
width: 20px;
}
```

If the step adjustment is not needed and you want to keep the width of the resources column unchanged, you can disable it by setting the value to `width: 0;`.

## Implementation instructions

- Use `view: { timeline: { type: 'month' } }` — a full-month view.
- Enable all interactions: `clickToCreate: true`, `dragToCreate: true`, `dragToMove: true`, `dragToResize: true`.
- Define resources with a multi-level nested hierarchy using the `children` array on parent resource objects. Each resource and group has an `id` and a `name`, and each resource a `color`. Groups carry `eventCreation: false` so only leaf (child) resources receive events — a double click or a drag on a group header row creates nothing, and an event can't be dropped there. The demo structure has up to 5 levels of nesting, as the next steps say.
- **Fixed resources** (pinned to top): Resource 1 (`fixed: true`) and Resource 2 (`fixed: true`). Fixed resources must be placed at the beginning of the resource array, before all other resources and groups.
- Resource 3 — standalone, no group.
- Group 1 (`eventCreation: false`): children Resource 4, Resource 5. Expanded on load (no `collapsed` property).
- Group 2 (`eventCreation: false`, `collapsed: true`): children Resource 6 and Group 3. Collapsed on load.
- Group 3, in Group 2 (`eventCreation: false`, `collapsed: true`): children Resource 7, Resource 8, Group 4.
- Group 4, in Group 3 (`eventCreation: false`, `collapsed: true`): children Resource 9 and Group 5.
- Group 5, in Group 4 (`eventCreation: false`, `collapsed: true`): children Resource 10, Resource 11.
- Resources 12–19 — standalone resources after the groups.
- Add 18 events distributed across the current month, each with `start`, `end`, `title`, and `resource`, the `id` of a leaf resource.
- The rows of the groups are lowered with CSS: `.my-timeline .mbsc-timeline-parent { height: 34px }`, with a class of your own on the calendar. The rows of the resources keep their default height.
- Put this class on the calendar with `cssClass`.
- The resource column width expands and contracts automatically as groups are collapsed or expanded to accommodate the indentation depth. The default indentation step can be overridden by targeting Mobiscroll's internal `.mbsc-timeline-resource-depth-step` class; set the width to `0` to disable dynamic column width adjustment entirely.

## What this demo shows

- A desktop month timeline with days arranged horizontally and a hierarchical resource tree arranged vertically on the left.
- **Header navigation** The month and year label opens date navigation, while the previous and next arrows move between months and the Today button returns to the current date.
- **Month view** The strip below the header shows the days of the selected month, with the current date highlighted.
- **Resources** The left side shows expandable and collapsible resource groups, including parent groups and fixed resources at the top. The rows of the groups are lower than those of the resources.
- **Resource hierarchy** Nested resources are grouped under parent rows, such as Group 1 and Group 2, before listing individual resources. At the start Group 1 is open and Group 2 is closed: it holds three more levels of groups, Group 3 to Group 5.
- **Fixed resources** Resource 1 and Resource 2 are fixed to the top through the `fixed` property of the resource object. The fixed resources have to be placed before any other resource in the order of resources.
- **Event cards** Events are displayed as colored cards with a left color stripe, a bold title, and the start and end time below the title.
- **Date positioning** Events are positioned by their assigned resource and exact date range.
- **Event interaction** Events highlight on hover and show drag and resize handles for repositioning or changing duration. The Delete or Backspace key removes the event that has the focus.
- **Event selection** Clicking an event selects and highlights it.
- **Event creation** New events can be created on the rows of the resources by double-clicking the timeline or by clicking and dragging across a time range. On the rows of the groups nothing can be created.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **Resource planning with hierarchy** Scheduling work across departments, teams, locations, or other nested resource structures.
- **Grouped operations schedules** Planning related resources under expandable parent groups while keeping the timeline readable.
- **Fixed priority resources** Keeping key resources, shared equipment, priority teams, or important rooms visible at the top while the rest of the resource list scrolls.
- **Long resource lists** Managing schedules where users need to move between many resources without losing the month-level timeline context.
- **Multi-level organization models** Representing resources that belong to several levels of grouping, such as region, site, team, and individual resource.
