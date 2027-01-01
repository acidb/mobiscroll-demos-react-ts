To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/load-resources-on-demand#).

## Demo description

The resources can be populated on initialization or in case of a bigger hierarchy, the more efficient way is to load the child resources and their events on demand.

Getting the resources and the events in real time as the user navigates improves load performance.

Use the `onResourceExpand` lifecycle event to load the data at runtime. You can [learn about lifecycle events](https://demo.mobiscroll.com/react/timeline/event-hooks#) and places where to drop logic to customize the experience.

## Implementation instructions

- Use `view: { timeline: { type: 'day' } }` — a single-day view.
- Give the calendar a CSS class with `cssClass: 'md-load-resources-on-demand'`, and add `.md-load-resources-on-demand .mbsc-timeline-parent { height: 34px }` to keep group header rows compact.
- **Initial resource tree** (9 top-level entries), passed to the `resources` option:
- **Group 1** (id 1) — `collapsed: true`, `eventCreation: false`, 3 real children pre-loaded: Resource 1 (id 11, `#e20000`), Resource 2 (id 12, `#76e083`), Resource 3 (id 13, `#4981d6`)
- **Group 2** (id 2) — `collapsed: true`, `eventCreation: false`, one placeholder child: `{ id: 21, name: 'Loading...' }`
- **Group 3** (id 3) — same placeholder pattern: `{ id: 31, name: 'Loading...' }`
- **Group 4** (id 4) — same placeholder pattern: `{ id: 41, name: 'Loading...' }`
- **Group 5** (id 5) — `collapsed: true`, `eventCreation: false`, 3 real children pre-loaded: Resource 14 (id 51, `#af0000`), Resource 15 (id 52, `#446f1c`), Resource 16 (id 53, `#1dab2f`)
- Four standalone leaf resources: Resource 17 (id 6, `#167593`), Resource 18 (id 7, `#93166c`), Resource 19 (id 8, `#e5e923`), Resource 20 (id 9, `#935028`)
- Placeholder children (`Loading...`) are needed so the group shows an expand arrow before real children arrive.
- Include 4 initial timed events today spread across the 4 standalone leaf resources: `Event 14` from 10:00 to 13:00 (resource 6), `Event 15` from 15:00 to 17:30 (resource 7), `Event 16` from 09:00 to 11:00 (resource 8), `Event 17` from 17:00 to 20:00 (resource 9).
- Handle `onResourceExpand` with a function `loadChildResources(args)`:
- Get `args.resourceObj` — the expanded group's resource object, named `resource` below.
- Guard with `if (!resource.loaded)` to prevent re-fetching an already-expanded group. `loaded` is a property of the demo, not of Mobiscroll. No group has it at the start, also not Group 1 and Group 5: their children are there, but their events come with the first expanding. The answer also holds the children again, with the same ids.
- Fetch `https://node.mobiscroll.com/trial/load-resources/?res=ID` as JSON with `getJson(url, callback)`, where `ID` is `args.resource`, the group's id.
- On response: return if `resource.loaded` is already `true` (the group was opened again while it was loading). Otherwise mutate `resource.children = data.resources` and `resource.loaded = true`, then merge `data.events` in a new array into the events as they are at that moment, not as they were when the request was sent: another group may have been loaded in between. The children can be groups themselves, such as Group 6 in Group 2.
- Set the events state to the merged array and the resources state to a copy of the resources array (spread to signal the change). Pass a function to both setters, which gets the current value: `(events) => [...events, ...data.events]` and `(resources) => [...resources]`. Show a toast with `Resources loaded`. Pass the two states to the `data` and `resources` options.
- The toast is the `Toast` component with `message` and `isOpen`. Set the state behind `isOpen` back to `false` in `onClose`, or the next group shows no toast.
- The calendar fills the height that it gets and scrolls inside it.
- Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page.

## What this demo shows

- A desktop timeline with hours arranged horizontally and a hierarchical resource tree arranged vertically on the left.
- **Loading resources on demand** Expanding a resource group loads its child resources and events at runtime instead of loading the full hierarchy on initialization.
- **Loading feedback** A `Resources loaded` toast appears at the bottom center of the page after child resources are loaded. Until then, Group 2, Group 3 and Group 4 show a `Loading...` row.
- **Header navigation** The month and year label opens date navigation, the previous and next arrows move between days, and the Today button returns to the current date.
- **Day view** The strip below the header shows one day, highlighted when it is the current date.
- **Timeline grid** The timeline displays 24 hourly columns, from 12 AM to 11 PM.
- **Resources** The left side shows expandable and collapsible resource groups, including parent groups.
- **Resource hierarchy** Nested resources are grouped under parent rows, such as Group 1 and Group 2, before listing individual resources.
- **Current time** A vertical blue line with a time label marks the current time.
- **Event cards** Events appear as colored cards with a colored stripe on the left, the event title in bold, and the exact start and end time displayed below the title.
- **Date positioning** Events are positioned by their assigned resource and exact date range.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **Large resource hierarchies** Scheduling interfaces where loading every resource and event at startup would slow down the initial view.
- **Expandable team structures** Workforce planning tools with departments, teams, and individual staff members grouped under parent rows.
- **Facility and room scheduling** Calendars where buildings, floors, rooms, or equipment groups only need to load when the user expands them.
- **Field service planning** Dispatch boards with regional groups, crews, vehicles, or technicians that can be loaded as the planner navigates.
- **Asset and equipment booking** Resource timelines with many machines, vehicles, devices, or shared assets organized into nested groups.
- **Enterprise scheduling systems** Applications that need to keep the first load fast while still supporting deeper resource trees and event data.
