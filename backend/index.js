const connectToMongo =  require('./db');

const express = require('express');
connectToMongo();
const app = express();
const port = 5000
const cors = require('cors')
app.use(cors())
// Middleware to parse JSON bodies
app.use(express.json());
// Available Routes
app.use('/api/auth', require('./routes/auth'))
app.use('/api/notes', require('./routes/notes'))
app.listen(port, () => {
  console.log(`iNotebook backend listening at http://localhost:${port}`);
});
