<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Song;
use Illuminate\Support\Facades\Storage;

class SongController extends Controller
{
    public function index(Request $r){
        $q = Song::with('artist','album')->where('is_public', true);
        if($r->has('artist')) $q->where('artist_id', $r->artist);
        if($r->has('album')) $q->where('album_id', $r->album);
        if($r->has('q')) $q->where('title','like','%'.$r->q.'%');
        return $q->paginate(20);
    }

    public function show(Song $song){
        return $song->load('artist','album');
    }

    public function store(Request $r){
        $r->validate([
            'title'=>'required|string',
            'artist_id'=>'required|exists:artists,id',
            'album_id'=>'nullable|exists:albums,id',
            'file'=>'required|file|mimes:mp3,m4a,wav,ogg|max:51200',
        ]);
        $file = $r->file('file');
        $path = $file->store('tracks','public');
        $song = Song::create([
            'title'=>$r->title,
            'artist_id'=>$r->artist_id,
            'album_id'=>$r->album_id,
            'file_path'=>$path,
            'duration'=> $r->duration ?? null,
            'is_public'=> $r->has('is_public') ? (bool)$r->is_public : true,
            'user_id' => $r->user()->id
        ]);
        return response()->json($song,201);
    }

    public function update(Request $r, Song $song){
        $this->authorize('update', $song); // optional, define policy if needed
        $r->validate(['title'=>'sometimes|string','is_public'=>'sometimes|boolean']);
        $song->update($r->only(['title','is_public','album_id','artist_id']));
        return response()->json($song);
    }

    public function destroy(Song $song){
        $this->authorize('delete', $song);
        Storage::disk('public')->delete($song->file_path);
        $song->delete();
        return response()->json(['message'=>'deleted']);
    }

    public function stream(Song $song, Request $r){
        $song->increment('play_count');
        $path = storage_path('app/public/'.$song->file_path);
        if(!file_exists($path)) return response()->json(['error'=>'file missing'],404);
        return response()->file($path, [
            'Content-Type' => mime_content_type($path),
            'Content-Disposition' => 'inline; filename="'.basename($path).'"'
        ]);
    }
}
