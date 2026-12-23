import { Eventcalendar, getJson, MbscCalendarEvent, MbscEventcalendarView, setOptions /* localeImport */ } from '@mobiscroll/react';
import { FC, useEffect, useMemo, useState } from 'react';

setOptions({
  // localeJs,
  // themeJs
});

const App: FC = () => {
  const [myEvents, setEvents] = useState<MbscCalendarEvent[]>([]);

  const myView = useMemo<MbscEventcalendarView>(
    () => ({
      agenda: {
        type: 'month',
        showEmptyDays: true,
      },
    }),
    [],
  );

  useEffect(() => {
    getJson('https://node.mobiscroll.com/trial/timeline-events/', (events: MbscCalendarEvent[]) => {
      setEvents(events);
    });
  }, []);

  return <Eventcalendar data={myEvents} view={myView} />;
};
export default App;
