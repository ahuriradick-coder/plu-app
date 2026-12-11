import { PageHeader } from "../components/ui/PageHeader";
import { useAuth } from "../lib/auth";
import { useNavigate } from "react-router-dom";
import { 
  User, Shield, Bell, Moon, Globe, LogOut, ChevronRight, 
  HelpCircle, FileText, Smartphone 
} from "lucide-react";
import { Card, CardBody } from "../components/ui/Card";

export default function Settings() {
  const navigate = useNavigate();
  const logout = useAuth((state: any) => state.logout);
  const user = useAuth((state: any) => state.user);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <PageHeader title="Settings" description="Manage your account and preferences">
      <div className="w-full max-w-md mx-auto px-4 pt-4 pb-28 animate-page-in">
        
        {/* Profile Card */}
        <div className="flex items-center gap-4 p-4 mb-6 bg-gradient-to-br from-surface to-surface-alt border border-border rounded-xl shadow-sm animate-fade-in-up">
          <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
            <User className="w-8 h-8 text-accent" />
          </div>
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-text truncate">{user?.name || "PLU Member"}</h2>
            <p className="text-sm text-muted truncate">{user?.pcNumber || "PC-XXXXXX"}</p>
          </div>
        </div>

        {/* Settings Groups */}
        <div className="space-y-4">
          
          {/* Account */}
          <Card className="animate-fade-in-up animate-stagger-1 overflow-hidden">
            <CardBody className="p-0">
              <button className="flex items-center justify-between w-full p-4 hover:bg-surface-alt/50 transition-colors border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><User className="w-4 h-4" /></div>
                  <span className="text-sm font-medium text-text">Personal Information</span>
                </div>
                <ChevronRight className="w-4 h-4 text-muted" />
              </button>
              <button className="flex items-center justify-between w-full p-4 hover:bg-surface-alt/50 transition-colors border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-50 text-green-600 rounded-lg"><Shield className="w-4 h-4" /></div>
                  <span className="text-sm font-medium text-text">Security & Privacy</span>
                </div>
                <ChevronRight className="w-4 h-4 text-muted" />
              </button>
              <button className="flex items-center justify-between w-full p-4 hover:bg-surface-alt/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><Smartphone className="w-4 h-4" /></div>
                  <span className="text-sm font-medium text-text">Connected Devices</span>
                </div>
                <ChevronRight className="w-4 h-4 text-muted" />
              </button>
            </CardBody>
          </Card>

          {/* Preferences */}
          <Card className="animate-fade-in-up animate-stagger-2 overflow-hidden">
            <CardBody className="p-0">
              <button className="flex items-center justify-between w-full p-4 hover:bg-surface-alt/50 transition-colors border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-50 text-orange-600 rounded-lg"><Bell className="w-4 h-4" /></div>
                  <span className="text-sm font-medium text-text">Notifications</span>
                </div>
                <ChevronRight className="w-4 h-4 text-muted" />
              </button>
              <button className="flex items-center justify-between w-full p-4 hover:bg-surface-alt/50 transition-colors border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><Moon className="w-4 h-4" /></div>
                  <span className="text-sm font-medium text-text">Appearance (Dark Mode)</span>
                </div>
                <ChevronRight className="w-4 h-4 text-muted" />
              </button>
              <button className="flex items-center justify-between w-full p-4 hover:bg-surface-alt/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-teal-50 text-teal-600 rounded-lg"><Globe className="w-4 h-4" /></div>
                  <span className="text-sm font-medium text-text">Language</span>
                </div>
                <span className="text-xs text-muted">English</span>
              </button>
            </CardBody>
          </Card>

          {/* Support */}
          <Card className="animate-fade-in-up animate-stagger-3 overflow-hidden">
            <CardBody className="p-0">
              <button className="flex items-center justify-between w-full p-4 hover:bg-surface-alt/50 transition-colors border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-100 text-gray-600 rounded-lg"><HelpCircle className="w-4 h-4" /></div>
                  <span className="text-sm font-medium text-text">Help & Support</span>
                </div>
                <ChevronRight className="w-4 h-4 text-muted" />
              </button>
              <button className="flex items-center justify-between w-full p-4 hover:bg-surface-alt/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-100 text-gray-600 rounded-lg"><FileText className="w-4 h-4" /></div>
                  <span className="text-sm font-medium text-text">Terms & Policies</span>
                </div>
                <ChevronRight className="w-4 h-4 text-muted" />
              </button>
            </CardBody>
          </Card>

          {/* Logout */}
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 p-4 mt-6 bg-red-50 text-red-600 font-bold text-sm rounded-xl hover:bg-red-100 transition-colors animate-fade-in-up animate-stagger-4"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>

          <p className="text-center text-xs text-muted mt-4">PLU Mobi v3.0.0</p>
        </div>
      </div>
    </PageHeader>
  );
}
