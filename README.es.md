# Magic Tools for VS Code

[English](https://github.com/freewu/magic-tools-vscode/blob/main/README.md) | [简体中文](https://github.com/freewu/magic-tools-vscode/blob/main/README.zh-CN.md) | [繁體中文](https://github.com/freewu/magic-tools-vscode/blob/main/README.zh-TW.md) | [日本語](https://github.com/freewu/magic-tools-vscode/blob/main/README.ja.md) | Español

[![CI](https://github.com/freewu/magic-tools-vscode/actions/workflows/ci.yml/badge.svg)](https://github.com/freewu/magic-tools-vscode/actions/workflows/ci.yml)
[![Release VSIX](https://github.com/freewu/magic-tools-vscode/actions/workflows/release.yml/badge.svg)](https://github.com/freewu/magic-tools-vscode/actions/workflows/release.yml)
[![Marketplace](https://img.shields.io/badge/marketplace-Magic%20Tools-0078d4)](https://marketplace.visualstudio.com/items?itemName=bluefrog.magic-tools-vscode)
[![Website](https://img.shields.io/badge/website-freewu.github.io-3794ff)](https://freewu.github.io/magic-tools-vscode/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

La "navaja suiza" del desarrollador: reúne **227 herramientas** en 12 categorías de
[magic-tools](https://github.com/freewu/magic-tools) (la versión de escritorio Tauri + React) —
**conversión de tipos / codificación y decodificación / criptografía / cálculo de valores / formateo / imagen / generadores / juegos / herramientas de red / herramientas de operaciones / herramientas para webmasters / otros** — directamente dentro de VS Code.

> VS Code Marketplace: <https://marketplace.visualstudio.com/items?itemName=bluefrog.magic-tools-vscode>
>
> Sitio web (lista de herramientas con búsqueda / descarga de .vsix): <https://freewu.github.io/magic-tools-vscode/>

- Un icono **Magic Tools** en la barra de actividades abre el navegador de herramientas (con búsqueda y agrupadas por categoría)
- Haz clic en una herramienta → se abre en un panel del editor (lado a lado, arrastrable a otro grupo de editores)
- Toda la lógica se ejecuta localmente en el WebView (Web Crypto / crypto-js / WebAssembly): sin conexión y sin enviar datos
- Algunas herramientas que necesitan capacidades de red del host (DNS / MTR / Whois / descarga de páginas) se implementan en el host de la extensión con módulos nativos de Node

## Capturas de pantalla

| Cifrado AES | Formateador JSON |
| --- | --- |
| ![Cifrado AES](assets/screenshots/02-aes-crypto.png) | ![Formateador JSON](assets/screenshots/03-json-formatter.png) |

| Generador de códigos QR | Conversor de timestamp |
| --- | --- |
| ![Generador de códigos QR](assets/screenshots/04-qrcode-generator.png) | ![Conversor de timestamp](assets/screenshots/05-timestamp.png) |

| Calculadora de subredes | Códec Base64 |
| --- | --- |
| ![Calculadora de subredes](assets/screenshots/06-subnet-calculator.png) | ![Códec Base64](assets/screenshots/07-base64.png) |

| Calculadora de hash | Conversor de bases numéricas |
| --- | --- |
| ![Calculadora de hash](assets/screenshots/08-hash.png) | ![Conversor de bases numéricas](assets/screenshots/09-number-convert.png) |

| Permisos Chmod | Generador de reglas Cron |
| --- | --- |
| ![Permisos Chmod](assets/screenshots/10-chmod.png) | ![Generador de reglas Cron](assets/screenshots/11-cron-rules.png) |

| Generador de contraseñas | Probador de expresiones regulares |
| --- | --- |
| ![Generador de contraseñas](assets/screenshots/12-password-generator.png) | ![Probador de expresiones regulares](assets/screenshots/13-regex-tester.png) |

| Formateador SQL | Editor Mermaid |
| --- | --- |
| ![Formateador SQL](assets/screenshots/14-sql-formatter.png) | ![Editor Mermaid](assets/screenshots/15-mermaid.png) |

| Analizador de User-Agent | Generador de códigos de barras |
| --- | --- |
| ![Analizador de User-Agent](assets/screenshots/16-user-agent.png) | ![Generador de códigos de barras](assets/screenshots/17-barcode.png) |

| Generador de claves SSH | Selector de color CSS |
| --- | --- |
| ![Generador de claves SSH](assets/screenshots/18-ssh-keygen.png) | ![Selector de color CSS](assets/screenshots/19-color.png) |

| Códec JWT | Editor Markdown |
| --- | --- |
| ![Códec JWT](assets/screenshots/20-jwt-decoder.png) | ![Editor Markdown](assets/screenshots/21-markdown-editor.png) |

| Formateador HTML |
| --- |
| ![Formateador HTML](assets/screenshots/22-html-format.png) |


## Descripción de herramientas

| Categoría | Cantidad | Ejemplos |
| --- | --- | --- |
| Conversión de tipos | 21 | Conversión de bases, timestamp, unidades, coordenadas, rutas de árbol… |
| Codificación y decodificación | 13 | Base64 / Base58 / BaseX, URL, Unicode, Morse, UUencode, BCD, archivos comprimidos… |
| Criptografía | 23 | AES / DES / 3DES / RC2 / RC4 / SM2 / SM4 / SM9, hashes, HMAC, bcrypt, JWT… |
| Cálculo de valores | 15 | CRC / BCC / LRC, complemento a dos, subredes, PPI, tamaños en bytes, ratio de compresión, préstamos… |
| Formateo | 12 | Formateadores JSON / JSON5 / JS / XML / HTML / SQL / SVG, editor Markdown, Mermaid, mapas mentales… |
| Imagen | 19 | Generador de iconos de app / ICO / GIF, división de GIF, redimensionar / dividir / marca de agua, selector de color / paleta, escala de grises, negativo, enfoque, imagen a SVG, imagen Base64 / ASCII, imagen de marcador de posición, captura de código, shield badge, pixel art… |
| Generadores | 16 | Códigos QR / de barras, contraseñas, OTP, Cron, datos de prueba, Gitignore, sudoku, cuadernos de caligrafía, certificados, cuadrículas de Schulte… |
| Juegos | 1 | Sudoku (4×4 / 6×6 / 9×9, notas, pistas, deshacer, mejores tiempos) |
| Herramientas de red | 30 | Calculadora de subredes, VLSM, visualización CIDR, planificación VLAN, sumarización de rutas, asistente ACL, cabeceras de paquetes… |
| Herramientas de operaciones | 37 | Generador de configuración, Sysctl / Systemd / Fstab / sshd_config, claves SSH, Umask, LVM / cuota / nivel de disco, analizador lsblk, filtro dmesg, calculadora de ventana de copia de seguridad y RPO/RTO, calculadora de IOPS de disco, generadores de configuración de fail2ban / firewall / sudoers, planificador de recursos de K8s (nodos y Pods), estimador de capacidad y retención de logs, analizador de salida ss / netstat, generador de configuración Bond / Bridge / VLAN, generador de IP estática netplan, calculadora de almacenamiento Prometheus, generador de reglas auditd, generador de daemon.json de Docker, planificador Swap / ulimit, calculadora de concurrencia y ancho de banda del servidor, generador de tabla de planificación de puertos, generador de configuración TLS segura, Chmod / iptables / tc / nginx / htpasswd / BDP / NVR / RAID… |
| Herramientas para webmasters | 13 | Analizador de UA, huella del navegador, análisis de cookies, robots / sitemap, densidad de palabras clave… |
| Otros | 27 | Tienda de apps, favoritos, configuración, ayuda, comparación de archivos, comprobación de BOM, conteo de líneas, detección de palabras sensibles, decodificación QR, compresión / extracción ZIP, depuración WebSocket, teleprónter, pomodoro, metrónomo, arte ASCII, información de teclas, grabación de pantalla, expresiones regulares, calculadora CIDR, selector de color, papel cuadriculado, calculadora de bitrate y tamaño, VRAM de LLM, información de pistas multimedia, desplazamiento de línea de tiempo de subtítulos, calculadora de profundidad de campo |

## Uso

1. Tras instalar la extensión, haz clic en el icono **Magic Tools** de la barra de actividades
2. Elige una herramienta de la lista (el cuadro de búsqueda superior filtra por nombre o clave en inglés)
3. La herramienta se abre en el área del editor y muestra el resultado al instante
4. Para guardar el resultado usa el botón "Guardar" de la herramienta (VS Code abrirá el diálogo de guardado del sistema)

También hay dos comandos en la paleta de comandos:

- `Magic Tools: 打开工具箱` — enfoca la barra lateral
- `Magic Tools: 重新加载工具面板` — recarga el WebView tras reconstruir el frontend (para desarrollo)

## Desarrollo

Requisitos: Node.js 20+, [just](https://github.com/casey/just), `sh` (en Windows viene con Git) y el comando `code` de VS Code.

```bash
just install     # instalar dependencias
just build       # compilar: frontend WebView (vite) -> dist/webview/ + extensión host (tsc) -> out/
just dev         # compilar y abrir la ventana "Extension Development Host"
just dev-web     # solo frontend, abrir http://localhost:1212/?app=AESCrypto en el navegador
```

Otros comandos habituales (`just --list` muestra todos):

```bash
just test            # prueba de humo: renderiza las 227 herramientas + el shell en jsdom
just check           # comprobación de tipos de TypeScript (host + WebView)
just verify          # check + test + build + docs-check
just package         # empaqueta magic-tools-<version>.vsix
just install-local   # instala el VSIX local (sobrescribe)
just screenshots     # regenera las capturas de README / Marketplace (requiere Chrome)
just docs            # regenera los datos del sitio web (lista de herramientas / versión)
just docs-check      # prueba de humo del sitio web
just docs-serve      # vista previa local del sitio web en http://localhost:1313
just clean           # limpia out/ dist/ *.vsix
```

La versión se lee por defecto de `package.json`; se puede sobrescribir temporalmente con `VERSION=2.33.0 just package`.

También puedes depurar desde VS Code: elige **Ejecutar extensión (Extension Development Host)** en `.vscode/launch.json`, que ejecuta antes `npm run build`.

## Estructura del proyecto

```
├─ src/extension.ts          host: vista WebView de la barra lateral + paneles de herramientas + guardar archivo/abrir enlace + puente de red
├─ src/net/                  red del host: DNS / DNS inverso / Whois / sonda MTR / descarga de páginas
├─ webview/                  frontend WebView (React + antd, compilado con Vite)
│  ├─ src/shell/             shell: lista de herramientas / contenedor de paneles / tema antd / registro de herramientas
│  ├─ src/App/               227 herramientas (migradas de magic-tools, un directorio por herramienta)
│  ├─ src/lib/               utilidades compartidas (bytes / codificación / archivos / bignumber / cifrado simétrico)
│  ├─ src/hook/              contextos de locale / tema (zh-CN · zh-TW · en; sigue el tema claro/oscuro de VS Code)
│  └─ src/lib/vscode.ts      puente de mensajes WebView <-> host (guardar archivo / abrir enlace / red / estado)
├─ dist/webview/             salida del frontend (se incluye en el VSIX)
├─ out/                      salida compilada del host de la extensión
├─ docs/                     sitio web (estático puro, desplegado en GitHub Pages)
├─ assets/                   iconos y capturas de pantalla del README
├─ scripts/smoke.mjs         prueba de humo
├─ scripts/screenshots.mjs   generador de capturas para README / Marketplace (Chrome sin interfaz)
├─ scripts/gen-docs.mjs      genera la lista de herramientas del sitio desde el código (docs/assets/tools-data.js)
├─ scripts/serve-docs.mjs    vista previa local del sitio (servidor estático sin dependencias)
├─ scripts/smoke-docs.mjs    prueba de humo del sitio (carga la página con jsdom)
├─ .github/workflows/        CI / Release VSIX / Deploy Docs
└─ justfile                  comandos de compilación / depuración / empaquetado
```

## Publicación (GitHub Actions)

`.github/workflows/release.yml` empaqueta y publica el `.vsix`:

```bash
git tag v2.33.0            # la versión debe coincidir con package.json (si no, el workflow falla)
git push origin v2.33.0
```

Al subir una etiqueta (o ejecutar manualmente **Release VSIX** en Actions indicando la versión) se hará automáticamente:

1. `npm ci` → comprobación de tipos → prueba de humo → compilación
2. `vsce package` genera `magic-tools-<version>.vsix` y un archivo `.sha256`
3. Crea/actualiza un GitHub Release (vsix + checksum + instrucciones de instalación) y conserva el artefacto de Actions 30 días
4. Si el repositorio tiene configurado el secreto `VSCE_PAT` (PAT de Azure DevOps con permisos de Marketplace), publica también en VS Code Marketplace

`ci.yml` ejecuta comprobación de tipos + prueba de humo + compilación en cada push a `main` / PR.

## Sitio web (GitHub Pages)

El código del sitio está en `docs/` (sitio estático de una sola página, sin framework):

```bash
just docs          # regenera desde el código la lista de herramientas docs/assets/tools-data.js
just docs-check    # prueba de humo del sitio (jsdom: datos / filtros / búsqueda)
just docs-serve    # vista previa local en http://localhost:1313
```

La lista de herramientas no se escribe a mano: `scripts/gen-docs.mjs` extrae los datos de
`webview/src/App/*/define.tsx` y de `APP_TYPES` en `webview/src/shell/registry.ts`. Ejecútalo una vez
después de añadir o renombrar herramientas.

`pages.yml` despliega automáticamente en GitHub Pages cuando cambian `docs/**` o los archivos de origen de la lista de herramientas.
Para el primer despliegue, activa **Settings → Pages → Source → GitHub Actions** en el repositorio; si Pages no está
activado, el workflow omite el despliegue con un aviso en lugar de fallar.
Sitio en producción: <https://freewu.github.io/magic-tools-vscode/>

### Diferencias con el proyecto original

- Se eliminaron las capacidades específicas de Tauri: `webview/src/lib/tauri.ts` es un shim fino, guardar archivos usa
  `showSaveDialog` del host (con descarga del navegador como alternativa) y abrir enlaces usa `vscode.env.openExternal`.
- Se migraron 12 categorías con 227 herramientas: `convert / codec / crypto / value-calc / formatter / image / generator / game / network / ops / webmaster / misc`.
  De la categoría "juegos" de upstream por ahora solo se ha migrado el sudoku (el resto de juegos aún no está migrado); las categorías de imagen, generadores, operaciones y otros están migradas por completo.
  La categoría "juegos" del proyecto original no se migró (las categorías de imagen y otros están migradas por completo). La migración de otros adapta la navegación de Tienda de apps / Favoritos al mensaje `openTool` del host y el panel de sistema de Configuración a VS Code.
- Las capacidades de red que el proyecto original implementa con comandos Rust de Tauri (DNS sin procesar / ICMP / Whois TCP /
  descarga de páginas sin CORS) se reimplementan en el host en `src/net/`; el webview envía
  "nombre de comando + argumentos" mediante `webview/src/lib/net-bridge.ts` (con los mismos nombres que los comandos de Tauri), por lo que
  las consultas DNS, MTR, Whois, TDK de páginas y detección de sitemaps funcionan en la extensión:
  - `dns_query` / `reverse_dns`: Node no tiene una API de resolución con TTL, así que se construyen paquetes DNS por UDP 53
    (pasando a TCP si hay truncamiento) para obtener TTL reales y SOA de respuesta negativa, manteniendo la misma
    semántica de estado (ok / nxdomain / nodata) que la versión de escritorio;
  - `whois_query`: TCP 43 siguiendo referencias `refer:` / `Registrar WHOIS Server:`, hasta 3 saltos, reutilizando
    la tabla de TLD del proyecto original;
  - `mtr_resolve` / `mtr_probe`: Node no tiene sockets sin procesar, así que se usa el `ping` del sistema con parámetros de TTL
    (`-i` / `-t`) salto a salto y se mapea la salida a reply / ttlExpired / unreachable / timeout; por ello la medición
    difiere ligeramente del ICMP real;
  - `fetch_url_body`: el host descarga con `http/https` (evitando CORS, límite de 3 MB, tiempo de espera de 20 s) y
    devuelve Base64; el frontend detecta el juego de caracteres.
  En el entorno de navegador puro (`just dev-web`) no hay capacidades de host, por lo que estas herramientas muestran un aviso
  de "solo versión de escritorio" con un enlace de descarga.
- Los recursos de tiempo de ejecución de Vditor (motor lute / KaTeX / temas de resaltado, ~5 MB) se copian a `dist/webview/vditor/`
  durante la compilación mediante el plugin `vditorAssets` de `webview/vite.config.mts`; el host inyecta `<base href>`
  para que esas rutas relativas resuelvan a archivos accesibles vía `asWebviewUri` (estos archivos grandes no se versionan).
- Pequeños ajustes de tipos/compatibilidad (sin cambio de comportamiento): importación por defecto de `color-convert` en
  `ColorConvert` / `Color`, tipos con `export type` en `Hash/HmacHash/KeccakHash/SHA3Hash`, discriminante `r.ok === false`
  en `ComplementCalc`, anotación explícita `string[]` en `Unicode`, y `number | null` para la marca de tiempo interna de
  `debounce` en `lib/index.ts` (requerido por `strictNullChecks`). La migración de imagen también cambia `ImageColor` a importación por defecto de `color-convert` y añade tipos explícitos de array / `InputNumber` en `AppIconGenerator`, `ShieldBadgeGenerator` y `PlaceholderImage`.

## Licencia

MIT, consulta [LICENSE](LICENSE). La lógica de las herramientas proviene de magic-tools (mismo autor).
