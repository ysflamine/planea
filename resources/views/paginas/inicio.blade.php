<x-layouts.principal titulo="Planea · Inicio">
    {{-- todo esto es solo un ejemplo pra demostrar la estrucutra y comrpobar la funcinolidad de los estilos creados--}}

    {{-- 1. Portada (pieza: portadas/hero-foto) --}}
    <section class="pl-hero pl-hero-img">
        <div class="pl-cover" data-cat="playa"><i class="bi bi-water"></i></div>
        <div class="pl-scrim"></div>
      <div class="container pb-4 pb-lg-5"><div class="d-flex flex-wrap align-items-end gap-4">
        <div class="pl-date"><b>Jul</b><strong>19</strong><span>Sáb</span></div>
        <div class="flex-grow-1"><h1 class="h1 mb-2">Paseo en barco al atardecer</h1><div class="pl-meta"><span><i class="bi bi-clock"></i>19:30, 2 horas</span><span><i class="bi bi-geo-alt"></i>Puerto de Cartagena</span><span><i class="bi bi-star-fill"></i>4,8 (126)</span></div></div>
        <div class="d-flex gap-2"><button type="button" class="pl-iconbtn pl-fav" data-pl-toggle aria-pressed="false" aria-label="Guardar"><i class="bi bi-heart off"></i><i class="bi bi-heart-fill on"></i></button><button type="button" class="pl-iconbtn" aria-label="Compartir"><i class="bi bi-share"></i></button><button type="button" class="btn btn-primary">Reservar desde 18 €</button></div>
      </div></div>
    </section>


    {{-- 2. Planes destacados. Datos de ejemplo como los que haciamos en clase al principio, luego ya lo sacamos de la bd --}}
    @php
        $planes = [
            ['titulo' => 'Ruta de tapas por el casco antiguo', 'categoria' => 'gastronomia', 'etiqueta' => 'Gastronomía', 'fecha' => 'Sáb 19, 20:00', 'lugar' => 'Centro', 'precio' => '12 €', 'icono' => 'egg-fried'],
            ['titulo' => 'Senderismo por Calblanque', 'categoria' => 'naturaleza', 'etiqueta' => 'Naturaleza', 'fecha' => 'Dom 20, 09:00', 'lugar' => 'Calblanque', 'precio' => 'Gratis', 'icono' => 'tree'],
            ['titulo' => 'Concierto acústico en el puerto', 'categoria' => 'musica', 'etiqueta' => 'Música', 'fecha' => 'Vie 18, 21:30', 'lugar' => 'Puerto', 'precio' => '15 €', 'icono' => 'music-note-beamed'],
        ];
    @endphp
    <x-planea.seccion titulo="Planes destacados">
        <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
            @foreach ($planes as $plan)
                <div class="col">
                    <x-planea.plan-card
                        :titulo="$plan['titulo']" :categoria="$plan['categoria']" :etiqueta="$plan['etiqueta']"
                        :fecha="$plan['fecha']" :lugar="$plan['lugar']" :precio="$plan['precio']"
                        :imagen="$plan['imagen'] ?? null" :icono="$plan['icono'] ?? 'calendar-event'" />
                </div>
            @endforeach
        </div>
    </x-planea.seccion>

    {{-- 3. Cómo funciona (pieza: secciones/como-funciona) --}}
    <x-planea.seccion titulo="Cómo funciona">
        <div class="row row-cols-1 row-cols-md-3 g-4 text-center" data-pl-stagger="0.15"><div class="col" data-pl-reveal="up"><span class="pl-iconbox pl-iconbox-lg mb-3"><i class="bi bi-search"></i></span><h3 class="h5 text-white">1. Busca</h3><p class="text-body-secondary mb-0">Dinos dónde y cuándo.</p></div><div class="col" data-pl-reveal="up"><span class="pl-iconbox pl-iconbox-lg mb-3"><i class="bi bi-heart"></i></span><h3 class="h5 text-white">2. Guarda</h3><p class="text-body-secondary mb-0">Haz tu lista y compártela.</p></div><div class="col" data-pl-reveal="up"><span class="pl-iconbox pl-iconbox-lg mb-3"><i class="bi bi-leaf"></i></span><h3 class="h5 text-white">3. Ve y gana</h3><p class="text-body-secondary mb-0">Suma eco-puntos al llegar.</p></div></div>
    </x-planea.seccion>

</x-layouts.principal>
