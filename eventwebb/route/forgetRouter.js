const express = require('express');
const { forgetController } = require('../controller/forgetController');

const forgetRouter = express.Router();

forgetRouter.post('/create', forgetController);
forgetRouter.post('/reset', forgetController);

module.exports = forgetRouter;