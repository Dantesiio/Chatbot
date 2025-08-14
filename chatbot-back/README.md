# Chatbot Backend

Backend del chatbot que actúa como intermediario entre el frontend React y Ollama.

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
npm install

# Iniciar servidor
npm start
# o
node server.js
```

El servidor estará disponible en `http://localhost:3001`

## 📋 Requisitos

- Node.js 16+
- Ollama corriendo en puerto 11434
- Modelos de Ollama descargados (ej: `deepseek-r1:8b`)

## 🛠️ Dependencias

- **express** - Framework web para Node.js
- **cors** - Middleware para habilitar CORS
- **axios** - Cliente HTTP para comunicarse con Ollama

## 🔧 Configuración

### Instalar Ollama y modelos
```bash
# Instalar Ollama (macOS/Linux)
curl -fsSL https://ollama.ai/install.sh | sh

# Iniciar servicio
ollama serve

# Descargar modelo (en otra terminal)
ollama pull deepseek-r1:8b
```

### Variables de entorno (opcional)
Puedes crear un archivo `.env` para configurar:

```env
PORT=3001
OLLAMA_HOST=127.0.0.1
OLLAMA_PORT=11434
DEFAULT_MODEL=deepseek-r1:8b
```

## 🛠️ API Endpoints

### POST /api/chat
Envía un mensaje al modelo de IA

**Request:**
```json
{
  "message": "¿Hola, cómo estás?",
  "model": "deepseek-r1:8b"
}
```

**Response:**
```json
{
  "response": "¡Hola! Estoy bien, gracias por preguntar...",
  "model": "deepseek-r1:8b"
}
```

### GET /api/models
Obtiene la lista de modelos disponibles en Ollama

**Response:**
```json
{
  "models": [
    {
      "name": "deepseek-r1:8b",
      "size": 5225376047,
      "modified_at": "2025-08-05T15:07:30.507594218-05:00"
    }
  ]
}
```

### GET /api/health
Verifica el estado del servidor

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-08-13T18:04:32.571Z"
}
```

## 🐛 Troubleshooting

### Error: "Cannot find module"
```bash
npm install
```

### Error: "Port 3001 already in use"
```bash
lsof -ti:3001 | xargs kill -9
```

### Error: "Error al comunicarse con el modelo"
1. Verificar que Ollama esté corriendo: `ollama serve`
2. Verificar conectividad: `curl http://127.0.0.1:11434/api/tags`

## 🏗️ Arquitectura

```
Frontend (React) → Backend (Express) → Ollama (AI Model)
     ↑                    ↑                    ↑
  Port 5173          Port 3001          Port 11434
```

### Flujo de datos:
1. Usuario envía mensaje desde frontend
2. Frontend hace POST a `/api/chat`
3. Backend recibe mensaje y lo envía a Ollama
4. Ollama procesa y devuelve respuesta
5. Backend reenvía respuesta al frontend
6. Frontend muestra respuesta al usuario

## 📝 Logs

El servidor muestra logs en consola:
- ✅ Conexiones exitosas
- ❌ Errores de comunicación
- 📊 Mensajes procesados

## 🔐 Seguridad

- CORS habilitado para desarrollo
- No se almacenan conversaciones
- Comunicación local únicamente
