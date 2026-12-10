import { useState } from "react";
import { BarChart, CheckCircle2 } from "lucide-react";

export default function PolicyVoting() {
  const [inputVal, setInputVal] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <BarChart className="w-8 h-8" style={{ color: "#1d9bf0" }} />
        <h1 className="text-2xl font-extrabold text-white">Policy Voting</h1>
      </div>

      <div className="bg-[#16181c] border border-[#333333] p-6 rounded-2xl mb-6">
        <p className="text-[#71767b] mb-4">
          Welcome to the Policy Voting page. Use the form below to interact with this module.
        </p>

        {success && (
          <div className="mb-4 p-3 rounded-lg bg-[#00ba7c]/20 border border-[#00ba7c]/50 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#00ba7c]" />
            <span className="text-[#00ba7c] text-sm">Action completed successfully!</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-white mb-1.5">Enter Details</label>
            <input
              type="text"
              required
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Type here..."
              className="w-full px-4 py-3 bg-black border border-[#333333] rounded-lg text-white placeholder-[#666666] focus:outline-none focus:border-[]"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 text-black font-bold rounded-full transition-opacity hover:opacity-90 flex items-center justify-center gap-2"
            style={{ backgroundColor: "#1d9bf0" }}
          >
            <BarChart className="w-5 h-5" />
            Submit to Policy Voting
          </button>
        </form>
      </div>
    </div>
  );
}
