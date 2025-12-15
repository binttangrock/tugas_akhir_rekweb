// src/pages/AlatDetail.jsx
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import Button from "../components/Button";

export default function AlatDetail() {
  const { id } = useParams();
  const nav = useNavigate();

  const [item, setItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await api.get(`/items/${id}`);
        setItem(res.data);
      } catch (err) {
        console.error(err);
        setError("Gagal memuat data alat");
      } finally {
        setIsLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="p-6 text-white text-center">Memuat detail alat...</div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <div className="p-6 text-white text-center">{error}</div>
      </>
    );
  }

  if (!item) {
    return (
      <>
        <Navbar />
        <div className="p-6 text-white text-center">Data tidak ditemukan</div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="p-6 text-white max-w-3xl mx-auto">
        <Card>
          <h2 className="text-3xl font-bold text-[#00ffc8] mb-3">
            {item.name}
          </h2>

          <p className="text-gray-300 mb-4">
            {item.description || "Tidak ada deskripsi."}
          </p>

          <div className="bg-[#1a1a1a] p-4 rounded mb-4">
            <p>
              Stok:
              <span
                className={`ml-2 font-bold ${
                  item.stock > 0 ? "text-green-400" : "text-red-500"
                }`}
              >
                {item.stock}
              </span>
            </p>

            {item.price && (
              <p className="mt-1 text-gray-400">
                Harga: Rp{Number(item.price).toLocaleString("id-ID")}
              </p>
            )}
          </div>

          <div className="flex gap-3">
            <Link to={`/alat/${id}/edit`}>
              <Button>Edit Alat</Button>
            </Link>
            <button
              onClick={() => nav("/alat")}
              className="px-4 py-2 rounded border border-gray-600"
            >
              Kembali
            </button>
          </div>
        </Card>
      </div>
    </>
  );
}
