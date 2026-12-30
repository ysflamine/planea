# Cómo trabajamos en Planea

## 1. Tarea
Cada tarea es un issue en GitHub, con una persona asignada.

## 2. Rama
Se crea desde `main` actualizado:  `tipo/descripcion-corta`

    feat/pagina-inicio
    fix/menu-movil
    docs/instalacion

## 3. Commits (Conventional Commits)
`tipo(zona): qué hace`

| Tipo | Para qué |
|---|---|
| feat | algo nuevo |
| fix | arreglar un error |
| style | formato del código, sin cambiar lo que hace |
| refactor | reorganizar sin cambiar lo que hace |
| docs | documentación |
| test | pruebas |
| chore | instalaciones y configuración |

Ejemplos:

    feat(inicio): añadir tarjetas de planes destacados
    fix(menu): cerrar el menú al pulsar un enlace en móvil

## 4. Pull request
- Uno por tarea, pequeño.
- Título igual que un commit.
- Escribir `Closes #12` para cerrar el issue al fusionar.
- Lo revisa otra persona antes de fusionar. Nadie sube directo a `main`.

## Nombres
| Qué | Formato | Ejemplo |
|---|---|---|
| Vistas y componentes Blade | minúsculas con guiones | `plan-card.blade.php` |
| Modelos | singular, PascalCase | `Plan` |
| Controladores | singular + Controller | `PlanController` |
| Tablas | plural, snake_case | `planes` (indicar `$table` en el modelo) |
| Rutas | nombres con puntos | `planes.show` |
| Variables y métodos | camelCase | `$planesDestacados` |
