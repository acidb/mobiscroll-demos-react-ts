To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/agenda/customizing-calendar-header#).

## Demo description

You can customize how the header of the agenda looks and how the components are arranged. Besides that you can also add custom functionality, like a segmented control that lets people switch between agenda and calendar.

Use the `renderHeader` option for passing a custom header layout. There are predefined components - shorthands if you will - that can be used to assemble the header:

- **Navigation component** - `<CalendarNav />`. Give it a CSS class of your own for custom overrides, for example `.my-header-nav`.
- **Today button** - `<CalendarToday />`. Give it a CSS class of your own for custom overrides, for example `.my-header-today`.
- **Previous month button** - `<CalendarPrev />`. Give it a CSS class of your own for custom overrides, for example `.my-header-prev`.
- **Next month button** - `<CalendarNext />`. Give it a CSS class of your own for custom overrides, for example `.my-header-next`.

This example uses its own buttons in their place, so that they can move by a month.

For changing the order the controls are laid out, you only need to set up the `renderHeader`. This example sets a consistent order and layout across all themes and shows a custom control at the far right end.

**Overriding the order for specific themes**

For a custom order on a theme to theme basis, you will need to use a little CSS. [Flex layout](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) makes reordering easy. It's just a matter of setting the order in CSS. For material use the `.mbsc-material`, for windows the `.mbsc-windows` prefix and for iOS it is `.mbsc-ios` class. Eg.:

```css
.mbsc-material .my-header-prev { order: 1; }
.mbsc-material .my-header-next { order: 2; }
.mbsc-material .my-header-nav { order: 3; }
.mbsc-material .my-header-today { order: 4; }
```

- **Want to add a filter to the header?** [Check out the next example →](https://demo.mobiscroll.com/react/agenda/resource-filtering-in-header#)

## Related demos

- [Check out the next example →](https://demo.mobiscroll.com/react/agenda/resource-filtering-in-header#)

## Implementation instructions

- Use two views, and start with the agenda: `view: { agenda: { type: 'month' } }`, and `view: { calendar: { type: 'month' } }` for the calendar.
- Replace the default header with your own. It has three sections: the month and year label, a centered `div` with the classes `mbsc-flex mbsc-flex-1-0 mbsc-justify-content-center` for the two arrow buttons with the `Today` button between them, and the segmented control. Its first item has the value `agenda` and the icon `material-view-day`, the second one the value `calendar` and the icon `calendar`.
- Build the header in `renderHeader`: a `CalendarNav` with `className="mds-custom-header-nav"`, the centered `div` with a flat `Button` (`icon="material-arrow-back"`), a `CalendarToday`, and a flat `Button` (`icon="material-arrow-forward"`), then a `div` with the class `mds-custom-header-switch` around a `SegmentedGroup` of two `Segmented` items, each with a `value` and an `icon`. Give both arrow buttons `className="mds-custom-header-button"`.
- Keep the selected value and the view in state. Pass the value as the `value` of the `SegmentedGroup`, and set both in its change event from `event.target.value`.
- The arrow buttons are the demo's own: they compute a new date from the current one, and the calendar moves there. The new date is the first day of the previous or next month: `new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)`, and with `+ 1` for the next one. Keep the current date up to date also when the user moves the calendar in another way, for example with the `Today` button, otherwise the arrows continue from an old date.
- Keep the current date in state, starting with `new Date()`. Pass it to `selectedDate`, set it from `args.date` in `onSelectedDateChange`, and set the new date in the `onClick` of the arrow buttons.
- The CSS of the header: `.mds-custom-header-nav { width: 180px; }`, `.mds-custom-header-button.mbsc-button { font-size: 20px; height: auto; padding: 0; margin: 0; }`, `.mds-custom-header-switch .mbsc-segmented { width: 110px; margin-top: 0; margin-bottom: 0; }`, and `.mds-custom-header-switch .mbsc-segmented-button.mbsc-button { font-size: 20px; height: 32px; padding: 0; }`. The Material and Windows themes need `.mds-custom-header-switch .mbsc-segmented.mbsc-material, .mds-custom-header-switch .mbsc-segmented.mbsc-windows { padding: 0; }` as well. Without the CSS, the header is higher, and the arrows and the switch have other sizes.
- The demo loads its events once, as JSON, from `https://node.mobiscroll.com/trial/events/?vers=5`. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page. Without a height, the calendar is as tall as its content, and the page scrolls.

## What this demo shows

- Shows a monthly agenda view with events listed and grouped by date.
- **Header navigation** The month and year label in the top left opens date navigation. The center contains previous and next month navigation arrows with a `Today` button between them for jumping back to the current date. The right side contains a segmented control with a list icon selected by default and a calendar icon for switching views.
- **Agenda list** The area below the header lists events for the selected month. Events in the agenda are grouped by date.
- **Sticky day headers** As the agenda scrolls vertically, each day stays visible with a sticky date header while its events appear underneath.
- **Events** Each event is an agenda card with its color at the left edge: a strip in the iOS and Windows themes, a dot in the Material theme. In the iOS and Material themes, the title stands next to it, and the start and end times are on the right side: stacked in the iOS theme, in one line in the Material theme. In the Windows theme, the times stand before the title. All-day events show the all-day label instead of the times. A timed event over several days shows its start time on the first day, and `End` with the end time on the last day.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.
- **Event calendar view** Selecting the calendar option from the segmented control switches the layout to a monthly calendar view.
- **Event labels** Days with events display labels directly inside the month cells. Labels use different styles and colors to distinguish all-day, multi-day, and timed events.
- **Overflow handling** The number of visible event labels depends on the available vertical space in the day cell. When there are more, an `X more` label appears, where `X` is the number of hidden events. Clicking it opens a popover that lists all events of that day, also those that are visible in the cell.
- **Label interaction** In the calendar view, hovering over an event label highlights it, and clicking it selects it.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Month navigation** In the calendar view, the month can also be changed by clicking and dragging the calendar left or right.

## Best for

- **Calendar and agenda switching** Interfaces where users need to move between a monthly agenda and a month calendar from the same header control.
- **Desktop planning tools** Scheduling and planning screens designed for desktop use, where a full month grid and richer header controls fit naturally.
