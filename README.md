# 🌌 Portfolio · Ali Hurtado

Portfolio personal con estética de **cielo nocturno**, inspirado en el cielo de La Palma. Está disponible en 4 idiomas (ES · EN · FR · DE) y se publica en [alihurtado.com](https://alihurtado.com).

## ✨ Características

- **Cielo estrellado con parallax** en la portada, dibujado con Canvas.
- **"Sobre mí" en modo código o modo humano**: una clase Java con resaltado de sintaxis hecho a mano.
- **Constelación de habilidades**: cada tecnología es una estrella. Su tamaño indica el dominio, y al pasar el ratón o tocarla se ve una nota.
- **Línea de tiempo** de experiencia y formación, animada al hacer scroll.
- **Datos en vivo de GitHub**, guardados en caché 6 horas para no agotar el límite de la API.
- **Cursor estelar** con estela de partículas (solo en dispositivos con ratón).
- **Terminal oculta**: se abre con <kbd>º</kbd> o <kbd>`</kbd> y acepta `help`, `whoami`, `skills`, `lang en`…
- **Accesibilidad**: respeta `prefers-reduced-motion`, tiene foco visible con teclado y textos alternativos.
- **Rendimiento**: las animaciones se pausan cuando no están en pantalla.

## 🛠️ Tecnologías

- **Vite** para el servidor de desarrollo y el empaquetado.
- **Tailwind CSS 4**, compilado: solo se genera el CSS que se usa.
- **JavaScript vanilla** (módulos ES), sin frameworks.
- **Canvas API** para el cielo, la constelación y el cursor.
- **Netlify** para el despliegue automático.

## 📂 Estructura

```
├── index.html              # Esqueleto de la página (sin textos)
├── public/docs/            # CVs, favicon y foto (se copian tal cual)
├── src/
│   ├── main.js             # Punto de entrada: conecta todo
│   ├── styles.css          # Tailwind + tema + componentes
│   ├── i18n.js             # Idiomas (patrón observador)
│   ├── data/
│   │   ├── es.js en.js fr.js de.js   # TODOS los textos, uno por idioma
│   │   ├── perfil.js                 # Datos personales y proyectos
│   │   └── constelacion.js           # Estrellas, grupos y conexiones
│   ├── secciones/          # Una función por sección que pinta su HTML
│   ├── efectos/            # Cielo, constelación, cursor, terminal, GitHub...
│   └── utils/              # Escapar HTML, resaltar Java, bucles de animación
└── netlify.toml            # Configuración de build para Netlify
```

## ⚙️ Desarrollo

Requiere **Node.js 20 o superior**.

```bash
npm install      # instalar dependencias (solo la primera vez)
npm run dev      # servidor local con recarga instantánea → http://localhost:5173
npm run build    # genera la versión de producción en dist/
npm run preview  # sirve dist/ para comprobarla antes de publicar
```

## 🔧 Cómo editar

| Quiero cambiar… | Archivo |
|---|---|
| Un texto | `src/data/es.js` (y los otros idiomas) |
| Una habilidad o su tamaño | `src/data/constelacion.js` (+ su nota en cada idioma) |
| Un proyecto | `src/data/perfil.js` (+ sus textos en cada idioma) |
| Colores | bloque `@theme` en `src/styles.css` |
| Un comando de la terminal | objeto `comandos` en `src/efectos/terminal.js` |

## 📬 Contacto

- GitHub: [AliHurtado01](https://github.com/AliHurtado01)
- LinkedIn: [Ali Hurtado](https://linkedin.com/in/ali-hurtado-a5a32a1b7)
