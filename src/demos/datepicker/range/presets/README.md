To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/presets#).

## Demo description

The selected range can be adjusted by the user or you can programmatically set the `start` and `end`.

This is especially useful and effective when using the range for filtering and you'd like to offer predefined ranges like *Yesterday*, *Today*, *Last week* and so on. Setting the values can be done from something as simple as a button click.

## Implementation instructions

- Use a datepicker with `controls: ['calendar']`, `select: 'range'`, `display: 'inline'`, and `showRangeLabels: false`, which leaves out the start and end fields.
- With `select: 'range'`, the picker's value is a `[start, end]` pair of `Date` objects (or `null` to clear it).
- A preset button computes the `[start, end]` pair for the target period and applies it to the picker. In the next items, `now` is the current date, `new Date()`.
- **Today** `[now, now]`.
- **Yesterday** The same date for both, `new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1)`.
- **This Week** From Sunday, `new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay())`, to Saturday, `new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay() + 6)`.
- **Last Month** From the first day, `new Date(now.getFullYear(), now.getMonth() - 1, 1)`, to the last day, `new Date(now.getFullYear(), now.getMonth(), 0)`.
- **Clear** Clearing the selection is done by applying `null` as the value in place of a `[start, end]` pair.
- To apply a preset, set the state (`useState`) that is passed to the picker as `value` in the `onClick` handler of the button. Update the state in `onChange` too, from `ev.value`, so a range picked by hand is kept.
- Show the toast with a `Toast` component. Its `message` and `isOpen` come from state: the button sets the message and opens it, and `onClose` sets `isOpen` back to `false`.
- The picker needs no special option for the presets — they only change its value, not the picker configuration.

## What this demo shows

- Demonstrates five preset actions for programmatically updating an inline date range picker.
- **Presets** Under the title `Filter Results by`, the buttons `Today`, `Yesterday`, `This Week`, and `Last Month` select predefined date ranges, and a `Clear` button removes the selection.
- **Button interaction** Hovering over a preset button highlights it. Clicking the button applies its date range or clears the current selection. A toast confirms it, such as `Today Selected` or `Clear Value`.
- **Inline date range picker** Below the buttons, under the title `Or by a custom range`, the date range picker is embedded directly in the page without an input by using inline display mode. It has no start and end fields.
- **Header navigation** The month and year label in the upper-left corner opens the month and year picker. The previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header shows abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Drag the calendar left or right to move between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. The first selected day becomes the range start, and the second becomes the range end. Both are highlighted in blue, with a light blue band between them. The number of the current date is blue.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.

## Best for

- **Reporting dashboards** Let users filter charts and metrics by familiar periods such as today, this week, or last month.
- **Activity and audit logs** Help users narrow long record lists to common recent date ranges without selecting each boundary manually.
- **Orders and transactions** Provide quick filters for reviewing records from standard daily, weekly, or monthly periods.
- **Repeat filtering workflows** Combine one-click presets with an adjustable date range when users frequently switch between standard and custom periods.
