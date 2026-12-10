import { useState, useEffect } from "react";
import { api } from "../lib/api";

export default function Stories() {
  const [stories, setStories] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  const load = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/stories");
      setStories(data.stories || []);
    } catch (e: any) {
      setMsg("Failed to load stories: " + (e?.response?.data?.error || e.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const submit = async (e: any) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    try {
      await api.post("/stories", { title, body });
      setTitle(""); setBody(""); setMsg("Story published!");
      load();
    } catch (e: any) {
      setMsg(e?.response?.data?.error || "Failed to publish");
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Stories</h1>

      {msg && <div className="p-3 mb-4 bg-blue-100 dark:bg-blue-900 rounded">{msg}</div>}

      <form onSubmit={submit} className="border rounded p-4 mb-6 bg-white dark:bg-gray-800">
        <h2 className="font-semibold mb-2">Share a story</h2>
        <input className="border p-2 w-full rounded mb-2" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
        <textarea className="border p-2 w-full rounded mb-2" rows={4} placeholder="Your story..." value={body} onChange={e => setBody(e.target.value)} />
        <button className="bg-blue-600 text-white px-4 py-2 rounded" type="submit">Publish</button>
      </form>

      {loading && <p>Loading stories...</p>}
      {!loading && stories.length === 0 && <p className="text-gray-500">No stories yet. Be the first to share.</p>}

      <div className="space-y-4">
        {stories.map((s) => (
          <article key={s.id} className="border rounded p-4 bg-white dark:bg-gray-800">
            <h3 className="font-bold text-lg">{s.title}</h3>
            <p className="text-sm text-gray-500 mb-2">
              {new Date(s.createdAt).toLocaleDateString()}
            </p>
            <p className="whitespace-pre-wrap">{s.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}