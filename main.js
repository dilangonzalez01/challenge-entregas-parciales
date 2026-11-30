import { AuthService } from './services/AuthService.js';
import { TreeRepository } from './services/TreeRepository.js';

let auth = new AuthService();
let repo = new TreeRepository();
let tree = repo.load();
let selectedId = tree.root.id;

// 1. Obtener elementos del DOM de forma clásica (sin funciones abreviadas)
let authSection = document.getElementById('auth');
let explorerSection = document.getElementById('explorer');
let messageEl = document.getElementById('message');
let treeEl = document.getElementById('tree');
let userEmailEl = document.getElementById('user-email');
let selectedNameEl = document.getElementById('selected-name');
let authForm = document.getElementById('auth-form');
let nodeForm = document.getElementById('node-form');
let emailInput = document.getElementById('email');
let passwordInput = document.getElementById('password');
let nodeNameInput = document.getElementById('node-name');
let nodeTypeInput = document.getElementById('node-type');
let logoutBtn = document.getElementById('logout');

function notify(text) {
  messageEl.textContent = text;
}

function render() {
  let logged = auth.isAuthenticated(); // Usamos el método de la versión básica
  
  if (logged) {
    authSection.hidden = true;
    explorerSection.hidden = false;
    
    let usuarioActual = auth.getCurrentUser();
    userEmailEl.textContent = usuarioActual.email;
    
    let nodoSeleccionado = tree.find(selectedId);
    if (nodoSeleccionado) {
      selectedNameEl.textContent = nodoSeleccionado.name;
    } else {
      selectedNameEl.textContent = 'raíz';
    }
    
    // Limpiar el HTML y volver a dibujar (en vez de usar replaceChildren)
    treeEl.innerHTML = ''; 
    let raizHtml = renderNode(tree.root);
    treeEl.appendChild(raizHtml);
  } else {
    authSection.hidden = false;
    explorerSection.hidden = true;
  }
}

function renderNode(node) {
  let li = document.createElement('li');
  let row = document.createElement('div');
  
  // 2. Concatenación clásica en vez de template literals complejos
  let claseBase = 'node ' + node.type;
  if (node.id === selectedId) {
    row.className = claseBase + ' selected';
  } else {
    row.className = claseBase;
  }
  
  let label = document.createElement('span');
  if (node.esCarpeta()) { 
    label.textContent = '📁 ' + node.name;
  } else {
    label.textContent = '📄 ' + node.name;
  }
  
  let meta = document.createElement('small');
  meta.textContent = node.createdBy;
  
  row.appendChild(label);
  row.appendChild(meta);

  if (node.esCarpeta()) {
    row.addEventListener('click', function() {
      selectedId = node.id;
      render();
    });
  }
  
  if (node.id !== tree.root.id) {
    let delBtn = document.createElement('button');
    delBtn.className = 'icon';
    delBtn.textContent = '✕';
    delBtn.title = 'Eliminar';
    
    delBtn.addEventListener('click', function(e) {
      e.stopPropagation(); 
      if (selectedId === node.id) {
        selectedId = tree.root.id;
      }
      
      // 3. Manejo manual de la acción de eliminar (sin la función envolvente "run")
      try {
        tree.remove(node.id);
        repo.save(tree);
        notify('');
      } catch (err) {
        notify(err.message);
      }
      render();
    });
    
    row.appendChild(delBtn);
  }
  
  li.appendChild(row);

  if (node.esCarpeta() && node.children.length > 0) {
    let ul = document.createElement('ul');
    // 4. Ciclo for normal en vez de forEach
    for (let i = 0; i < node.children.length; i++) {
      let hijoHtml = renderNode(node.children[i]);
      ul.appendChild(hijoHtml);
    }
    li.appendChild(ul);
  }
  
  return li;
}

authForm.addEventListener('submit', function(e) {
  e.preventDefault();
  
  let action = e.submitter.dataset.action;
  let emailValue = emailInput.value;
  let passwordValue = passwordInput.value;
  
  try {
    if (action === 'login') {
      auth.login(emailValue, passwordValue);
    } else if (action === 'register') {
      auth.register(emailValue, passwordValue);
    }
    notify('');
    authForm.reset();
  } catch (err) {
    notify(err.message);
  }
  
  render();
});

nodeForm.addEventListener('submit', function(e) {
  e.preventDefault();
  
  let nombreNodo = nodeNameInput.value;
  let tipoNodo = nodeTypeInput.value;
  let usuarioActual = auth.getCurrentUser();
  
  // Manejo directo del error al agregar un nodo
  try {
    tree.add(selectedId, { name: nombreNodo, type: tipoNodo }, usuarioActual);
    repo.save(tree);
    notify('');
    nodeForm.reset();
  } catch (err) {
    notify(err.message);
  }
  
  render();
});

logoutBtn.addEventListener('click', function() {
  auth.logout();
  render();
});

// Iniciar la app llamando al render principal
render();