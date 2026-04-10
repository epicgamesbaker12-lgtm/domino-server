const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// الربط بقاعدة البيانات باستخدام الرابط اللي استخرجناه
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// تجربة السيرفر
app.get('/', (req, res) => {
  res.send('سيرفر لعبة الدومينو شغال بنجاح!');
});

// --- هنا تبدأ عمليات اللعبة (مثال للتسجيل) ---
app.post('/register', async (req, res) => {
  const { username, phone } = req.body;
  try {
    const newUser = await pool.query(
      'INSERT INTO users (username, phone) VALUES ($1, $2) RETURNING *',
      [username, phone]
    );
    res.json(newUser.rows[0]);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
