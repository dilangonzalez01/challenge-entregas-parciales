import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { MenuNode } from './MenuNode';

const SidebarItem = ({ node, depth }: { node: MenuNode; depth: number }) => {
  const [open, setOpen] = useState(node.title === 'Settings');

  return (
    <li>
      <NavLink
        to={node.link}
        end={node.isLeaf()}
        className={({ isActive }) => `item ${isActive ? 'active' : ''}`}
        style={{ paddingLeft: 16 + depth * 20 }}
        onClick={() => !node.isLeaf() && setOpen((o) => !o)}
      >
        <span>{node.title}</span>
        {!node.isLeaf() && <span className="arrow">{open ? '▲' : '▼'}</span>}
      </NavLink>

      {!node.isLeaf() && open && (
        <ul>
          {node.children.map((child) => (
            <SidebarItem key={child.link} node={child} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  );
};

export const Sidebar = ({ root }: { root: MenuNode }) => (
  <nav className="sidebar">
    <ul>
      {root.children.map((node) => (
        <SidebarItem key={node.link} node={node} depth={0} />
      ))}
    </ul>
  </nav>
);