import { useState, useEffect } from 'react';
import { DoublyLinkedList } from './models/DoublyLinkedList';

export default function BrowserHistory() {
  const [history] = useState(new DoublyLinkedList());
  const [currentPage, setCurrentPage] = useState(null);

  useEffect(() => {
    // Llenamos la lista con páginas simuladas
    history.append("www.google.com");
    history.append("www.uao.edu.co");
    history.append("campus.uao.edu.co");
    history.append("github.com");

    // Iniciamos en la última página visitada (tail)
    setCurrentPage(history.tail);
  }, [history]);

  const goBack = () => {
    if (currentPage && currentPage.prev) {
      setCurrentPage(currentPage.prev);
    }
  };

  const goForward = () => {
    if (currentPage && currentPage.next) {
      setCurrentPage(currentPage.next);
    }
  };

  return (
    <div style={{ padding: '20px', border: '2px solid #ef4444', borderRadius: '10px', marginTop: '20px' }}>
      <h2>🌐 Historial del Navegador (Lista Doble)</h2>
      <p><strong>Página actual:</strong> {currentPage ? currentPage.value : "Cargando..."}</p>

      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={goBack} disabled={!currentPage?.prev}>⬅️ Atrás</button>
        <button onClick={goForward} disabled={!currentPage?.next}>Adelante ➡️</button>
      </div>
    </div>
  );
}