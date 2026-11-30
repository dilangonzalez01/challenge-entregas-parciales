import { TreeNode, NodeType } from './TreeNode.js';

export class Tree {
  constructor(root) {
    if (root) {
      this.root = root;
    } else {
      this.root = new TreeNode({ name: 'raíz', type: NodeType.FOLDER, createdBy: 'system' });
    }
  }

  find(id) {
    return this.root.find(id);
  }

  add(parentId, dataNode, user) {
    if (!user || !user.email) {
      throw new Error('Debes estar registrado para crear archivos o carpetas.');
    }
    
    let parent = this.find(parentId);
    if (!parent) {
      throw new Error('La carpeta padre no existe.');
    }
    
    let nuevoNodo = new TreeNode({ 
      name: dataNode.name, 
      type: dataNode.type, 
      createdBy: user.email 
    });
    
    return parent.addChild(nuevoNodo);
  }

  remove(id) {
    if (id === this.root.id) {
      throw new Error('No se puede eliminar la raíz.');
    }
    let parent = this.findParent(this.root, id);
    if (parent) {
      return parent.removeChild(id);
    }
    return false;
  }

  findParent(node, id) {
    for (let i = 0; i < node.children.length; i++) {
      if (node.children[i].id === id) {
        return node;
      }
      let padreEncontrado = this.findParent(node.children[i], id);
      if (padreEncontrado) {
        return padreEncontrado;
      }
    }
    return null;
  }

  toJSON() {
    return this.root.toJSON();
  }

  static fromJSON(json) {
    return new Tree(TreeNode.fromJSON(json));
  }
}