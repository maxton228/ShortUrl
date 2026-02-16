const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
    app.use(
        '/api',
        createProxyMiddleware({
            target: 'https://localhost:7023',
            changeOrigin: true,
            secure: false,
        })
    );

    app.use(
        '/s',
        createProxyMiddleware({
            target: 'https://localhost:7023',
            changeOrigin: true,
            secure: false,
        })
    );
};