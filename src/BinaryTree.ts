export interface D3Node {
  name: string;
  attributes?: Record<string, string>;
  children?: D3Node[];
}

export class TreeNode {
  value: number;
  left: TreeNode | null = null;
  right: TreeNode | null = null;

  constructor(value: number) {
    this.value = value;
  }

  isLeaf(): boolean {
    return this.left === null && this.right === null;
  }
}

export class BinaryTree {
  root: TreeNode | null = null;

  // Menor -> izquierda, mayor -> derecha. No acepta repetidos.
  insert(value: number): boolean {
    const newNode = new TreeNode(value);
    if (this.root === null) {
      this.root = newNode;
      return true;
    }
    let current = this.root;
    while (true) {
      if (value === current.value) return false;
      if (value < current.value) {
        if (current.left === null) {
          current.left = newNode;
          return true;
        }
        current = current.left;
      } else {
        if (current.right === null) {
          current.right = newNode;
          return true;
        }
        current = current.right;
      }
    }
  }

  insertMany(values: number[]): void {
    values.forEach((v) => this.insert(v));
  }

  // PUNTO 2: ¿el valor está en el árbol?
  contains(value: number, node: TreeNode | null = this.root): boolean {
    if (node === null) return false;
    if (value === node.value) return true;
    return value < node.value
      ? this.contains(value, node.left)
      : this.contains(value, node.right);
  }

  // N - L - R
  preOrder(node: TreeNode | null = this.root, out: number[] = []): number[] {
    if (node === null) return out;
    out.push(node.value);
    this.preOrder(node.left, out);
    this.preOrder(node.right, out);
    return out;
  }

  // L - N - R
  inOrder(node: TreeNode | null = this.root, out: number[] = []): number[] {
    if (node === null) return out;
    this.inOrder(node.left, out);
    out.push(node.value);
    this.inOrder(node.right, out);
    return out;
  }

  // L - R - N
  postOrder(node: TreeNode | null = this.root, out: number[] = []): number[] {
    if (node === null) return out;
    this.postOrder(node.left, out);
    this.postOrder(node.right, out);
    out.push(node.value);
    return out;
  }

  // PUNTO 1: imprimir los 3 recorridos por consola
  printAll(): void {
    console.log('InOrder   :', this.inOrder().join(' - '));
    console.log('PostOrder :', this.postOrder().join(' - '));
    console.log('PreOrder  :', this.preOrder().join(' - '));
  }

  // PUNTO 3: convertir al formato que pide react-d3-tree { name, children }
  toD3(node: TreeNode | null = this.root, side?: 'izquierdo' | 'derecho'): D3Node | null {
    if (node === null) return null;
    const result: D3Node = { name: String(node.value) };
    if (side) result.attributes = { lado: side };
    const children = [this.toD3(node.left, 'izquierdo'), this.toD3(node.right, 'derecho')].filter(
      (c): c is D3Node => c !== null
    );
    if (children.length > 0) result.children = children;
    return result;
  }
}