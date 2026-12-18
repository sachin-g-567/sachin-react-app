import { useMemo, useState } from "react";

function TaskTable({ tasks = [] }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  // Derived state: computed directly from props/state, NOT stored in a second useState!
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesText = task.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesStatus = status === "all" || task.status === status;
      return matchesText && matchesStatus;
    });
  }, [tasks, search, status]);

  return (
    <div>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Filter by title..."
      />
	  
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="all">All</option>
        <option value="open">Open</option>
        <option value="done">Done</option>
      </select>
		<br/><br/>
      <table>
        <tbody>
          {filteredTasks.map((t) => (
            <tr key={t.id}>
              <td>{t.title}</td>
              <td>{t.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TaskTable;