function Skills({ skills }) {
  return (
    <div className="card shadow p-3 m-3">
      <h5>Skills</h5>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}
export default Skills;