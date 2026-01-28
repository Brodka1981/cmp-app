import {loadManifest} from '@angular-architects/module-federation';

const MANIFEST_PATH = '/assets/mfe-manifest/mf.manifest.prod.json';

loadManifest(MANIFEST_PATH, true)
  .catch((err) => console.error(err))
  .then((_) => import('./bootstrap'))
  .catch((err) => console.error(err));
