const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const sessionConfig = require('./config/session');
const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');


const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');
const articlesRouter = require('./routes/articles');


const app = express();


app.use(cookieParser());
app.use(sessionConfig);
app.use(logger.requestLogger);
app.use(express.static(path.join(__dirname, 'public')));
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/articles', articlesRouter);
app.use(errorHandler);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));