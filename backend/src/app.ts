import express, { Application } from 'express';
import cors from 'cors';
import routes from './app/routes/intex';
import routeNotFound from './app/middlewares/routeNotFound';
import globalErrorHandler from './app/middlewares/globalErrorHandler';
const app: Application = express();

//middleware
app.use(cors());
app.use(express.json());

app.get('/api/v1', (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: 'Server is Running',
      data: '',
    });
  } catch (error) {
    next(error);
  }
});

app.use('/api/v1', routes);

app.use(globalErrorHandler);
app.use(routeNotFound);

export default app;
