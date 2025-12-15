// src/pages/AlatList.jsx
import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import Button from "../components/Button";
import Input from "../components/Input";
import Select from "../components/Select";
import Card from "../components/Card";
import { Link } from "react-router-dom";
import "../style/AlatList.css";

export default function AlatList() {
    const [alat, setAlat] = useState([]);
    // State BARU untuk menyimpan daftar alat yang sedang dipinjam
    const [activeLoans, setActiveLoans] = useState([]); 
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fungsi fetch utama, diganti namanya untuk lebih umum
    const fetchData = async () => {
        setIsLoading(true);
        setError(null);
        try {
            // 1. Fetch Daftar Alat (Items)
            const itemsRes = await api.get("/items");
            setAlat(itemsRes.data);

            // 2. Fetch Daftar Pinjaman Aktif (Loans index)
            // Endpoint ini memanggil LoanController@index (daftar alat yang sedang dipinjam)
            const loansRes = await api.get("/loans"); 
            setActiveLoans(loansRes.data);
            
        } catch (err) {
            console.error("Gagal memuat data:", err);
            let errorMessage = "Gagal memuat data. Periksa koneksi atau status login.";
            if (err.response && err.response.status === 401) {
                errorMessage = "Sesi berakhir. Silakan login kembali.";
            }
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // --- FUNGSI PINJAM ALAT ---
    const handlePinjam = async (itemId, itemName) => {
        if (!confirm(`Pinjam alat: ${itemName}?`)) return;

        try {
            // POST ke /api/loans (memanggil LoanController@store)
            const res = await api.post("/loans", { item_id: itemId }); 
            alert(res.data.message);
            
            // Refresh semua data setelah pinjam berhasil
            await fetchData(); 
        } catch (err) {
            console.error("Gagal meminjam alat:", err);
            const msg = err.response?.data?.message || "Gagal meminjam alat. Stok habis atau kesalahan server.";
            alert(msg);
        }
    };

    // --- FUNGSI KEMBALIKAN ALAT ---
    const handleKembalikan = async (loanId, itemName) => {
        if (!confirm(`Kembalikan alat: ${itemName}?`)) return;
        
        try {
            // PUT ke /api/loans/{loanId} (memanggil LoanController@update)
            const res = await api.put(`/loans/${loanId}`); 
            alert(res.data.message);
            
            // Refresh semua data setelah pengembalian berhasil
            await fetchData(); 
        } catch (err) {
            console.error("Gagal mengembalikan alat:", err);
            const msg = err.response?.data?.message || "Gagal mengembalikan alat. Kesalahan server.";
            alert(msg);
        }
    };

    const filtered = alat.filter(item => {
        const matchesSearch =
            item.name.toLowerCase().includes(search.toLowerCase());

        const matchesStatus = filterStatus
            ? filterStatus === "available"
                ? item.stock > 0
                : item.stock === 0
            : true;

        return matchesSearch && matchesStatus;
    });

    async function handleDelete(id) {
        if (!confirm("Hapus alat ini?")) return;

        const originalAlat = alat;
        setAlat(alat.filter(a => a.id !== id));

        try {
            await api.delete(`/items/${id}`);
            // Refresh data setelah delete untuk update list
            await fetchData(); 
        } catch (err) {
            console.error("Gagal menghapus alat:", err);
            alert("Gagal menghapus alat. Cek izin atau koneksi.");
            setAlat(originalAlat);
        }
    }

    if (isLoading) {
        return (
            <div className="alat-page-container">
                <Navbar />
                <div className="loading-message">Memuat daftar alat...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="alat-page-container">
                <Navbar />
                <div className="error-message">{error}</div>
            </div>
        );
    }

    return (
        <>
            <Navbar />
            <div className="alat-page-container">
                <div className="page-header-container">
                    <h2 className="list-title">Daftar Alat Camping</h2>
                    <Link to="/alat/create">
                        <Button className="add-button">Tambah Alat +</Button>
                    </Link>
                </div>

                <div className="filter-container">
                    <Input
                        placeholder="Search alat..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="search-input"
                    />

                    <Select
                        value={filterStatus}
                        onChange={e => setFilterStatus(e.target.value)}
                        className="filter-select"
                    >
                        <option value="">Semua Status</option>
                        <option value="available">Tersedia</option>
                        <option value="borrowed">Stok Habis</option>
                    </Select>
                </div>

                {/* --- BAGIAN DAFTAR ALAT YANG TERSEDIA/STOK HABIS --- */}
                {filtered.length === 0 ? (
                    <div className="list-empty-message">
                        Tidak ada alat yang cocok dengan kriteria.
                    </div>
                ) : (
                    <div className="list-grid">
                        {filtered.map(item => (
                            <Card key={item.id} className="item-card">
                                <h3 className="item-name">{item.name}</h3>

                                <p className="item-meta">
                                    Stock:
                                    <span
                                        className={
                                            item.stock > 0
                                                ? "stock-available"
                                                : "stock-borrowed"
                                        }
                                    >
                                        {" "}
                                        {item.stock}
                                    </span>
                                </p>

                                <div className="item-actions">
                                    <Link to={`/alat/${item.id}`} className="flex-1">
                                        <Button className="detail-button">
                                            Detail
                                        </Button>
                                    </Link>
                                    
                                    {/* Tombol PINJAM - hanya muncul jika stok > 0 */}
                                    {item.stock > 0 && (
                                        <Button 
                                            onClick={() => handlePinjam(item.id, item.name)} 
                                            className="borrow-button"
                                        >
                                            Pinjam
                                        </Button>
                                    )}

                                    <Link to={`/alat/${item.id}/edit`}>
                                        <Button className="edit-button">
                                            Edit
                                        </Button>
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(item.id)}
                                        className="delete-button"
                                    >
                                        Hapus
                                    </button>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
                
                {/* --- BAGIAN DAFTAR ALAT YANG SEDANG DIPINJAM (BARU) --- */}
                <h2 className="list-title loan-section-title">Alat Sedang Dipinjam ({activeLoans.length})</h2>
                
                {activeLoans.length === 0 ? (
                    <div className="list-empty-message">
                        Tidak ada alat yang sedang dipinjam saat ini.
                    </div>
                ) : (
                    <div className="list-grid">
                        {activeLoans.map(loan => (
                            // loan.item berisi detail alat karena kita menggunakan `with('item')` di controller
                            <Card key={loan.id} className="loan-card">
                                <h3 className="item-name">{loan.item.name}</h3>
                                <p className="item-meta">
                                    Status: <span className="status-borrowed">Dipinjam</span>
                                </p>
                                {/* Tambahan: Tampilkan user yang meminjam */}
                                {loan.user && <p className="item-meta">Peminjam: {loan.user.name}</p>}

                                <div className="item-actions">
                                    <Link to={`/alat/${loan.item.id}`} className="flex-1">
                                        <Button className="detail-button">
                                            Detail Alat
                                        </Button>
                                    </Link>
                                    {/* Tombol KEMBALIKAN */}
                                    <Button 
                                        onClick={() => handleKembalikan(loan.id, loan.item.name)} 
                                        className="return-button"
                                    >
                                        Kembalikan
                                    </Button>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}