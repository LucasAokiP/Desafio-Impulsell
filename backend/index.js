const app = require("./server");
const PORT = 3001;

app.listen(PORT, () => {
  console.log(`API de Leads rodando em http://localhost:${PORT}`);
});
