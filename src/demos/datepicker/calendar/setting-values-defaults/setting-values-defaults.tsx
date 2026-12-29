import { Button, Datepicker, MbscDatepickerChangeEvent, MbscPopupButton, Page, setOptions /* localeImport */ } from '@mobiscroll/react';
import { FC, useCallback, useMemo, useRef, useState } from 'react';

setOptions({
  // localeJs,
  // themeJs
});

const initialValue = new Date(2020, 11, 24);

const App: FC = () => {
  const [now, setNow] = useState<Date>();
  const [custom, setCustom] = useState<Date>();
  const [val, setVal] = useState<Date>();
  const nowRef = useRef<Datepicker | null>(null);
  const customRef = useRef<Datepicker | null>(null);

  const nowButtons = useMemo<(string | MbscPopupButton)[]>(
    () => [
      {
        text: 'Now',
        handler: () => {
          setNow(new Date());
          nowRef.current!.close();
        },
      },
      'set',
      'cancel',
    ],
    [],
  );

  const customButtons = useMemo<(string | MbscPopupButton)[]>(
    () => [
      {
        text: '05 Jan 2020',
        handler: () => {
          setCustom(new Date(2020, 0, 5));
          customRef.current!.close();
        },
      },
      'set',
      'cancel',
    ],
    [],
  );

  const autoButtons = useMemo<(string | MbscPopupButton)[]>(
    () => [
      {
        text: 'Close',
        handler: 'cancel',
      },
    ],
    [],
  );

  const handleNowChange = useCallback((ev: MbscDatepickerChangeEvent) => {
    setNow(ev.value as Date);
  }, []);

  const handleCustomChange = useCallback((ev: MbscDatepickerChangeEvent) => {
    setCustom(ev.value as Date);
  }, []);

  const setValue = useCallback(() => {
    setVal(new Date(2020, 0, 2));
  }, []);

  const setToday = useCallback(() => {
    setVal(new Date());
  }, []);

  const handleValueChange = useCallback((ev: MbscDatepickerChangeEvent) => {
    setVal(ev.value as Date);
  }, []);

  return (
    <Page>
      <div className="mbsc-form-group">
        <div className="mbsc-form-group-title">Controlling the default value</div>
        <Datepicker label="Default" controls={['calendar']} placeholder="Please select...">
          Default
        </Datepicker>
        <Datepicker label="Custom default" controls={['calendar']} defaultSelection={initialValue} placeholder="Please select...">
          Custom default
        </Datepicker>
      </div>
      <div className="mbsc-form-group">
        <div className="mbsc-form-group-title">Setting a custom value</div>
        <div className="mbsc-button-group-block">
          <Button onClick={setValue}>Set 02-01-2020</Button>
          <Button onClick={setToday}>Set today</Button>
        </div>
        <Datepicker controls={['calendar']} display="inline" value={val} onChange={handleValueChange} />
      </div>

      <div className="mbsc-form-group">
        <div className="mbsc-form-group-title">Buttons API</div>
        <Datepicker
          controls={['calendar']}
          buttons={nowButtons}
          ref={nowRef}
          value={now}
          onChange={handleNowChange}
          label="Now"
          placeholder="Please select..."
        ></Datepicker>
        <Datepicker
          controls={['calendar']}
          buttons={customButtons}
          ref={customRef}
          value={custom}
          onChange={handleCustomChange}
          label="Custom"
          placeholder="Please select..."
        ></Datepicker>
        <Datepicker controls={['calendar']} buttons={autoButtons} label="Auto set" placeholder="Please select...">
          Auto set
        </Datepicker>
      </div>
    </Page>
  );
};
export default App;
