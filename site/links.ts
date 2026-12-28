import { componentPath, docsPath } from '../src/docs/catalog';

export const npmUrl = 'https://www.npmjs.com/package/nixa-ui';
export const docsHome = '/docs/';
export const docsPage = (title: string) => `${docsHome}${docsPath(title)}`;
export const componentPage = (name: string) => `${docsHome}${componentPath(name)}`;
