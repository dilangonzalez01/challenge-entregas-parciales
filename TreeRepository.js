import { Tree } from '../models/Tree.js';

export class TreeRepository {
  constructor() {
    this.key = 'app.tree';
  }

  load() {
    let raw = localStorage.getItem(this.key);
    if (raw) {
      let json = JSON.parse(raw);
      return Tree.fromJSON(json);
    } else {
      return new Tree();
    }
  }

  save(tree) {
    let stringData = JSON.stringify(tree);
    localStorage.setItem(this.key, stringData);
  }
}