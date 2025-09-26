<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Song extends Model
{
    use HasFactory;

    protected $fillable = [
        'title','artist_id','album_id','file_path','duration','is_public','play_count','user_id'
    ];

    protected $casts = ['is_public'=>'boolean'];

    public function artist(){ return $this->belongsTo(Artist::class); }
    public function album(){ return $this->belongsTo(Album::class); }
    public function owner(){ return $this->belongsTo(User::class,'user_id'); }
}
