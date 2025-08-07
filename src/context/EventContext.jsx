// src/context/EventContext.jsx
import { createContext, useState } from 'react';

export const EventContext = createContext();

export const EventProvider = ({ children }) => {
  const [eventInfo, setEventInfo] = useState({
    eventName: 'Birthday Party.',
    organizer: 'Sushmita Roy.'
  });
  const [visitors, setVisitors] = useState([]);

  return (
    <EventContext.Provider value={{ eventInfo, setEventInfo, visitors, setVisitors }}>
      {children}
    </EventContext.Provider>
  );
};