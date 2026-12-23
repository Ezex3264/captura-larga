# Captura larga

Convierte una grabación de pantalla del iPhone en una sola captura larga. Todo se procesa en el teléfono: el video no se sube.

`index.html` está cifrado (AES-GCM, clave derivada del código con PBKDF2) y se abre con un código que no está en este repositorio.

Para cambiar la página o el código:

```
CODIGO=el-actual node bloquear.mjs abrir   # recupera fuente.html
CODIGO=el-nuevo  node bloquear.mjs         # vuelve a cifrar en index.html
```

No subas `fuente.html`: es la versión sin candado.
