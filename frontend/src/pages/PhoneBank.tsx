import { useState, useEffect } from "react";
import { api } from "../lib/api";
export default function PhoneBank() {
  const [calls, setCalls] = useState<any[]>([]);
  useEffect(() => { api.get("/phoneBank").then(r => setCalls(r.data.calls || [])); }, []);
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Phone Banking</h1>
      <p className="text-gray-500">{calls.length} calls logged</p>
    </div>
  );
}