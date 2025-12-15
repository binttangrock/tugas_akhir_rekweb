<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Loan;
use App\Models\Item;
use Illuminate\Support\Facades\DB;

class LoanController extends Controller
{
    public function index()
    {
        return response()->json(
            Loan::with('item')
                ->where('status', 'borrowed')
                ->get()
        );
    }

    // PINJAM
    public function store(Request $r)
    {
        $r->validate([
            'item_id' => 'required|exists:items,id',
        ]);

        return DB::transaction(function () use ($r) {
            $item = Item::lockForUpdate()->findOrFail($r->item_id);

            if ($item->stock <= 0) {
                return response()->json(['message' => 'Stok habis'], 400);
            }

            $item->decrement('stock');

            $loan = Loan::create([
                'user_id' => $r->user()->id,
                'item_id' => $item->id,
                'status' => 'borrowed',
                'borrowed_at' => now(),
            ]);

            return response()->json($loan, 201);
        });
    }

    // KEMBALIKAN
    public function update(Request $r, $id)
    {
        return DB::transaction(function () use ($id) {
            $loan = Loan::with('item')->findOrFail($id);

            if ($loan->status !== 'borrowed') {
                return response()->json(['message' => 'Sudah dikembalikan'], 400);
            }

            $loan->item->increment('stock');

            $loan->update([
                'status' => 'returned',
                'returned_at' => now(),
            ]);

            return response()->json(['message' => 'Berhasil dikembalikan']);
        });
    }
}
