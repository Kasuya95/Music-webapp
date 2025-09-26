<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Artist;
use App\Models\Album;
use App\Models\Song;
use App\Models\User;

class DatabaseSeeder extends Seeder
{
    public function run()
    {
        User::factory()->create([
            'name' => 'Admin',
            'email' => 'admin@example.com',
            'password' => bcrypt('password'),
            'is_admin' => true
        ]);

        $artist = Artist::create(['name'=>'Sample Artist','bio'=>'Demo artist']);
        $album = Album::create(['title'=>'Sample Album','artist_id'=>$artist->id]);

        Song::create([
            'title'=>'Sample Song',
            'artist_id'=>$artist->id,
            'album_id'=>$album->id,
            'file_path'=>'demos/sample.mp3',
            'duration'=>180,
            'is_public'=>true
        ]);
    }
}
