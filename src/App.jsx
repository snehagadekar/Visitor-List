// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { EventProvider } from './context/EventContext';
import VisitorPage from './pages/VisitorPage';
import EventPage from './pages/EventPage';

function App() {
  return (
    <EventProvider>
      <Router>
        <Routes>
          <Route path="/" element={<VisitorPage />} />
          <Route path="/event" element={<EventPage />} />
        </Routes>
      </Router>
    </EventProvider>
  );
}

export default App;