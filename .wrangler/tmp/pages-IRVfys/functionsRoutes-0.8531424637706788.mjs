import { onRequest as __stock_api___path___js_onRequest } from "/home/claude/mamanruthepice/functions/stock/api/[[path]].js"

export const routes = [
    {
      routePath: "/stock/api/:path*",
      mountPath: "/stock/api",
      method: "",
      middlewares: [],
      modules: [__stock_api___path___js_onRequest],
    },
  ]