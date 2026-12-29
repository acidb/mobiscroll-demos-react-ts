import { MbscResponsiveOptions, MbscSelectOptions, Select, setOptions /* localeImport */ } from '@mobiscroll/react';
import { FC, useMemo } from 'react';

setOptions({
  // localeJs,
  // themeJs
});

const myData = [
  {
    text: 'Atlanta',
    value: 'atl',
  },
  {
    text: 'Berlin',
    value: 'ber',
  },
  {
    text: 'Boston',
    value: 'bos',
  },
  {
    text: 'Chicago',
    value: 'chi',
  },
  {
    text: 'London',
    value: 'lon',
  },
  {
    text: 'Los Angeles',
    value: 'la',
  },
  {
    text: 'New York',
    value: 'ny',
  },
  {
    text: 'Paris',
    value: 'par',
  },
  {
    text: 'San Francisco',
    value: 'sf',
  },
];

const App: FC = () => {
  const myResponsive: MbscResponsiveOptions<MbscSelectOptions> = useMemo(
    () => ({
      xsmall: {
        display: 'bottom',
        touchUi: true,
      },
      small: {
        display: 'anchored',
        touchUi: true,
      },
      custom: {
        // Custom breakpoint
        breakpoint: 800,
        display: 'anchored',
        touchUi: false,
      },
    }),
    [],
  );

  return (
    <Select
      data={myData}
      responsive={myResponsive}
      label="Select"
      labelStyle="stacked"
      inputStyle="outline"
      placeholder="Please select..."
    />
  );
};
export default App;
