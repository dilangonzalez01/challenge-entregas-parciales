import { MenuNode } from './MenuNode';
import * as P from './pages';

// Raíz "virtual": no se dibuja, sus hijos son el primer nivel del menú
export const menuRoot = new MenuNode('root', '/', P.Home);

menuRoot.addChild(new MenuNode('Profile', '/profile', P.Profile));
menuRoot.addChild(new MenuNode('Messages', '/messages', P.Messages));

const settings = menuRoot.addChild(new MenuNode('Settings', '/settings', P.Settings));
settings.addChild(new MenuNode('Account', '/settings/account', P.Account));
settings.addChild(new MenuNode('Profile', '/settings/profile', P.SettingsProfile));
settings.addChild(new MenuNode('Security & Privacy', '/settings/security', P.Security));
settings.addChild(new MenuNode('Password', '/settings/password', P.Password));
settings.addChild(new MenuNode('Notification', '/settings/notification', P.Notification));

const help = menuRoot.addChild(new MenuNode('Help', '/help', P.Help));
help.addChild(new MenuNode("FAQ's", '/help/faqs', P.Faqs));
help.addChild(new MenuNode('Submit a Ticket', '/help/ticket', P.SubmitTicket));
help.addChild(new MenuNode('Network Status', '/help/network', P.NetworkStatus));

menuRoot.addChild(new MenuNode('Logout', '/logout', P.Logout));