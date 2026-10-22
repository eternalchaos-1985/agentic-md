import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.HOST_MFE_PORT || 3000;

app.use(express.static(__dirname));

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🖥️  [Host MFE] running on http://localhost:${PORT}`);
  console.log(`=======================================================`);
});
