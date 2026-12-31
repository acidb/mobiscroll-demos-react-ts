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

setOptions({
  // localeJs,
  // themeJs
});

const App: FC = () => {
  const [events, setEvents] = useState<MbscCalendarEvent[]>([]);
  const [isToastOpen, setToastOpen] = useState(false);
  const lastRequest = useRef(0);

  const handleCloseToast = useCallback(() => {
    setToastOpen(false);
  }, []);

  const onPageLoading = useCallback((event: MbscPageLoadingEvent) => {
    const request = ++lastRequest.current;
    const year = event.month!.getFullYear();
    const month = event.month!.getMonth();

    getJson(
      'https://node.mobiscroll.com/trial/monthlyevents/?year=' + year + '&month=' + month + '&vers=5',
      (data: MbscCalendarEvent[]) => {
        // Skip outdated answers: only the last request counts
        if (request !== lastRequest.current) {
          return;
        }

        setEvents(data);
        setToastOpen(true);
      },
    );
  }, []);

  const myView = useMemo<MbscEventcalendarView>(
    () => ({
      calendar: { labels: true },
    }),
    [],
  );

  return (
    <>
      <Eventcalendar
        // drag
        data={events}
        view={myView}
        onPageLoading={onPageLoading}
      />
      <Toast message="New events loaded" isOpen={isToastOpen} onClose={handleCloseToast} />
    </>
  );
};
export default App;
