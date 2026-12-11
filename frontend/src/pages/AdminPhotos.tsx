import { useState, useEffect } from "react";
import { api } from "../lib/api";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

export default function AdminPhotos() {
  const [pending, setPending] = useState<any[]>([]);

  const load = async () => {
    try { const { data } = await api.get("/photos"); setPending(data.pending || []); } catch (e) { console.error(e); }
  };

  useEffect(() => { load(); }, []);

  const act = async (id: string, action: string) => { await api.post(`/photos/${id}/${action}`); load(); };

  return (
    <>
      <PageHeader
        title={`Photo Approval Queue (${pending.length})`}
        description="Approve or reject submitted member photos."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {pending.map((m: any) => (
          <Card key={m.id}>
            <CardBody>
              <img src={m.photoUrl} alt={m.fullName} className="w-full h-40 object-cover rounded-control mb-3" />
              <p className="font-semibold text-sm text-text">{m.fullName}</p>
              <p className="text-xs text-subtle mb-3">{m.pcNo}</p>
              <div className="flex gap-2">
                <Button size="sm" className="flex-1" onClick={() => act(m.id, "approve")}>Approve</Button>
                <Button size="sm" variant="danger" className="flex-1" onClick={() => act(m.id, "reject")}>Reject</Button>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      {pending.length === 0 && (
        <div className="text-center py-6 text-muted">No photos awaiting approval.</div>
      )}
    </>
  );
}

