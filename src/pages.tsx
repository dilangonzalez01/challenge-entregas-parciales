import type { ComponentType } from 'react';

const makePage = (title: string, description: string): ComponentType => {
  const Page = () => (
    <div>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
  return Page;
};

export const Home = makePage('Inicio', 'Selecciona una opción del menú lateral.');
export const Profile = makePage('Profile', 'Información de tu perfil.');
export const Messages = makePage('Messages', 'Tu bandeja de mensajes.');
export const Settings = makePage('Settings', 'Configuración general de la cuenta.');
export const Account = makePage('Account', 'Datos de la cuenta.');
export const SettingsProfile = makePage('Settings / Profile', 'Edita tu perfil público.');
export const Security = makePage('Security & Privacy', 'Opciones de seguridad y privacidad.');
export const Password = makePage('Password', 'Cambia tu contraseña.');
export const Notification = makePage('Notification', 'Preferencias de notificaciones.');
export const Help = makePage('Help', 'Centro de ayuda.');
export const Faqs = makePage("FAQ's", 'Preguntas frecuentes.');
export const SubmitTicket = makePage('Submit a Ticket', 'Crea un ticket de soporte.');
export const NetworkStatus = makePage('Network Status', 'Estado de los servicios.');
export const Logout = makePage('Logout', 'Has cerrado sesión.');