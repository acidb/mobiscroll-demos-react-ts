To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/compare-resources-fixed-at-top#).

## Demo description

With the combination of the timeline view along with fixed `resources` and `renderResource` you can create a UI for comparison.

In this example resources are people with tasks. There is a button in the resource template which on click dynamically moves the resource to/from a comparison section, located at the top of the view.
Compare up to 3 resources at a time, but adjust this as you like in your own implementation.

## Implementation instructions

- Use `view: { timeline: { type: 'week', startDay: 1, endDay: 5, startTime: '09:00', endTime: '17:00', resolutionHorizontal: 'hour' } }` for a Mon–Fri working-hours timeline.
- Define 13 resources, each with `id`, `name`, and `color`. The events get the color of their resource. Add tasks with `start`, `end`, `title`, and `resource`, the `id` of their resource.
- Set `fixed: true` on a resource object to pin its row to the top of the timeline so it stays visible while the rest of the list scrolls.
- Use `renderResource` to show the resource name alongside a Compare or Remove button, a `Button` with `variant="outline"`. The function receives the resource object.
- Lay out the name and the button with the classes `mbsc-flex mbsc-align-items-center mbsc-justify-content-between`, so that the name stands on the left and the button on the right.
- Show a "Compare" button (`color`: `success`) for unfixed resources when fewer than 3 are already pinned; show a "Remove" button (`color`: `danger`) for pinned resources; hide the button of the unfixed resources entirely once the 3-resource limit is reached.
- On Compare click, set `fixed: true` on the resource, add it to the fixed list, and rebuild the resources array with fixed resources first followed by the rest in their original order — this drives both the pin behavior and the visual order in the timeline.
- On Remove click, set `fixed: false`, remove the resource from the fixed list, and rebuild the array in the same way.
- Handle the click with `onClick` of the button. Keep the array that is passed as `resources` in state, and set the rebuilt array there.
- Track the number of fixed resources in state too, and show a `Toast` with the `message` "Comparing up to 3 schedules" when the user pins the third resource (the maximum allowed is 3). Open it with `isOpen`, and set that back to `false` in its `onClose`.
- Enable `dragToMove: true` so tasks can be repositioned across resources and days.
- **CSS**: the resource row has `font-size: 12px`. The button in it has `font-size: 10px` and `line-height: 1.5em`: give it a class of its own, and write the rule with the class of the row in front, so that it wins over the theme. `.my-compare .mbsc-timeline-row-gutter { height: 6px }` lowers the empty space at the bottom of each row, which makes the rows 52px high and not 62px.
- Put the class of that last rule on the calendar with `cssClass`.

## What this demo shows

- A desktop timeline view for comparing work assignments across multiple resources in a Monday-to-Friday work week.
- **Header navigation** The month and year label in the top left opens date navigation, while the previous and next arrows and the Today button on the right make it easy to move between weeks and jump back to the current day.
- **Week view** The fixed date strip shows the selected work week from Monday to Friday using the `D DDD MMM YYYY` date format, such as "28 Mon Dec 2026", with the current date highlighted.
- **Time grid** The timeline displays working hours from 9 AM to 5 PM with hourly columns under each day.
- **Resources** The left side lists 13 resources, people from Emma Smith to Peter Jackson, each with a green Compare button next to the resource name.
- **Resource comparison** Clicking Compare pins that resource to the top of the resource list so the remaining resources can scroll below it for comparison.
- **Pinned resources** A pinned resource shows a red Remove button, which unpins it and returns it to its place in the scrolling resource list. Pinned resources stand in the order in which they were chosen.
- **Comparison limit** Up to 3 resources can be pinned at the top of the timeline at the same time. When the third one is pinned, a toast says "Comparing up to 3 schedules", and the Compare buttons of the others disappear until one is removed.
- **Current time** The current time is marked with a vertical line and a time label.
- **Hover behavior** Hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.
- **Event cards** Events are shown as colored cards with a colored stripe, bold event title, and below it the exact start and end time.
- **Resource colors** Events use a consistent color per resource, so tasks belonging to the same resource share the same event color.
- **Event positioning** Events are positioned by resource, date, start time, and end time. The tasks stand on the days from yesterday to the day after tomorrow. Those that fall on a weekend aren't shown.
- **Event overlapping** No tasks overlap at the start. When a task is moved over another one, they stack within the resource row so each event remains visible, with the row height increasing as needed.
- **Event interaction** Events highlight on hover and can be dragged to another time, day or resource. Creating, resizing and deleting events is not turned on.
- **Event selection** Clicking an event selects and highlights it.
- **Vertical scrolling** The resource area scrolls vertically so the timeline can display many resources.
- **Horizontal scrolling** The timeline supports horizontal scrolling for navigating the visible date and time grid.

## Best for

- **Field service scheduling** Assigning jobs to technicians across multiple workdays while keeping selected team members pinned for comparison.
- **Workforce planning** Comparing availability, assignments, and workload across several people or teams in the same timeline.
- **Maintenance management** Scheduling maintenance tasks across resources while reviewing fixed resources against the rest of the list.
- **Work order assignment** Moving tasks to another resource, date, or start time.
- **Resource comparison** Keeping up to 3 important resources fixed at the top while scrolling through the remaining resources.
- **Multi-resource scheduling** Managing many resources and tasks at the same time in a work-week timeline.
