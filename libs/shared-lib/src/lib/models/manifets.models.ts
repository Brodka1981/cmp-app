import {Manifest, RemoteConfig} from '@angular-architects/module-federation';

export type ManifestAmbient = 'dev' | 'stage' | 'production';

export type CustomRemoteConfig = RemoteConfig & {
  exposedModule: string;
  displayName: string;
  routePath: string;
  ngModuleName: string;
  remoteName: string;
  validFor?: ManifestAmbient;
  resourceFileNames: string[];
};

export type CustomManifest = Manifest<CustomRemoteConfig>;
