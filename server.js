import app from './app.js';

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server started → http://localhost:${PORT}`);
  console.log(`User page:   http://localhost:${PORT}/`);
  console.log(`Admin page:  http://localhost:${PORT}/admin`);
});