To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/gregorian-jalali-hijri#).

## Demo description

The event calendar supports multiple calendar systems. You can control it with the `calendarSystem` setting, and it supports the following options:

- **Gregorian** - it is included by default
- **Jalali** - it is the default system of the Persian calendar and is included within the Farsi language pack
- **Hijri** - it is set with `calendarSystem: hijriCalendar`, usually together with the Arabic locale, which uses the Gregorian calendar by default

- **Interested in localization?** [Explore this example &#8594;](https://demo.mobiscroll.com/react/eventcalendar/localization#)

## Related demos

- [Explore this example &#8594;](https://demo.mobiscroll.com/react/eventcalendar/localization#)

## Implementation instructions

- Use the month view with event labels, `view: { calendar: { labels: true } }`. It is the default view, so the option can also be left out. All three calendars have the same view. They differ only in `calendarSystem` and `locale`.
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
- The demo sets no height, so the weeks keep their minimum height. When the element around a calendar has a height, the calendar fills it, and shows as many labels as fit.

## What this demo shows

- Three month calendars with event labels side by side, each one with a different calendar system. On narrow screens they stand below each other.
- **Same events** All three calendars show the same events, on the dates of their own calendar system. The titles of the events stay English. Each calendar is navigated on its own.
- **Gregorian calendar** The first calendar is in English, with a left-to-right layout and 12-hour times.
- **Jalali calendar** The second calendar is in Farsi, with a right-to-left layout and 24-hour times.
- **Hijri calendar** The third calendar is in Arabic, with a right-to-left layout and 12-hour times.
- **Current date** Each calendar highlights the current date in its own calendar system, so the day, the month, and the year differ between them.
- **Header navigation** The month and year label opens date navigation. The previous and next arrows move between months, and the button between them jumps back to the current date. In the Gregorian calendar the label is on the left and the buttons are on the right. In the other two it is the other way around.
- **Month view** Each calendar shows a month of its own calendar system, so the three months begin on different days. The week starts on Sunday in the Gregorian and the Hijri calendar, and on Saturday in the Jalali calendar.
- **Event labels** Events use different label styles and colors to distinguish between all-day events, multi-day, and timed events.
- **Overflow handling** The number of visible event labels depends on the available height in each day cell. The demo sets no height, so a day has room for only one to three rows, depending on the theme and the width. Additional events are collapsed behind an `X more` link, in the language of the calendar.
- **Popover** Clicking the `X more` link opens a popover that shows all events of that day, also those that are visible in the cell.
- **Label interaction** Hovering over or clicking an event label highlights it.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Month navigation** The month can be changed either with the header arrows or by clicking and dragging the calendar left or right.

## Best for

- **Regional user experiences** Products that need to present dates in the calendar system users already rely on, such as Gregorian for international audiences, Jalali for Persian-speaking users, or Hijri for Arabic-speaking users.
- **Localized scheduling flows** Booking, planning, and event management interfaces where users need to browse months, review events, and select dates in a familiar calendar system.
