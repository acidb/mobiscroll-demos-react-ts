To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/popup/range-picker-popup-presets#).

## Demo description

Build complex pickers to show within popups to make things easy for your users. A great example is date-range selection with presets.
If you've ever used Google Analytics, you have probably seen the date range selector for filtering the data,
which is very similar to what you can see in this example. Select custom start and end dates along with presets is helpful for easy access
to predefined ranges that people are usually interested in.

- **Would like to explore more date & time picker functionality?** [Check out the range examples we have for you →](https://demo.mobiscroll.com/react/range/#)

## Related demos

- [Check out the range examples we have for you →](https://demo.mobiscroll.com/react/range/#)

## Implementation instructions

- Build a custom popup: a popup component whose content is a select with the presets, a Start and an End input, an `Apply` and a `Cancel` button, and an inline datepicker.
- The datepicker has `controls: ['calendar']`, `select: 'range'`, `display: 'inline'`, and `showRangeLabels: false`. With `pages: 'auto'`, the number of months follows the width of the calendar, which is one month in this popup.
- The popup's `responsive` option defines two layouts. `xsmall` is for narrow screens: `display: 'bottom'`, `touchUi: true`, and the `buttons` of the popup, a custom one (`{ text: 'Apply', handler }`) and the predefined `'cancel'`.
- The second layout, `custom`, has `breakpoint: 559`, so it is used on screens from 559px: `display: 'anchored'`, `anchorAlign: 'start'`, `touchUi: false`, `scrollLock: false`, `showArrow: false`, `maxWidth: 920`, and `buttons: []`, because the `Apply` and `Cancel` buttons in the content are used there. Hide those two with CSS below the same width.
- Anchor the popup to the main input: `anchor` in the `custom` layout is its element, which the demo finds by its class, `document.querySelector('.date-filter-input')`.
- Keep `isOpen` of the popup in state. The `onClick` of the main input sets it to `true`. `Apply`, `Cancel`, and the `onClose` of the popup set it back to `false`.
- The select gets the presets as `data`, an array of `{ value, text }` objects, such as `{ value: 'last-week', text: 'Last week' }`. Keep its `value` in state too, `'custom'` at the start.
- Keep the selected range in state, and pass it to the datepicker as `value`. In the `onChange` of the select, compute the `[start, end]` pair of the preset from `event.value`, and set this state.
- In the `onChange` of the datepicker, save `ev.value`, set the select back to `'custom'`, and enable the Start and End inputs. It runs when the user selects or types a date, not when a preset sets the value.
- Any preset other than `'custom'` disables the Start and End inputs (they only display the computed range): pass their `disabled` prop from state.
- Bind the inputs to the datepicker with `startInput` and `endInput`, which enables typing a date instead of only picking it from the calendar. Keep each `Input` in state, with the state setter as its `ref`: `const [start, startRef] = useState(null)`, `<Input ref={startRef} />`, and `startInput={start}`.
- The select also has a `responsive` option: `touchUi: true` for `xsmall`, and `touchUi: false` for `small`.
- The demo also sets `showOnClick: false` and `showOnFocus: false` on the datepicker. An inline datepicker opens no popup of its own from the Start and End inputs, with or without these two, and the surrounding custom popup controls visibility.
- The values of the presets are `custom`, `today`, `yesterday`, `last-week`, `last-month`, `last-7-days`, and `last-30-days`. Choosing `custom` changes no date, it only enables the Start and End inputs again.
- The presets are computed from today: Today and Yesterday have the same day as the start and the end. Last week is from Monday to Sunday of the previous week, and Last month from its first to its last day. Last 7 days and Last 30 days start 6 and 29 days before today and end today.
- `returnFormat: 'iso8601'` on the datepicker makes the range value returned as ISO 8601 date strings. Write your own dates in the same format and with a time, such as `'2027-03-10T00:00'`: the initial range, and the start and the end of every preset. `new Date()` reads such a string in local time, but a string with only a date as midnight in UTC, which can be the day before.
- `Apply` writes the range into the main input as text: `formatDate('MM/DD/YYYY', new Date(start))`, a dash, and the end in the same way. When only the start is selected, the end is `null`, so use the start for both. The whole value is `null` when the user empties both inputs, so check it first. `'MM/DD/YYYY'` is the default date format; with another `locale`, use the `dateFormat` of that locale.
- The main input has a text from the start too: write the initial range into it in the same way, once, in `useEffect`.

## What this demo shows

- Shows a clickable input which opens a custom range picker with preset options. At the start, the input shows the seven days from today.
- **Popup behavior** The range picker opens below the input and closes when the user clicks outside it. On narrow screens it opens at the bottom of the screen.
- **Month view** The popup contains an inline date picker for selecting start and end dates. A fixed weekday header displays abbreviated day names from Sunday through Saturday, with the dates arranged in a grid below.
- **Header navigation** Clicking the month and year label in the upper-left corner opens the month and year picker. The previous and next arrow buttons on the right move between months.
- **Swipe navigation** Dragging the calendar left or right moves between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. The first selected day becomes the range start, and the second becomes the range end. Both are highlighted in blue, with a light blue band between them. The number of the current date is blue.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.
- **Presets** The **Date range** dropdown beside the inline calendar (above it on narrow screens) provides **Custom**, **Today**, **Yesterday**, **Last week**, **Last month**, **Last 7 days**, and **Last 30 days** options. **Custom** is selected by default and allows free start and end date selection from the calendar. Selecting a day in the calendar sets the dropdown back to **Custom**.
- **Start and end inputs** The **Start** and **End** inputs below the preset dropdown show the selected dates and support manual date entry. They are enabled only when **Custom** is selected.
- **Actions** The `Apply` button puts the selected date range into the input and closes the popup, while the `Cancel` button closes the popup without changing the input.
- **Input value** After the user confirms the selection with `Apply`, the input displays the date range in month, day, and year format, such as `12/15/2026 - 12/20/2026`.

## Best for

- **Analytics and reporting** Filter dashboards and reports by common periods such as today, last week, or last month, while retaining a custom range option.
- **Transaction history** Review orders, payments, or account activity across frequently used date ranges.
- **Logs and audit records** Narrow time-based records to recent periods or a manually entered start and end date.
- **Operational dashboards** Switch quickly between standard monitoring windows such as the last 7 or 30 days.
- **Search and data tables** Add compact date filtering where users need both preset ranges and precise custom selection.
