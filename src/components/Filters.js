import React from "react";

const Filters = ({ location, setLocation, type, setType, sortAZ, setSortAZ }) => {
  return (
    <div className="filters">
      <select value={location} onChange={(e) => setLocation(e.target.value)}>
        <option value="">All Locations</option>
        <option value="Remote">Remote</option>
        <option value="Hyderabad">Hyderabad</option>
        <option value="Bangalore">Bangalore</option>
      </select>

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="">All Types</option>
        <option value="Internship">Internship</option>
        <option value="Full-time">Full-time</option>
      </select>

      <button onClick={() => setSortAZ(!sortAZ)}>Sort A–Z</button>
    </div>
  );
};

export default Filters;
