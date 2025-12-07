const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const facts = [
  { id: 1, category: 'Vibrations', fact: 'Natural frequency ω_n = sqrt(k/m) for single DOF system.', formula: 'ω_n = √(k/m)' },
  { id: 2, category: 'Machine Elements', fact: 'Lewis beam strength equation: σ = Wt / (y * I / c)', formula: 'σ = Wt / (y * I / c)' },
  { id: 3, category: 'Dynamics', fact: 'D\'Alembert\'s principle equates dynamic to static loads.', formula: '∑F - ma = 0' },
  { id: 4, category: 'Thermodynamics', fact: 'Efficiency of Carnot cycle: η = 1 - (T_L / T_H)', formula: 'η = 1 - T_L/T_H' }
];

app.get('/api/facts', (req, res) => {
  const category = req.query.category;
  const filtered = category ? facts.filter(f => f.category === category) : facts;
  res.json(filtered);
});

app.get('/api/facts/random', (req, res) => {
  const randomFact = facts[Math.floor(Math.random() * facts.length)];
  res.json(randomFact);
});

app.get('/api/calculate/frequency', (req, res) => {
  const { k, m } = req.query;
  if (!k || !m || isNaN(k) || isNaN(m)) {
    return res.status(400).json({ error: 'Provide numeric k (stiffness) and m (mass)' });
  }
  const omega_n = Math.sqrt(k / m);
  res.json({ natural_frequency: omega_n, unit: 'rad/s', formula: 'ω_n = √(k/m)' });
});

app.get('/api/calculate/efficiency', (req, res) => {
  const { T_L, T_H } = req.query;
  if (!T_L || !T_H || isNaN(T_L) || isNaN(T_H)) {
    return res.status(400).json({ error: 'Provide numeric T_L (low temp) and T_H (high temp) in Kelvin' });
  }
  const eta = 1 - (T_L / T_H);
  res.json({ efficiency: eta, unit: '% * 100', formula: 'η = 1 - T_L/T_H' });
});

app.get('/', (req, res) => res.json({
  message: 'Engineering Facts API - Self-Hosted on Render',
  endpoints: [
    '/api/facts',
    '/api/facts/random',
    '/api/calculate/frequency',
    '/api/calculate/efficiency'
  ]
}));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`API running on port ${port}`));
