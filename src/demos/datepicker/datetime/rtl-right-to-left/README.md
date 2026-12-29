To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/datetime/rtl-right-to-left#).

## Demo description

RTL support is built in and can be explicitly controlled through the `rtl` option. If not set, it is inherited from the `locale` settings.

- **Explore the different locales** [Check out this example →](https://demo.mobiscroll.com/react/datetime/localization#)

## Related demos

- [Check out this example →](https://demo.mobiscroll.com/react/datetime/localization#)

## Implementation instructions

- Use a datepicker with `controls: ['datetime']` and `display: 'inline'`. `['datetime']` puts the date on one wheel, next to the time wheels.
- Set `rtl: true` to mirror the layout of the wheels: the date, the hour, the minute, and AM/PM follow each other from right to left. Without it, they go from left to right.
- `rtl` sets only the direction of the layout. It doesn't translate the day and month names.
- For a right-to-left language, set its `locale` (such as `localeAr`, `localeHe`, or `localeFa`) instead. It translates the texts and brings the right-to-left layout with it, so `rtl` isn't needed. When `rtl` is not set, it is inherited from the `locale`.
- **Also possible, not in this demo: changing the direction later.** Keep `rtl` in state and pass it as a prop. The picker follows the state.

## What this demo shows

- A wheel-style inline date and time picker with a right-to-left layout.
- **RTL layout** The order of the wheels is mirrored, so they start on the right. The texts stay English, because the demo sets no `locale`.
- **Inline date picker** The picker is directly in the page without an input, by using inline display mode.
- **Date and time selection** Separate scrollable wheels let users select the date, the hour, the minute, and AM/PM, from right to left. The current date is labeled `Today`, and the other dates show an abbreviated weekday, month, and day. The selected values appear in a central selection area, with the neighboring values above and below them.
- **Scrolling behavior** Users can scroll vertically through neighboring values to move between dates, including dates in other months or years.

## Best for

- **RTL interfaces** Building wheel-style date pickers for products used in right-to-left languages such as Arabic, Hebrew, or Farsi.
- **Multilingual applications** Supporting users who need the same date picker workflow in both LTR and RTL rendering modes.
