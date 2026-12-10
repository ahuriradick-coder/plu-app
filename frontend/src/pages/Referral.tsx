import { useState, useEffect } from "react";
import { api } from "../lib/api";
export default function Referral() {
  const [code, setCode] = useState("");
  useEffect(() => { api.get("/referrals/my-code").then(r => setCode(r.data.code)); }, []);
  return <div className="p-6"><h1 className="text-2xl font-bold mb-4">Referral</h1><p>Your code: <b>{code}</b></p></div>;
}