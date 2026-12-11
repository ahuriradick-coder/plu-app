import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "../components/ui/PageHeader";
import { useAuth } from "../lib/auth";
import { 
  User, Shield, Bell, Moon, Globe, LogOut, ChevronRight, 
  HelpCircle, FileText, Smartphone, Check, X, ChevronDown, ChevronUp
} from "lucide-react";

// Reusable Toggle Switch Component
function Toggle({ isOn, onToggle }: { isOn: boolean, onToggle: () => void }) {
  return (
    <div 
      onClick={onToggle}
      style={{
        width: "48px", height: "28px", borderRadius: "14px", 
        backgroundColor: isOn ? "#10B981" : "#E5E7EB",
        padding: "2px", cursor: "pointer", transition: "background-color 0.2s ease",
        display: "flex", alignItems: "center", justifyContent: isOn ? "flex-end" : "flex-start"
      }}
    >
      <div style={{
        width: "24px", height: "24px", borderRadius: "50%", backgroundColor: "#FFF",
        boxShadow: "0 2px 4px rgba(0,0,0,0.2)", transition: "all 0.2s ease"
      }} />
    </div>
  );
}

export default function Settings() {
  const navigate = useNavigate();
  const logout = useAuth((state: any) => state.logout);
  const user = useAuth((state: any) => state.user);
  
  // State
  const [darkMode, setDarkMode] = useState(false);
  const [pushNotifs, setPushNotifs] = useState(true);
  const [modalOpen, setModalOpen] = useState<string | null>(null);
  const [language, setLanguage] = useState("English");
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const Modal = ({ title, children, onClose }: { title: string, children: React.ReactNode, onClose: () => void }) => (
    <div style={{ position: "fixed", inset: 0, zIndex: 99999, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "rgba(0,0,0,0.5)", padding: "16px" }}>
      <div style={{ backgroundColor: "#FFF", width: "100%", maxWidth: "400px", borderRadius: "16px", overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px", borderBottom: "1px solid #E5E5E5" }}>
          <h3 style={{ margin: 0, fontSize: "16px", fontWeight: "bold" }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={20} /></button>
        </div>
        <div style={{ padding: "20px" }}>{children}</div>
      </div>
    </div>
  );

  return (
    <PageHeader title="Settings" description="Manage your account and preferences">
      <div className="w-full max-w-md mx-auto px-4 pt-4 pb-32 animate-page-in" style={{ backgroundColor: "var(--plu-bg)", minHeight: "100vh" }}>
        
        {/* Profile Card */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px", padding: "20px", marginBottom: "24px", backgroundColor: "var(--plu-surface)", borderRadius: "16px", border: "1px solid var(--plu-border)" }}>
          <div style={{ width: "64px", height: "64px", borderRadius: "50%", backgroundColor: "#FFF8E1", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <User size={32} color="#E5B800" />
          </div>
          <div>
            <h2 style={{ fontSize: "18px", fontWeight: "bold", margin: 0, color: "var(--plu-text)" }}>{user?.name || "PLU Member"}</h2>
            <p style={{ fontSize: "14px", color: "var(--plu-muted)", margin: "4px 0 0 0" }}>{user?.pcNumber || "PC-XXXXXX"}</p>
          </div>
        </div>

        {/* Account Section */}
        <h3 style={{ fontSize: "12px", fontWeight: "bold", color: "var(--plu-muted)", textTransform: "uppercase", marginBottom: "8px", paddingLeft: "8px" }}>Account</h3>
        <div style={{ backgroundColor: "var(--plu-surface)", borderRadius: "16px", overflow: "hidden", border: "1px solid var(--plu-border)", marginBottom: "24px" }}>
          
          <button onClick={() => setModalOpen("personal")} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "16px", borderBottom: "1px solid var(--plu-border)", background: "none", border: "none", cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ padding: "8px", backgroundColor: "#E3F2FD", borderRadius: "8px", color: "#1976D2" }}><User size={18} /></div>
              <span style={{ fontSize: "15px", fontWeight: "500", color: "var(--plu-text)" }}>Personal Information</span>
            </div>
            <ChevronRight size={18} color="var(--plu-muted)" />
          </button>

          <button onClick={() => setModalOpen("security")} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "16px", background: "none", border: "none", cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ padding: "8px", backgroundColor: "#E8F5E9", borderRadius: "8px", color: "#388E3C" }}><Shield size={18} /></div>
              <span style={{ fontSize: "15px", fontWeight: "500", color: "var(--plu-text)" }}>Security & Privacy</span>
            </div>
            <ChevronRight size={18} color="var(--plu-muted)" />
          </button>
        </div>

        {/* Preferences Section */}
        <h3 style={{ fontSize: "12px", fontWeight: "bold", color: "var(--plu-muted)", textTransform: "uppercase", marginBottom: "8px", paddingLeft: "8px" }}>Preferences</h3>
        <div style={{ backgroundColor: "var(--plu-surface)", borderRadius: "16px", overflow: "hidden", border: "1px solid var(--plu-border)", marginBottom: "24px" }}>
          
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "16px", borderBottom: "1px solid var(--plu-border)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ padding: "8px", backgroundColor: "#FFF3E0", borderRadius: "8px", color: "#F57C00" }}><Bell size={18} /></div>
              <span style={{ fontSize: "15px", fontWeight: "500", color: "var(--plu-text)" }}>Push Notifications</span>
            </div>
            <Toggle isOn={pushNotifs} onToggle={() => setPushNotifs(!pushNotifs)} />
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "16px", borderBottom: "1px solid var(--plu-border)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ padding: "8px", backgroundColor: "#E8EAF6", borderRadius: "8px", color: "#303F9F" }}><Moon size={18} /></div>
              <span style={{ fontSize: "15px", fontWeight: "500", color: "var(--plu-text)" }}>Dark Mode</span>
            </div>
            <Toggle isOn={darkMode} onToggle={toggleDarkMode} />
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ padding: "8px", backgroundColor: "#E0F2F1", borderRadius: "8px", color: "#00796B" }}><Globe size={18} /></div>
              <span style={{ fontSize: "15px", fontWeight: "500", color: "var(--plu-text)" }}>Language</span>
            </div>
            <select value={language} onChange={(e) => setLanguage(e.target.value)} style={{ padding: "8px", borderRadius: "8px", border: "1px solid var(--plu-border)", backgroundColor: "var(--plu-surface)", color: "var(--plu-text)" }}>
              <option>English</option>
              <option>Luganda</option>
              <option>Swahili</option>
            </select>
          </div>
        </div>

        {/* Support Section */}
        <h3 style={{ fontSize: "12px", fontWeight: "bold", color: "var(--plu-muted)", textTransform: "uppercase", marginBottom: "8px", paddingLeft: "8px" }}>Support</h3>
        <div style={{ backgroundColor: "var(--plu-surface)", borderRadius: "16px", overflow: "hidden", border: "1px solid var(--plu-border)", marginBottom: "24px" }}>
          
          <div onClick={() => setOpenSection(openSection === 'help' ? null : 'help')} style={{ cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px", borderBottom: openSection === 'help' ? "1px solid var(--plu-border)" : "none" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ padding: "8px", backgroundColor: "#F5F5F5", borderRadius: "8px", color: "#616161" }}><HelpCircle size={18} /></div>
                <span style={{ fontSize: "15px", fontWeight: "500", color: "var(--plu-text)" }}>Help & Support</span>
              </div>
              {openSection === 'help' ? <ChevronUp size={18} color="var(--plu-muted)" /> : <ChevronDown size={18} color="var(--plu-muted)" />}
            </div>
            {openSection === 'help' && (
              <div style={{ padding: "16px", backgroundColor: "var(--plu-bg)", fontSize: "14px", color: "var(--plu-muted)" }}>
                For assistance, contact us at <br/><strong>support@plu.org</strong> or call <strong>0800-PLU-HELP</strong>.
              </div>
            )}
          </div>

          <div onClick={() => setOpenSection(openSection === 'terms' ? null : 'terms')} style={{ cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px", borderBottom: openSection === 'terms' ? "1px solid var(--plu-border)" : "none" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ padding: "8px", backgroundColor: "#F5F5F5", borderRadius: "8px", color: "#616161" }}><FileText size={18} /></div>
                <span style={{ fontSize: "15px", fontWeight: "500", color: "var(--plu-text)" }}>Terms & Policies</span>
              </div>
              {openSection === 'terms' ? <ChevronUp size={18} color="var(--plu-muted)" /> : <ChevronDown size={18} color="var(--plu-muted)" />}
            </div>
            {openSection === 'terms' && (
              <div style={{ padding: "16px", backgroundColor: "var(--plu-bg)", fontSize: "14px", color: "var(--plu-muted)" }}>
                By using PLU Mobi, you agree to our Terms of Service and Privacy Policy. Your data is handled securely and in accordance with Ugandan law.
              </div>
            )}
          </div>
        </div>

        {/* Logout Button */}
        <button 
          onClick={handleLogout}
          style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", width: "100%", padding: "16px", backgroundColor: "#FFF1F1", color: "#E60012", fontWeight: "bold", fontSize: "15px", borderRadius: "16px", border: "1px solid #FFCDD2", cursor: "pointer" }}
        >
          <LogOut size={18} /> Sign Out
        </button>
        <p style={{ textAlign: "center", fontSize: "12px", color: "var(--plu-muted)", marginTop: "24px" }}>PLU Mobi v3.0.0</p>
      </div>

      {/* Modals */}
      {modalOpen === "personal" && (
        <Modal title="Personal Information" onClose={() => setModalOpen(null)}>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "bold" }}>FULL NAME</label>
              <input type="text" defaultValue={user?.name || "PLU Member"} style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #E5E5E5", marginTop: "4px" }} />
            </div>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "bold" }}>PHONE NUMBER</label>
              <input type="text" defaultValue={user?.phone || "+256 700 000 000"} style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #E5E5E5", marginTop: "4px" }} />
            </div>
            <button onClick={() => setModalOpen(null)} style={{ width: "100%", padding: "14px", backgroundColor: "#E5B800", color: "#000", fontWeight: "bold", borderRadius: "8px", border: "none", marginTop: "8px" }}>Save Changes</button>
          </div>
        </Modal>
      )}

      {modalOpen === "security" && (
        <Modal title="Security Settings" onClose={() => setModalOpen(null)}>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "bold" }}>CURRENT 6-DIGIT PIN</label>
              <input type="password" maxLength={6} style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #E5E5E5", marginTop: "4px" }} />
            </div>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "bold" }}>NEW 6-DIGIT PIN</label>
              <input type="password" maxLength={6} style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #E5E5E5", marginTop: "4px" }} />
            </div>
            <button onClick={() => setModalOpen(null)} style={{ width: "100%", padding: "14px", backgroundColor: "#388E3C", color: "#FFF", fontWeight: "bold", borderRadius: "8px", border: "none", marginTop: "8px" }}>Update PIN</button>
          </div>
        </Modal>
      )}
    </PageHeader>
  );
}
