To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/gregorian-jalali-hijri#).

## Demo description

The scheduler supports multiple calendar systems. You can control it with the `calendarSystem` setting, and it supports the following options:

- **Gregorian** - it is included by default
- **Jalali** - it is the default system of the Persian calendar and is included within the Farsi language pack
- **Hijri** - it is set with `calendarSystem: hijriCalendar`, usually together with the Arabic locale, which uses the Gregorian calendar by default

- **Interested in localization?** [Explore this example &#8594;](https://demo.mobiscroll.com/react/scheduler/localization#)

## Related demos

- [Explore this example &#8594;](https://demo.mobiscroll.com/react/scheduler/localization#)

## Implementation instructions

- Use `view: { scheduler: { type: 'day' } }`. All three calendars have the same view. They differ only in `calendarSystem` and `locale`.
- **Gregorian:** the default. The first calendar needs no `calendarSystem`, and English is the default language.
- **Jalali:** set `calendarSystem: jalaliCalendar` and `locale: localeFa`. The Farsi locale already contains the Jalali calendar, so `locale: localeFa` alone shows it too.
- **Hijri:** set `calendarSystem: hijriCalendar` and `locale: localeAr`. The Arabic locale alone stays with the Gregorian calendar, so here `calendarSystem` is needed.
- Import `jalaliCalendar`, `hijriCalendar`, `localeFa`, and `localeAr` from `@mobiscroll/react`, and pass them as the `calendarSystem` and `locale` props.
- The `calendarSystem` supplies the rules of the dates. The `locale` supplies the names of the months and the days, the texts, the first day of the week, the date and time formats, and the right-to-left layout.
- The events are the same array for all three calendars. Their `start` and `end` are normal dates and don't depend on the calendar system: each calendar shows them in its own one.
- Load the events once, from `https://node.mobiscroll.com/trial/events/?vers=5` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the same state to the `data` option of all three calendars.
- Put the three calendars into a grid: an element with the class `mbsc-grid`, in it one with `mbsc-row`, and in that three columns with the classes `mbsc-col-sm-12 mbsc-col-md-4`. They stand side by side from a width of 768px, and below each other on narrower screens.
- In each column, an element with the class `mbsc-form-group` holds the title and the calendar. The title is an element with the class `mbsc-form-group-title`: `Gregorian calendar`, `Jalali calendar`, and `Hijri calendar`.
- Wrap everything in a `Page` component: the theme styles the form group classes only inside of it.
- The demo sets no height, so each calendar is as high as its 24 hours. When the element around a calendar has a height, the calendar fills it and scrolls inside it.

## What this demo shows

- Three daily schedulers side by side, each one with a different calendar system. On narrow screens they stand below each other.
- **Same events** All three calendars show the same events, on the dates of their own calendar system. The titles of the events stay English. Each calendar is navigated on its own.
- **Gregorian calendar** The first calendar is in English, with a left-to-right layout and 12-hour times.
- **Jalali calendar** The second calendar is in Farsi, with a right-to-left layout and 24-hour times.
- **Hijri calendar** The third calendar is in Arabic, with a right-to-left layout and 12-hour times.
- **Current date** Each calendar highlights the current date in its own calendar system, so the day, the month, and the year differ between them.
- **Header navigation** The month and year label opens date navigation. The previous and next arrows move between days, and the button between them jumps back to the current date. In the Gregorian calendar the label is on the left and the buttons are on the right. In the other two it is the other way around.
- **Week strip** The strip below the header shows the days of the week for quick day switching, and the selected day is marked with a blue circle. The week starts on Sunday in the Gregorian and the Hijri calendar, and on Saturday in the Jalali calendar.
- **All-day events** All-day events appear in a dedicated row between the week strip and the time grid.
- **Time grid** Each scheduler shows all 24 hours of the selected day. The demo sets no height, so the page scrolls through the hours, together with the header and the all-day row.
- **Timed events** Timed events are displayed as colored cards with a colored stripe on the side, the event title in bold, and the exact start and end time displayed below the title. The Jalali and the Hijri calendar are mirrored: the hours are on the right.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A blue line across each scheduler indicates the current time.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Regional user experiences** Products that need to present dates in the calendar system users already rely on, such as Gregorian for international audiences, Jalali for Persian-speaking users, or Hijri for Arabic-speaking users.
- **Localized scheduling flows** Booking, planning, and event management interfaces where users need to browse days, review events, and select dates in a familiar calendar system.
