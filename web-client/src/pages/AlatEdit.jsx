// src/pages/AlatEdit.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import Button from "../components/Button";
import Input from "../components/Input";

export default function AlatEdit() {
  const { id } = useParams();
  const nav = useNavigate();

  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await api.get(`/items/${id}`);
        const it = res.data;

        setForm({
          name: it.name || "",
          stock: it.stock ?? 0,
          description: it.description || "",
          price: it.price || ""
        });
      } catch (err) {
        console.error(err);
        alert("Gagal memuat data alat");
      }
    };

    fetchItem();
  }, [id]);

  if (!form) {
    return (
      <>
        <Navbar />
        <div className="p-6 text-white">Memuat...</div>
      </>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      await api.put(`/items/${id}`, {
        name: form.name,
        stock: form.stock,
        description: form.description,
        price: form.price
      });

      nav("/alat");
    } catch (err) {
      console.error(err.response?.data || err);
      alert("Gagal menyimpan perubahan");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-xl mx-auto text-white">
        <h2 className="text-2xl font-bold mb-4 text-[#00eaff]">
          Edit Alat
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
            {loading ? "Menyimpan..." : "Simpan Perubahan"}
          </Button>
        </form>
      </div>
    </>
  );
}
