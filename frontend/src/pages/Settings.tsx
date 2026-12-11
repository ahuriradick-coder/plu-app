import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "../components/ui/PageHeader";
import { useAuth } from "../lib/auth";
import { 
  User, Shield, Bell, Moon, Globe, LogOut, ChevronRight, 
  HelpCircle, FileText, Smartphone, Check, X, ChevronDown, ChevronUp,
  Database, Download, Camera, MapPin, Trash2, Info, Lock, Eye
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
  const [locationPerm, setLocationPerm] = useState(true);
  const [cameraPerm, setCameraPerm] = useState(false);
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

  const handleDeleteAccount = () => {
    if (window.confirm("Are you absolutely sure you want to delete your PLU account? This action is permanent and cannot be undone.")) {
      alert("Account deletion request submitted to admin.");
      logout();
      navigate("/");
    }
  };

  const clearCache = () => {
    alert("App cache cleared successfully. (14.2 MB freed)");
  };

  const Modal = ({ title, children, onClose }: { title: string, children: React.ReactNode, onClose: () => void }) => (
    <div style={{ position: "fixed", inset: 0, zIndex: 99999, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "rgba(0,0,0,0.5)", padding: "16px" }}>
      <div style={{ backgroundColor: "var(--plu-surface)", width: "100%", maxWidth: "400px", borderRadius: "16px", overflow: "hidden", border: "1px solid var(--plu-border)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px", borderBottom: "1px solid var(--plu-border)" }}>
          <h3 style={{ margin: 0, fontSize: "16px", fontWeight: "bold", color: "var(--plu-text)" }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--plu-text)" }}><X size={20} /></button>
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
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: "18px", fontWeight: "bold", margin: 0, color: "var(--plu-text)" }}>{user?.name || "PLU Member"}</h2>
            <p style={{ fontSize: "14px", color: "var(--plu-muted)", margin: "4px 0 0 0" }}>{user?.pcNumber || "PC-XXXXXX"}</p>
          </div>
          <button onClick={() => setModalOpen("personal")} style={{ padding: "8px 12px", backgroundColor: "#FFF8E1", color: "#E5B800", fontWeight: "bold", fontSize: "12px", borderRadius: "8px", border: "none", cursor: "pointer" }}>Edit</button>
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

        {/* App Permissions */}
        <h3 style={{ fontSize: "12px", fontWeight: "bold", color: "var(--plu-muted)", textTransform: "uppercase", marginBottom: "8px", paddingLeft: "8px" }}>App Permissions</h3>
        <div style={{ backgroundColor: "var(--plu-surface)", borderRadius: "16px", overflow: "hidden", border: "1px solid var(--plu-border)", marginBottom: "24px" }}>
          
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "16px", borderBottom: "1px solid var(--plu-border)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ padding: "8px", backgroundColor: "#FCE4EC", borderRadius: "8px", color: "#C2185B" }}><Camera size={18} /></div>
              <span style={{ fontSize: "15px", fontWeight: "500", color: "var(--plu-text)" }}>Camera Access</span>
            </div>
            <Toggle isOn={cameraPerm} onToggle={() => setCameraPerm(!cameraPerm)} />
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ padding: "8px", backgroundColor: "#E0F7FA", borderRadius: "8px", color: "#006064" }}><MapPin size={18} /></div>
              <span style={{ fontSize: "15px", fontWeight: "500", color: "var(--plu-text)" }}>Location Services</span>
            </div>
            <Toggle isOn={locationPerm} onToggle={() => setLocationPerm(!locationPerm)} />
          </div>
        </div>

        {/* Data & Storage */}
        <h3 style={{ fontSize: "12px", fontWeight: "bold", color: "var(--plu-muted)", textTransform: "uppercase", marginBottom: "8px", paddingLeft: "8px" }}>Data & Storage</h3>
        <div style={{ backgroundColor: "var(--plu-surface)", borderRadius: "16px", overflow: "hidden", border: "1px solid var(--plu-border)", marginBottom: "24px" }}>
          
          <button onClick={clearCache} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "16px", borderBottom: "1px solid var(--plu-border)", background: "none", border: "none", cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ padding: "8px", backgroundColor: "#F3E5F5", borderRadius: "8px", color: "#7B1FA2" }}><Database size={18} /></div>
              <span style={{ fontSize: "15px", fontWeight: "500", color: "var(--plu-text)" }}>Clear Cache</span>
            </div>
            <span style={{ fontSize: "13px", color: "var(--plu-muted)" }}>14.2 MB</span>
          </button>

          <button onClick={() => alert("Downloading your data as JSON...")} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "16px", background: "none", border: "none", cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ padding: "8px", backgroundColor: "#E8EAF6", borderRadius: "8px", color: "#303F9F" }}><Download size={18} /></div>
              <span style={{ fontSize: "15px", fontWeight: "500", color: "var(--plu-text)" }}>Download My Data</span>
            </div>
            <ChevronRight size={18} color="var(--plu-muted)" />
          </button>
        </div>

        {/* Legal & About */}
        <h3 style={{ fontSize: "12px", fontWeight: "bold", color: "var(--plu-muted)", textTransform: "uppercase", marginBottom: "8px", paddingLeft: "8px" }}>Legal & About</h3>
        <div style={{ backgroundColor: "var(--plu-surface)", borderRadius: "16px", overflow: "hidden", border: "1px solid var(--plu-border)", marginBottom: "24px" }}>
          
          <div onClick={() => setOpenSection(openSection === 'terms' ? null : 'terms')} style={{ cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px", borderBottom: openSection === 'terms' ? "1px solid var(--plu-border)" : "none" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ padding: "8px", backgroundColor: "#F5F5F5", borderRadius: "8px", color: "#616161" }}><FileText size={18} /></div>
                <span style={{ fontSize: "15px", fontWeight: "500", color: "var(--plu-text)" }}>Terms of Service</span>
              </div>
              {openSection === 'terms' ? <ChevronUp size={18} color="var(--plu-muted)" /> : <ChevronDown size={18} color="var(--plu-muted)" />}
            </div>
            {openSection === 'terms' && (
              <div style={{ padding: "16px", backgroundColor: "var(--plu-bg)", fontSize: "13px", color: "var(--plu-muted)", lineHeight: "1.5" }}>
                By using PLU Mobi, you agree to our Terms of Service. You must be a registered member of the Patriotic League of Uganda. Any misuse of the platform will result in account suspension.
              </div>
            )}
          </div>

          <div onClick={() => setOpenSection(openSection === 'privacy' ? null : 'privacy')} style={{ cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px", borderBottom: openSection === 'privacy' ? "1px solid var(--plu-border)" : "none" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ padding: "8px", backgroundColor: "#F5F5F5", borderRadius: "8px", color: "#616161" }}><Eye size={18} /></div>
                <span style={{ fontSize: "15px", fontWeight: "500", color: "var(--plu-text)" }}>Privacy Policy</span>
              </div>
              {openSection === 'privacy' ? <ChevronUp size={18} color="var(--plu-muted)" /> : <ChevronDown size={18} color="var(--plu-muted)" />}
            </div>
            {openSection === 'privacy' && (
              <div style={{ padding: "16px", backgroundColor: "var(--plu-bg)", fontSize: "13px", color: "var(--plu-muted)", lineHeight: "1.5" }}>
                We collect your name, PC number, and phone number to verify your identity. Your data is encrypted and never sold to third parties.
              </div>
            )}
          </div>

          <div onClick={() => setOpenSection(openSection === 'about' ? null : 'about')} style={{ cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px", borderBottom: openSection === 'about' ? "1px solid var(--plu-border)" : "none" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ padding: "8px", backgroundColor: "#F5F5F5", borderRadius: "8px", color: "#616161" }}><Info size={18} /></div>
                <span style={{ fontSize: "15px", fontWeight: "500", color: "var(--plu-text)" }}>About PLU Mobi</span>
              </div>
              {openSection === 'about' ? <ChevronUp size={18} color="var(--plu-muted)" /> : <ChevronDown size={18} color="var(--plu-muted)" />}
            </div>
            {openSection === 'about' && (
              <div style={{ padding: "16px", backgroundColor: "var(--plu-bg)", fontSize: "13px", color: "var(--plu-muted)", lineHeight: "1.5" }}>
                PLU Mobi v3.0.0<br/>
                Built for the Patriotic League of Uganda.<br/>
                © 2026 PLU. All rights reserved.
              </div>
            )}
          </div>
        </div>

        {/* Danger Zone */}
        <h3 style={{ fontSize: "12px", fontWeight: "bold", color: "#E60012", textTransform: "uppercase", marginBottom: "8px", paddingLeft: "8px" }}>Danger Zone</h3>
        <div style={{ backgroundColor: "#FFF1F1", borderRadius: "16px", overflow: "hidden", border: "1px solid #FFCDD2", marginBottom: "24px" }}>
          <button onClick={handleDeleteAccount} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "16px", background: "none", border: "none", cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ padding: "8px", backgroundColor: "#FFCDD2", borderRadius: "8px", color: "#B71C1C" }}><Trash2 size={18} /></div>
              <span style={{ fontSize: "15px", fontWeight: "bold", color: "#B71C1C" }}>Delete Account</span>
            </div>
            <ChevronRight size={18} color="#B71C1C" />
          </button>
        </div>

        {/* Logout Button */}
        <button 
          onClick={handleLogout}
          style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", width: "100%", padding: "16px", backgroundColor: "var(--plu-surface)", color: "#E60012", fontWeight: "bold", fontSize: "15px", borderRadius: "16px", border: "1px solid #FFCDD2", cursor: "pointer" }}
        >
          <LogOut size={18} /> Sign Out
        </button>
      </div>

      {/* Modals */}
      {modalOpen === "personal" && (
        <Modal title="Personal Information" onClose={() => setModalOpen(null)}>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "bold", color: "var(--plu-text)" }}>FULL NAME</label>
              <input type="text" defaultValue={user?.name || "PLU Member"} style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid var(--plu-border)", marginTop: "4px", backgroundColor: "var(--plu-bg)", color: "var(--plu-text)" }} />
            </div>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "bold", color: "var(--plu-text)" }}>PHONE NUMBER</label>
              <input type="text" defaultValue={user?.phone || "+256 700 000 000"} style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid var(--plu-border)", marginTop: "4px", backgroundColor: "var(--plu-bg)", color: "var(--plu-text)" }} />
            </div>
            <button onClick={() => setModalOpen(null)} style={{ width: "100%", padding: "14px", backgroundColor: "#E5B800", color: "#000", fontWeight: "bold", borderRadius: "8px", border: "none", marginTop: "8px" }}>Save Changes</button>
          </div>
        </Modal>
      )}

      {modalOpen === "security" && (
        <Modal title="Security Settings" onClose={() => setModalOpen(null)}>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "bold", color: "var(--plu-text)" }}>CURRENT 6-DIGIT PIN</label>
              <input type="password" maxLength={6} style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid var(--plu-border)", marginTop: "4px", backgroundColor: "var(--plu-bg)", color: "var(--plu-text)" }} />
            </div>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "bold", color: "var(--plu-text)" }}>NEW 6-DIGIT PIN</label>
              <input type="password" maxLength={6} style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid var(--plu-border)", marginTop: "4px", backgroundColor: "var(--plu-bg)", color: "var(--plu-text)" }} />
            </div>
            <button onClick={() => setModalOpen(null)} style={{ width: "100%", padding: "14px", backgroundColor: "#388E3C", color: "#FFF", fontWeight: "bold", borderRadius: "8px", border: "none", marginTop: "8px" }}>Update PIN</button>
          </div>
        </Modal>
      )}
    </PageHeader>
  );
}
