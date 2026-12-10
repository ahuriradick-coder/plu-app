import { AlertCircle, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card, CardBody } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-[70vh] flex items-center justify-center animate-page-in">
      <Card className="max-w-md w-full">
        <CardBody className="text-center py-10">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-error/10 flex items-center justify-center">
            <AlertCircle className="w-10 h-10 text-error" />
          </div>
          <p className="text-6xl font-black text-text mb-2">404</p>
          <h1 className="text-xl font-bold text-text mb-2">Page Not Found</h1>
          <p className="text-sm text-muted mb-6">The page you're looking for doesn't exist or has been moved.</p>
          <Button onClick={() => navigate("/dashboard")} className="w-full">
            <Home className="w-4 h-4" /> Back to Dashboard
          </Button>
        </CardBody>
      </Card>
    </div>
  );
}
