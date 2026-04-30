const { initCan } = require('./can-gateway');
const { startHttpServer } = require('./http-server');

initCan();
startHttpServer();
