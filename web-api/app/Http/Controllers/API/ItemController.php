<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Item;
use Illuminate\Support\Facades\Storage;

class ItemController extends Controller
{
    public function index()
    {
        return response()->json(Item::all());
    }

    public function store(Request $r)
    {
        $r->validate([
            'name' => 'required|string',
            'description' => 'nullable|string',
            'stock' => 'nullable|integer|min:0',
            'price' => 'nullable|numeric',
            'photo' => 'nullable|image|max:2048',
        ]);

        $data = $r->only(['name', 'description', 'stock', 'price']);
        $data['stock'] = $data['stock'] ?? 0;

        if ($r->hasFile('photo')) {
            $data['photo'] = $r->file('photo')->store('items', 'public');
        }

        $item = Item::create($data);

        return response()->json($item, 201);
    }

    public function show($id)
    {
        return response()->json(Item::findOrFail($id));
    }

    public function update(Request $r, $id)
    {
        $item = Item::findOrFail($id);

        $r->validate([
            'name' => 'required|string',
            'description' => 'nullable|string',
            'stock' => 'nullable|integer|min:0',
            'price' => 'nullable|numeric',
            'photo' => 'nullable|image|max:2048',
        ]);

        $data = $r->only(['name', 'description', 'stock', 'price']);

        if ($r->hasFile('photo')) {
            if ($item->photo && Storage::disk('public')->exists($item->photo)) {
                Storage::disk('public')->delete($item->photo);
            }
            $data['photo'] = $r->file('photo')->store('items', 'public');
        }

        $item->update($data);

        return response()->json($item);
    }

    public function destroy($id)
    {
        $item = Item::findOrFail($id);

        if ($item->photo && Storage::disk('public')->exists($item->photo)) {
            Storage::disk('public')->delete($item->photo);
        }

        $item->delete();
        return response()->json(['message' => 'Item deleted']);
    }
}
