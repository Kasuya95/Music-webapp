<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Album;

class AlbumController extends Controller
{
    public function index(){ return Album::with('artist')->paginate(20); }
    public function show(Album $album){ return $album->load('artist','songs'); }
}
