// src/pages/LoanList.jsx
import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import Button from "../components/Button";

export default function LoanList() {
  const [loans, setLoans] = useState([]);

  useEffect(() => { load(); }, []);
  async function load(){ const res = await api.get("/loans"); setLoans(res.data); }

  async function handleReturn(id) {
    if (!confirm("Tandai sebagai dikembalikan?")) return;
    await api.put(`/loans/${id}`, { status: "returned" });
    load();
  }

  return (
    <>
      <Navbar />
      <div className="p-6 text-white max-w-3xl mx-auto">
        <h2 className="text-2xl text-[#00eaff] font-bold mb-4">Daftar Peminjaman</h2>
        <div className="grid gap-3">
          {loans.map(l => (
            <Card key={l.id} className="flex justify-between items-center">
              <div>
                <div className="font-semibold text-[#00ffc8]">{l.item?.name}</div>
                <div className="text-sm text-gray-400">{l.user?.name} — {l.borrowed_at}</div>
              </div>
              <div className="flex gap-2 items-center">
                <div className="text-sm text-gray-300">{l.status}</div>
                {l.status === "borrowed" && <Button onClick={() => handleReturn(l.id)}>Kembalikan</Button>}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
