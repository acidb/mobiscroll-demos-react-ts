To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/customizing-header#).

## Demo description

You can customize how the header of the event calendar looks and how the components are arranged. Besides that you can also add custom functionality, like a segmented control that lets people switch between calendar and scheduler.

Use the `renderHeader` option for passing a custom header layout. There are predefined components - shorthands if you will - that can be used to assemble the header:

- **Navigation component** - `<CalendarNav />`. Give it a CSS class of your own for custom overrides, for example `.my-header-nav`.
- **Today button** - `<CalendarToday />`. Give it a CSS class of your own for custom overrides, for example `.my-header-today`.
- **Previous month button** - `<CalendarPrev />`. Give it a CSS class of your own for custom overrides, for example `.my-header-prev`.
- **Next month button** - `<CalendarNext />`. Give it a CSS class of your own for custom overrides, for example `.my-header-next`.

This example uses its own buttons in their place, so that they can move by a month or by a week.

For changing the order the controls are laid out, you only need to set up the `renderHeader`. This example sets a consistent order and layout across all themes and shows a custom control at the far right end.

**Overriding the order for specific themes**

For a custom order on a theme to theme basis, you will need to use a little CSS. [Flex layout](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) makes reordering easy. It's just a matter of setting the order in CSS. For material use the `.mbsc-material`, for windows the `.mbsc-windows` prefix and for iOS it is `.mbsc-ios` class. Eg.:

```
.mbsc-material .my-header-prev { order: 1; }
.mbsc-material .my-header-next { order: 2; }
.mbsc-material .my-header-nav { order: 3; }
.mbsc-material .my-header-today { order: 4; }
```

- **Want to add a filter to the header?** [Check out the next example &#8594;](https://demo.mobiscroll.com/react/eventcalendar/resource-filtering-in-header#)

## Related demos

- [Check out the next example &#8594;](https://demo.mobiscroll.com/react/eventcalendar/resource-filtering-in-header#)

## Implementation instructions

- Use two views, and start with the calendar: `view: { calendar: { labels: true } }`, and `view: { scheduler: { type: 'week' } }` for the schedule.
- Replace the default header with your own. It has three sections: the month and year label, a centered `div` with the class `md-custom-header-controls` for the two arrow buttons with the `Today` button between them, and the segmented control. Its first item has the value `calendar` and the icon `calendar`, the second one the value `schedule` and the icon `material-list`.
- Build the header in `renderHeader`: a `CalendarNav` with `className="md-custom-header-nav"`, the centered `div` with a flat `Button` (`icon="material-arrow-back"`), a `CalendarToday`, and a flat `Button` (`icon="material-arrow-forward"`), then a `div` with the class `md-custom-header-view` around a `SegmentedGroup` of two `Segmented` items, each with a `value` and an `icon`. Give both arrow buttons `className="md-custom-header-button"`.
- Keep the selected value and the view in state. Pass the value as the `value` of the `SegmentedGroup`, and set both in its change event from `event.target.value`.
- The arrow buttons are the demo's own: they compute a new date from the current one, and the calendar moves there. In the calendar view, the new date is the first day of the previous or next month (`d` is the current date): `new Date(d.getFullYear(), d.getMonth() - 1, 1)`, and with `+ 1` for the next one. In the scheduler view, it is the Sunday of the previous or next week: copy the current date with `date = new Date(d)`, and move the copy with `date.setDate(d.getDate() - d.getDay() - 7)`, or with `+ 7` for the next week. The copy keeps the time of the day. This matters, because the scheduler scrolls to the time of the date it gets: with a date at midnight, it would jump to 12 AM at every click. Keep the current date up to date also when the user moves the calendar in another way, for example with the `Today` button, otherwise the arrows continue from an old date.
- Keep the current date in state, starting with `new Date()`. Pass it to `selectedDate`, set it from `args.date` in `onSelectedDateChange`, and set the new date in the `onClick` of the arrow buttons.
- Give the calendar the class `md-custom-header` with the `cssClass` option. The CSS of the switch uses it.
- The CSS of the three sections: `.md-custom-header-nav, .md-custom-header-view { width: 180px; }` for the left and the right one, and `.md-custom-header-controls { display: flex; flex: 1 0 auto; justify-content: center; align-items: center; }` for the `div` in the center, which has this class.
- The CSS of the arrow buttons and of the switch: `.md-custom-header-button.mbsc-button { font-size: 20px; height: auto; padding: 0; margin: 0; }`, `.md-custom-header .mbsc-segmented { width: 110px; float: right; margin-top: 0; margin-bottom: 0; }`, and `.md-custom-header .mbsc-segmented .mbsc-segmented-button { font-size: 20px; height: 32px; padding: 0; }`. The Material and Windows themes need `.md-custom-header .mbsc-material.mbsc-segmented, .md-custom-header .mbsc-windows.mbsc-segmented { padding: 0; }` as well. Without the CSS, the header is higher, and its three sections stand next to each other on the left.
- The demo loads its events once, as JSON, from `https://node.mobiscroll.com/trial/events/?vers=5`. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- The calendar fills the height that it gets. The height decides how many labels fit into a day cell before the `X more` label appears. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page.

## What this demo shows

- A desktop month-view event calendar is shown with a custom header and a view switcher that toggles between calendar and scheduler layouts.
- **Header** The left side shows the currently displayed month and year; clicking it opens date navigation. The center contains previous and next navigation arrows with a `Today` button between them for jumping back to the current date. The arrows move by a month in the calendar view and by a week in the scheduler view. The right side contains a segmented control with a calendar icon selected by default and a list icon for switching views.
- **Event labels** Days with events display labels directly inside the month cells. Labels use different styles and colors to distinguish all-day, multi-day, and timed events.
- **Overflow handling** The number of visible event labels depends on the available vertical space in the day cell. When there are more, an `X more` label appears, where `X` is the number of hidden events. Clicking it opens a popover that lists all events of that day, also those that are visible in the cell.
- **Label interaction** Hovering over an event label highlights it, and clicking it selects it. This is true in both views, the event calendar month view and the scheduler week view.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Month navigation** The month can also be changed by clicking and dragging the calendar left or right.
- **Scheduler view** Selecting the list option from the segmented control switches the layout to a weekly scheduler view.
- **Scheduler layout** The weekly scheduler shows the days of the week at the top, an all-day section for all-day events, and a 24-hour time grid for timed events.
- **Current time** In the scheduler view, the current time is marked with a line in the time grid.
- **Scrolling** When the height is limited, the time grid can be scrolled vertically with the mouse wheel while the header stays in place.

## Best for

- **Calendar and schedule switching** Interfaces where users need to move between a month overview and a more detailed weekly schedule from the same header control.
- **Desktop planning tools** Scheduling and planning screens designed for desktop use, where a full month grid and richer header controls fit naturally.
- **Operational scheduling** Team, booking, or internal planning tools where users switch between high-level monthly planning and time-precise weekly scheduling.
