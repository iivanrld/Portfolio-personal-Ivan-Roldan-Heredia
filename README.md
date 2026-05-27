# Portfolio — Iván Roldán Heredia

Portfolio personal desarrollado con **Python + Flask**.

---

## 🚀 Instalación y uso

### 1. Clonar el repositorio
```bash
git clone https://github.com/iivanrld/portfolio.git
cd portfolio
```

### 2. Crear entorno virtual (recomendado)
```bash
python -m venv venv

# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate
```

### 3. Instalar dependencias
```bash
pip install -r requirements.txt
```

### 4. Añadir tu foto
Coloca tu foto en: `static/assets/foto.jpg`  
(Si no hay foto, se mostrará un placeholder con tus iniciales)

### 5. Ejecutar
```bash
python app.py
```

Abre en el navegador: [http://localhost:5000](http://localhost:5000)

---

## 📁 Estructura

```
portfolio/
├── app.py                  # Flask server
├── requirements.txt
├── README.md
├── templates/
│   └── index.html          # Plantilla principal
└── static/
    ├── css/
    │   └── style.css       # Estilos (paleta rose/mauve dark)
    ├── js/
    │   └── main.js         # Animaciones, partículas, cursor
    └── assets/
        └── foto.jpg        # ← Añade tu foto aquí
```

---

## 🌐 Deploy

Para subir a producción (Railway, Render, Heroku, etc.) asegúrate de:
1. Cambiar `debug=True` a `debug=False` en `app.py`
2. Añadir un `Procfile`: `web: python app.py`
3. Configurar la variable de entorno `PORT` si lo requiere la plataforma

---

## ✨ Características

- Paleta **dark luxury rose/mauve** extraída de la paleta proporcionada
- Cursor personalizado con anillo suavizado
- **Canvas de partículas** estilo constelación en el hero
- Texto animado tipografiado (typed effect)
- **Scroll reveal** con IntersectionObserver y stagger delay
- Efecto **tilt 3D** en tarjetas de proyectos
- Timeline animado para experiencia
- Menú móvil con overlay y hamburger animado
- Totalmente **responsive** (mobile-first breakpoints)
- Fuentes: Cormorant Garamond + Outfit (Google Fonts)
