import { useState, useEffect } from "react";
import { useAuth } from "../lib/auth";
import { Loader2, CheckCircle, Users, XCircle } from "lucide-react";
import { api } from "../lib/apiBase";

const AGE_GROUPS = ["18-25", "26-35", "36-45", "46-55", "56-65", "66-plus"];

const DISTRICTS = [
  "Abim","Adjumani","Agago","Alebtong","Amolatar","Amudat","Amuria","Amuru","Apac","Arua","Arua City","Budaka","Bududa","Bugiri","Bugweri","Buhweju","Buikwe","Bukedea","Bukomansimbi","Bukwo","Bulambuli","Buliisa","Bundibugyo","Bunyangabu","Bushenyi","Busia","Butaleja","Butambala","Butebo","Buvuma","Buyende","Dokolo","Fort Portal City","Gomba","Gulu","Gulu City","Hoima","Hoima City","Ibanda","Iganga","Isingiro","Jinja","Jinja City","Kaabong","Kabale","Kabarole","Kaberamaido","Kagadi","Kakumiro","Kalaki","Kalangala","Kaliro","Kalungu","Kampala","Kamuli","Kamwenge","Kanungu","Kapelebyong","Karenga","Kasanda","Kasese","Katakwi","Kayunga","Kazo","Kibaale","Kiboga","Kibuku","Kikuube","Kiruhura","Kiryandongo","Kisoro","Kitagwenda","Kitgum","Koboko","Kole","Kotido","Kumi","Kwania","Kween","Kyankwanzi","Kyegegwa","Kyenjojo","Kyotera","Lamwo","Lira","Lira City","Luuka","Luwero","Lwengo","Lyantonde","Madi-Okollo","Manafwa","Maracha","Masaka","Masaka City","Masindi","Masindi City","Mayuge","Mbale","Mbale City","Mbarara","Mbarara City","Mitooma","Mityana","Moroto","Moyo","Mpigi","Mubende","Mubende City","Mukono","Nabilatuk","Nakapiripirit","Nakaseke","Nakasongola","Namayingo","Namisindwa","Namutumba","Napak","Nebbi","Ngora","Ntoroko","Ntungamo","Nwoya","Obongi","Omoro","Otuke","Oyam","Pader","Pakwach","Pallisa","Rakai","Rubanda","Rubirizi","Rukiga","Rukungiri","Rwampara","Sembabule","Serere","Sheema","Sironko","Soroti","Soroti City","Ssembabule","Terego","Tororo","Tororo City","Wakiso","Yumbe","Zombo","Not listed"
];

const NIN_REGEX = /^[A-Z][MF][A-Z0-9]{12}$/;

