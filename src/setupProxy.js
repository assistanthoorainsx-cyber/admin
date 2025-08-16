const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  // Simple proxy for API endpoints only
  app.use(
    '/dashboard-stats',
    createProxyMiddleware({
      target: 'http://localhost:5001',
      changeOrigin: true,
      logLevel: 'debug'
    })
  );

  app.use(
    '/dashboard-users',
    createProxyMiddleware({
      target: 'http://localhost:5001',
      changeOrigin: true,
      logLevel: 'debug'
    })
  );

  app.use(
    '/chat',
    createProxyMiddleware({
      target: 'http://localhost:5001',
      changeOrigin: true,
      logLevel: 'debug'
    })
  );

  app.use(
    '/send_all',
    createProxyMiddleware({
      target: 'http://localhost:5001',
      changeOrigin: true,
      logLevel: 'debug'
    })
  );

  app.use(
    '/send_one',
    createProxyMiddleware({
      target: 'http://localhost:5001',
      changeOrigin: true,
      logLevel: 'debug'
    })
  );

  app.use(
    '/get_channel_invite_link',
    createProxyMiddleware({
      target: 'http://localhost:5001',
      changeOrigin: true,
      logLevel: 'debug'
    })
  );

  app.use(
    '/user',
    createProxyMiddleware({
      target: 'http://localhost:5001',
      changeOrigin: true,
      logLevel: 'debug'
    })
  );

  app.use(
    '/tracking-stats',
    createProxyMiddleware({
      target: 'http://localhost:5001',
      changeOrigin: true,
      logLevel: 'debug'
    })
  );

  app.use(
    '/health',
    createProxyMiddleware({
      target: 'http://localhost:5001',
      changeOrigin: true,
      logLevel: 'debug'
    })
  );

  app.use(
    '/bot-status',
    createProxyMiddleware({
      target: 'http://localhost:5001',
      changeOrigin: true,
      logLevel: 'debug'
    })
  );
}; 