import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export { SERVICES, GALLERY_IMAGES, imagesForService, CONTACTS } from './constants';
export { SITE_URL, SITE_NAME, FAQ, getRouteMeta, parsePath, pathFor } from './seo';

export const render = (relPath: string) =>
  renderToString(
    <React.StrictMode>
      <App initialPath={relPath} />
    </React.StrictMode>
  );
