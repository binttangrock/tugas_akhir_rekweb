// src/pages/LoanCreate.jsx
import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import Select from "../components/Select";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

export default function LoanCreate() {
  const [items, setItems] = useState([]);
  const [itemId, setItemId] = useState("");
  const nav = useNavigate();

  useEffect(() => { api.get("/items").then(r => setItems(r.data)); }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    await api.post("/loans", { item_id: itemId });
    alert("Berhasil meminjam");
    nav("/loans");
  }

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-md mx-auto text-white">
        <h2 className="text-2xl text-[#00eaff] font-bold mb-4">Pinjam Alat</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <Select value={itemId} onChange={e => setItemId(e.target.value)}>
            <option value="">Pilih Alat</option>
            {items.filter(i => i.stock > 0).map(i => <option key={i.id} value={i.id}>{i.name} — stok {i.stock}</option>)}
          </Select>
          <Button type="submit">Pinjam</Button>
        </form>
      </div>
    </>
  );
}
