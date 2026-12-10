import {createElement} from 'react';
import {createRoot} from 'react-dom/client';
import {NewChatComponent} from './components';
import './css/style.scss';

const root = document.querySelector<HTMLElement>('#app');

if (!root) {
  throw new Error('App mount point not found');
}

createRoot(root).render(createElement(NewChatComponent));
