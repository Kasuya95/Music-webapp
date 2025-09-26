<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Artist;

class ArtistController extends Controller
{
    public function index(){ return Artist::paginate(20); }
    public function show(Artist $artist){ return $artist->load('albums','songs'); }
}
