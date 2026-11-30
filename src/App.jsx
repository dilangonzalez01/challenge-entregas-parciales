import { useState } from 'react';
import MusicPlayer from './MusicPlayer';
import BrowserHistory from './BrowserHistory';

function App() {
  const [activeTab, setActiveTab] = useState('music');

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>Challenge 03 - Listas Enlazadas</h1>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '20px' }}>
        <button onClick={() => setActiveTab('music')}>🎵 Lista Simple</button>
        <button onClick={() => setActiveTab('history')}>🌐 Lista Doble</button>
      </div>

      {activeTab === 'music' ? <MusicPlayer /> : <BrowserHistory />}
    </div>
  );
}

export default App;