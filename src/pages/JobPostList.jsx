import { useEffect, useState } from "react";

function JobPostList() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/job-posts");
        const data = await response.json();
        setJobs(data.data);
      } catch (error) {
        console.error("Error fetching jobs:", error);
      }
    };

    fetchJobs();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl mb-4">Job Posts</h2>

      {jobs.map((job) => (
        <div key={job.id} className="border p-3 mb-3">
          <h3 className="font-bold">{job.title}</h3>
          <p>{job.description}</p>
          <p>Location: {job.location}</p>
          <p>Salary: {job.salary}</p>
        </div>
      ))}
    </div>
  );
}

export default JobPostList;