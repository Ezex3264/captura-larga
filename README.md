# Captura larga

Convierte una grabación de pantalla del iPhone en una sola captura larga. Si el video no es un recorrido (un gameplay, por ejemplo), arma una sola imagen con momentos y el minuto de cada uno. Todo se procesa en el teléfono: el video no se sube.

`index.html` está cifrado (AES-GCM, clave derivada del código con PBKDF2) y se abre con un código que no está en este repositorio.

Para cambiar la página o el código:

```
CODIGO=el-actual node bloquear.mjs abrir   # recupera fuente.html
CODIGO=el-nuevo  node bloquear.mjs         # vuelve a cifrar en index.html
```

No subas `fuente.html`: es la versión sin candado.

La página se publica desde la rama `gh-pages`: subí ahí los mismos cambios que en `main`.

`lector-1.66.5.min.mjs` es [Mediabunny](https://github.com/Vanilagy/mediabunny) 1.66.5 sin modificar (licencia MPL-2.0). Solo se carga con los formatos que el navegador no abre, como MKV.
