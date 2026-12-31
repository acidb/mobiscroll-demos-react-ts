To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/setting-row-height#).

## Demo description

The height of the rows is determined by the maximum number of events it houses at any moment, but in some cases this needs to be overridden.
The height of a resource row or track can be adjusted in CSS. Let's explore a couple of scenarios.

## Implementation instructions

- Use `view: { timeline: { type: 'month' } }` — a monthly timeline view.
- Define a hierarchical resource tree: 3 group resources (Team 1–3), each with a `children` array of leaf resources. Set `eventCreation: false` on each group so events can only be created on leaf rows. Leaf resources each have `id`, `name`, `color`, `title` (job title), and `img` (avatar URL). Populate 12 events across the leaf resources, in the current month.
- Use `renderResource` to render resource labels differently depending on row type. Check `resource.children`: if present (group row), render only the group name; if absent (leaf row), render the member's name, job title, and avatar image.
- All interactions are enabled: `clickToCreate: true`, `dragToCreate: true`, `dragToMove: true`, `dragToResize: true`.
- Apply a class of your own to the calendar with `cssClass`, to scope the overrides of the row heights.
- Row heights for group rows and leaf rows are different. Target Mobiscroll's internal `.mbsc-timeline-row` class, which both the resource label and the event track of a row have: `.my-timeline .mbsc-timeline-row { height: 78px }` for all rows. After it, `.my-timeline .mbsc-timeline-parent { height: 32px }` for the group header rows: both rules are equally strong, so the order counts.
- The empty space at the bottom of each row is `.my-timeline .mbsc-timeline-row-gutter { height: 6px }`.
- **CSS for the labels**: the element around the name, the title and the picture has `position: relative` and `padding-left: 50px`. The picture has `position: absolute`, `top: 30px`, `left: 10px`, `transform: translate(-50%, -50%)`, and `max-width` and `max-height` of `50px`. The name is `16px`, the job title `13px` with `margin-top: 5px`.

## What this demo shows

- Shows a monthly timeline with days arranged horizontally and resources listed as rows on the left. It shows how to override parent row height, set resource row height, and reduce the extra bottom gutter spacing, all with CSS.
- **Header navigation** The month and year label opens date navigation, the previous and next arrows move between months, and the Today button returns to the current date.
- **Month view** The strip below the header shows the days of the selected month, with the current date highlighted.
- **Resource tree** Resources are grouped into parent rows with child resource rows underneath: Team 1 to Team 3, with eight people. Each person has a name, a job title and a picture. The groups can be collapsed and expanded.
- **Parent row height** The rows of the teams are 32px high, independently of the other rows.
- **Resource row height** The rows of the people are 78px high. A row still grows when it needs more space: John has two events at the same time, so this row is 98px high.
- **Bottom gutter** The extra space at the bottom of each row is only 6px high. By default it is 16px.
- **Event cards** Events are shown as colored cards with a left color stripe, a bold title, and the event start and end time.
- **Date positioning** Events are positioned by their assigned resource and exact date and time range.
- **Event interaction** Events highlight on hover and show drag or resize handles for repositioning or changing duration. The Delete or Backspace key removes the event that has the focus.
- **Event selection** Clicking an event selects and highlights it.
- **Event creation** New events can be created by double-clicking the timeline or by clicking and dragging across a time range on leaf resource rows.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through dates and resources.

## Best for

- **Grouped resource timelines** Scheduling views where parent rows need to stay compact while child resource rows need more vertical space for details and events.
- **Team planning boards** Resource timelines that show people, roles, and avatars in the left column and need enough row height for readable custom resource labels.
- **Dense scheduling layouts** Month timelines where row height should be reduced to fit more resources on screen without changing the event data.
- **Custom timeline spacing** Interfaces where default row or track spacing does not match the product layout and needs to be adjusted with scoped CSS.
- **Resource-heavy schedules** Planning screens with many rows where controlling row height and gutter spacing helps keep the timeline easier to scan.
