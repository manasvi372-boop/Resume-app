import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Profile from "./components/Profile";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import profileData from "./data/profileData";

function App() {
  const [data, setData] = useState(profileData);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    localStorage.setItem("profile", JSON.stringify(data));
  }, [data]);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <div className="container mt-4">

      {/* ================= EDIT MODE ================= */}
      {editMode && (
        <div className="card p-3 mb-3">
          <h5>Edit Resume</h5>

          {/* Name */}
          <input
            type="text"
            name="name"
            value={data.name}
            onChange={handleChange}
            className="form-control mb-2"
            placeholder="Name"
          />

          {/* Email */}
          <input
            type="text"
            name="email"
            value={data.email}
            onChange={handleChange}
            className="form-control mb-2"
            placeholder="Email"
          />

          {/* ================= SKILLS ================= */}
          <h6>Skills</h6>
          {data.skills.map((skill, index) => (
            <div key={index} className="d-flex align-items-center mb-2">
              <input
                type="text"
                value={skill}
                onChange={(e) => {
                  const newSkills = [...data.skills];
                  newSkills[index] = e.target.value;
                  setData({ ...data, skills: newSkills });
                }}
                className="form-control me-2"
              />

              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => {
                  if (data.skills.length > 1) {
                    const newSkills = data.skills.filter((_, i) => i !== index);
                    setData({ ...data, skills: newSkills });
                  }
                }}
              >
                ✖
              </button>
            </div>
          ))}

          <button
            className="btn btn-success mb-3"
            onClick={() =>
              setData({ ...data, skills: [...data.skills, "New Skill"] })
            }
          >
            ➕ Add Skill
          </button>

          {/* ================= EXPERIENCE ================= */}
          <h6>Experience</h6>
          {data.experience.map((exp, index) => (
            <div key={index} className="d-flex gap-2 mb-2 align-items-center">
              <input
                type="text"
                value={exp.role}
                placeholder="Role"
                className="form-control"
                onChange={(e) => {
                  const newExp = [...data.experience];
                  newExp[index].role = e.target.value;
                  setData({ ...data, experience: newExp });
                }}
              />

              <input
                type="text"
                value={exp.company}
                placeholder="Company"
                className="form-control"
                onChange={(e) => {
                  const newExp = [...data.experience];
                  newExp[index].company = e.target.value;
                  setData({ ...data, experience: newExp });
                }}
              />

              <input
                type="text"
                value={exp.years}
                placeholder="Years"
                className="form-control"
                onChange={(e) => {
                  const newExp = [...data.experience];
                  newExp[index].years = e.target.value;
                  setData({ ...data, experience: newExp });
                }}
              />

              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => {
                  if (data.experience.length > 1) {
                    const newExp = data.experience.filter((_, i) => i !== index);
                    setData({ ...data, experience: newExp });
                  }
                }}
              >
                ✖
              </button>
            </div>
          ))}

          <button
            className="btn btn-success mb-3"
            onClick={() =>
              setData({
                ...data,
                experience: [
                  ...data.experience,
                  { role: "", company: "", years: "" }
                ]
              })
            }
          >
            ➕ Add Experience
          </button>

          {/* ================= EDUCATION ================= */}
          <h6>Education</h6>
          {data.education.map((edu, index) => (
            <div key={index} className="d-flex gap-2 mb-2 align-items-center">
              <input
                type="text"
                value={edu.degree}
                placeholder="Degree"
                className="form-control"
                onChange={(e) => {
                  const newEdu = [...data.education];
                  newEdu[index].degree = e.target.value;
                  setData({ ...data, education: newEdu });
                }}
              />

              <input
                type="text"
                value={edu.college}
                placeholder="College"
                className="form-control"
                onChange={(e) => {
                  const newEdu = [...data.education];
                  newEdu[index].college = e.target.value;
                  setData({ ...data, education: newEdu });
                }}
              />

              <input
                type="text"
                value={edu.year}
                placeholder="Year"
                className="form-control"
                onChange={(e) => {
                  const newEdu = [...data.education];
                  newEdu[index].year = e.target.value;
                  setData({ ...data, education: newEdu });
                }}
              />

              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => {
                  if (data.education.length > 1) {
                    const newEdu = data.education.filter((_, i) => i !== index);
                    setData({ ...data, education: newEdu });
                  }
                }}
              >
                ✖
              </button>
            </div>
          ))}

          <button
            className="btn btn-success"
            onClick={() =>
              setData({
                ...data,
                education: [
                  ...data.education,
                  { degree: "", college: "", year: "" }
                ]
              })
            }
          >
            ➕ Add Education
          </button>
        </div>
      )}

      {/* ================= RESUME UI ================= */}
      <Header name={data.name} role={data.role} image={data.image} />

      <div className="row mt-3">
        <div className="col-md-4">
          <Profile email={data.email} />
          <Skills skills={data.skills} />
        </div>

        <div className="col-md-8">
          <Experience experience={data.experience} />
          <Education education={data.education} />
        </div>
      </div>

      {/* ================= FLOATING BUTTON ================= */}
      <button
        onClick={() => setEditMode(!editMode)}
        className="btn btn-primary"
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          borderRadius: "50%",
          width: "60px",
          height: "60px",
          fontSize: "20px"
        }}
      >
        {editMode ? "💾" : "✏️"}
      </button>

    </div>
  );
}

export default App;