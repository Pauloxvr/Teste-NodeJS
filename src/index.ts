import 'dotenv/config';
import app from './app';
import { AppDataSource } from './database/data-source';

const port = Number(process.env.PORT) || 3000;

async function bootstrap(): Promise<void> {
  try {
    await AppDataSource.initialize();
    console.log('✓ Banco de dados conectado com sucesso');

    app.listen(port, () => {
      console.log(`✓ Servidor em execução: http://localhost:${port}`);
      console.log(`✓ Documentação da API: http://localhost:${port}/api-docs`);
    });
  } catch (error) {
    console.error('✗ Falha ao inicializar o banco de dados:', error);
    process.exitCode = 1;
  }
}

void bootstrap();

export default app;
