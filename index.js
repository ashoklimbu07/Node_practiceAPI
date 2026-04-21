const express = require('express');
const app = express();

const port = 3000;
const userRoutes = require('./routes/user');

//middleware
app.use(express.json());

//routes
app.use('/api/users', userRoutes);

//start the server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
