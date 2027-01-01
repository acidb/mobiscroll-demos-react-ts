To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/gregorian-jalali-hijri#).

## Demo description

The timeline supports multiple calendar systems. You can control it with the `calendarSystem` setting, and it supports the following options:

- **Gregorian** - it is included by default
- **Jalali** - it is the default system of the Persian calendar and is included within the Farsi language pack
- **Hijri** - it is set with `calendarSystem: hijriCalendar`, usually together with the Arabic locale, which uses the Gregorian calendar by default

- **Interested in localization?** [Explore this example &#8594;](https://demo.mobiscroll.com/react/timeline/localization#)

## Related demos

- [Explore this example &#8594;](https://demo.mobiscroll.com/react/timeline/localization#)

## Implementation instructions

- Use `view: { timeline: { type: 'day' } }`. All three calendars have the same view. They differ only in `calendarSystem` and `locale`.
- Define 6 named resources with the ids 1 to 6: Ryan (yellow `#fdf500`), Kate (orange `#ff4600`), John (red `#ff0101`), Mark (green `#239a21`), Sharon (purple `#8f1ed6`), Ashley (blue `#01adff`). Pass them to the `resources` option of all three calendars.
- **Gregorian:** the default. The first calendar needs no `calendarSystem`, and English is the default language.
- **Jalali:** set `calendarSystem: jalaliCalendar` and `locale: localeFa`. The Farsi locale already contains the Jalali calendar, so `locale: localeFa` alone shows it too.
- **Hijri:** set `calendarSystem: hijriCalendar` and `locale: localeAr`. The Arabic locale alone stays with the Gregorian calendar, so here `calendarSystem` is needed.
- Import `jalaliCalendar`, `hijriCalendar`, `localeFa`, and `localeAr` from `@mobiscroll/react`, and pass them as the `calendarSystem` and `locale` props.
- The `calendarSystem` supplies the rules of the dates. The `locale` supplies the names of the months and the days, the texts, the first day of the week, the date and time formats, and the right-to-left layout.
- The events are the same array for all three calendars. Their `start` and `end` are normal dates and don't depend on the calendar system: each calendar shows them in its own one.
- Load the events once, from `https://node.mobiscroll.com/trial/timeline-events/` as JSON. The answer is an array of events, which can be passed on as it is. The `resource` of an event is the id of its resource.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the same state to the `data` option of all three calendars.
- Put the three calendars below each other, each one over the full width.
- For each calendar, an element with the class `mbsc-form-group` holds the title and the calendar. The title is an element with the class `mbsc-form-group-title`: `Gregorian calendar`, `Jalali calendar`, and `Hijri calendar`.
- Wrap everything in a `Page` component: the theme styles the form group classes only inside of it.
- The demo sets no height, so each calendar is as high as its six rows. When the element around a calendar has a height, the calendar fills it and scrolls inside it.

## What this demo shows

- Three daily timelines below each other, each one with a different calendar system.
- **Same events** All three calendars show the same events, on the dates of their own calendar system. The titles of the events stay English. Each calendar is navigated on its own.
- **Gregorian calendar** The first calendar is in English, with a left-to-right layout and 12-hour times.
- **Jalali calendar** The second calendar is in Farsi, with a right-to-left layout and 24-hour times.
- **Hijri calendar** The third calendar is in Arabic, with a right-to-left layout and 12-hour times.
- **Current date** Each calendar highlights the current date in its own calendar system, so the day, the month, and the year differ between them.
- **Header navigation** The month and year label opens date navigation. The previous and next arrows move between days, and the button between them jumps back to the current date. In the Gregorian calendar the label is on the left and the buttons are on the right. In the other two it is the other way around.
- **Day view** The strip below the header shows one day, highlighted when it is the current date. The timeline displays 24 hourly columns, in the time format of the language, and opens at the current time.
- **Resources** Six people are shown as separate timeline rows. Their names are on the left in the Gregorian calendar, and on the right in the other two, where the time runs from right to left.
- **Current time** A vertical blue line with a time label marks the current time.
- **Event cards** Events are shown as colored cards with a colored stripe on the side, a bold title, and the exact start and end time displayed below the title.
- **Date positioning** Events are positioned by their assigned resource and exact date and time range.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline scrolls horizontally for navigating through time. It scrolls vertically too when the resources need more height than there is.

## Best for

- **Regional user experiences** Products that need to present dates in the calendar system users already rely on, such as Gregorian for international audiences, Jalali for Persian-speaking users, or Hijri for Arabic-speaking users.
- **Localized scheduling flows** Booking, planning, and event management interfaces where users need to browse days, review events, and select dates in a familiar calendar system.
