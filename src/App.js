import React, { useState } from "react";
import jobsData from "./data/jobs";
import JobCard from "./components/JobCard";
import SearchBar from "./components/SearchBar";
import Filters from "./components/Filters";
import "./styles/App.css";

function App() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [sortAZ, setSortAZ] = useState(false);

  let filteredJobs = jobsData.filter((job) => {
    return (
      job.title.toLowerCase().includes(search.toLowerCase()) &&
      (location ? job.location === location : true) &&
      (type ? job.type === type : true)
    );
  });

  if (sortAZ) {
    filteredJobs.sort((a, b) => a.title.localeCompare(b.title));
  }

  return (
    <div className="container">
      <h1>Job Listings</h1>

      <SearchBar search={search} setSearch={setSearch} />

      <Filters
        location={location}
        setLocation={setLocation}
        type={type}
        setType={setType}
        sortAZ={sortAZ}
        setSortAZ={setSortAZ}
      />

      <div className="job-grid">
        {filteredJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}

export default App;
