export const NodeType = { FOLDER: 'folder', FILE: 'file' };

export class TreeNode {
  constructor(data) {
    if (!data.name || data.name.trim() === '') {
      throw new Error('El nombre es obligatorio.');
    }
    if (data.type !== NodeType.FOLDER && data.type !== NodeType.FILE) {
      throw new Error('Tipo de nodo inválido.');
    }
    if (!data.createdBy) {
      throw new Error('Se requiere el correo del creador.');
    }


    this.id = data.id || Math.random().toString(36).substr(2, 9);
    this.name = data.name.trim();
    this.type = data.type;
    this.createdBy = data.createdBy;
    this.createdAt = data.createdAt || new Date().toISOString();
    this.children = []; 
  }

  esCarpeta() {
    return this.type === NodeType.FOLDER;
  }

  addChild(node) {
    if (!this.esCarpeta()) {
      throw new Error('Un archivo no puede tener hijos.');
    }
    
    for (let i = 0; i < this.children.length; i++) {
      if (this.children[i].name.toLowerCase() === node.name.toLowerCase()) {
        throw new Error('Ya existe "' + node.name + '" en esta carpeta.');
      }
    }
    this.children.push(node);
    return node;
  }

  removeChild(id) {
    for (let i = 0; i < this.children.length; i++) {
      if (this.children[i].id === id) {
        this.children.splice(i, 1);
        return true;
      }
    }
    return false;
  }

  find(id) {
    if (this.id === id) {
      return this;
    }
    for (let i = 0; i < this.children.length; i++) {
      let encontrado = this.children[i].find(id);
      if (encontrado) {
        return encontrado;
      }
    }
    return null;
  }

  toJSON() {
    let hijosJSON = [];
    for (let i = 0; i < this.children.length; i++) {
      hijosJSON.push(this.children[i].toJSON());
    }
    return {
      id: this.id,
      name: this.name,
      type: this.type,
      createdBy: this.createdBy,
      createdAt: this.createdAt,
      children: hijosJSON
    };
  }

  static fromJSON(data) {
    let node = new TreeNode(data);
    if (data.children) {
      for (let i = 0; i < data.children.length; i++) {
        node.addChild(TreeNode.fromJSON(data.children[i]));
      }
    }
    return node;
  }
}