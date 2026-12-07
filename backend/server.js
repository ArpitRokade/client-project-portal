const cors = require('cors');
require('dotenv').config();
const authRoutes = require('./routes/authRoutes');
const orgRoutes = require('./routes/orgRoutes');
const userRoutes = require('./routes/userRoutes');
const projectRoutes = require('./routes/projectRoutes');
const taskRoutes = require('./routes/taskRoutes');


const express = require('express');
const connectDB = require('./db');

const app = express();
const PORT = 5000;
app.use(express.json());

app.use(cors());
app.use('/api/organizations', orgRoutes);
app.use('/api/users', userRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/auth', authRoutes);

connectDB()
.then(() => console.log('Ready for DB operations'))
  .catch((err) => console.log('DB connection failed:', err.message));

app.get('/api/health', (req, res) => {
  res.json({ message: 'Backend is running smoothly!' });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));