@props(['titulo' => null])
<section {{ $attributes->class('container py-5') }}>
    @if ($titulo)
        <h2 class="h3 mb-4">{{ $titulo }}</h2>
    @endif
    {{ $slot }}
</section>
