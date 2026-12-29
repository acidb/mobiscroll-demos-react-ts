To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/datetime/localization#).

## Demo description

All components are fully localized.
In case of the date picker this covers date and time format, button copy, rtl and more.
You can see how each example shows up by clicking on the small flag icon or checking the examples below.

- **All settings can be manually overridden** See what options the localization impacts →

## Related demos

- See what options the localization impacts →

## Implementation instructions

- Use a datepicker with `controls: ['date']` and `display: 'inline'`.
- `controls: ['date']` shows the date on wheels, not in the month grid of the `calendar` control.
- Import the locale object from `@mobiscroll/react` and pass it as the `locale` prop. The demo uses Spanish, `localeEs`.
- The other languages follow the same naming, such as `localeDe` for German, `localeFr` for French, or `localeAr` for Arabic. Without a `locale`, the picker is in English.
- The `locale` sets the month and day names, the first day of the week, the texts of the buttons and labels, and the date and time formats together. Right-to-left languages, such as Arabic and Hebrew, also bring their right-to-left layout.
- The `locale` doesn't change the calendar system, except for Farsi: `localeFa` also brings the Jalali calendar. For the Hijri calendar, set `calendarSystem` too (see the Gregorian/Jalali/Hijri demo).
- **Also possible, not in this demo: changing the language later.** Keep `locale` in state and pass it as a prop. The picker follows the state.

## What this demo shows

- A wheel-style inline date picker in Spanish.
- **Localization behavior** The month names are Spanish, and the wheels are in the order of the Spanish date format: day, month, year.
- **Inline date picker** The picker is directly in the page without an input, by using inline display mode.
- **Date selection** Separate scrollable wheels let users select the day, month, and year. The selected values appear in a central selection area, with the neighboring values above and below them.
- **Scrolling behavior** Users can scroll vertically through neighboring values to move between dates, including dates in other months or years.

## Best for

- **Multi-language date picker UIs** Apps that need the same date picker experience in multiple languages and regional formats.
- **Region-specific experiences** Products that need localized date formats, time formats, and translated interface copy without rebuilding the date picker UI.
