# LAB | Ritmo · Testing con Vitest y React Testing Library

**Programación en parejas · 90 minutos · React + Vite + JavaScript**

Esta noche salen las entradas para Órbita Solar. El equipo de sala ha encontrado reservas sin nombre, aunque el formulario comprueba que ese campo sea obligatorio. ¿Cómo puede ocurrir? Vuestra misión es escribir pruebas que reproduzcan el problema, corregirlo y dejar una suite que detecte si vuelve a aparecer.

La aplicación ya funciona. Vosotros vais a configurar el entorno de testing y a escribir **siete tests de componente**. El último debe fallar antes de tocar el código de producción. Alternad quién escribe y quién revisa en cada iteración.

## 0. Explorad la taquilla · 5 min

Haced un fork en GitHub. Clonad vuestro fork y entrad en su carpeta. Usad Node 22.16 y npm. Si tenéis nvm, ejecutad `nvm use` y comprobad la versión con `node -v` antes de instalar.

```bash
npm ci
npm run dev
```

Abrid la dirección de Vite. Probad a enviar el campo vacío, a cambiar la cantidad y a reservar con un nombre válido. Podéis volver con **Nueva reserva**. La aplicación simula la confirmación en memoria, sin backend ni pagos.

- [BookingForm.jsx](src/BookingForm.jsx) recibe una prop `onReserve`. No lo modifiquéis hasta la iteración 6.
- [BookingForm.test.jsx](src/BookingForm.test.jsx) contiene los siete casos pendientes. Reemplazad cada `it.todo('…')` por un `it('…', () => { … })` con sus comprobaciones. Usad `async` cuando haya interacciones.
- [App.jsx](src/App.jsx) muestra la confirmación. Solo lo necesitaréis para el bonus.

### Contrato del formulario

| Acción | Resultado esperado |
| --- | --- |
| Abrir el formulario | Nombre vacío, una entrada, total de 18 €, botón «Reservar» y ningún aviso. |
| Elegir de 1 a 4 entradas | El total cambia a 18 € por entrada. |
| Enviar un nombre vacío o solo con espacios | Aparece «Escribe tu nombre» y el padre no recibe ninguna reserva. |
| Enviar «  Ana Ruiz  » con tres entradas | El padre recibe una vez `{ name: 'Ana Ruiz', tickets: 3, total: 54 }`. |
| Completar una reserva válida | Desaparece cualquier aviso y el formulario vuelve a su estado inicial. |

## 1. Configurad Vitest · 15 min

En una segunda terminal, desde la raíz, instalad las herramientas de la lección. Estas son las versiones usadas para comprobar el lab.

```bash
undefined
```

1. Añadid a los scripts de `package.json` los comandos `test` para `vitest` y `test:run` para `vitest run`. Conservad los scripts existentes.
2. En [vite.config.js](vite.config.js) añadid el bloque `test` con el entorno `jsdom` y `setupFiles` apuntando a `./src/setupTests.js`.
3. Cread ese archivo. Importad `@testing-library/jest-dom/vitest` y registrad `cleanup` de React Testing Library en el `afterEach` de Vitest. Usad imports explícitos en los tests.
4. Ejecutad `npm test`. Al principio veréis siete casos pendientes. Dejad Vitest abierto para repetir las pruebas al guardar.

Si aparece `document is not defined`, revisad el entorno. Si falla `toHaveValue`, revisad el import de jest-dom en el archivo de preparación.

## 2. Estado inicial · 10 min

**Test 1.** Usad `render` para montar `<BookingForm onReserve={vi.fn()} />`. Comprobad todas las condiciones de la primera fila del contrato.

- Buscad por rol y nombre accesible con `screen.getByRole`. El campo «Nombre» es un `textbox` y el selector «Entradas» es un `combobox`.
- El valor del selector en el DOM es una cadena, aunque el número de entradas que recibe el padre sea numérico.
- Usad `getByText` para el precio y `queryByRole('alert')` para comprobar la ausencia del aviso. ¿Qué pasaría si usarais `getByRole` para esa última comprobación?

## 3. Interacciones · 15 min

En cada test, cread una sesión con `userEvent.setup()` antes de renderizar. Esperad cada acción con `await`.

**Test 2.** Escribid «Ana Ruiz» con `user.type` y comprobad el valor del campo con `toHaveValue`.

