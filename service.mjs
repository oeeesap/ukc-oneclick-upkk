// Service declaration for Prisma Compute.
// The entry is the front proxy (dist/front.js): it serves dist/index.html at /
// and forwards everything else (including WebSockets) to the Uptime Kuma
// launcher it spawns on PORT+10 (dist/index.js). It binds the service's port
// itself from the PORT variable the platform sets, on every interface.
import node from "@prisma/composer/node";
import { compute } from "@prisma/composer-prisma-cloud";

export default compute({
  name: "web",
  deps: {},
  build: node({
    module: import.meta.url,
    dir: "./dist",
    entry: "front.js",
  }),
});
