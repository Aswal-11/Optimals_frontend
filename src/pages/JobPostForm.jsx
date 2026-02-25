import { useEffect, useState } from "react";

function JobPostForm() {
  const [designations, setDesignations] = useState({});
  const [formData, setFormData] = useState({
    designation_id: "",
    description: "",
    location: "",
    salary: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // 🔹 Fetch Designations from create() API
  useEffect(() => {
    const fetchDesignations = async () => {
      try {
        const response = await fetch(
          "http://127.0.0.1:8000/api/job-posts/create"
        );
        const data = await response.json();
        setDesignations(data.designations);
      } catch (err) {
        console.error("Error fetching designations:", err);
      }
    };

    fetchDesignations();
  }, []);

  // 🔹 Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 🔹 Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/job-posts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Job created successfully ✅");
        setFormData({
          designation_id: "",
          description: "",
          location: "",
          salary: "",
        });
      } else {
        setError(data.message || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      setError("Server error");
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">Create Job Post</h2>

      {message && <p className="text-green-600 mb-3">{message}</p>}
      {error && <p className="text-red-600 mb-3">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* 🔹 Designation Dropdown */}
        <select
          name="designation_id"
          value={formData.designation_id}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        >
          <option value="">Select Designation</option>
          {Object.entries(designations).map(([id, title]) => (
            <option key={id} value={id}>
              {title}
            </option>
          ))}
        </select>

        {/* 🔹 Description */}
        <textarea
          name="description"
          placeholder="Job Description"
          value={formData.description}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />

        {/* 🔹 Location */}
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />

        {/* 🔹 Salary */}
        <input
          type="number"
          name="salary"
          placeholder="Salary"
          value={formData.salary}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        {/* 🔹 Submit Button */}
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 w-full hover:bg-blue-700"
        >
          Create Job
        </button>
      </form>
    </div>
  );
}

export default JobPostForm;