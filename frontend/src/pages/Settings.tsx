import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "../components/ui/PageHeader";
import { useAuth } from "../lib/auth";
import { 
  User, Shield, Bell, Moon, Globe, LogOut, ChevronRight, 
  HelpCircle, FileText, Smartphone, Check
} from "lucide-react";

export default function Settings() {
  const navigate = useNavigate();
  const logout = useAuth((state: any) => state.logout);
  const user = useAuth((state: any) => state.user);
  
  // State for interactive toggles
  const [darkMode, setDarkMode] = useState(false);
  const [pushNotifs, setPushNotifs] = useState(true);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <PageHeader title="Settings" description="Manage your account and preferences">
      <div className="w-full max-w-md mx-auto px-4 pt-4 pb-32 animate-page-in" style={{ backgroundColor: "#F7F7F7", minHeight: "100vh" }}>
        
        {/* Profile Card */}
        <div style={{ 
          display: "flex", alignItems: "center", gap: "16px", padding: "20px", 
          marginBottom: "24px", backgroundColor: "#FFFFFF", borderRadius: "16px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.03)", border: "1px solid #E5E5E5"
        }}>
          <div style={{ 
            width: "64px", height: "64px", borderRadius: "50%", backgroundColor: "#FFF8E1", 
            display: "flex", alignItems: "center", justifyContent: "center" 
          }}>
            <User size={32} color="#E5B800" />
          </div>
          <div>
            <h2 style={{ fontSize: "18px", fontWeight: "bold", margin: 0, color: "#111" }}>
              {user?.name || "PLU Member"}
            </h2>
            <p style={{ fontSize: "14px", color: "#666", margin: "4px 0 0 0" }}>
              {user?.pcNumber || "PC-XXXXXX"}
            </p>
          </div>
        </div>

        {/* Account Section */}
        <h3 style={{ fontSize: "12px", fontWeight: "bold", color: "#999", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px", paddingLeft: "8px" }}>Account</h3>
        <div style={{ backgroundColor: "#FFFFFF", borderRadius: "16px", overflow: "hidden", border: "1px solid #E5E5E5", marginBottom: "24px" }}>
          
          <button onClick={() => alert("Personal Info page coming soon")} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "16px", borderBottom: "1px solid #F0F0F0", background: "none", border: "none", cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ padding: "8px", backgroundColor: "#E3F2FD", borderRadius: "8px", color: "#1976D2" }}><User size={18} /></div>
              <span style={{ fontSize: "15px", fontWeight: "500", color: "#111" }}>Personal Information</span>
            </div>
            <ChevronRight size={18} color="#CCC" />
          </button>

          <button onClick={() => alert("Security settings coming soon")} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "16px", borderBottom: "1px solid #F0F0F0", background: "none", border: "none", cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ padding: "8px", backgroundColor: "#E8F5E9", borderRadius: "8px", color: "#388E3C" }}><Shield size={18} /></div>
              <span style={{ fontSize: "15px", fontWeight: "500", color: "#111" }}>Security & Privacy</span>
            </div>
            <ChevronRight size={18} color="#CCC" />
          </button>

          <button onClick={() => alert("Devices page coming soon")} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "16px", background: "none", border: "none", cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ padding: "8px", backgroundColor: "#F3E5F5", borderRadius: "8px", color: "#7B1FA2" }}><Smartphone size={18} /></div>
              <span style={{ fontSize: "15px", fontWeight: "500", color: "#111" }}>Connected Devices</span>
            </div>
            <ChevronRight size={18} color="#CCC" />
          </button>
        </div>

        {/* Preferences Section */}
        <h3 style={{ fontSize: "12px", fontWeight: "bold", color: "#999", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px", paddingLeft: "8px" }}>Preferences</h3>
        <div style={{ backgroundColor: "#FFFFFF", borderRadius: "16px", overflow: "hidden", border: "1px solid #E5E5E5", marginBottom: "24px" }}>
          
          <button onClick={() => setPushNotifs(!pushNotifs)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "16px", borderBottom: "1px solid #F0F0F0", background: "none", border: "none", cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ padding: "8px", backgroundColor: "#FFF3E0", borderRadius: "8px", color: "#F57C00" }}><Bell size={18} /></div>
              <span style={{ fontSize: "15px", fontWeight: "500", color: "#111" }}>Notifications</span>
            </div>
            <span style={{ fontSize: "13px", color: pushNotifs ? "#388E3C" : "#999", fontWeight: "bold" }}>{pushNotifs ? "ON" : "OFF"}</span>
          </button>

          <button onClick={() => setDarkMode(!darkMode)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "16px", borderBottom: "1px solid #F0F0F0", background: "none", border: "none", cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ padding: "8px", backgroundColor: "#E8EAF6", borderRadius: "8px", color: "#303F9F" }}><Moon size={18} /></div>
              <span style={{ fontSize: "15px", fontWeight: "500", color: "#111" }}>Dark Mode</span>
            </div>
            <span style={{ fontSize: "13px", color: darkMode ? "#388E3C" : "#999", fontWeight: "bold" }}>{darkMode ? "ON" : "OFF"}</span>
          </button>

          <button onClick={() => alert("Language picker coming soon")} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "16px", background: "none", border: "none", cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ padding: "8px", backgroundColor: "#E0F2F1", borderRadius: "8px", color: "#00796B" }}><Globe size={18} /></div>
              <span style={{ fontSize: "15px", fontWeight: "500", color: "#111" }}>Language</span>
            </div>
            <span style={{ fontSize: "13px", color: "#666" }}>English</span>
          </button>
        </div>

        {/* Support Section */}
        <h3 style={{ fontSize: "12px", fontWeight: "bold", color: "#999", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px", paddingLeft: "8px" }}>Support</h3>
        <div style={{ backgroundColor: "#FFFFFF", borderRadius: "16px", overflow: "hidden", border: "1px solid #E5E5E5", marginBottom: "24px" }}>
          
          <button onClick={() => alert("Help center coming soon")} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "16px", borderBottom: "1px solid #F0F0F0", background: "none", border: "none", cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ padding: "8px", backgroundColor: "#F5F5F5", borderRadius: "8px", color: "#616161" }}><HelpCircle size={18} /></div>
              <span style={{ fontSize: "15px", fontWeight: "500", color: "#111" }}>Help & Support</span>
            </div>
            <ChevronRight size={18} color="#CCC" />
          </button>

          <button onClick={() => alert("Terms coming soon")} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "16px", background: "none", border: "none", cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ padding: "8px", backgroundColor: "#F5F5F5", borderRadius: "8px", color: "#616161" }}><FileText size={18} /></div>
              <span style={{ fontSize: "15px", fontWeight: "500", color: "#111" }}>Terms & Policies</span>
            </div>
            <ChevronRight size={18} color="#CCC" />
          </button>
        </div>

        {/* Logout Button */}
        <button 
          onClick={handleLogout}
          style={{ 
            display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", 
            width: "100%", padding: "16px", backgroundColor: "#FFF1F1", color: "#E60012", 
            fontWeight: "bold", fontSize: "15px", borderRadius: "16px", border: "1px solid #FFCDD2",
            cursor: "pointer", transition: "all 0.2s"
          }}
        >
          <LogOut size={18} />
          Sign Out
        </button>

        <p style={{ textAlign: "center", fontSize: "12px", color: "#999", marginTop: "24px" }}>PLU Mobi v3.0.0</p>
      </div>
    </PageHeader>
  );
}
