To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/recurring-events#).

## Demo description

Configure `daily`, `weekly`, `monthly` and `yearly` recurring events. On top of setting up recurrence, you can exclude specific and recurring days. This is especially useful in cases when a single occurrence of an event is deleted or is moved to a different time.

You can pass the recurrence rule in the `recurring` property of the event as an object or a string in `RRULE` format. [Learn about the event data structure and where to place the recurring rules](https://demo.mobiscroll.com/react/timeline/event-data-structure#).

Set the rule with `repeat`, `interval`, `weekDays`, `weekStart`, `day`, `month`, `pos`, `from`, `until` and `count`. Exclude specific dates with `recurringException`, and a repeating pattern with `recurringExceptionRule`.

- **Interested in adding recurrence configuration to your UI?** [Take a look at this add/edit dialog &#8594;](https://demo.mobiscroll.com/react/eventcalendar/recurring-event-add-edit-dialog#)

## Implementation instructions

- Use `view: { timeline: { type: 'week' } }` — a week view.
- Define 5 resources in `resources`, with the `id`s 1 to 5: Resource A (yellow `#fdf500`), Resource B (red `#ff0101`), Resource C (blue `#01adff`), Resource D (green `#239a21`), Resource E (orange `#ff4600`).
- Define 4 events in `data`, each demonstrating a different `recurring` repeat type. They have no `color`, so they get the one of their resource:
- **Daily**: "Holiday" (`allDay: true`, on all 5 resources with `resource: [1, 2, 3, 4, 5]`) with `recurring: { repeat: 'daily', from, until }`. `from` and `until` are the first and the last date of the occurrences: the first day of the previous month and the 20th of the next month, both as ISO strings. Count all dates from today, so that the rule and its gaps are in the view that opens.
- **Exceptions of the daily event**: `recurringException: [yesterday, tomorrow]` removes specific dates; it takes ISO strings and `Date` objects. In the demo yesterday is an ISO string and tomorrow a `Date` object. `recurringExceptionRule: { repeat: 'monthly', day: 1 }` removes all dates that match a rule, here the 1st of every month.
- **Weekly**: "Shopping day" (`resource: 4`) with `recurring: { repeat: 'weekly', weekDays: 'SA', interval: 2 }`, every second Saturday. `weekDays` is a comma-separated string of day codes: `SU`, `MO`, `TU`, `WE`, `TH`, `FR`, `SA`. `interval` is the distance between the repeats. The weeks of a rule start on Monday; `weekStart`, such as `'SU'`, sets another first day.
- **Monthly**: "Pay day" (`resource: 5`) with `recurring: { repeat: 'monthly', day: 15, count: 12 }`. `day` is the day of the month, `count` limits the number of occurrences.
- **Yearly**: "New Year's Day" (`resource: 2`) with `recurring: { repeat: 'yearly', day: 1, month: 1 }`. `day` and `month` set the date of each year.
- None of the four events has a `start` or an `end`: without a `start`, each occurrence is an all-day event. Without `from` and `start`, `interval` and `count` are counted from today. Give an event a `start` and an `end` for occurrences at a time of the day.

## What this demo shows

- Shows a desktop weekly timeline with five resources on the left and four recurring events, one for each type of recurrence: daily, weekly, monthly and yearly.
- **Daily event** "Holiday", in the rows of all five resources, is an all-day event on every day from the first day of the previous month to the 20th of the next month.
- **Excluded dates** "Holiday" is missing yesterday and tomorrow, which are excluded as single dates, and on the 1st of every month, which is excluded with a recurring rule.
- **Weekly event** "Shopping day", in the row of Resource D, is on every second Saturday. The first one is the Saturday of the current week, counted from Monday to Sunday. On a Sunday that one is over, so the first one is 13 days later.
- **Monthly event** "Pay day", in the row of Resource E, is on the 15th of the month, 12 times, counted from today.
- **Yearly event** "New Year's Day", in the row of Resource B, is on every January 1st.
- **All-day events** None of the events has a time, so all of them are shown as all-day events.
- **Event colors** Each event has the color of its resource, a colored stripe on the left and the text "All-day" below its title.
- **Week view** The days of the week stand next to each other, each with 24 hourly columns, and an event fills the whole day. The timeline scrolls horizontally.
- **Current time** A vertical blue line with a time label marks the current time.
- **Header navigation** The month and year label opens date navigation. The previous and next arrows and the Today button move between weeks and jump back to the current date.
- **Event interaction** Hovering an event highlights it, and clicking it selects it.

## Best for

- **Learning recurrence setup** Explaining to Mobiscroll users how recurring event rules can be configured.
