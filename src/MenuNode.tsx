import type { ComponentType } from 'react';

export class MenuNode {
  title: string;
  link: string;
  component: ComponentType;
  children: MenuNode[] = [];

  constructor(title: string, link: string, component: ComponentType) {
    this.title = title;
    this.link = link;
    this.component = component;
  }

  addChild(child: MenuNode): MenuNode {
    this.children.push(child);
    return child;
  }

  isLeaf(): boolean {
    return this.children.length === 0;
  }

  // DFS: baja por cada rama antes de pasar a la siguiente
  dfs(): MenuNode[] {
    const result: MenuNode[] = [this];
    for (const child of this.children) result.push(...child.dfs());
    return result;
  }

  // BFS: nivel por nivel
  bfs(): MenuNode[] {
    const result: MenuNode[] = [];
    const queue: MenuNode[] = [this];
    while (queue.length > 0) {
      const node = queue.shift()!;
      result.push(node);
      queue.push(...node.children);
    }
    return result;
  }
}