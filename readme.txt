EJERCICIO 1 - PRUEBA E2E DE COMPRA EN SAUCE DEMO
=================================================
Sitio: https://www.saucedemo.com/
Herramientas: Playwright + TypeScript, patrón Page Object Model (POM)

1. Requisitos previos
---------------------
Para ejecutar el proyecto es necesario contar con:
- Node.js 20 o superior (probado con 24)
- Git
- Google Chrome
- Conexión a internet

2. Instalación
--------------
Primero se clona el repositorio y se abre una terminal en la carpeta del proyecto. Después se instalan las dependencias con este comando: npm ci
No hay que descargar otro navegador, porque las pruebas se abren en el Chrome que ya está instalado en el equipo. Si se prefiere usar Edge, basta con crear un archivo llamado .env en la raíz del proyecto y escribir BROWSER_CHANNEL=msedge.

3. Ejecución de las pruebas
---------------------------
- Para ejecutar los dos escenarios: npm test
- El resultado esperado es: 2 passed
Al iniciar se abre una ventana de Chrome y se puede ver cada paso de la compra. Los escenarios corren uno después del otro y hay una pausa de un segundo entre acciones para alcanzar a seguirlos. Mientras la prueba está en marcha es mejor no tocar esa ventana.
Para cambiar la velocidad se agrega SLOW_MO al archivo .env. El valor va en milisegundos, por ejemplo SLOW_MO=2000 para dejar dos segundos entre acciones.

4. Reportes y capturas
----------------------
- Para abrir el reporte en el navegador: npm run report
- reportes/html/index.html: muestra el detalle de cada paso junto con sus capturas.
- reportes/junit/resultados.xml: contiene el resultado en un formato que pueden leer herramientas como Jenkins o Azure DevOps.
- reportes/capturas/: guarda las imágenes de cada paso en orden, en una carpeta por escenario.
Los reportes y las capturas se reemplazan en cada ejecución. Si un escenario falla, Playwright guarda además una captura del momento del error en la carpeta test-results.

5. Escenarios implementados
---------------------------
1. Escenario exitoso: se ingresa con standard_user, se agregan dos productos, se revisa el carrito, se llena el formulario y se finaliza la compra hasta ver el mensaje "THANK YOU FOR YOUR ORDER".
2. Escenario fallido: se deja vacío el código postal en el formulario. El sitio debe mostrar "Error: Postal Code is required" y no dejar continuar.

6. Estructura del proyecto
--------------------------
1. tests/ -> Escenarios de prueba.
2. src/pages/ -> Una clase por cada pantalla del sitio.
3. src/components/ -> Cabecera de la tienda, donde está el carrito.
4. src/core/ -> Clase base que comparten todas las páginas.
5. src/fixtures/ -> Prepara las páginas para las pruebas y toma las capturas.
6. src/data/ -> Usuario, productos y mensajes que usan las pruebas.
7. reportes/ -> Reportes y capturas de la última ejecución.