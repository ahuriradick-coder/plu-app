import { useState, useEffect } from "react";
import { api } from "../lib/api";

export default function Passkey() {
  const [creds, setCreds] = useState<any[]>([]);
  const [msg, setMsg] = useState("");

  const load = async () => {
    try { const { data } = await api.get("/passkey"); setCreds(data.credentials || []); } catch {}
  };
  useEffect(() => { load(); }, []);

  const register = async () => {
    if (!window.PublicKeyCredential) {
      setMsg("This browser doesn't support WebAuthn");
      return;
    }
    try {
      // Minimal registration — real flow uses @simplewebauthn/browser
      const cred = await navigator.credentials.create({
        publicKey: {
          challenge: crypto.getRandomValues(new Uint8Array(32)),
          rp: { name: "PLU" },
          user: {
            id: crypto.getRandomValues(new Uint8Array(16)),
            name: "member",
            displayName: "PLU Member",
          },
          pubKeyCredParams: [{ alg: -7, type: "public-key" }],
          authenticatorSelection: { userVerification: "preferred" },
          timeout: 60000,
          attestation: "none",
        },
      });
      if (cred) {
        const id = btoa(String.fromCharCode(...new Uint8Array((cred as any).rawId)));
        await api.post("/passkey/register", { credentialId: id });
        setMsg("Passkey registered!");
        load();
      }
    } catch (e: any) {
      setMsg("Error: " + e.message);
    }
  };

  return (
    <div className="p-6 max-w-2xl">
      <h1 className="text-2xl font-bold mb-4">Passkey Login</h1>
      <p className="text-gray-500 mb-4">Register a passkey to log in without a password.</p>
      <button onClick={register} className="bg-blue-600 text-white px-4 py-2 rounded">
        Register a Passkey
      </button>
      {msg && <div className="mt-4 p-3 bg-blue-100 rounded">{msg}</div>}
      <h2 className="text-lg font-bold mt-6 mb-2">My Passkeys</h2>
      {creds.length === 0 && <p className="text-gray-500">No passkeys registered yet.</p>}
      <ul className="space-y-2">
        {creds.map((c) => (
          <li key={c.id} className="border rounded p-2 text-sm">
            {c.credentialId.slice(0, 30)}…
          </li>
        ))}
      </ul>
    </div>
  );
}