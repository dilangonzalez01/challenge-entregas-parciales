import { useState, useEffect } from 'react';
import { LinkedList } from './models/LinkedList';

export default function MusicPlayer() {
  const [playlist] = useState(new LinkedList());
  const [currentSong, setCurrentSong] = useState(null);

  useEffect(() => {
    // Llenamos la lista con datos de prueba
    playlist.append("1. Bohemian Rhapsody - Queen");
    playlist.append("2. Hotel California - Eagles");
    playlist.append("3. Shape of You - Ed Sheeran");

    // Iniciamos en la primera canción (head)
    setCurrentSong(playlist.head);
  }, [playlist]);

  const playNext = () => {
    if (currentSong && currentSong.next) {
      setCurrentSong(currentSong.next);
    } else {
      alert("¡Fin de la lista de reproducción!");
    }
  };

  return (
    <div style={{ padding: '20px', border: '2px solid #3b82f6', borderRadius: '10px' }}>
      <h2>🎵 Reproductor de Música (Lista Simple)</h2>
      <p><strong>Sonando ahora:</strong> {currentSong ? currentSong.value : "Cargando..."}</p>
      <button onClick={playNext} disabled={!currentSong?.next}>
        Siguiente Canción ⏭️
      </button>
    </div>
  );
}