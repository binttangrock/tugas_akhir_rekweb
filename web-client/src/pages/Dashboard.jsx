// src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import api from "../api/axios";
import "../style/Dashboard.css";

export default function Dashboard() {
    // State baru untuk menyimpan data ringkasan dari API
    const [summaryData, setSummaryData] = useState({
        total_alat: 0,
        stok_tersedia: 0,
        total_dipinjam: 0,
        ringkasan_pinjaman: [],
    });
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            setError(null);
            try {
                // 🔥 Memanggil endpoint dashboard-summary yang baru
                const res = await api.get("/dashboard-summary");

                setSummaryData({
                    total_alat: res.data.total_alat,
                    stok_tersedia: res.data.stok_tersedia,
                    total_dipinjam: res.data.total_dipinjam,
                    ringkasan_pinjaman: res.data.ringkasan_pinjaman,
                });

            } catch (err) {
                console.error("Gagal memuat data Dashboard:", err);
                if (err.response && err.response.status === 401) {
                    setError("Sesi berakhir. Silakan login kembali.");
                } else {
                    setError("Gagal memuat data dashboard.");
                }
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    // Mengambil nilai dari state summaryData
    const totalItems = summaryData.total_alat;
    const totalAvailable = summaryData.stok_tersedia;
    const totalBorrowed = summaryData.total_dipinjam;
    const latestLoans = summaryData.ringkasan_pinjaman;

    // Fungsi helper status tetap digunakan
    const getStatusClass = (status) => {
        return status === "dipinjam"
            ? "status-borrowed"
            : "status-returned";
    };

    return (
        <>
            <Navbar />
            <div className="dashboard-page-container">
                <h2 className="dashboard-title">Dashboard</h2>

                {error && <div className="error-message">{error}</div>}

                {isLoading ? (
                    <div className="loading-message">
                        Memuat ringkasan data...
                    </div>
                ) : (
                    <>
                        {/* Ringkasan Kartu Data - Menggunakan data dari API */}
                        <div className="dashboard-summary-grid">
                            <Card className="summary-card">
                                <h3 className="text-sm text-gray-300">Total Alat</h3>
                                <div className="summary-value value-primary">
                                    {totalItems}
                                </div>
                            </Card>

                            <Card className="summary-card">
                                <h3 className="text-sm text-gray-300">Stok Tersedia</h3> 
                                <div className="summary-value value-available">
                                    {totalAvailable}
                                </div>
                            </Card>

                            <Card className="summary-card">
                                <h3 className="text-sm text-gray-300">Sedang Dipinjam</h3>
                                <div className="summary-value value-borrowed">
                                    {totalBorrowed}
                                </div>
                            </Card>
                        </div>

                        {/* Ringkasan Peminjaman Terbaru - Menggunakan data dari API */}
                        <Card className="summary-list-card">
                            <h3 className="list-title">
                                Ringkasan Peminjaman Terbaru
                            </h3>

                            <ul className="list-ul">
                                {latestLoans.length === 0 ? (
                                    <li className="list-empty">
                                        Tidak ada data peminjaman.
                                    </li>
                                ) : (
                                    latestLoans.map(l => (
                                        <li key={l.id} className="list-item">
                                            <div className="flex justify-between items-center">
                                                <div>
                                                    {/* Item name dan user name diambil dari relasi 'item' dan 'user' di controller Laravel */}
                                                    {l.user?.name || "Admin"} —{" "}
                                                    {l.item?.name || "Alat Hilang"} 
                                                </div>
                                                <div
                                                    className={`list-status ${getStatusClass(l.status)}`}
                                                >
                                                    {l.status.toUpperCase()}
                                                </div>
                                            </div>
                                        </li>
                                    ))
                                )}
                            </ul>
                        </Card>
                    </>
                )}
            </div>
        </>
    );
}