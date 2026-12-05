
import homeRouter from "../modules/home/home.routes.js";
import diagRouter from "../modules/diagnostics/diagnostics.routes.js";
import listUsers from "../modules/home/users/users.service.js";

function addRoutes(app) {
  app.use("/", homeRouter);
  app.use("/users", listUsers);

  if (process.env.NODE_ENV !== "production") {
    app.use("/", diagRouter);
  }
}

export default addRoutes;
