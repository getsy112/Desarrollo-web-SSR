import homeRouter from '../modules/home/home.routes.js';
import diagnosticsRouter from '../modules/diagnostics/diagnostics.routes.js';
import usersRouter from '../modules/home/users/users.routes.js';
import projectsRouter from '../modules/projects/projects.routes.js';

const domainRoutes = [
  { basePath: '/', router: homeRouter, enabled: true },
  { basePath: '/users', router: usersRouter, enabled: true },
  { basePath: '/projects', router: projectsRouter, enabled: true },
  {
    basePath: '/',
    router: diagnosticsRouter,
    enabled: process.env.NODE_ENV !== 'production',
  },
];

function validateRouteConfig(route, index) {
  const { basePath, router, enabled } = route;

  if (typeof basePath !== 'string' || basePath.length === 0) {
    throw new TypeError(
      `domainRoutes[${index}].basePath debe ser un string no vacío`,
    );
  }

  if (typeof router !== 'function') {
    throw new TypeError(
      `domainRoutes[${index}].router debe ser un router/middleware de Express`,
    );
  }

  if (enabled !== undefined && typeof enabled !== 'boolean') {
    throw new TypeError(
      `domainRoutes[${index}].enabled debe ser boolean cuando se define`,
    );
  }
}

function addRoutes(app) {
  domainRoutes.forEach((route, index) => {
    validateRouteConfig(route, index);

    const { basePath, router, enabled = true } = route;

    if (enabled) {
      app.use(basePath, router);
    }
  });
}

export default addRoutes;
