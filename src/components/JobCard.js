import React from "react";

const JobCard = ({ job }) => {
  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p><strong>{job.company}</strong></p>
      <p>{job.location}</p>
      <span className="job-type">{job.type}</span>
    </div>
  );
};

export default JobCard;
