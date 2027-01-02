To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/calendar/gregorian-jalali-hijri#).

## Demo description

The date picker supports multiple calendar systems. You can control it with the `calendarSystem` setting, and it supports the following options:

- **Gregorian** - it is included by default
- **Jalali** - it is the default system of the Persian calendar and is included within the Farsi language pack
- **Hijri** - it is set with `calendarSystem: hijriCalendar`, usually together with the Arabic locale, which uses the Gregorian calendar by default

- **Interested in localization?** [Explore this example →](https://demo.mobiscroll.com/react/calendar/localization#)

## Related demos

- [Explore this example →](https://demo.mobiscroll.com/react/calendar/localization#)

## Implementation instructions

- Create three pickers with `controls: ['calendar']` and `display: 'inline'`. They differ only in `calendarSystem` and `locale`.
- **Gregorian:** the default. The first picker needs no `calendarSystem`, and English is the default language.
- **Jalali:** set `calendarSystem: jalaliCalendar` and `locale: localeFa`. The Farsi locale already contains the Jalali calendar, so `locale: localeFa` alone shows it too.
- **Hijri:** set `calendarSystem: hijriCalendar` and `locale: localeAr`. The Arabic locale alone stays with the Gregorian calendar, so here `calendarSystem` is needed.
- Import `jalaliCalendar`, `hijriCalendar`, `localeFa`, and `localeAr` from `@mobiscroll/react`, and pass them as the `calendarSystem` and `locale` props.
- The `calendarSystem` supplies the rules of the dates. The `locale` supplies the names of the months and the days, the texts, the first day of the week, the date format, and the right-to-left layout.
- The value of the picker doesn't depend on the calendar system. By default it is a native `Date` object in all three pickers.
- **Also possible, not in this demo: one picker that switches between the systems.** Keep the two options in state and change them together. For Gregorian, set `calendarSystem` to `undefined` and `locale` to `localeEn`.

## What this demo shows

- Three inline date pickers below each other, each one with a different calendar system.
- **Gregorian calendar** The first picker is in English, with a left-to-right layout.
- **Jalali calendar** The second picker is in Farsi, with a right-to-left layout.
- **Hijri calendar** The third picker is in Arabic, with a right-to-left layout.
- **Current date** Each picker highlights the current date in its own calendar system, so the day, the month, and the year differ between them.
- **Header navigation** Clicking the month and year label opens the month and year picker, and the previous and next arrow buttons navigate between months. In the Gregorian picker the label is on the left and the arrows are on the right. In the other two it is the other way around.
- **Month view** A fixed weekday header displays abbreviated day names, with dates arranged in a grid below. The week starts on Sunday in the Gregorian and the Hijri picker, and on Saturday in the Jalali picker.
- **Month navigation** Dragging the calendar left or right moves between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. Selecting a day highlights its number with a blue background. The current date remains blue when another date is selected.
- **Adjacent months** Dates from the previous and next months use a muted style. Selecting one navigates to the corresponding month.

## Best for

- **Regional user experiences** Products that need to present dates in the calendar system users already rely on, such as Gregorian for international audiences, Jalali for Persian-speaking users, or Hijri for Arabic-speaking users.
