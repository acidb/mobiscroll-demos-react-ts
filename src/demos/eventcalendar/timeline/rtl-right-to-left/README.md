To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/rtl-right-to-left#).

## Demo description

RTL support is built in and can be explicitly controlled through the `rtl` option. If not set, it is inherited from the `locale` settings.

- **Explore the different locales** [Check out this example &#8594;](https://demo.mobiscroll.com/react/timeline/localization#)

## Related demos

- [Check out this example &#8594;](https://demo.mobiscroll.com/react/timeline/localization#)

## Implementation instructions

- Use `view: { timeline: { type: 'day' } }` — a single-day timeline view.
- Define 6 named resources with the ids 1 to 6: Ryan (yellow `#fdf500`), Kate (orange `#ff4600`), John (red `#ff0101`), Mark (green `#239a21`), Sharon (purple `#8f1ed6`), Ashley (blue `#01adff`). Pass them to the `resources` option.
- Load the events once, from `https://node.mobiscroll.com/trial/timeline-events/` as JSON. The answer is an array of events, which can be passed on as it is. The `resource` of an event is the id of its resource.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- Set `rtl: true` to mirror the whole layout: the resource column moves to the right, the timeline runs from right to left, and the header is mirrored too. Without it, the layout is left-to-right.
- Pass it as a boolean, `rtl={true}`.
- `rtl` sets only the direction of the layout, and works without a `locale`. It doesn't translate the texts.
- For a right-to-left language, set its `locale` instead. It translates the texts and brings the right-to-left layout with it, so `rtl` isn't needed. When `rtl` is not set, it is inherited from the `locale`. The right-to-left languages are Arabic, Hebrew, and Farsi. Farsi also changes the calendar to the Jalali calendar system.
- Import the locale from `@mobiscroll/react` (`localeAr`, `localeHe`, or `localeFa`), and pass it as `locale={localeAr}`.
- The demo has only the calendar, without a height, so it is as high as its six rows. When the element around it has a height, the calendar fills it and scrolls inside it.

## What this demo shows

- A desktop day timeline with a right-to-left layout: the hours are arranged horizontally, and the resources vertically on the right.
- **RTL layout** The header, the resource column, and the time grid are mirrored, and the time runs from right to left. The texts stay English, because the demo sets no `locale`.
- **Header navigation** The month and year label in the top right opens date navigation. The previous and next arrows on the left move between days, and the Today button between them returns to the current date.
- **Day view** The strip below the header shows one day, highlighted when it is the current date. The timeline displays 24 hourly columns, from 12 AM to 11 PM, and opens at the current time.
- **Resources** Six people are shown as separate timeline rows.
- **Current time** A vertical blue line with a time label marks the current time.
- **Event cards** Events are shown as colored cards with a colored stripe on the right, a bold title, and the exact start and end time displayed below the title.
- **Date positioning** Events are positioned by their assigned resource and exact date and time range.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline scrolls horizontally for navigating through time. It scrolls vertically too when the resources need more height than there is.

## Best for

- **RTL scheduling interfaces** Building timeline views for products used in right-to-left languages such as Arabic, Hebrew, or Farsi.
- **Regional workforce planning** Managing shifts, assignments, or availability for teams working in RTL locales.
- **Resource scheduling systems** Displaying rooms, staff, equipment, or service teams in a mirrored timeline layout.
- **Multilingual applications** Supporting users who need the same scheduling workflow in both LTR and RTL rendering modes.
- **Localization testing** Verifying how timeline navigation, resources, event cards, and scrolling behave when RTL is enabled.
