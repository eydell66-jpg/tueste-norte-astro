# Tueste Norte

## Reloj Tueste Norte
Muestra la hora en tiempo real o estatica segun preferencia del cliente

## Tecnologías utilizadas

- Astro
- HTML
- JavaScript

## Instalación 

Comprobar la version de Node

```bash
 npm list @astrojs/node

```

En caso de estar vacio se debe instalar las dependencias del proyecto:

```bash
npx astro add node
```

Modificar el archivo astro.config.mjs

agregar esta linea justo debajo de export para que sea SSR

```
output: 'server',
```

y guardar para que sea SSR(se actualiza la hora cada vez que actualizas la página)

Si por el contrario quieres que este estatica la hora
agregamos también esta linea :

```
export const prerender = true;
```
guardar y ejecutar el Build y el servidor de Producción

///////////////////////////////////////////////////////////////////////////
Para iniciar el servidor de desarrollo:

# Ejecucion
```bash
npm run dev
```

## Compilar el proyecto

Para generar la versión de producción:

```bash
npm run build
```
Para arrancar el servidor de producción:

````bash
node ./dist/server/entry.mjs
```
## Previsualizar la versión de producción

```bash
npm run preview
```

## Decisiones de desarrollo

- Se utiliza Astro para generar una web estática.
- Se utiliza HTML
- Se utiliza Java para las funciones del servidor.
- Se deja Estática la hora para saber cuando ha sido la ultima modificación y asi el club pueda estar atento a los post y cambios.
