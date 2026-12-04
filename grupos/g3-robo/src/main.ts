import { createApp, type App as VueApp } from 'vue';
import App from './App.vue';
import './assets/theme.css';

/**
 * Entry point compatível com Single-SPA.
 *
 * O App Shell pode carregar este bundle com:
 *   System.import('@smart40/robo-ur')
 * e montar o lifecycle na rota /robo.
 *
 * O modo standalone também é suportado para desenvolvimento local em :8082.
 */
let vueApp: VueApp<Element> | null = null;
let mountTarget: Element | null = null;

export async function bootstrap() {
  return Promise.resolve();
}

export async function mount(props: { domElement?: Element } = {}) {
  mountTarget = props.domElement || document.getElementById('app') || document.body;
  vueApp = createApp(App);
  vueApp.mount(mountTarget);
}

export async function unmount() {
  vueApp?.unmount();
  vueApp = null;
  mountTarget = null;
}

// O marcador existe somente no index.html standalone, nunca no App Shell.
if (import.meta.env.DEV && (window as Window & { __SMART40_STANDALONE__?: boolean }).__SMART40_STANDALONE__) {
  void mount();
}
