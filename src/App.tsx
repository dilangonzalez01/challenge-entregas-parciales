import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { menuRoot } from './menuTree';

export const App = () => {
  const nodes = menuRoot.dfs().slice(1); // slice(1) omite la raíz virtual

  return (
    <BrowserRouter>
      <div className="layout">
        <Sidebar root={menuRoot} />
        <main className="content">
          <Routes>
            <Route path="/" element={<menuRoot.component />} />
            {nodes.map((node) => (
              <Route key={node.link} path={node.link} element={<node.component />} />
            ))}
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
};