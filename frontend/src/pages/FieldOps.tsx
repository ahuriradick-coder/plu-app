import { useState, useEffect } from "react";
import { api } from "../lib/api";
export default function FieldOps() {
  const [tasks, setTasks] = useState<any[]>([]);
  useEffect(() => { api.get("/fieldOps").then(r => setTasks(r.data.tasks || [])); }, []);
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Field Operations</h1>
      <p className="text-gray-500">{tasks.length} active tasks</p>
    </div>
  );
}