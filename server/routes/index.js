
import homeRouter from "../modules/home/home.routes.js";
import diagRouter from "../modules/diagnostics/diagnostics.routes.js";
import listUsers from "../modules/home/users/users.service.js";

const domainRoutes = [
  { basePath: "/", router: homeRouter },
  { basePath: "/users", router: listUsers },
  {
    basePath: "/",
    router: diagRouter,
    enabled: process.env.NODE_ENV !== "production",
  },
];


function addRoutes(app) {
  domainRoutes.forEach(({ basePath, router, enabled = true }) => {
    if (enabled) {
      app.use(basePath, router);
    }
  });
}


export default addRoutes;
