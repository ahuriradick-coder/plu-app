import { useState, useEffect } from "react";
import { api } from "../lib/api";
export default function Canvassing() {
  const [contacts, setContacts] = useState<any[]>([]);
  useEffect(() => { api.get("/canvassing").then(r => setContacts(r.data.contacts || [])); }, []);
  return <div className="p-6"><h1 className="text-2xl font-bold mb-4">Canvassing</h1><p>{contacts.length} contacts</p></div>;
}