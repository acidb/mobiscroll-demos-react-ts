import { Datepicker, Page, setOptions /* localeImport */ } from '@mobiscroll/react';
import { FC } from 'react';

setOptions({
  // localeJs,
  // themeJs
});

const App: FC = () => (
  <Page>
    <Datepicker
      controls={['date']}
      label="Date"
      labelStyle="stacked"
      inputStyle="box"
      placeholder="Please Select..."
      onCancel={() => {
        // Logic for cancel button click
      }}
      onChange={() => {
        // Logic for value change
      }}
      onClose={() => {
        // Your custom event handler goes here
      }}
      onDestroy={() => {
        // Your custom event handler goes here
      }}
      onInit={() => {
        // Logic running on component init
      }}
      onOpen={() => {
        // Your custom event handler goes here
      }}
      onTempChange={() => {
        // Logic for temporary value change
      }}
    />
  </Page>
);
export default App;
