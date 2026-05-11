export class Router {
    constructor() {
        this.routes = [];
    }

    get(path, handler) {
        this.routes.push({
            method: 'GET',
            path,
            handler,
            parts: path.split("/"),
        });
    }

    post(path, handler) {
        this.routes.push({
            method: 'POST',
            path,
            handler,
            parts: path.split("/"),
        })
    }

    handle(req, res) {
        const { url, method } = req;

        for (let route of this.routes) {
            if (route.method !== method) continue;

            const params = matchRoute(route, url);

            if (params) {
            req.params = params;
            return route.handler(req, res);
            }
        }

        res.writeHead(404);
        res.end("Not Found");
    }
}

function matchRoute(route, url) {
  const routeParts = route.parts;
  const urlParts = url.split("/");

  if (routeParts.length !== urlParts.length) return null;

  let params = {};

  for (let i = 0; i < routeParts.length; i++) {
    const r = routeParts[i];
    const u = urlParts[i];

    if (r.startsWith(":")) {
      const paramName = r.slice(1);
      params[paramName] = u;
    } else if (r !== u) {
      return null;
    }
  }

  return params;
}