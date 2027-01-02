To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/datetime/gregorian-jalali-hijri#).

## Demo description

The date picker supports multiple calendar systems. You can control it with the `calendarSystem` setting, and it supports the following options:

- **Gregorian** - it is included by default
- **Jalali** - it is the default system of the Persian calendar and is included within the Farsi language pack
- **Hijri** - it is set with `calendarSystem: hijriCalendar`, usually together with the Arabic locale, which uses the Gregorian calendar by default

- **Interested in localization?** [Explore this example →](https://demo.mobiscroll.com/react/datetime/localization#)

## Related demos

- [Explore this example →](https://demo.mobiscroll.com/react/datetime/localization#)

## Implementation instructions

- Create three pickers with `controls: ['date']` and `display: 'inline'`. They differ only in `calendarSystem` and `locale`.
- `controls: ['date']` shows the date on wheels, not in the month grid of the `calendar` control.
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
- **Current date** Each picker starts on the current date, in its own calendar system, so the day, the month, and the year differ between them.
- **Inline date picker** The picker is directly in the page without an input, by using inline display mode.
- **Date selection** Separate scrollable wheels let users select the month, day, and year. The selected values appear in a central selection area, with the neighboring values above and below them.
- **Order of the wheels** The Gregorian picker has the month, the day, and the year from left to right. The Jalali picker has the year, the month, and the day from right to left, and the Hijri picker the day, the month, and the year from right to left.
- **Scrolling behavior** Users can scroll vertically through neighboring values to move between dates, including dates in other months or years.

## Best for

- **Regional user experiences** Products that need to present dates in the calendar system users already rely on, such as Gregorian for international audiences, Jalali for Persian-speaking users, or Hijri for Arabic-speaking users.
