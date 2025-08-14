const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Endpoint para chat con Ollama
app.post('/api/chat', async (req, res) => {
  try {
    const { message, model = 'deepseek-r1:8b' } = req.body;
    
    console.log(`Enviando mensaje a ${model}:`, message);
    
    const response = await axios.post('http://127.0.0.1:11434/api/generate', {
      model: model,
      prompt: message,
      stream: false
    });
    
    console.log('Respuesta recibida de Ollama');
    
    res.json({ 
      response: response.data.response,
      model: model
    });
    
  } catch (error) {
    console.error('Error al comunicarse con Ollama:', error.message);
    res.status(500).json({ 
      error: 'Error al comunicarse con el modelo',
      details: error.message 
    });
  }
});

// Endpoint para obtener modelos disponibles
app.get('/api/models', async (req, res) => {
  try {
    const response = await axios.get('http://127.0.0.1:11434/api/tags');
    res.json(response.data);
  } catch (error) {
    console.error('Error al obtener modelos:', error.message);
    res.status(500).json({ 
      error: 'Error al obtener modelos disponibles',
      details: error.message 
    });
  }
});

// Endpoint de salud
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Backend corriendo en http://localhost:${PORT}`);
  console.log(`Conectado a Ollama en http://127.0.0.1:11434`);
});
