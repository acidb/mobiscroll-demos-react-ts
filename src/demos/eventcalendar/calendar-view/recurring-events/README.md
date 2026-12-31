To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/recurring-events#).

## Demo description

Configure `daily`, `weekly`, `monthly` and `yearly` recurring events. On top of setting up recurrence, you can exclude specific and recurring days. This is especially useful in cases when a single occurrence of an event is deleted or is moved to a different time.

You can pass the recurrence rule in the `recurring` property of the event as an object or a string in `RRULE` format. [Learn about the event data structure and where to place the recurring rules](https://demo.mobiscroll.com/react/eventcalendar/event-data-structure#).

Set the rule with `repeat`, `interval`, `weekDays`, `weekStart`, `day`, `month`, `pos`, `from`, `until` and `count`. Exclude specific dates with `recurringException`, and a repeating pattern with `recurringExceptionRule`.

- **Interested in adding recurrence configuration to your UI?** [Take a look at this add/edit dialog &#8594;](https://demo.mobiscroll.com/react/eventcalendar/recurring-event-add-edit-dialog#)

## Implementation instructions

- Set `view: { calendar: { labels: true } }`.
- Add a `recurring` object to an event to make it repeat. Set `repeat` to `'daily'`, `'weekly'`, `'monthly'`, or `'yearly'`. Control the range with `from` (start date of occurrences) and `until` (end date), or cap the total count with `count`. The `recurring` value can also be passed as a string in RRULE format. The demo has one event of each type in `data`:
- **Daily**: "Holiday" (`color: 'green'`, `allDay: true`) with `recurring: { repeat: 'daily', from, until }`. `from` and `until` are the first and the last date of the occurrences: the first day of the previous month and the 20th of the next month, both as ISO strings. Count all dates from today, so that the rule and its gaps are in the view that opens.
- **Exceptions of the daily event**: `recurringException: [yesterday, tomorrow]` removes specific dates; it takes ISO strings and `Date` objects. In the demo yesterday is an ISO string and tomorrow a `Date` object. `recurringExceptionRule: { repeat: 'monthly', day: 1 }` removes all dates that match a rule, here the 1st of every month.
- **Weekly**: "Shopping day" (`color: 'orange'`) with `recurring: { repeat: 'weekly', weekDays: 'SA', interval: 2 }`, every second Saturday. `weekDays` is a comma-separated string of day codes: `SU`, `MO`, `TU`, `WE`, `TH`, `FR`, `SA`. `interval` is the distance between the repeats. The weeks of a rule start on Monday; `weekStart`, such as `'SU'`, sets another first day.
- **Monthly**: "Pay day" (`color: 'red'`) with `recurring: { repeat: 'monthly', day: 15, count: 12 }`. `day` is the day of the month, `count` limits the number of occurrences.
- **Yearly**: "New Year's Day" (`color: 'blue'`) with `recurring: { repeat: 'yearly', day: 1, month: 1 }`. `day` and `month` set the date of each year.
- None of the four events has a `start` or an `end`: without a `start`, each occurrence is an all-day event. Without `from` and `start`, `interval` and `count` are counted from today. Give an event a `start` and an `end` for occurrences at a time of the day.

## What this demo shows

- Shows a desktop month view event calendar with four recurring events, one for each type of recurrence: daily, weekly, monthly and yearly.
- **Daily event** "Holiday", in green, is an all-day event on every day from the first day of the previous month to the 20th of the next month.
- **Excluded dates** "Holiday" is missing yesterday and tomorrow, which are excluded as single dates, and on the 1st of every month, which is excluded with a recurring rule.
- **Weekly event** "Shopping day", in orange, is on every second Saturday. The first one is the Saturday of the current week, counted from Monday to Sunday. On a Sunday that one is over, so the first one is 13 days later.
- **Monthly event** "Pay day", in red, is on the 15th of the month, 12 times, counted from today.
- **Yearly event** "New Year's Day", in blue, is on every January 1st.
- **All-day events** None of the events has a time, so all of them are shown as all-day events.
- **Event labels** Each occurrence is a colored label with its title in the day cell. When the cell is too low for all labels of a day, the rest is behind an `X more` link that opens a popover.
- **Calendar header** The month and year label opens date navigation. The previous and next arrows and the `Today` button move between months and jump back to the current date.
- **Label interaction** Hovering a label highlights it, and clicking it selects it.

## Best for

- **Learning recurrence setup** Explaining to Mobiscroll users how recurring event rules can be configured.
