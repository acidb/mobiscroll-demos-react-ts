To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/rtl-right-to-left#).

## Demo description

RTL support is built in and can be explicitly controlled through the `rtl` option. If not set, it is inherited from the `locale` settings.

- **Explore the different locales** [Check out this example →](https://demo.mobiscroll.com/react/range/localization#)

## Related demos

- [Check out this example →](https://demo.mobiscroll.com/react/range/localization#)

## Implementation instructions

- Use a datepicker with `controls: ['calendar']`, `select: 'range'`, and `display: 'inline'`.
- Set `rtl: true` to mirror the whole calendar: the header, the weekday names, the day grid, and the navigation arrows, and the fields for the start and the end. Without it, the layout is left-to-right.
- `rtl` sets only the direction of the layout. It doesn't translate the day and month names.
- For a right-to-left language, set its `locale` (such as `localeAr`, `localeHe`, or `localeFa`) instead. It translates the texts and brings the right-to-left layout with it, so `rtl` isn't needed. When `rtl` is not set, it is inherited from the `locale`.
- **Also possible, not in this demo: changing the direction later.** Keep `rtl` in state and pass it as a prop. The picker follows the state.

## What this demo shows

- An inline date range picker with a right-to-left layout, for selecting a start and an end date from a monthly calendar.
- **RTL layout** The header, the weekday names, and the days are mirrored. The texts stay English, because the demo sets no `locale`.
- **Inline date range picker** The date range picker is directly in the page without an input, by using inline display mode.
- **Start and end fields** Clickable `Start` and `End` fields appear above the calendar header, with `Start` on the right. The active field has a white background, while the inactive field has a gray background. A clear button appears in the active field when it has a value.
- **Header navigation** Clicking the month and year label in the upper-right corner opens the month and year picker. The previous and next arrow buttons on the left navigate between months.
- **Month view** A fixed weekday header displays abbreviated day names from Sunday through Saturday, from right to left, with dates arranged in a grid below.
- **Month navigation** Dragging the calendar left or right moves between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. The first selected day becomes the range start, and the second becomes the range end. Both are highlighted in blue, with a light blue band between them. The number of the current date is blue.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.

## Best for

- **RTL interfaces** Building date range picker calendars for products used in right-to-left languages such as Arabic, Hebrew, or Farsi.
- **Multilingual applications** Supporting users who need the same date range picker workflow in both LTR and RTL rendering modes.
