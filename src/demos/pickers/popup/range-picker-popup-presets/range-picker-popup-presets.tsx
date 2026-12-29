import {
  Button,
  Datepicker,
  formatDate,
  Input,
  MbscDatepickerChangeEvent,
  MbscDateType,
  MbscPopupOptions,
  MbscResponsiveOptions,
  MbscSelectChangeEvent,
  options,
  Page,
  Popup,
  Select,
  setOptions /* localeImport */,
} from '@mobiscroll/react';
import { FC, useCallback, useState } from 'react';
import { dyndatetime } from '../../../../dyndatetime';
import './range-picker-popup-presets.css';

setOptions({
  // localeJs,
  // themeJs
});

const startDate = dyndatetime('y,m,d');
const endDate = dyndatetime('y,m,d + 6');
const now = new Date();
const day = now.getDay();
const monday = now.getDate() - day + (day === 0 ? -6 : 1);

const respSelect = {
  xsmall: {
    touchUi: true,
  },
  small: {
    touchUi: false,
  },
};

const myData = [
  {
    value: 'custom',
    text: 'Custom',
  },
  {
    value: 'today',
    text: 'Today',
  },
  {
    value: 'yesterday',
    text: 'Yesterday',
  },
  {
    value: 'last-week',
    text: 'Last week',
  },
  {
    value: 'last-month',
    text: 'Last month',
  },
  {
    value: 'last-7-days',
    text: 'Last 7 days',
  },
  {
    value: 'last-30-days',
    text: 'Last 30 days',
  },
];

function getInputValue(range: MbscDateType[] | null): string {
  const locale = options.locale || {};
  const dateFormat = locale.dateFormat || 'MM/DD/YYYY';

  // An empty range means no filter
  return range ? formatDate(dateFormat, new Date(range[0] as Date)) + ' - ' + formatDate(dateFormat, new Date(range[1] as Date)) : '';
}

const App: FC = () => {
  const [isOpen, setOpen] = useState<boolean>(false);
  const [start, startRef] = useState<Input | null>(null);
  const [end, endRef] = useState<Input | null>(null);
  const [selected, setSelected] = useState<string>('custom');
  const [selectedDate, setSelectedDate] = useState<MbscDateType[] | null>([startDate, endDate]);
  const [appliedPreset, setAppliedPreset] = useState<string>('custom');
  const [appliedRange, setAppliedRange] = useState<MbscDateType[] | null>([startDate, endDate]);
  const [disabledInput, setDisabledInput] = useState<boolean>(false);

  const respPopup: MbscResponsiveOptions<MbscPopupOptions> = {
    xsmall: {
      display: 'bottom',
      touchUi: true,
      buttons: [
        {
          text: 'Apply',
          handler: () => applyClick(),
        },
        'cancel',
      ],
    },
    custom: {
      breakpoint: 576,
      buttons: [],
      display: 'anchored',
      anchor: document.querySelector('.date-filter-input') as HTMLInputElement,
      anchorAlign: 'start',
      touchUi: false,
      scrollLock: false,
      showArrow: false,
      maxWidth: 920,
    },
  };

  const inputClick = useCallback(() => {
    // Go back to the applied range, a cancelled one is forgotten
    setSelected(appliedPreset);
    setSelectedDate(appliedRange);
    setDisabledInput(appliedPreset !== 'custom');
    setOpen(true);
  }, [appliedPreset, appliedRange]);

  const applyClick = useCallback(() => {
    setAppliedPreset(selected);
    setAppliedRange(selectedDate && [selectedDate[0] || selectedDate[1], selectedDate[1] || selectedDate[0]]);
    setOpen(false);
  }, [selected, selectedDate]);

  const cancelClick = useCallback(() => {
    setOpen(false);
  }, []);

  const onChange = useCallback((event: MbscSelectChangeEvent) => {
    const s = event.value;

    if (s === 'custom') {
      setDisabledInput(false);
    } else {
      setDisabledInput(true);

      switch (s) {
        case 'today':
          setSelectedDate([dyndatetime('y,m,d'), dyndatetime('y,m,d')]);
          break;
        case 'yesterday':
          setSelectedDate([dyndatetime('y,m,d-1'), dyndatetime('y,m,d-1')]);
          break;
        case 'last-week':
          setSelectedDate([
            new Date(now.getFullYear(), now.getMonth(), monday - 7),
            new Date(now.getFullYear(), now.getMonth(), monday - 1),
          ]);
          break;
        case 'last-month':
          setSelectedDate([dyndatetime('y,m-1,1'), dyndatetime('y,m,0')]);
          break;
        case 'last-7-days':
          setSelectedDate([dyndatetime('y,m,d-6'), dyndatetime('y,m,d')]);
          break;
        case 'last-30-days':
          setSelectedDate([dyndatetime('y,m,d-29'), dyndatetime('y,m,d')]);
          break;
        default:
          break;
      }
    }
    setSelected(s);
  }, []);

  const onDateChange = useCallback((ev: MbscDatepickerChangeEvent) => {
    const date = ev.value as MbscDateType[] | null;

    setDisabledInput(false);
    setSelected('custom');
    setSelectedDate(date);
  }, []);

  const onClose = useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <Page>
      <div className="mbsc-form-group">
        <Input inputStyle="box" onClick={inputClick} value={getInputValue(appliedRange)} readOnly className="date-filter-input"></Input>
      </div>
      <Popup isOpen={isOpen} onClose={onClose} responsive={respPopup} cssClass="demo-date-filtering-popup">
        <div className="mbsc-grid mbsc-no-padding">
          <div className="mbsc-row">
            <div className="mbsc-col-sm-4 mbsc-push-sm-8 demo-date-filtering-dates">
              <div className="demo-date-filtering-inputs">
                <Select
                  data={myData}
                  label="Date range"
                  labelStyle="stacked"
                  inputStyle="box"
                  responsive={respSelect}
                  touchUi={true}
                  value={selected}
                  onChange={onChange}
                />
                <Input
                  ref={startRef}
                  disabled={disabledInput}
                  label="Start"
                  labelStyle="stacked"
                  inputStyle="box"
                  className="demo-date-filtering-range-input"
                  placeholder="Please Select..."
                />
                <Input
                  ref={endRef}
                  disabled={disabledInput}
                  label="End"
                  labelStyle="stacked"
                  inputStyle="box"
                  className="demo-date-filtering-range-input"
                  placeholder="Please Select..."
                />
              </div>
              <div className="demo-date-filtering-desktop-buttons mbsc-button-group-justified">
                <Button className="apply-button" onClick={applyClick}>
                  Apply
                </Button>
                <Button className="cancel-button" onClick={cancelClick}>
                  Cancel
                </Button>
              </div>
            </div>
            <div className="mbsc-col-sm-8 mbsc-pull-sm-4">
              <Datepicker
                select="range"
                display="inline"
                showRangeLabels={false}
                pages="auto"
                startInput={start}
                endInput={end}
                showOnClick={false}
                showOnFocus={false}
                value={selectedDate}
                onChange={onDateChange}
              />
            </div>
          </div>
        </div>
      </Popup>
    </Page>
  );
};

export default App;
