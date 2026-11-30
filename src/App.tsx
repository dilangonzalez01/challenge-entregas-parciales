import { useMemo, useState } from 'react';
import Tree from 'react-d3-tree';
import { BinaryTree } from './BinaryTree';
import './index.css';

const INITIAL_VALUES = [50, 30, 70, 20, 40, 60, 80, 35, 45, 65];

export const App = () => {
  const [values, setValues] = useState<number[]>(INITIAL_VALUES);
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');

  // Reconstruye el árbol cada vez que cambian los valores
  const tree = useMemo(() => {
    const t = new BinaryTree();
    t.insertMany(values);
    t.printAll(); // recorridos por consola
    return t;
  }, [values]);

  const data = tree.toD3();

  const handleInsert = () => {
    const n = Number(input);
    if (input.trim() === '' || Number.isNaN(n)) return;
    if (tree.contains(n)) setMessage(`El ${n} ya existe (no se permiten duplicados)`);
    else {
      setValues([...values, n]);
      setMessage('');
    }
    setInput('');
  };

  const handleSearch = () => {
    const n = Number(search);
    if (search.trim() === '' || Number.isNaN(n)) return;
    setMessage(tree.contains(n) ? `✅ El ${n} SÍ está en el árbol` : `❌ El ${n} NO está en el árbol`);
  };

  return (
    <div className="app">
      <h1>Árbol Binario de Búsqueda</h1>

      <div className="controls">
        <div>
          <input type="number" value={input} placeholder="Valor a insertar"
            onChange={(e) => setInput(e.target.value)} />
          <button onClick={handleInsert}>Insertar</button>
        </div>
        <div>
          <input type="number" value={search} placeholder="Valor a buscar"
            onChange={(e) => setSearch(e.target.value)} />
          <button onClick={handleSearch}>Buscar</button>
        </div>
      </div>

      {message && <p><strong>{message}</strong></p>}

      <p><strong>InOrder:</strong> {tree.inOrder().join(' - ')}</p>
      <p><strong>PostOrder:</strong> {tree.postOrder().join(' - ')}</p>
      <p><strong>PreOrder:</strong> {tree.preOrder().join(' - ')}</p>

      {/* react-d3-tree necesita un contenedor con ancho y alto definidos */}
      <div className="tree-container">
        {data && (
          <Tree
            data={data}
            orientation="vertical"
            pathFunc="straight"
            translate={{ x: 450, y: 60 }}
          />
        )}
      </div>
    </div>
  );
};