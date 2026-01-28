import {loadRemoteModule} from '@angular-architects/module-federation';
import {Route, Routes} from '@angular/router';
import {APP_ROUTES} from '../app.routes';
import {
  Configuration,
  ConfigurationResolver,
  CustomManifest,
  CustomRemoteConfig,
  ManifestAmbient
} from 'shared-lib';
import {Error404Component} from '../views/error/error-404.component';

export function buildRoutes(options: CustomManifest): Routes {
  const routes: Routes = APP_ROUTES.filter((f) => f.path == '');
  for (let i = 0; i < routes.length; i++) {
    const lazyRoutes: Routes = Object.keys(options)
      .filter((key: any) => {
        const mfe = options[key];
        return mfe.routePath !== '';
      })
      .map((key) => {
        const mfe = options[key];
        const isActive = isValid(mfe);
        if (isActive) {
          return {
            path: mfe.routePath,
            resolve: {
              configuration: ConfigurationResolver
            },
            loadChildren: () =>
              loadRemoteModule({
                type: 'manifest',
                remoteName: key,
                exposedModule: mfe.exposedModule
              })
                .then((m) => m[mfe.ngModuleName])
                .catch((m) =>
                  import('../views/error/error-404.module').then(
                    (m) => m.Error404Module
                  )
                )
          };
        } else {
          return {
            path: mfe.routePath,
            children: [{path: '**', component: Error404Component}]
          };
        }
      });

    let childrenRoutes: Routes = [];
    if (routes) {
      childrenRoutes = routes[i].children as Routes;
    }
    lazyRoutes.forEach((r: Route) => {
      childrenRoutes.push(r);
    });
    routes[i].children = childrenRoutes;
  }

  return [...APP_ROUTES];
}

function isValid(mfe: CustomRemoteConfig) {
  if (Configuration.stage || Configuration.production) {
    const validAmbient: ManifestAmbient = mfe.validFor || 'production';
    if (Configuration.stage) {
      return validAmbient !== 'dev';
    } else {
      return validAmbient === 'production';
    }
  }
  return true;
}
