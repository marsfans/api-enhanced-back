// Vercel serverless entry. server.js only exports serveNcmApi() (async,
// builds the Express app and starts its own listener). We build the app
// once per cold start, close the internal listener, and drive the
// Express app directly as the handler.
let appPromise = null

function getApp() {
  if (!appPromise) {
    const { serveNcmApi } = require('../server')
    appPromise = serveNcmApi({ checkVersion: false }).then((app) => {
      if (app && app.server && typeof app.server.close === 'function') {
        try { app.server.close() } catch (e) { /* listener already closed */ }
      }
      return app
    })
  }
  return appPromise
}

module.exports = async (req, res) => {
  const app = await getApp()
  return app(req, res)
}
