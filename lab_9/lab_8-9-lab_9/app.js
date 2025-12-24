
const express = require('express');
const app = express();
const databaseConnect = require('./DB');
databaseConnect();
app.use('/api/courses', require('./routes/courses'));
app.listen(3000, () => {
  console.log(`Server running at port 3000 `);
});
