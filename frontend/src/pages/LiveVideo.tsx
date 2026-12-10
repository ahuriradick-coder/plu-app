import { useState } from "react";
import { api } from "../lib/api";

export default function LiveVideo() {
  const [channel, setChannel] = useState("");
  const [token, setToken] = useState<any>(null);
  const [error, setError] = useState("");

  const join = async () => {
    try {
      setError("");
      const { data } = await api.post("/liveVideo/token", { channelName: channel });
      setToken(data);
    } catch (e: any) {
      setError(e?.response?.data?.error || "Failed to get token");
    }
  };

  return (
    <div className="p-6 max-w-2xl">
      <h1 className="text-2xl font-bold mb-4">Live Video</h1>
      <p className="text-gray-500 mb-4">Join or start a live PLU broadcast.</p>
      <input
        className="border p-2 w-full rounded mb-3"
        placeholder="Channel name (e.g. plu-rally-2026)"
        value={channel}
        onChange={(e) => setChannel(e.target.value)}
      />
      <button onClick={join} className="bg-blue-600 text-white px-4 py-2 rounded">
        Get Token &amp; Join
      </button>
      {error && <div className="mt-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}
      {token && (
        <div className="mt-4 p-3 bg-green-100 rounded">
          <p><b>Channel:</b> {token.channel}</p>
          <p><b>UID:</b> {token.uid}</p>
          <p className="text-sm text-gray-600 mt-2">
            To render live video, install <code>agora-rtc-react</code> and pass this token to <code>useRTCClient</code>.
          </p>
        </div>
      )}
    </div>
  );
}