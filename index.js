const express = require('express');
const { createMiddleware } = require('http-middleware');

const app = express();
const TARGET_URL = process.env.TARGET_URL || 'https://exemple.com';

app.use('/', createMiddleware({
  target: TARGET_URL,
  changeOrigin: true,
}));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`jeu actif sur le port ${PORT}`);
});
