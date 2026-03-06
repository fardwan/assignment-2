require('dotenv').config();
const express = require('express');
const app = express();
const { sequelize } = require('./models');

const userRoutes = require('./routes/userRoutes');
const taskRoutes = require('./routes/taskRoutes');

app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/tasks', taskRoutes);

const PORT = 3000;

sequelize.authenticate()
    .then(()=>console.log('✅ Database connected'))
    .catch(err=>console.log(' DB Error:', err));

sequelize.sync({ alter:true })
    .then(()=>app.listen(PORT, ()=>console.log(`Server running at http://localhost:${PORT}`)))
    .catch(err=>console.log(' Sync Error:', err));