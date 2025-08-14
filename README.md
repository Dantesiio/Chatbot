# Chatbot con Ollama

Un chatbot desarrollado con React (frontend) y Node.js (backend) que utiliza Ollama para generar respuestas usando modelos de IA locales.

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (versión 16 o superior)
- **npm** o **yarn**
- **Ollama** instalado en tu sistema

### Instalación de Ollama

1. **macOS/Linux:**
   ```bash
   curl -fsSL https://ollama.ai/install.sh | sh
   ```

2. **Windows:**
   Descarga desde [ollama.ai](https://ollama.ai/download)

3. **Verificar instalación:**
   ```bash
   ollama --version
   ```

## 🚀 Configuración e Instalación

### 1. Clonar el repositorio
```bash
git clone <https://github.com/Dantesiio/Chatbot>
cd <Chatbot>
```

### 2. Instalar y configurar Ollama

1. **Iniciar el servicio de Ollama:**
   ```bash
   ollama serve
   ```
   
2. **Descargar un modelo (en otra terminal):**
   ```bash
   # Modelo recomendado (8B parámetros)
   ollama pull deepseek-r1:8b
   
   # O un modelo más ligero
   ollama pull gemma3:4b
   ```

3. **Verificar modelos disponibles:**
   ```bash
   ollama list
   ```

### 3. Configurar el Backend

1. **Navegar al directorio del backend:**
   ```bash
   cd chatbot-back
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar el servidor backend:**
   ```bash
   npm start
   # o
   node server.js
   ```

   El backend estará disponible en `http://localhost:3001`

### 4. Configurar el Frontend

1. **Abrir una nueva terminal y navegar al frontend:**
   ```bash
   cd chatbot-front
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

   El frontend estará disponible en `http://localhost:5173`

## 🏃‍♂️ Ejecución

### Proceso completo para ejecutar la aplicación:

1. **Terminal 1 - Ollama:**
   ```bash
   ollama serve
   ```

2. **Terminal 2 - Backend:**
   ```bash
   cd chatbot-back
   node server.js
   ```

3. **Terminal 3 - Frontend:**
   ```bash
   cd chatbot-front
   npm run dev
   ```

4. **Abrir el navegador:**
   Ve a `http://localhost:5173`

## 🔧 Configuración del Modelo

Por defecto, la aplicación usa el modelo `deepseek-r1:8b`. Para cambiar el modelo:

1. **Editar el archivo `chatbot-back/server.js`:**
   ```javascript
   // Línea ~30, cambiar el modelo por defecto
   const { message, model = 'tu-modelo-preferido' } = req.body;
   ```

2. **O cambiar en el frontend `chatbot-front/src/pages/chat/chat.tsx`:**
   ```typescript
   // Línea ~40, en el fetch request
   body: JSON.stringify({ 
     message: messageText,
     model: 'tu-modelo-preferido' // Cambiar aquí
   }),
   ```

## 📁 Estructura del Proyecto

```
.
├── README.md
├── chatbot-back/              # Backend (Node.js + Express)
│   ├── package.json
│   └── server.js
└── chatbot-front/             # Frontend (React + Vite)
    ├── package.json
    ├── vite.config.ts
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   └── ...
    └── ...
```

## 🛠️ API Endpoints

### Backend API (Puerto 3001)

- **POST** `/api/chat` - Enviar mensaje al chatbot
  ```json
  {
    "message": "Tu mensaje aquí",
    "model": "deepseek-r1:8b"
  }
  ```

- **GET** `/api/models` - Obtener modelos disponibles
- **GET** `/api/health` - Estado del servidor

## 🐛 Solución de Problemas

### Problema: "Error al comunicarse con el modelo"
**Solución:**
1. Verificar que Ollama esté corriendo: `ollama serve`
2. Verificar que el modelo esté descargado: `ollama list`
3. Probar manualmente: `ollama run deepseek-r1:8b`

### Problema: "Cannot find module"
**Solución:**
1. Verificar que estés en el directorio correcto
2. Ejecutar `npm install` en ambos directorios (`chatbot-back` y `chatbot-front`)

### Problema: "Port already in use"
**Solución:**
1. **Para puerto 3001 (backend):**
   ```bash
   lsof -ti:3001 | xargs kill -9
   ```
2. **Para puerto 5173 (frontend):**
   ```bash
   lsof -ti:5173 | xargs kill -9
   ```

### Problema: "Failed to connect"
**Solución:**
1. Verificar que el backend esté corriendo en puerto 3001
2. Verificar que Ollama esté corriendo en puerto 11434
3. Revisar los logs de la consola para más detalles

## 🔄 Comandos Útiles

```bash
# Verificar procesos corriendo
ps aux | grep ollama
ps aux | grep node

# Matar procesos por puerto
lsof -ti:3001 | xargs kill -9  # Backend
lsof -ti:5173 | xargs kill -9  # Frontend
lsof -ti:11434 | xargs kill -9 # Ollama

# Verificar conexión a Ollama
curl http://localhost:11434/api/tags

# Probar backend manualmente
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hola", "model": "deepseek-r1:8b"}'
```

## 📝 Notas

- El backend actúa como intermediario entre el frontend y Ollama por razones de seguridad y CORS
- Los modelos se ejecutan localmente, por lo que no hay costos de API externa
- El rendimiento depende de tu hardware, especialmente RAM y CPU/GPU
- Para modelos más grandes, necesitarás más RAM (recomendado: 16GB+ para modelos 8B+)

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Ver el archivo `LICENSE` para más detalles.
