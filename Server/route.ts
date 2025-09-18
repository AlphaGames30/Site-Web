// Endpoint de santé
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'alive', 
    timestamp: new Date(),
    uptime: process.uptime()
  });
});

// Auto-ping (optionnel)
setInterval(async () => {
  try {
    const response = await fetch('https://votre-app.onrender.com/health');
    console.log('Keep-alive ping:', response.status);
  } catch (error) {
    console.log('Ping failed:', error.message);
  }
}, 14 * 60 * 1000); // Toutes les 14 minutes
