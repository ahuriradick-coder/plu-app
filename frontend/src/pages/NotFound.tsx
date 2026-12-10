import { useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";

export default function NotFound() {
  const [inputVal, setInputVal] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <>
      <PageHeader title="Not Found" description="The page you were looking for does not exist." />
      <Card className="max-w-2xl">
        <CardBody>
          <p className="text-muted mb-4">
            You can use the form below to search or report the issue.
          </p>

          {success && (
            <div className="mb-4 p-3 rounded-card bg-success/10 border border-success/30 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-success" />
              <span className="text-success text-sm">Action completed successfully!</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Enter Details"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Type here..."
              required
            />
            <Button type="submit" variant="danger" className="w-full">
              <AlertCircle className="w-5 h-5" /> Submit to Not Found
            </Button>
          </form>
        </CardBody>
      </Card>
    </>
  );
}
