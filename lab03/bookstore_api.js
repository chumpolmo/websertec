import express from 'express';
import swaggerUi from 'swagger-ui-express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import YAML from 'yamljs';

import dotenv from 'dotenv';
dotenv.config({ quiet: true });

import bsRoutes from './routes/bsRoutes.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Recreate __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load the OpenAPI specification file
const swaggerDocument = YAML.load(path.join(__dirname, 'bookstore_api_2.yaml'));

// Serve interactive Swagger UI at /api-docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Example API route matching your specification
app.use(express.json());

app.use(
  "/api/v2/books",
  bsRoutes
);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Swagger UI available at http://localhost:${PORT}/api-docs`);
});