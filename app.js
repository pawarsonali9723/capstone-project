const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send(`
    <h1>🚀 DevOps Capstone Project</h1>
    <p>Built with: Docker + Terraform + GitHub Actions + AWS EC2</p>
    <p>By: Sonali Pawar</p>
  `);
});

app.listen(3000, () => {
  console.log('App running on port 3000');
});
