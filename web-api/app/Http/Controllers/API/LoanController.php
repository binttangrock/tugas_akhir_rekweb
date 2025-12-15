<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Loan;
use App\Models\Item;
use Illuminate\Support\Facades\DB;

class LoanController extends Controller
{
    // daftar alat yang sedang dipinjam
    public function index()
    {
        // Untuk admin, tampilkan semua pinjaman aktif
        return response()->json(
            Loan::with('item')
                ->where('status', 'dipinjam')
                ->orderBy('created_at', 'desc')
                ->get()
        );
    }
    
    // daftar pinjaman aktif oleh user yang sedang login (jika diperlukan)
    public function userActiveLoans(Request $r)
    {
        return response()->json(
            Loan::with('item')
                ->where('user_id', $r->user()->id)
                ->where('status', 'dipinjam')
                ->orderBy('created_at', 'desc')
                ->get()
        );
    }

    // PINJAM ALAT
    public function store(Request $r)
    {
        $r->validate([
            'item_id' => 'required|exists:items,id',
        ]);

        return DB::transaction(function () use ($r) {
            $item = Item::lockForUpdate()->find($r->item_id);

            if ($item->stock <= 0) {
                return response()->json([
                    'message' => 'Stok ' . $item->name . ' habis'
                ], 400);
            }

            // kurangi stok
            $item->stock -= 1;
            $item->save();

            // simpan pinjaman
            $loan = Loan::create([
                'user_id' => $r->user()->id,
                'item_id' => $item->id,
                'status' => 'dipinjam',
            ]);

            return response()->json([
                'message' => 'Alat ' . $item->name . ' berhasil dipinjam',
                'data' => $loan
            ], 201);
        });
    }

    // KEMBALIKAN ALAT
    public function update(Request $r, $id)
    {
        return DB::transaction(function () use ($id) {
            $loan = Loan::with('item')->findOrFail($id);

            if ($loan->status !== 'dipinjam') {
                return response()->json([
                    'message' => 'Alat sudah dikembalikan sebelumnya'
                ], 400);
            }
            
            // Periksa jika item ditemukan
            if (!$loan->item) {
                 return response()->json(['message' => 'Item terkait tidak ditemukan.'], 404);
            }

            // tambah stok kembali
            // Gunakan lockForUpdate untuk memastikan konsistensi
            $item = Item::lockForUpdate()->find($loan->item->id);
            $item->stock += 1;
            $item->save();

            $loan->status = 'dikembalikan';
            $loan->save();

            return response()->json([
                'message' => 'Alat berhasil dikembalikan'
            ]);
        });
    }

    // DASHBOARD SUMMARY
    public function summary()
    {
        // Total Alat (berdasarkan entry di tabel items, bukan stok)
        $totalAlat = Item::count();

        // Stok Tersedia (sum dari semua kolom 'stock' di tabel items)
        $stokTersedia = Item::sum('stock');
        
        // Total Dipinjam (jumlah entri pinjaman aktif)
        $totalDipinjam = Loan::where('status', 'dipinjam')->count();
        
        // Ringkasan Peminjaman Terbaru (ambil 5 data terakhir yang statusnya 'dipinjam')
        $ringkasanPinjaman = Loan::with(['item', 'user'])
                            ->where('status', 'dipinjam')
                            ->orderBy('created_at', 'desc')
                            ->limit(5)
                            ->get();

        return response()->json([
            'total_alat' => $totalAlat,
            'stok_tersedia' => $stokTersedia, // Ini yang akan muncul sebagai "Tersedia" di dashboard
            'total_dipinjam' => $totalDipinjam, // Ini yang akan muncul sebagai "Dipinjam" di dashboard
            'ringkasan_pinjaman' => $ringkasanPinjaman,
        ]);
    }

    // optional: hapus data pinjaman
    public function destroy($id)
    {
        Loan::findOrFail($id)->delete();
        return response()->json(['message' => 'Data pinjaman dihapus']);
    }
}