To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/agenda/localization#).

## Demo description

The components are fully localized.
In case of the agenda this covers date and time format, button copy, rtl and more.
You can see each example in another language by changing the `locale` option.

- **All settings can be manually overridden** See what options the localization impacts →

## Related demos

- See what options the localization impacts →

## Implementation instructions

- Use `view: { calendar: { type: 'week' }, agenda: { type: 'day' } }`: a week calendar with the agenda of the selected day below it.
- Import `locale` from `@mobiscroll/react`. It is a map of all languages: the key is the code, the value is the locale object.
- The 37 languages in the order of the dropdown, each with the text of its option and its code: Arabic `ar`, Bulgarian `bg`, Catala `ca`, Cestina `cs`, Dansk `da`, Deutsch `de`, Greek `el`, English `en`, English-UK `en-GB`, Espanol `es`, Farsi `fa`, Suomi `fi`, Français `fr`, Hebrew `he`, Hindi `hi`, Croatian `hr`, Magyar `hu`, Italiano `it`, Japanese `ja`, Korean `ko`, Lietuvių `lt`, Nederlands `nl`, Norsk `no`, Polski `pl`, Português Brasileiro `pt-BR`, Português Europeu `pt-PT`, Română `ro`, Russian UA `ru-UA`, Russian `ru`, Slovencina `sk`, Serbian `sr`, Svenska `sv`, Thai `th`, Türkçe `tr`, Ukrainian `ua`, Vietnamese `vi`, and Chinese `zh`.
- With a code that isn't in the map, the calendar is in English.
- Render a `Dropdown` with `label="Locale"`, `inputStyle="box"`, and `labelStyle="stacked"`, and with one `option` for each language: its `value` is the code. Keep the chosen code in state, starting with `'en'`, and pass it as `value`. In `onChange`, set the state to `event.target.value`.
- Pass the locale object of the chosen code to the calendar: `locale={locale[localeStr]}`, where `localeStr` is the state. The calendar follows it.
- The `locale` changes the names of the months and days, the date and time formats, the texts of the buttons and labels, the first day of the week, and the direction of the layout together. Farsi also brings its own calendar system, the Jalali calendar. The titles of the events stay as they are in the data.
- Put everything into a `Page` component, and in it into a flex column, an element with the class `mbsc-flex-col`. Both get `height: 100%`, and so does every element around them, up to the page (`html` and `body`). The demo does it with a class: `.mds-full-height { height: 100%; }`, set on the `Page` with `className`.
- First in the flex column comes the dropdown, in a grid with one column: an element with the class `mbsc-grid`, in it `mbsc-row`, and in that `mbsc-col-sm-8`. From a width of 576px, the column takes two thirds of the width. Center it with `margin: 0 auto`.
- Below it in the flex column, put the calendar into an element with the class `mbsc-flex-1-1`, so that it fills the rest of the height. This element needs `overflow: hidden` too. Without it, it can grow with its content, beyond the height of the page.
- Load the events once, from `https://node.mobiscroll.com/trial/events/?vers=5` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.

## What this demo shows

- A mobile-friendly week calendar paired with a daily agenda list in a single view, and a dropdown above it that changes the language.
- **Locale selector** Clicking the `Locale` dropdown opens a list of 37 languages, many of them in their own language, such as `Deutsch` or `Magyar`. English is selected at the start. Choosing another one changes the language of the calendar at once.
- **Localization behavior** The language affects the names of the months and days, the date and time formats, the button labels, the first day of the week, and the layout, which is right-to-left in Arabic, Farsi, and Hebrew. In Farsi, the calendar also changes to the Jalali calendar system. The dropdown and the titles of the events stay as they are.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows and the Today button on the right move between weeks and jump back to the current date.
- **Week view** A week calendar is displayed at the top of the view.
- **Week navigation** The week strip can be changed by clicking and dragging left or right.
- **Day cell states** Hovering a day highlights the day number with a gray background. Selecting a day highlights the day number with a blue background. The current date is highlighted by default.
- **Event markers** Days with events show a small dot marker inside the day cell.
- **Agenda list** The area below the week calendar lists the events of the selected day.
- **Date selection** Selecting a day in the week calendar updates the agenda to show events for that date.
- **Events** Events are displayed as agenda cards with a colored strip on the left, the event title next to it, and the start and end time stacked on the right. All-day events show the all-day label there. In a right-to-left language the cards are mirrored.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Multi-language agenda UIs** Apps that need the same agenda experience in multiple languages and regional formats.
- **Region-specific event experiences** Products that need localized date formats, time formats, and translated interface copy without rebuilding the agenda UI.
