To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/gregorian-jalali-hijri#).

## Demo description

The date picker supports multiple calendar systems. You can control it with the `calendarSystem` setting, and it supports the following options:

- **Gregorian** - it is included by default
- **Jalali** - it is the default system of the Persian calendar and is included within the Farsi language pack
- **Hijri** - it is set with `calendarSystem: hijriCalendar`, usually together with the Arabic locale, which uses the Gregorian calendar by default

- **Interested in localization?** [Explore this example →](https://demo.mobiscroll.com/react/range/localization#)

## Related demos

- [Explore this example →](https://demo.mobiscroll.com/react/range/localization#)

## Implementation instructions

- Create three pickers with `controls: ['calendar']`, `select: 'range'`, and `display: 'inline'`. They differ only in `calendarSystem` and `locale`.
- The fields for the start and the end above the calendar are there by default (`showRangeLabels`).
- The value of a range is an array with the start and the end, `[start, end]`.
- **Gregorian:** the default. The first picker needs no `calendarSystem`, and English is the default language.
- **Jalali:** set `calendarSystem: jalaliCalendar` and `locale: localeFa`. The Farsi locale already contains the Jalali calendar, so `locale: localeFa` alone shows it too.
- **Hijri:** set `calendarSystem: hijriCalendar` and `locale: localeAr`. The Arabic locale alone stays with the Gregorian calendar, so here `calendarSystem` is needed.
- Import `jalaliCalendar`, `hijriCalendar`, `localeFa`, and `localeAr` from `@mobiscroll/react`, and pass them as the `calendarSystem` and `locale` props.
- The `calendarSystem` supplies the rules of the dates. The `locale` supplies the names of the months and the days, the texts, the first day of the week, the date format, and the right-to-left layout.
- The value of the picker doesn't depend on the calendar system. By default the start and the end are native `Date` objects in all three pickers.
- **Also possible, not in this demo: one picker that switches between the systems.** Keep the two options in state and change them together. For Gregorian, set `calendarSystem` to `undefined` and `locale` to `localeEn`.

## What this demo shows

- Three inline date range pickers below each other, each one with a different calendar system.
- **Gregorian calendar** The first picker is in English, with a left-to-right layout.
- **Jalali calendar** The second picker is in Farsi, with a right-to-left layout.
- **Hijri calendar** The third picker is in Arabic, with a right-to-left layout.
- **Current date** Each picker highlights the current date in its own calendar system, so the day, the month, and the year differ between them.
- **Inline date range picker** The date range picker is directly in the page without an input, by using inline display mode.
- **Start and end fields** Clickable fields for the start and the end appear above the calendar header. The active field has a white background, while the inactive field has a gray background. A clear button appears in the active field when it has a value. Their labels are in the language of the picker.
- **Header navigation** Clicking the month and year label opens the month and year picker, and the previous and next arrow buttons navigate between months. In the Gregorian picker the label is on the left and the arrows are on the right. In the other two it is the other way around.
- **Month view** A fixed weekday header displays abbreviated day names, with dates arranged in a grid below. The week starts on Sunday in the Gregorian and the Hijri picker, and on Saturday in the Jalali picker.
- **Month navigation** Dragging the calendar left or right moves between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. The first selected day becomes the range start, and the second becomes the range end. Both are highlighted in blue, with a light blue band between them. The number of the current date is blue.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.

## Best for

- **Regional user experiences** Products that need to present dates in the calendar system users already rely on, such as Gregorian for international audiences, Jalali for Persian-speaking users, or Hijri for Arabic-speaking users.
