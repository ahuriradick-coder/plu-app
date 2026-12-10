import { useState } from "react";
import { Upload, CheckCircle2 } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";

export default function AdminBulkImport() {
  const [inputVal, setInputVal] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <>
      <PageHeader title="Bulk Import" description="Import members from CSV or manual entry." />

      <Card className="max-w-2xl">
        <CardBody>
          <p className="text-muted mb-4">
            Welcome to the Bulk Import page. Use the form below to interact with this module.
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
            <Button type="submit" className="w-full">
              <Upload className="w-5 h-5" /> Submit to Bulk Import
            </Button>
          </form>
        </CardBody>
      </Card>
    </>
  );
}
