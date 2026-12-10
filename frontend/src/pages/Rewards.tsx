import { useState, useEffect } from "react";
import { api } from "../lib/api";

export default function Rewards() {
  const [rewards, setRewards] = useState<any[]>([]);
  const [myPoints, setMyPoints] = useState<number>(0);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setLoading(true);
      const [{ data: rewardsData }, { data: pointsData }] = await Promise.all([
        api.get("/rewards").catch(() => ({ data: { rewards: [] } })),
        api.get("/points/me").catch(() => ({ data: { total: 0 } })),
      ]);
      setRewards(rewardsData.rewards || []);
      setMyPoints(pointsData.total || 0);
    } catch (e: any) {
      setMsg("Failed to load rewards");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const redeem = async (id: string, cost: number) => {
    if (myPoints < cost) {
      setMsg(`You need ${cost - myPoints} more points`);
      return;
    }
    try {
      await api.post(`/rewards/redeem/${id}`);
      setMsg("Reward redeemed! Check notifications for fulfillment.");
      load();
    } catch (e: any) {
      setMsg(e?.response?.data?.error || "Redemption failed");
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">Rewards Catalog</h1>
      <p className="text-gray-500 mb-4">
        Your balance: <b className="text-blue-600">{myPoints} points</b>
      </p>

      {msg && <div className="p-3 mb-4 bg-blue-100 dark:bg-blue-900 rounded">{msg}</div>}

      {loading && <p>Loading rewards...</p>}
      {!loading && rewards.length === 0 && (
        <p className="text-gray-500">No rewards available yet. Check back soon.</p>
      )}

      <div className="grid md:grid-cols-3 gap-4">
        {rewards.map((r) => (
          <div key={r.id} className="border rounded p-4 bg-white dark:bg-gray-800 flex flex-col">
            <h3 className="font-bold text-lg mb-1">{r.name}</h3>
            <p className="text-sm text-gray-500 mb-3">{r.description || "No description"}</p>
            <div className="mt-auto">
              <p className="font-bold mb-2">{r.pointsCost} points</p>
              <button
                onClick={() => redeem(r.id, r.pointsCost)}
                disabled={myPoints < r.pointsCost}
                className="w-full bg-blue-600 text-white px-3 py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {myPoints >= r.pointsCost ? "Redeem" : `Need ${r.pointsCost - myPoints} more`}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}