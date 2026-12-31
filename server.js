const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

// Do not expose server/config metadata files directly
app.use((req, res, next) => {
  const blocked = /^\/(api|server\.js|package(-lock)?\.json|metadata\.json|\.env(\..*)?)($|\/)/i;
  if (blocked.test(req.path)) {
    return res.status(404).end();
  }
  next();
});

app.use(express.static(__dirname, {
  dotfiles: 'ignore',
  index: 'index.html',
}));

// Fallback to index.html for extensionless GET requests
app.get('*', (req, res) => {
  if (path.extname(req.path)) {
    return res.status(404).end();
  }
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`My Islam server listening on http://${HOST}:${PORT}`);
});
