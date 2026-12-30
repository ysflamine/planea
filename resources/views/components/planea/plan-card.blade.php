@props(['titulo', 'categoria', 'etiqueta', 'fecha', 'lugar', 'precio', 'imagen' => null, 'icono' => 'calendar-event'])
<article class="pl-plan pl-hover-lift pl-hover-zoom h-100" data-cat="{{ $categoria }}">
    <div class="pl-plan-media">
        @if ($imagen)
            <img class="pl-img" src="{{ $imagen }}" alt="{{ $titulo }}">
        @else
            <div class="pl-cover"><i class="bi bi-{{ $icono }}"></i></div>
        @endif
        <span class="pl-plan-tag">{{ $etiqueta }}</span>
        <button type="button" class="pl-iconbtn pl-fav" data-pl-toggle aria-pressed="false" aria-label="Guardar"><i class="bi bi-heart off"></i><i class="bi bi-heart-fill on"></i></button>
    </div>
    <div class="pl-plan-body">
        <h3 class="pl-plan-title pl-clamp-2">{{ $titulo }}</h3>
        <div class="pl-meta"><span><i class="bi bi-calendar3"></i>{{ $fecha }}</span><span><i class="bi bi-geo-alt"></i>{{ $lugar }}</span></div>
        <div class="mt-auto pt-2"><span class="pl-price">{{ $precio }}</span></div>
    </div>
</article>
