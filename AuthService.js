const USERS_KEY = 'app.users';
const SESSION_KEY = 'app.session';

export class AuthService {
  constructor() {
    let usuariosGuardados = localStorage.getItem(USERS_KEY);
    if (!usuariosGuardados || JSON.parse(usuariosGuardados).length === 0) {
      let usuariosIniciales = [{ email: 'demo@correo.com', password: '123456' }];
      localStorage.setItem(USERS_KEY, JSON.stringify(usuariosIniciales));
    }
  }

  getUsers() {
    let usuarios = localStorage.getItem(USERS_KEY);
    if (usuarios) {
      return JSON.parse(usuarios);
    }
    return [];
  }

  saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  register(email, password) {
    let emailLimpio = email.trim().toLowerCase();
    let usuarios = this.getUsers();

    for (let i = 0; i < usuarios.length; i++) {
      if (usuarios[i].email === emailLimpio) {
        throw new Error('El correo ya está registrado.');
      }
    }

    usuarios.push({ email: emailLimpio, password: password });
    this.saveUsers(usuarios);
    return this.login(emailLimpio, password);
  }

  login(email, password) {
    let emailLimpio = email.trim().toLowerCase();
    let usuarios = this.getUsers();
    let usuarioEncontrado = null;

    for (let i = 0; i < usuarios.length; i++) {
      if (usuarios[i].email === emailLimpio && usuarios[i].password === password) {
        usuarioEncontrado = usuarios[i];
        break;
      }
    }

    if (!usuarioEncontrado) {
      throw new Error('Credenciales inválidas.');
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify({ email: emailLimpio }));
    return { email: emailLimpio };
  }

  logout() {
    localStorage.removeItem(SESSION_KEY);
  }

  getCurrentUser() {
    let sesion = localStorage.getItem(SESSION_KEY);
    if (sesion) {
      return JSON.parse(sesion);
    }
    return null;
  }

  isAuthenticated() {
    if (this.getCurrentUser() !== null) {
      return true;
    }
    return false;
  }
}