# Gran Tabla de Puntos Comandos · MTC

Lámina interactiva de estudio de **Medicina Tradicional China (MTC)** para escritorio y móvil:

- **Cinco Puntos Shu Antiguos (Wŭ Shū Xué)** por cada uno de los 12 meridianos regulares con diagrama pentagonal de Cinco Elementos.
- **Gran Tabla de Puntos Comandos** (*XI · LUO · YUAN · MU · SHU*), **Grandes Luo** y **XI de los Vasos Extraordinarios**.
- **Naturaleza de los Puntos Comandos** y **Reloj Energético** de las 12 horas de los meridianos.
- **Vista móvil adaptativa (≤ 820 px)** con silueta corporal, órbita de los 12 meridianos y fichas detalladas al tacto.
- **Modal interactivo** con 114 puntos documentados (pinyin, hanzi, traducción, localización anatómica, funciones clínicas, notas y fotografías de referencia).

## Estructura del proyecto

```text
.
├── index.html                 # Documento principal (escritorio y vista móvil)
├── css/
│   └── styles.css             # Estilos editoriales (papel, tinta, cinabrio y diseño responsive)
├── js/
│   └── app.js                 # Renderizado de meridianos, reloj energético, modal y app móvil
├── data/
│   └── points-data.js         # Base de datos de los 114 puntos (window.POINT_DETAILS)
├── assets/
│   └── img/
│       ├── body-silhouette.png
│       ├── organs/            # Ilustraciones de Pulmón, I. Grueso, Estómago y Bazo
│       └── points/            # Fotografías anatómicas de referencia de puntos
├── favicon.svg                # Sello cinabrio (命)
└── manifest.webmanifest       # Configuración PWA para instalar en móvil/escritorio
```

## Cómo usarlo en local

- **Forma directa:** abre `index.html` con doble clic en cualquier navegador (no requiere servidor ni compilación).
- **Con servidor local (opcional):**
  ```bash
  python -m http.server 8000
  ```
  Luego abre `http://localhost:8000/`.

## Cómo editar o agregar puntos

1. Abre `data/points-data.js` y ubica el código del punto dentro de `window.POINT_DETAILS` (por ejemplo `'P-11'`, `'E-36'`, `'Ren-12'`).
2. Edita sus campos (`name`, `spanish`, `chinese`, `location`, `functions`, `image`, etc.).
3. Si agregas una fotografía nueva, guárdala en `assets/img/points/` (por ejemplo `assets/img/points/E-36.jpg`) y enlázala en el campo `image: 'assets/img/points/E-36.jpg'`.

## Publicar en GitHub Pages

1. Sube este repositorio a GitHub.
2. Ve a **Settings → Pages** en tu repositorio.
3. En **Build and deployment**, selecciona **Source: Deploy from a branch**, rama `main` y carpeta `/ (root)`.
4. Guarda los cambios: en pocos segundos tendrás tu URL pública para abrirla desde el PC o instalarla en la pantalla de inicio del celular.
