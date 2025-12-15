<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory; // Tambahkan jika Anda menggunakannya
use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    // PASTI MASALAHNYA DI SINI
    protected $fillable = [
        'name', 
        'description'
    ]; 
    
    // Opsional: Tambahkan Trait HasFactory jika Anda menggunakannya
    use HasFactory; 

    public function items() 
    {
        return $this->hasMany(Item::class);
    }
}