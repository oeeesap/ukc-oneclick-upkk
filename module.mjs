// App root for Prisma Compute. The app serves a landing page (index.html)
// in front of a Uptime Kuma launcher; it reads no secrets and no database.
import { appRoot } from "@prisma/composer";
import web from "./service.mjs";

export default appRoot("ukc-oneclick-upkk", ({ provision }) => {
  provision(web);
});
