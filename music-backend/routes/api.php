<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\SongController;
use App\Http\Controllers\Api\ArtistController;
use App\Http\Controllers\Api\AlbumController;
use App\Http\Controllers\Api\PlaylistController;

Route::post('register', [AuthController::class, 'register']);
Route::post('login', [AuthController::class, 'login']);

Route::get('songs', [SongController::class, 'index']);
Route::get('songs/{song}', [SongController::class, 'show']);
Route::get('songs/{song}/stream', [SongController::class, 'stream']);

Route::get('artists', [ArtistController::class, 'index']);
Route::get('artists/{artist}', [ArtistController::class, 'show']);
Route::get('albums', [AlbumController::class, 'index']);
Route::get('albums/{album}', [AlbumController::class, 'show']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('logout', [AuthController::class, 'logout']);

    Route::post('songs', [SongController::class, 'store']);
    Route::put('songs/{song}', [SongController::class, 'update']);
    Route::delete('songs/{song}', [SongController::class, 'destroy']);

    Route::apiResource('playlists', PlaylistController::class);
});
