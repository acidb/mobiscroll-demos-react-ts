To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/calendar/localization#).

## Demo description

All components are fully localized.
In case of the date picker this covers date and time format, button copy, rtl and more.
You can see how each example shows up by clicking on the small flag icon or checking the examples below.

- **All settings can be manually overridden** See what options the localization impacts →

## Related demos

- See what options the localization impacts →

## Implementation instructions

- Use a datepicker with `controls: ['calendar']` and `display: 'inline'`.
- Import the locale object from `@mobiscroll/react` and pass it as the `locale` prop. The demo uses Spanish, `localeEs`.
- The other languages follow the same naming, such as `localeDe` for German, `localeFr` for French, or `localeAr` for Arabic. Without a `locale`, the picker is in English.
- The `locale` sets the month and day names, the first day of the week, the texts of the buttons and labels, and the date and time formats together. Right-to-left languages, such as Arabic and Hebrew, also bring their right-to-left layout.
- The `locale` doesn't change the calendar system, except for Farsi: `localeFa` also brings the Jalali calendar. For the Hijri calendar, set `calendarSystem` too (see the Gregorian/Jalali/Hijri demo).
- **Also possible, not in this demo: changing the language later.** Keep `locale` in state and pass it as a prop. The picker follows the state.

## What this demo shows

- An inline date picker in Spanish, for selecting a single date from a monthly calendar.
- **Localization behavior** The month and day names are Spanish, and the week starts on Monday.
- **Header navigation** Clicking the month and year label in the upper-left corner opens the month and year picker. The previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header displays abbreviated Spanish day names from Monday through Sunday, with dates arranged in a grid below.
- **Month navigation** Dragging the calendar left or right moves between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. Selecting a day highlights its number with a blue background.
- **Current date** The current date is highlighted by default and remains blue when another date is selected.
- **Adjacent months** Dates from the previous and next months use a muted style. Selecting one navigates to the corresponding month.

## Best for

- **Multi-language date picker UIs** Apps that need the same date picker experience in multiple languages and regional formats.
- **Region-specific experiences** Products that need localized date formats, time formats, and translated interface copy without rebuilding the date picker UI.
