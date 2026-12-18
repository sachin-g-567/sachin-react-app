import { useState } from "react";

function SkillList({ skills, onDelete }) {
  if (skills.length === 0) {
    return <p className="empty-state">No skills added yet.</p>;
  }

  return (
    <ul className="item-list">
      {skills.map((skill) => (
        <li key={skill.id} className="item-row">
          <span>{skill.name}</span>
          <button
            type="button"
            className="btn-danger"
            onClick={() => onDelete(skill.id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

function App() {
  const [skills, setSkills] = useState([
    { id: 1, name: "React" },
    { id: 2, name: "Python" },
    { id: 3, name: "FastAPI" },
  ]);
  const [newSkill, setNewSkill] = useState("");

  function handleAdd(e) {
    e.preventDefault();
    if (!newSkill.trim()) return;

    setSkills((prev) => [...prev, { id: Date.now(), name: newSkill.trim() }]);
    setNewSkill("");
  }

  function handleDelete(id) {
    setSkills((prev) => prev.filter((skill) => skill.id !== id));
  }

  return (
    <div className="card-body">
      <form className="input-group" onSubmit={handleAdd}>
        <input
          className="text-input"
          type="text"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          placeholder="Add a skill..."
        />
        <button className="btn-primary" type="submit">
          Add
        </button>
      </form>

      <SkillList skills={skills} onDelete={handleDelete} />
    </div>
  );
}

export default App;
