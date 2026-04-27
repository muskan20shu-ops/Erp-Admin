const dotenv = require('dotenv');
dotenv.config();

const app = require('./app');
const connectDB = require('./config/db');
const seedInitialData = require('./utils/seed');

const PORT = process.env.PORT || 5000;

connectDB().then(async () => {
  await seedInitialData();
  app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
  });
}).catch((err) => {
  console.error('Failed to connect to MongoDB', err);
  process.exit(1);
});
