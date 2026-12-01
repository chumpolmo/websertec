const express = require('express');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3001;

// Load the OpenAPI specification file
const swaggerDocument = YAML.load(path.join(__dirname, 'bookstore_api_2.yaml'));

// Serve interactive Swagger UI at /api-docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Example API route matching your specification
app.use(express.json());

app.get('/v1/books', (req, res) => {
  res.json([
    {
      "id": 1,
      "title": "คู่มือเริ่มต้นเขียน OpenAPI",
      "author": "มทร.ตะวันออก จักรพงษ",
      "price": 259,
      "publishedYear": 2024
    },
    {
      "id": 2,
      "title": "คู่มือเขียน OpenAPI ขั้นสูง",
      "author": "มทร.ตะวันออก จักรพงษ",
      "price": 299,
      "publishedYear": 2026 
    }
  ]);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Swagger UI available at http://localhost:${PORT}/api-docs`);
});