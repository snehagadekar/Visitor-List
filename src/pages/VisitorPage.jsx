// src/pages/VisitorPage.jsx
import { useState, useRef, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { EventContext } from '../context/EventContext';

function VisitorPage() {
  const { eventInfo, visitors, setVisitors } = useContext(EventContext);
  const [name, setName] = useState('');
  const inputRef = useRef(null);
  const visitorCountRef = useRef(0);

  // Auto-focus input on page load
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // Update visitor count when visitors change
  useEffect(() => {
    visitorCountRef.current = visitors.length;
  }, [visitors]);

  const handleCheckIn = () => {
    if (name.trim()) {
      setVisitors([...visitors, name]);
      setName('');
      inputRef.current.focus();
    }
  };

  return (
    <div style={{border:"1px solid black", height:"400px", borderRadius:"10px"}}>
      <h1>Visitor Check-In</h1>
      
      <div>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          ref={inputRef}
        />
        <button onClick={handleCheckIn}>Check In</button>
      </div>

      {visitors.length > 0 && (
        <div>
          <h2>Welcome, {visitors[visitors.length - 1]}!</h2>
          <p>Total visitors: {visitorCountRef.current}</p>
          
          <h3>All Visitors:</h3>
          <ul>
            {visitors.map((visitor, index) => (
              <li key={index}>{visitor}</li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <h3>Current Event:</h3>
        <p>Event: {eventInfo.eventName}</p>
        <p>Organizer: {eventInfo.organizer}</p>
      </div>

      <Link to="/event">Go to Event Info</Link>
    </div>
  );
}

export default VisitorPage;
