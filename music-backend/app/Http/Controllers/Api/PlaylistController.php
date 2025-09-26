<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Playlist;

class PlaylistController extends Controller
{
    public function index(Request $r){ return $r->user()->playlists()->with('songs')->get(); }

    public function store(Request $r){
        $data = $r->validate(['name'=>'required|string','description'=>'nullable|string']);
        $playlist = $r->user()->playlists()->create($data);
        return response()->json($playlist,201);
    }

    public function show(Playlist $playlist){
        $this->authorize('view', $playlist);
        return $playlist->load('songs');
    }

    public function update(Request $r, Playlist $playlist){
        $this->authorize('update', $playlist);
        $playlist->update($r->only(['name','description']));
        return response()->json($playlist);
    }

    public function destroy(Playlist $playlist){
        $this->authorize('delete', $playlist);
        $playlist->delete();
        return response()->json(['message'=>'deleted']);
    }
}
