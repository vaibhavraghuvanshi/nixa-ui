import { createElement, Fragment } from 'react';
import { addons, type API_HashEntry } from 'storybook/manager-api';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { componentId, components } from '../src/docs/catalog';
import { darkTheme, lightTheme } from './theme';
import { resolveInitialTheme, themeFromGlobals, type NixaTheme } from './themeSync';

const ADDON_ID = 'nixa-ui/theme-sync';

const newIds = new Set(
  components.filter(({ isNew }) => isNew).map(({ name }) => componentId(name)),
);

/** The same badge as on the component's page. */
const renderLabel = ({ type, id, name }: API_HashEntry) =>
  type === 'component' && newIds.has(id)
    ? createElement(
        Fragment,
        null,
        name,
        ' ',
        createElement('span', { className: 'new-label' }, 'New'),
      )
    : name;

const sidebar = {
  renderLabel,
  showRoots: true,
  collapsedRoots: ['hooks', 'helpers'],
};

const toolbar = {
  title: { hidden: false },
  zoom: { hidden: false },
  eject: { hidden: false },
  copy: { hidden: false },
  fullscreen: { hidden: false },
};

function applyManagerTheme(theme: NixaTheme) {
  // For the sidebar styles in manager-head.html
  document.documentElement.dataset.theme = theme;
  addons.setConfig({
    theme: theme === 'light' ? lightTheme : darkTheme,
    enableShortcuts: true,
    sidebar,
    toolbar,
  });
}

/**
 * Manager-side config: brands Storybook's chrome (sidebar, toolbar, addon
 * panels) with the Nixa UI themes and keeps it in step with the `theme` toolbar
 * global, so the chrome never disagrees with the story canvas.
 */
applyManagerTheme(resolveInitialTheme());

// The channel only exists once the manager has booted, hence `register`
addons.register(ADDON_ID, (api) => {
  const syncManagerTheme = (payload: unknown) => {
    const next = themeFromGlobals(payload);
    if (next) applyManagerTheme(next);
  };

  const channel = api.getChannel();
  if (!channel) return;

  channel.on(SET_GLOBALS, syncManagerTheme);
  channel.on(GLOBALS_UPDATED, syncManagerTheme);
});
