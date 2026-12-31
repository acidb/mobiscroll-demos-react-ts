import {
  Eventcalendar,
  getJson,
  MbscCalendarEvent,
  MbscEventcalendarView,
  MbscPageLoadingEvent,
  setOptions,
  Toast /* localeImport */,
} from '@mobiscroll/react';
import { FC, useCallback, useMemo, useRef, useState } from 'react';
import './load-events-on-demand.css';

setOptions({
  // localeJs,
  // themeJs
});

const App: FC = () => {
  const [events, setEvents] = useState<MbscCalendarEvent[]>([]);
  const [isToastOpen, setToastOpen] = useState<boolean>(false);
  const lastRequest = useRef(0);

  const view = useMemo<MbscEventcalendarView>(() => ({ agenda: { type: 'month' } }), []);

  const handleToastClose = useCallback(() => {
    setToastOpen(false);
  }, []);

  const handlePageLoading = useCallback((event: MbscPageLoadingEvent) => {
    const request = ++lastRequest.current;
    const year = event.firstDay.getFullYear();
    const month = event.firstDay.getMonth();

    getJson(
      'https://node.mobiscroll.com/trial/monthlyevents/?year=' + year + '&month=' + month + '&vers=5',
      (events: MbscCalendarEvent[]) => {
        // Skip outdated answers: only the last request counts
        if (request !== lastRequest.current) {
          return;
        }

        setEvents(events);
        setToastOpen(true);
      },
    );
  }, []);

  return (
    <>
      <Eventcalendar data={events} view={view} onPageLoading={handlePageLoading} />
      <Toast message="New events loaded" isOpen={isToastOpen} onClose={handleToastClose} />
    </>
  );
};

export default App;