**Test 3.** Elegid tres entradas con `user.selectOptions(selector, '3')`. Comprobad que el total visible cambia a 54 € y que el precio anterior desaparece. El test debe detectar un fallo de cálculo aunque el selector cambie correctamente.

## 4. Envío y comunicación con el padre · 15 min

Guardad una función nueva en `const onReserve = vi.fn()` dentro de cada test y pasadla como prop. Así podéis observar las llamadas después del clic.

**Test 4.** Pulsad «Reservar» sin escribir. Comprobad el texto de la alerta y que `onReserve` no ha recibido ninguna llamada.

**Test 5.** Escribid `'  Ana Ruiz  '` con dos espacios a cada extremo, elegid tres entradas y reservad. Comprobad por separado el número de llamadas y el objeto completo del contrato. El espacio entre nombre y apellido debe conservarse.

## 5. Recuperación tras un error · 10 min

**Test 6.** En el mismo formulario, elegid dos entradas y enviadlo vacío. Comprobad que aparece el aviso. Escribid «Leo» y volved a enviar. Verificad que solo se ha enviado una reserva para dos entradas, que ya no hay alerta y que el nombre, la cantidad y el total han vuelto a sus valores iniciales.

Usad un único `render`. Si montáis un formulario nuevo para el segundo intento, el test podría pasar incluso si la aplicación nunca borra el aviso.

## 6. Reproducid y corregid la regresión · 15 min

**Test 7.** Escribid tres espacios con `user.type`, pulsad «Reservar» y comprobad que el padre no recibe ninguna llamada y que se muestra el aviso de nombre obligatorio.

1. Ejecutad `npm run test:run`. Esperad **seis tests correctos y un fallo**. Leed qué recibió la función. Si todo está verde, comprobad que realmente escribisteis los espacios.
2. Guardad en un primer commit la configuración y los siete tests con el fallo reproducido.
3. Revisad ahora `handleSubmit` en `BookingForm.jsx`. ¿Qué valor comprueba la condición y qué valor recibe el padre? Aplicad la corrección mínima sin cambiar el contrato ni debilitar los tests.
4. Ejecutad la suite de nuevo. Guardad la corrección en un segundo commit.

## 7. Entrega · 5 min

```bash
npm run test:run
npm run build
```

- [ ] Pasan los siete casos, sin `todo`, `skip` ni `only`. Cada test funciona de forma independiente.
- [ ] Las búsquedas usan roles, etiquetas o texto visible. No dependen de clases CSS ni del estado interno.
- [ ] El fork incluye los tests, la configuración, `package-lock.json` y la corrección. La aplicación compila.
- [ ] Añadid al final de este README dos frases explicando por qué el test del campo vacío dejaba escapar el fallo y qué cambiasteis.

Subid los commits a vuestro fork y entregad su URL en la plataforma.

## Bonus · Esperar la confirmación

Cread `src/App.test.jsx` y renderizad `<App />`. Completad una reserva y esperad el encabezado «Reserva confirmada» con `await screen.findByRole('heading', { name: 'Reserva confirmada' })`. Verificad el nombre y el total de la confirmación. Buscad el texto que incluye «Total» para distinguirlo del precio del cartel. Pulsad «Nueva reserva» y comprobad que el formulario vuelve a estar disponible. Evitad las esperas de duración fija.

## Documentación

- [Vitest · Configuración](https://vitest.dev/config/) y [vi.fn](https://vitest.dev/api/vi#vi-fn)
- [React Testing Library · Limpieza con Vitest](https://testing-library.com/docs/react-testing-library/setup/#auto-cleanup-in-vitest)
- [Testing Library · Búsquedas](https://testing-library.com/docs/queries/about/) y [selectOptions](https://testing-library.com/docs/user-event/utility/#selectoptions-deselectoptions)
- [jest-dom · Comprobaciones del DOM](https://github.com/testing-library/jest-dom#with-vitest)


## Corrección del error de validación

El test del nombre vacío no detectaba el problema porque una cadena formada únicamente por espacios no es una cadena vacía y supera la condición `!name`.

La solución ha sido aplicar `trim()` antes de validar el nombre, utilizando `!name.trim()` para impedir el envío de reservas sin un nombre válido.