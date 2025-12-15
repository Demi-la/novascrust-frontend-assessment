import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RecipientDetails } from './screens/RecipientDetails';
import { Conversion } from './screens/conversion';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Conversion />} />
        <Route path="/recipient-details" element={<RecipientDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
