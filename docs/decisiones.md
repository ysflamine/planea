# Registro de decisiones

Lo nuevo, arriba. La plantilla vacía está en `plantilla-decision.md`.

## Índice
| Nº | Fecha | Decisión | PR o commit |
|---|---|---|---|
| D-004 | 2026-12-30 | Documentar los pull requests y las decisiones | 2c24a6b, 0d8d242 |
| D-003 | 2026-12-21 | Usar Bootstrap con Vite y tema propio | #6 |
| D-002 | 2026-12-19 | Dejar el proyecto Laravel en la raíz del repo | #5 |
| D-001 | 2026-12-19 | Sacar Laradock del repositorio | #2, #3, #4 |

---

### D-004 · Documentar los pull requests y las decisiones
- **Fecha:** 2026-12-30
- **Estado:** Aceptada
- **Quién:** ysflamine
- **Commits:** 2c24a6b, 0d8d242

**Qué se hizo**
Se añadió la plantilla de pull request (`.github/pull_request_template.md`) y la plantilla de decisiones (`docs/plantilla-decision.md`).

**Por qué**
Para dejar constancia de lo que hace cada persona y de por qué se decide cada cosa.

---

### D-003 · Usar Bootstrap con Vite y tema propio
- **Fecha:** 2026-12-21
- **Estado:** Aceptada
- **Quién:** 2997193 (PR), fusionado por ysflamine
- **PR:** #6

**Qué se hizo**
Se migró la interfaz a Bootstrap, compilado con Vite, con un tema propio en `resources/scss/_planea-bootstrap.scss`. Se quitó la configuración de Tailwind.

**Por qué**


**Consecuencias**
- Los estilos se escriben en `resources/scss`.
- Las vistas usan clases de Bootstrap, no de Tailwind.

---

### D-002 · Dejar el proyecto Laravel en la raíz del repo
- **Fecha:** 2026-12-19
- **Estado:** Aceptada
- **Quién:** 2997193
- **PR:** #5

**Qué se hizo**
El proyecto Laravel pasó a la raíz del repositorio.

**Por qué**


**Consecuencias**
- Los comandos (`composer`, `npm`, `php artisan`) se ejecutan desde la raíz.

---

### D-001 · Sacar Laradock del repositorio
- **Fecha:** 2026-12-19
- **Estado:** Aceptada
- **Quién:** DirarDAW
- **PR:** #2, #3, #4

**Qué se hizo**
Se borró la carpeta `laradock` del proyecto y se actualizó `.gitignore`. Hay una rama `solo-laradock` con esa carpeta.

**Por qué** Decisión del equipo.
