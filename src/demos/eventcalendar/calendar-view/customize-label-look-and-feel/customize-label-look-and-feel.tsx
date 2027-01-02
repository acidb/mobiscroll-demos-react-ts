import {
  Eventcalendar,
  getJson,
  MbscCalendarEvent,
  MbscCalendarEventData,
  MbscEventcalendarView,
  MbscEventClickEvent,
  setOptions,
  Toast /* localeImport */,
} from '@mobiscroll/react';
import { FC, useCallback, useEffect, useMemo, useState } from 'react';
import './customize-label-look-and-feel.css';

setOptions({
  // localeJs,
  // themeJs
});

const App: FC = () => {
  const [myEvents, setEvents] = useState<MbscCalendarEvent[]>([]);
  const [isToastOpen, setToastOpen] = useState<boolean>(false);
  const [toastText, setToastText] = useState<string>();

  const myView = useMemo<MbscEventcalendarView>(
    () => ({
      calendar: { labels: true },
    }),
    [],
  );

  const customLabel = useCallback((data: MbscCalendarEventData) => {
    const original = data.original!;
    if (data.isMultiDay) {
      return (
        <div className="mds-custom-label mds-custom-label-long" style={{ background: original.color }}>
          <div className="mds-custom-label-title">{original.title}</div>
        </div>
      );
    } else {
      return (
        <div className="mds-custom-label" style={{ background: original.color }}>
          <div className="mds-custom-label-time">{data.start}</div>
          <div className="mds-custom-label-title">{original.title}</div>
        </div>
      );
    }
  }, []);

  const handleToastClose = useCallback(() => {
    setToastOpen(false);
  }, []);

  const onEventClick = useCallback((args: MbscEventClickEvent) => {
    setToastText(args.event.title);
    setToastOpen(true);
  }, []);

  useEffect(() => {
    getJson('https://node.mobiscroll.com/trial/events/?vers=5', (events: MbscCalendarEvent[]) => {
      setEvents(events);
    });
  }, []);

  return (
    <>
      <Eventcalendar
        // drag
        renderCalendarEvent={customLabel}
        data={myEvents}
        view={myView}
        onEventClick={onEventClick}
      />
      <Toast message={toastText} isOpen={isToastOpen} onClose={handleToastClose} />
    </>
  );
};
export default App;
