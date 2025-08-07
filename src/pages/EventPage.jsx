// src/pages/EventPage.jsx
import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { EventContext } from '../context/EventContext';

function EventPage() {
  const { eventInfo, setEventInfo } = useContext(EventContext);
  const [eventName, setEventName] = useState(eventInfo.eventName);
  const [organizer, setOrganizer] = useState(eventInfo.organizer);

  const handleSave = () => {
    setEventInfo({
      eventName,
      organizer
    });
  };

  return (
    <div style={{border:"1px solid black",height:"400px",borderRadius:"10px"}}>
      <h1>Event Info Manager</h1>
      
      <div>
        <label>
          Event Name:
          <input
            type="text"
            value={eventName}
            onChange={(e) => setEventName(e.target.value)}
          />
        </label>
      </div>

      <div>
        <label>
          Organizer Name:
          <input
            type="text"
            value={organizer}
            onChange={(e) => setOrganizer(e.target.value)}
          />
        </label>
      </div>

      <button onClick={handleSave}>Save Event Info</button>

      <div>
        <h3>Current Event Info:</h3>
        <p>Event: {eventInfo.eventName}</p>
        <p>Organizer: {eventInfo.organizer}</p>
      </div>

      <Link to="/">Back to Check-In</Link>
    </div>
  );
}

export default EventPage;
