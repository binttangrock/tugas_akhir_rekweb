// src/pages/AlatCreate.jsx
import { useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import Button from "../components/Button";
import Input from "../components/Input";
import { useNavigate } from "react-router-dom";

export default function AlatCreate() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    stock: 1,
    description: "",
    price: ""
  });

  async function handleSubmit(e) {
  e.preventDefault();
  setLoading(true);

  try {
    await api.post("/items", {
      name: form.name,
      description: form.description,
      stock: form.stock,
      price: form.price,
    });

    nav("/alat");
  } catch (err) {
    console.error(err.response?.data || err);
    alert("Gagal menambahkan alat");
  } finally {
    setLoading(false);
  }
}


  return (
    <>
      <Navbar />
      <div className="p-6 max-w-xl mx-auto text-white">
        <h2 className="text-2xl font-bold mb-4 text-[#00eaff]">
          Tambah Alat
        </h2>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <Input
            placeholder="Nama alat"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
          />

          <Input
            type="number"
            placeholder="Stock"
            min={1}
            value={form.stock}
            onChange={e => setForm({ ...form, stock: e.target.value })}
            required
          />

          <Input
            type="number"
            placeholder="Harga (opsional)"
            value={form.price}
            onChange={e => setForm({ ...form, price: e.target.value })}
          />

          <textarea
            className="bg-[#1a1a1a] border border-gray-700 text-white p-3 rounded-lg"
            placeholder="Deskripsi"
            value={form.description}
            onChange={e =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <Button type="submit" disabled={loading}>
            {loading ? "Menyimpan..." : "Simpan"}
          </Button>
        </form>
      </div>
    </>
  );
}
