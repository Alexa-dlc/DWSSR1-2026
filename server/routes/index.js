// // const express = require('express');
import homeRouter from "../modules/home/home.routes.js";
import diagnosticsRouter from "../modules/diagnostics/diagnostics.routes.js";
import usersRouter from "../modules/users/users.routes.js";
import projectsRouter from "../modules/projects/projects.routes.js"; // ⭐

const domainRoutes = [
  { basePath: "/", router: homeRouter, enabled: true },
  { basePath: "/users", router: usersRouter, enabled: true },
  { basePath: "/projects", router: projectsRouter, enabled: true }, // ⭐
  {
    basePath: "/",
    router: diagnosticsRouter,
    enabled: process.env.NODE_ENV !== "production",
  },
];

function validateRouteConfig(route, index) {
  const { basePath, router, enabled } = route;

  if (typeof basePath !== "string" || basePath.length === 0) {
    throw new TypeError(
      `domainRoutes[${index}].basePath debe ser un string no vacío`,
    );
  }

  if (typeof router !== "function") {
    throw new TypeError(
      `domainRoutes[${index}].router debe ser un router/middleware de Express`,
    );
  }

  if (enabled !== undefined && typeof enabled !== "boolean") {
    throw new TypeError(
      `domainRoutes[${index}].enabled debe ser boolean cuando se define`,
    );
  }
}

export function addRoutes(app) {
  for (const [index, route] of domainRoutes.entries()) {
    validateRouteConfig(route, index);

    const { basePath, router, enabled = true } = route;
    if (!enabled) continue;

    app.use(basePath, router);
  }
}

// // import express from "express";
// // import logger from "#lib/winston.js";

// const router = express.Router();

// let counter = 0;
// const numbers = [];

// /* GET home page. */
// router.get("/", (req, res, _next) => {
//   counter += 1;
//   numbers.push(counter);
//   res.render("index", { title: "Alexandra Edith", counter, numbers });
// });

// //rutas para pruebas de logs
// //Acceder a GET /test-logs
// router.get("/test-logs", (req, res) => {
//   // Corregido: indexRouter -> router
//   logger.error("Esto es un mensaje de ERROR - algo falló");
//   logger.warn("Esto es un mensaje de WARN - algo podría estar mal");
//   logger.info("Esto es un mensaje de INFO - operación exitosa");
//   logger.http("Esto es un mensaje de HTTP - petición recibida");
//   logger.debug("Esto es un mensaje de DEBUG - detalle de depuración");

//   res.json({
//     message:
//       "Logs de prueba generados. Revisa la consola y los archivos en ./logs",
//     files: [
//       "logs/app-YYYY-MM-DD.log  -> DailyRotateFile (info+warn+error en JSON)",
//       "logs/app-readable.log    -> Formato legible (info+warn+error)",
//       "logs/error.log           -> Solo errores",
//     ],
//   });
// });

// //rutas Rutas de prueba para eceptions y rejections
// if (process.env.NODE_ENV !== "production") {
//   //RUta de prueba de ecepciones
//   router.get("/test-exception", (req, res) => {
//     res.json({ message: "Excepcion lanzada. Revisa logs/exceptions.log" });
//     setTimeout(() => {
//       throw new Error("Excepcion de prueba");
//     }, 100);
//   });
//   //prueba de una rejection
//   router.get("/test-rejection", (req, res) => {
//     res.json({ message: "Promesa rechazada. Revisa logs/rejections.log" });
//     //Promesa rechazada sin catch
//     Promise.reject(new Error("Promesa rechazada de prueba sin catch"));
//   });
// }

// //module.exports = router;
// export default router;
