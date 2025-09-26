import React, { useState } from 'react';

function AddSong() {
  const [title, setTitle] = useState('');
  const [artistId, setArtistId] = useState('');
  const [albumId, setAlbumId] = useState('');
  const [songFile, setSongFile] = useState(null); // State for the file object
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (e) => {
    setSongFile(e.target.files[0]); // Get the first file
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    setIsLoading(true);

    const token = localStorage.getItem('token');
    if (!token) {
      setError('You must be logged in to add a song.');
      setIsLoading(false);
      return;
    }

    // Use FormData for file uploads
    const formData = new FormData();
    formData.append('title', title);
    formData.append('artist_id', artistId);
    if (albumId) {
      formData.append('album_id', albumId);
    }
    formData.append('file', songFile); // Use 'file' to match backend validation

    try {
      const response = await fetch('http://127.0.0.1:8000/api/songs', {
        method: 'POST',
        headers: {
          // 'Content-Type' is automatically set by the browser with FormData
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: formData, // Send FormData object
      });

      const data = await response.json();

      if (!response.ok) {
        let errorMessage = data.message || 'Failed to add song.';
        if (data.errors) {
          // Join validation errors into a single string
          errorMessage = Object.values(data.errors).flat().join(' ');
        }
        throw new Error(errorMessage);
      }

      setMessage('Song added successfully!');
      // Clear the form
      setTitle('');
      setArtistId('');
      setAlbumId('');
      setSongFile(null);
      e.target.reset(); // Reset file input

    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h1 className="card-title text-3xl">Add a New Song</h1>

          {message && <div className="alert alert-success shadow-lg mt-4">{message}</div>}
          {error && <div className="alert alert-error shadow-lg mt-4">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Title</span>
              </label>
              <input
                type="text"
                placeholder="Song Title"
                className="input input-bordered w-full"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Artist ID</span>
              </label>
              <input
                type="number"
                placeholder="e.g., 1"
                className="input input-bordered w-full"
                value={artistId}
                onChange={(e) => setArtistId(e.target.value)}
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Album ID (Optional)</span>
              </label>
              <input
                type="number"
                placeholder="e.g., 1"
                className="input input-bordered w-full"
                value={albumId}
                onChange={(e) => setAlbumId(e.target.value)}
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Song File</span>
              </label>
              <input
                type="file"
                className="file-input file-input-bordered w-full"
                onChange={handleFileChange}
                accept="audio/mp3,audio/wav,audio/m4a,audio/ogg"
                required
              />
            </div>

            <div className="card-actions justify-end mt-6">
              <button type="submit" className="btn btn-primary" disabled={isLoading}>
                {isLoading ? <span className="loading loading-spinner"></span> : 'Add Song'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddSong;
