import coffee from './coffee/config.json';
import chess from './chess/config.json';
import cafe from './cafe/config.json';
import type { ThemeId } from './types';

const themes = {
  coffee: { load: () => import('./coffee/Theme.astro'), config: coffee, label: 'Coffee' },
  chess: { load: () => import('./chess/Theme.astro'), config: chess, label: 'Chess' },
  cafe: { load: () => import('./cafe/Theme.astro'), config: cafe, label: 'Café Walkthrough' },
};

export const themeIds = Object.keys(themes) as ThemeId[];

export async function getTheme(themeId: ThemeId) {
  const theme = Object.hasOwn(themes, themeId) ? themes[themeId] : themes.coffee;
  const { default: Component } = await theme.load();
  return { Component, config: theme.config, label: theme.label };
}
