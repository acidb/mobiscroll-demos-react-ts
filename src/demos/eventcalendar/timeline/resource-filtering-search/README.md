To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/resource-filtering-search#).

## Demo description

When dealing with numerous resources, filtering and search are essential tools. Using the [renderResourceHeader](https://mobiscroll.com/docs/react/eventcalendar/timeline#renderer-renderResourceHeader)
function you can customize the resource header and fit a search input and filter button. Having full control over what you render in the resource header, you can implement live search and filtering with a flyout, allowing users to quickly locate specific resources based on selected filters.

To handle cases where no search results are found, use the `renderResourceEmpty`
function to craft a custom placeholder with specific call-to-action buttons eg. clearing all search terms and resetting filters. The placeholder appears when an empty resource array is passed to the calendar.

## Implementation instructions

- Use `view: { timeline: { type: 'week', startDay: 1, endDay: 5, startTime: '05:00', endTime: '22:00', timeCellStep: 60, timeLabelStep: 60, weekNumbers: true } }` for a Mon–Fri hourly view with week numbers in the header.
- Define resources as a two-level tree of job site groups (`eventCreation: false`, with the equipment in `children`) and equipment leaf nodes, each with a custom `status` property (`'on site'` or `'in maintenance'`) and a `color`.
- Keep the filtered resources in state and pass them as `resources`. Write a `filterResources(currentFilters, currentQuery)` function that maps each site to a copy, filters its `children` by status and name match, and removes sites whose children are all filtered out or whose site checkbox is unchecked. The filters are an object with a `true` or `false` for each status and each site `id`.
- Use `renderResourceHeader` to render a search `Input` (`startIcon="material-search"`, `inputStyle="outline"`, `placeholder="Search..."`) and a Filter `Button` (`startIcon="material-filter-list"`, `variant="outline"`) side by side in the resource column header.
- Debounce the search by 300ms with a timer in a ref: on each change of the input, set the query in state, clear the previous timer and schedule a new call to `filterResources` with the current filters and query.
- Use `renderResource` to show the equipment name and, for leaf nodes, a status line with a small colored dot (green for `'on site'`, orange for `'in maintenance'`).
- Use `renderResourceEmpty` to render a no-results placeholder with an image, a descriptive message, and a "Reset Filters" button that calls the reset handler. This appears automatically when `resources` gets an empty array.
- Open the filter `Popup` with `isOpen`, anchored to the DOM element of the Filter button: set its `anchor` in state in the click, from `nativeElement` of a `ref` on the `Button`. On open, copy the current filters into a temporary state so changes can be discarded on cancel.
- Inside the popup, render two groups with a `Checkbox` for each entry: one for operational status (On site, In maintenance) and one with a checkbox per job site. Set `checked` from the temporary state, and toggle the key there in `onChange`.
- On Apply, commit the temporary filters to the active ones, call `filterResources` with the new values, close the popup, and show a `Toast` "Filters applied". On reset, restore all filter keys to `true`, clear the search query, re-run `filterResources`, and show a `Toast` "Filters cleared".
- When the popup and the toast close, in their `onClose`, set their `isOpen` back to `false`: without it Cancel doesn't close the popup, and a second toast doesn't appear.
- The options of the popup: `display: 'anchored'`, `width: 400`, `contentPadding: false`, and `buttons: ['cancel', { text: 'Apply', keyCode: 'enter', handler, cssClass: 'mbsc-popup-button-primary' }]`.
- Also set `showOverlay: false`, `focusOnOpen: false` and `focusOnClose: false` on the popup, so that no layer lies over the page behind it and the focus stays where it is.
- The no-results placeholder shows the picture `https://img.mobiscroll.com/demos/filter-no-result.png`, `100px` wide, and below it the sentences "No resources match your search." and "Adjust your filters or try a different keyword.", all centered.
- Give the calendar a height, for example `height: 100%` on all elements around it: the no-results placeholder fills the area of the rows, and in a calendar that is only as high as its rows, most of it is cut off.
- The two groups of the popup are `mbsc-form-group` elements with the titles "Operational Status" and "Job sites" (`mbsc-form-group-title`).
- Enable `clickToCreate: true`, `dragToCreate: true`, `dragToMove: true`, and `dragToResize: true` for full event management on the filtered timeline.
- **CSS for the calendar**, with a class of your own on it (`cssClass`) in front: `.mbsc-timeline-resource-col { width: 350px }`, so that the search field and the button fit, `.mbsc-timeline-parent { height: 34px }` for the rows of the job sites, and `.mbsc-timeline-row-gutter { height: 6px }`. `.mbsc-timeline-resource-header` gets `height: 100%`, `padding: 8px` and `box-sizing: border-box`, and `.mbsc-timeline-resource-title` `height: 100%` and `box-sizing: border-box`.
- **CSS for the resource header**: the element around the input and the button has the classes `mbsc-flex` and `mbsc-align-items-center` and `height: 100%`, so that both stand in the middle of the header, and the element of the input `mbsc-flex-1-1`, so that it takes the free width. With a class of your own on the element around them in front: `.mbsc-textfield-wrapper { margin: 0 }`, after it `.mbsc-textfield-wrapper.mbsc-ltr { margin-right: 8px }` for the space before the button (`.mbsc-rtl` and `margin-left` in RTL), `.mbsc-textfield { height: 36px; padding: 0 8px 0 38px }`, `.mbsc-textfield-icon { top: 50%; left: 8px; margin-top: -12px; height: 24px; line-height: 24px; font-size: 20px }`, and `.mbsc-button { margin: 0; height: 36px; font-size: 14px }`. They make the input and the button 36px high, so that both fit into the header.
- **CSS for the rows**: the name is `14px` and bold, with `margin-bottom: 7px`. The status is `13px` with `font-weight: normal`. The dot is `10px` wide and high, with `display: inline-block`, `border-radius: 50%` and `margin-right: 5px`.

## What this demo shows

- A desktop resource timeline for scheduling construction equipment, with Monday to Friday working days arranged horizontally and a hierarchical resource tree arranged vertically on the left.
- **Header navigation** The month and year label in the top left opens date navigation, while the previous and next arrows and the Today button on the right make it easy to move between weeks and jump back to the current day.
- **Week numbers** A fixed strip below the header shows the week number for the visible work week, such as "Week 53".
- **Week view** The timeline displays the selected work week from Monday to Friday using the `D DDD MMM YYYY` date format, such as "30 Wed Dec 2026", with the current date highlighted.
- **Time grid** Each day shows working hours from 5 AM to 10 PM with hourly columns.
- **Resources** The left resource column shows expandable and collapsible job site groups, with equipment resources nested under each site: 5 sites with 6 or 7 machines each. All are open at the start.
- **Resource rendering** Custom resource content displays the equipment name with its identifier, such as "Bulldozer - TX1234", and below it the operational status with a colored dot: green for "on site", orange for "in maintenance".
- **Resource search** A search field in the resource header lets users locate equipment by name or a part of it. The list follows while the user types.
- **Filter panel** The Filter button next to the search field opens a popup with checkboxes for the operational status and the job sites, all checked at the start.
- **Multi-select filtering** Users can enable multiple statuses and job sites at the same time.
- **Filter actions** Apply updates the visible resources and shows a toast with "Filters applied", while Cancel closes the popup without applying the temporary filter selections.
- **Filtered results** The timeline updates to show only equipment that matches the active search query and selected filters. A job site without such equipment disappears too.
- **Empty state** When no resources match, the resource area shows an illustration, a guidance message, and a Reset Filters button. It clears the search and all filters, and a toast says "Filters cleared".
- **Current time** A vertical line with a time label marks the current time.
- **Hover behavior** Hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.
- **Event cards** Events appear as colored cards with a left color stripe, job name, and exact start and end time.
- **Event positioning** Events are placed by assigned resource, date, start time, and end time.
- **Event creation** New events can be created on the rows of the equipment by double-clicking or by dragging across a time range, but not on the rows of the job sites.
- **Event interaction** Events highlight on hover and expose drag and resize handles for moving or changing duration. The Delete or Backspace key removes the event that has the focus.
- **Event selection** Clicking an event selects and highlights it.
- **Vertical scrolling** The resource area scrolls vertically so many resources can be shown in the same timeline.
- **Horizontal scrolling** The timeline supports horizontal scrolling for navigating the visible date and time range.

## Best for

- **Construction equipment scheduling** Plan equipment assignments across job sites in a work-week timeline.
- **Fleet management** Search and filter vehicle or equipment resources before assigning scheduled work.
- **Asset planning** Keep many grouped resources visible while scheduling jobs by date, time, and duration.
- **Maintenance coordination** Separate resources by operational status, such as on-site equipment and equipment in maintenance.
- **Field operations** Manage schedules where dispatchers need resource search, job site filtering, and a dense desktop timeline.
- **Large resource lists** Support planning workflows where users need search, multi-select filters, vertical scrolling, and an empty state for no matching resources.