export default function Endorse() {
  const { member } = useAuth() as any;
  const [form, setForm] = useState({
    firstName: (member?.name || "").split(" ")[0] || "",
    lastName: (member?.name || "").split(" ").slice(1).join(" ") || "",
    gender: "",
    nin: "",
    ageGroup: "",
    district: "",
    message: "",
    consentGiven: false,
    consentPublish: false,
    website: "",
  });
  const [districtSearch, setDistrictSearch] = useState("");
  const [showDistrictList, setShowDistrictList] = useState(false);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState("");
  const [endorseCount, setEndorseCount] = useState<number | null>(null);

  useEffect(function() {
    fetch(api("/endorsements?limit=1"))
      .then(function(r) { return r.ok ? r.json() : null; })
      .then(function(d) { if (d && d.meta) setEndorseCount(d.meta.total); })
      .catch(function() {});
  }, []);

  const filteredDistricts = districtSearch
    ? DISTRICTS.filter(function(d) { return d.toLowerCase().includes(districtSearch.toLowerCase()); })
    : DISTRICTS;

  const ninValid = NIN_REGEX.test(form.nin);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.consentGiven) { setErr("You must agree to the declaration before endorsing."); return; }
    if (!ninValid) { setErr("NIN must be 14 characters and match format (e.g., CM12345678ABCD)."); return; }
    setBusy(true);
    setErr("");
    try {
      const idempotencyKey = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36);
      const res = await fetch(api("/endorsements"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify({
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          gender: form.gender || undefined,
          nin: form.nin.toUpperCase().trim(),
          ageGroup: form.ageGroup,
          district: form.district,
          message: form.message.trim() || undefined,
          consentGiven: true,
          consentPublish: form.consentPublish,
          source: "WEB",
          website: form.website,
        }),
      });
      if (res.status === 409) {
        setErr("You have already endorsed PLU. Thank you for your support.");
        return;
      }
      if (!res.ok) {
        const e = await res.json().catch(function() { return {}; });
        const details = Array.isArray(e.errors) && e.errors.length > 0
          ? e.errors.map(function(x: { field: string; message: string }) { return x.field + ": " + x.message; }).join("; ")
          : (e.error || "Failed to submit.");
        setErr(details);
        return;
      }
      setOk(true);
    } catch (ex: any) {
      setErr(ex.message || "Failed to submit. Check your connection.");
    } finally {
      setBusy(false);
    }
  }

  if (ok) {
    return (
      <div className="card p-8 text-center space-y-4">
        <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto" />
        <h2 className="text-2xl font-black text-ink-900">Endorsement Recorded</h2>
        <p className="text-ink-600">Thank you, {form.firstName}. Your endorsement of the Patriotic League of Uganda has been recorded.</p>
        <p className="text-sm text-ink-500">You are now part of the movement.</p>
        <button onClick={function() { setOk(false); }} className="px-4 py-2 bg-ink-900 text-white font-bold rounded-xl hover:bg-ink-800 transition">
          Endorse Someone Else
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="card p-5 bg-ink-900 text-white">
        <h1 className="text-xl font-bold">Endorse the Patriotic League of Uganda</h1>
        <p className="text-sm text-ink-300 mt-1">Add your name to the movement for a better Uganda.</p>
        {endorseCount !== null && (
          <p className="text-sm text-plu-yellow font-bold mt-3 flex items-center gap-2">
            <Users className="w-4 h-4" /> {endorseCount.toLocaleString()} Ugandans have endorsed PLU
          </p>
        )}
      </div>

      {err && (
        <div className="p-4 bg-rose-50 text-rose-700 rounded-xl text-sm border border-rose-200 flex items-start gap-2">
          <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <span>{err}</span>
        </div>
      )}

      <form onSubmit={submit} className="card p-5 space-y-4">
        {/* Section 1: Who you are */}
        <div>
          <h3 className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-3">Who you are</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-ink-700">First Name *</label>
              <input required className="input mt-1" minLength={2} maxLength={80} value={form.firstName} onChange={function(e) { setForm({ ...form, firstName: e.target.value }); }} />
            </div>
            <div>
              <label className="text-xs font-bold text-ink-700">Surname *</label>
              <input required className="input mt-1" minLength={2} maxLength={80} value={form.lastName} onChange={function(e) { setForm({ ...form, lastName: e.target.value }); }} />
            </div>
          </div>
          <div className="mt-3">
            <label className="text-xs font-bold text-ink-700">National ID Number (NIN) *</label>
            <input
              required
              className={"input mt-1 font-mono uppercase " + (form.nin.length > 0 && !ninValid ? "border-rose-400" : form.nin.length === 14 && ninValid ? "border-emerald-400" : "")}
              maxLength={14}
              placeholder="CM12345678ABCD"
              value={form.nin}
              onChange={function(e) { setForm({ ...form, nin: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "") }); }}
            />
            <p className={"text-xs mt-1 " + (form.nin.length > 0 && !ninValid ? "text-rose-600" : "text-ink-500")}>
              {form.nin.length === 0 ? "14 characters. Second character must be M or F." : ninValid ? "Valid format" : "Invalid format (14 chars, 2nd char M or F)"}
            </p>
          </div>
          <div className="mt-3">
            <label className="text-xs font-bold text-ink-700">Gender (optional)</label>
            <select className="input mt-1" value={form.gender} onChange={function(e) { setForm({ ...form, gender: e.target.value }); }}>
              <option value="">Prefer not to say</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
            </select>
          </div>
        </div>

        {/* Section 2: Where */}
        <div className="pt-3 border-t border-ink-100">
          <h3 className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-3">Where you're from</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="relative">
              <label className="text-xs font-bold text-ink-700">District *</label>
              <input
                required
                className="input mt-1"
                placeholder="Type to search..."
                value={form.district || districtSearch}
                onChange={function(e) { setForm({ ...form, district: "" }); setDistrictSearch(e.target.value); setShowDistrictList(true); }}
                onFocus={function() { setShowDistrictList(true); }}
                onBlur={function() { setTimeout(function() { setShowDistrictList(false); }, 150); }}
              />
              {showDistrictList && (
                <div className="absolute z-20 left-0 right-0 mt-1 max-h-60 overflow-y-auto bg-white border border-ink-200 rounded-lg shadow-lg">
                  {filteredDistricts.slice(0, 30).map(function(d) {
                    return (
                      <button key={d} type="button" onClick={function() { setForm({ ...form, district: d }); setDistrictSearch(""); setShowDistrictList(false); }} className="w-full text-left px-3 py-2 hover:bg-plu-yellow/20 text-sm">
                        {d}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            <div>
              <label className="text-xs font-bold text-ink-700">Age Group *</label>
              <select className="input mt-1" value={form.ageGroup} onChange={function(e) { setForm({ ...form, ageGroup: e.target.value }); }} required>
                <option value="">Select</option>
                {AGE_GROUPS.map(function(a) { return <option key={a} value={a}>{a}</option>; })}
              </select>
            </div>
          </div>
        </div>

        {/* Section 3: Message */}
        <div className="pt-3 border-t border-ink-100">
          <h3 className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-3">Your message (optional)</h3>
          <textarea
            className="input"
            rows={3}
            maxLength={500}
            placeholder="Why do you support PLU?"
            value={form.message}
            onChange={function(e) { setForm({ ...form, message: e.target.value }); }}
          />
          <p className="text-xs text-ink-400 mt-1">{form.message.length}/500</p>
          <label className="flex items-center gap-2 mt-2 cursor-pointer">
            <input type="checkbox" checked={form.consentPublish} onChange={function(e) { setForm({ ...form, consentPublish: e.target.checked }); }} className="w-4 h-4" />
            <span className="text-xs text-ink-600">Publish my endorsement publicly</span>
          </label>
        </div>

        {/* Section 4: Declaration */}
        <div className="pt-3 border-t border-ink-100">
          <h3 className="text-xs font-bold text-ink-500 uppercase tracking-wider mb-3">Declaration</h3>
          <label className="flex items-start gap-2 cursor-pointer">
            <input type="checkbox" required checked={form.consentGiven} onChange={function(e) { setForm({ ...form, consentGiven: e.target.checked }); }} className="w-4 h-4 mt-0.5" />
            <span className="text-xs text-ink-600 leading-relaxed">
              I declare that I am a Ugandan citizen, the information provided is true and accurate, and I consent to my endorsement being recorded for PLU's membership records in accordance with the Privacy Policy and Terms of Service.
            </span>
          </label>
        </div>

        {/* Honeypot */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }}
          value={form.website}
          onChange={function(e) { setForm({ ...form, website: e.target.value }); }}
        />

        <button type="submit" disabled={busy} className="btn-primary w-full flex items-center justify-center gap-2">
          {busy ? <Loader2 className="animate-spin w-5 h-5" /> : null}
          {busy ? "Recording..." : "Record My Endorsement"}
        </button>
      </form>
    </div>
  );
}