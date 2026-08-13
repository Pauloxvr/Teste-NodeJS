declare module 'swagger-ui-express' {
  import { RequestHandler } from 'express';

  const swaggerUi: {
    serve: RequestHandler[];
    setup(document: object, options?: object): RequestHandler;
  };

  export default swaggerUi;
}
