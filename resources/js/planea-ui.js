/* ==========================================================================
   PLANEA UI · comportamiento visual del kit (sin dependencias)
   En resources/js/app.js:   import './planea-ui';
   Todo funciona con atributos data-pl-*. Si añadimos HTML después de cargar la
   página (React, fetch…), debemos llamar a  PlaneaUI.init(elementoNuevo).
   ========================================================================== */
(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const all = (root, sel) => [...(root.matches?.(sel) ? [root] : []), ...root.querySelectorAll(sel)];
    document.documentElement.classList.add('pl-js');

    // ---- Lo que ocurre cuando un elemento entra en pantalla ----
    const seen = new IntersectionObserver((entries) => {
        entries.forEach(({ isIntersecting, target }) => {
            if (!isIntersecting) return;
            seen.unobserve(target);
            target.classList.add('is-in');
            if (target.dataset.plCount !== undefined) count(target);
        });
    }, { threshold: 0.12 });

    // data-pl-count="1250" (opcional: data-pl-suffix="+", data-pl-decimals="1")
    function count(el) {
        const end = Number(el.dataset.plCount);
        const opts = { minimumFractionDigits: Number(el.dataset.plDecimals || 0), maximumFractionDigits: Number(el.dataset.plDecimals || 0), useGrouping: 'always' };
        const put = (n) => (el.textContent = n.toLocaleString('es-ES', opts) + (el.dataset.plSuffix || ''));
        if (calm.matches) return put(end);
        const start = performance.now();
        const step = (now) => {
            const p = Math.min((now - start) / 1600, 1);
            put(end * (1 - (1 - p) ** 4));
            if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }

    // data-pl-countdown="2027-01-05T18:00"  con hijos <b data-u="d|h|m|s">
    function countdown(el) {
        const end = new Date(el.dataset.plCountdown).getTime();
        const tick = () => {
            if (!el.isConnected) return clearInterval(timer);
            const s = Math.max(0, Math.floor((end - Date.now()) / 1000));
            const v = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
            el.querySelectorAll('[data-u]').forEach((b) => (b.textContent = String(v[b.dataset.u]).padStart(2, '0')));
        };
        const timer = setInterval(tick, 1000);
        requestAnimationFrame(tick);
    }

    // Marca la opción activa de .pl-seg y mueve el fondo
    function moveThumb(seg) {
        const on = seg.querySelector('button.active');
        if (!on) return;
        seg.style.setProperty('--x', `${on.offsetLeft}px`);
        seg.style.setProperty('--w', `${on.offsetWidth}px`);
    }

    function init(root = document) {
        // data-pl-stagger="0.1": reparte el retraso entre los hijos
        all(root, '[data-pl-stagger]').forEach((box) => {
            [...box.children].forEach((child, i) => child.style.setProperty('--d', `${i * Number(box.dataset.plStagger || 0.1)}s`));
        });
        all(root, '[data-pl-reveal], [data-pl-count]').forEach((el) => seen.observe(el));
        all(root, '[data-pl-countdown]').forEach(countdown);

        // Palabras que se turnan
        all(root, '.pl-rotate').forEach((box) => {
            const words = [...box.children];
            let i = 0;
            words[0]?.classList.add('is-on');
            if (calm.matches || words.length < 2) return;
            const timer = setInterval(() => {
                if (!box.isConnected) return clearInterval(timer);
                words.forEach((w) => w.classList.remove('is-off'));
                words[i].classList.replace('is-on', 'is-off');
                i = (i + 1) % words.length;
                words[i].classList.add('is-on');
            }, Number(box.dataset.plEvery || 2200));
        });

        // Texto que se escribe solo: data-pl-type="texto uno|texto dos"
        all(root, '[data-pl-type]').forEach((el) => {
            const texts = el.dataset.plType.split('|');
            if (calm.matches) return (el.textContent = texts[0]);
            let t = 0, n = 0, dir = 1;
            const next = () => {
                if (!el.isConnected) return;
                n += dir;
                el.textContent = texts[t].slice(0, n);
                let wait = dir > 0 ? 70 : 35;
                if (n === texts[t].length) { dir = -1; wait = 1600; }
                if (n === 0) { dir = 1; t = (t + 1) % texts.length; wait = 350; }
                setTimeout(next, wait);
            };
            next();
        });

        // Texto letra a letra
        all(root, '.pl-letters:not([data-done])').forEach((el) => {
            const text = el.textContent.trim();
            el.dataset.done = '';
            el.setAttribute('aria-label', text);
            el.replaceChildren(...[...text].map((ch, i) => {
                const s = document.createElement('span');
                s.textContent = ch;
                s.style.setProperty('--i', i);
                s.setAttribute('aria-hidden', 'true');
                return s;
            }));
        });

        // Cinta infinita: duplica el contenido para que no se note el corte
        all(root, '.pl-marquee-track:not([data-done])').forEach((track) => {
            track.dataset.done = '';
            [...track.children].forEach((c) => {
                const copy = c.cloneNode(true);
                copy.setAttribute('aria-hidden', 'true');
                track.append(copy);
            });
        });

        // Control segmentado
        all(root, '.pl-seg').forEach((seg) => {
            if (!seg.querySelector('.pl-seg-thumb')) seg.insertAdjacentHTML('afterbegin', '<span class="pl-seg-thumb"></span>');
            requestAnimationFrame(() => moveThumb(seg));
            new ResizeObserver(() => moveThumb(seg)).observe(seg);
        });

        // Inclinación 3D y foco que siguen al ratón
        all(root, '[data-pl-tilt]').forEach((el) => {
            const max = Number(el.dataset.plTilt || 10);
            el.addEventListener('pointermove', (e) => {
                if (e.pointerType === 'touch') return;
                const r = el.getBoundingClientRect();
                el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * max * 2}deg`);
                el.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * max * 2}deg`);
            });
            el.addEventListener('pointerleave', () => ['--rx', '--ry'].forEach((p) => el.style.setProperty(p, '0deg')));
        });
        all(root, '.pl-bg-foco-raton').forEach((el) => el.addEventListener('pointermove', (e) => {
            const r = el.getBoundingClientRect();
            el.style.setProperty('--mx', `${e.clientX - r.left}px`);
            el.style.setProperty('--my', `${e.clientY - r.top}px`);
        }));
        all(root, '[data-pl-magnet]').forEach((el) => {
            el.style.transition = 'transform .25s ease-out';
            el.addEventListener('pointermove', (e) => {
                if (calm.matches || e.pointerType === 'touch') return;
                const r = el.getBoundingClientRect();
                el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.3}px, ${(e.clientY - r.top - r.height / 2) * 0.4}px)`;
            });
            el.addEventListener('pointerleave', () => (el.style.transform = ''));
        });

        // Rango doble, comparador, zona de arrastre
        all(root, '.pl-range2').forEach(range2);
        all(root, '.pl-drop').forEach((d) => {
            ['dragenter', 'dragover'].forEach((ev) => d.addEventListener(ev, (e) => { e.preventDefault(); d.classList.add('over'); }));
            ['dragleave', 'drop'].forEach((ev) => d.addEventListener(ev, (e) => { e.preventDefault(); d.classList.remove('over'); }));
        });

        // Cabecera de carga: se quita cuando la página está lista
        all(root, '.pl-splash[data-pl-auto]').forEach((s) => addEventListener('load', () => s.classList.add('bye')));
    }

    function range2(box) {
        const [a, b] = box.querySelectorAll('input');
        if (+a.value > +b.value) [a.value, b.value] = [b.value, a.value];
        const pct = (i) => `${((i.value - i.min) / (i.max - i.min)) * 100}%`;
        box.style.setProperty('--a', pct(a));
        box.style.setProperty('--b', pct(b));
        const out = document.querySelector(box.dataset.plOut);
        if (out) out.textContent = `${a.value} € – ${b.value} €`;
    }

    function confetti(x = innerWidth / 2, y = innerHeight / 2, n = 60) {
        if (calm.matches) return;
        const colors = ['#8b5cf6', '#a47bff', '#c9b5ff', '#7ee0a8', '#ffc978', '#ffffff'];
        for (let i = 0; i < n; i++) {
            const c = document.createElement('i');
            c.className = 'pl-confetti';
            c.style.cssText = `left:${x}px;top:${y}px;background:${colors[i % colors.length]}`;
            document.body.append(c);
            const ang = Math.random() * Math.PI * 2, far = 80 + Math.random() * 200;
            const dx = Math.cos(ang) * far, dy = Math.sin(ang) * far - 140;
            c.animate([
                { transform: 'translate(0,0) rotate(0)', opacity: 1 },
                { transform: `translate(${dx}px,${dy}px) rotate(${Math.random() * 540}deg)`, opacity: 1, offset: 0.4 },
                { transform: `translate(${dx * 1.3}px,${dy + 460}px) rotate(${Math.random() * 1200}deg)`, opacity: 0 },
            ], { duration: 1600 + Math.random() * 900, easing: 'cubic-bezier(.2,.7,.5,1)' }).onfinish = () => c.remove();
        }
    }

    // ---- Clics: un solo listener para toda la página ----
    document.addEventListener('click', (e) => {
        const hit = (sel) => e.target.closest?.(sel);
        let el;

        // Interruptor visual (favorito, seguir, asistir…)
        if ((el = hit('[data-pl-toggle]'))) {
            const target = el.dataset.plToggle ? el.closest(el.dataset.plToggle) : el;
            const on = target.classList.toggle('active');
            el.setAttribute(target === el ? 'aria-pressed' : 'aria-expanded', on);
        }
        // Una sola opción activa dentro de un grupo
        if ((el = hit('[data-pl-pick] > *, [data-pl-pick] .pl-day, .pl-seg button'))) {
            const group = el.closest('[data-pl-pick], .pl-seg');
            const items = group.matches('.pl-seg') ? group.querySelectorAll('button') : el.matches('.pl-day') ? group.querySelectorAll('.pl-day') : group.children;
            [...items].forEach((i) => { i.classList.toggle('active', i === el); if (i.matches('button')) i.setAttribute('aria-pressed', i === el); });
            if (group.matches('.pl-seg')) moveThumb(group);
        }
        // Día elegido en el calendario
        if ((el = hit('[data-pl-cal] button'))) {
            el.parentElement.querySelectorAll('.sel').forEach((d) => d.classList.remove('sel'));
            el.classList.add('sel');
        }
        if ((el = hit('[data-pl-ripple]')) && !calm.matches) {
            const r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2;
            const s = document.createElement('span');
            s.className = 'pl-ripple';
            s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
            el.append(s);
            s.addEventListener('animationend', () => s.remove());
        }
        if ((el = hit('[data-pl-confetti]'))) {
            const r = el.getBoundingClientRect();
            confetti(r.left + r.width / 2, r.top);
        }
        // data-pl-points="50": número que sube desde el botón
        if ((el = hit('[data-pl-points]'))) {
            const r = el.getBoundingClientRect(), p = document.createElement('span');
            p.className = 'pl-puntos-fly';
            p.textContent = `+${el.dataset.plPoints}`;
            p.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top - 10}px`;
            document.body.append(p);
            setTimeout(() => p.remove(), 1300);
        }
        // Quitar una etiqueta, aviso o banner
        if ((el = hit('[data-pl-dismiss]'))) {
            const box = el.closest(el.dataset.plDismiss);
            box.style.transition = 'opacity .25s, transform .25s';
            box.style.opacity = 0;
            box.style.transform = 'scale(.94)';
            setTimeout(() => box.remove(), 260);
        }
        // Ver contraseña
        if ((el = hit('[data-pl-eye]'))) {
            const input = el.closest('.pl-field').querySelector('input');
            const show = input.type === 'password';
            input.type = show ? 'text' : 'password';
            el.setAttribute('aria-pressed', show);
            el.querySelector('.bi').className = `bi bi-eye${show ? '-slash' : ''}`;
        }
        // Cantidad − / +
        if ((el = hit('.pl-qty button'))) {
            const box = el.closest('.pl-qty'), out = box.querySelector('output');
            const min = Number(box.dataset.min ?? 0), max = Number(box.dataset.max ?? 99);
            const v = Math.min(max, Math.max(min, Number(out.textContent) + Number(el.dataset.by)));
            out.textContent = v;
            box.querySelector('[data-by="-1"]').disabled = v <= min;
            box.querySelector('[data-by="1"]').disabled = v >= max;
        }
        // Copiar: data-pl-copy="texto"
        if ((el = hit('[data-pl-copy]'))) {
            navigator.clipboard?.writeText(el.dataset.plCopy).then(() => {
                const old = el.innerHTML;
                el.innerHTML = '<i class="bi bi-check-lg"></i> Copiado';
                setTimeout(() => (el.innerHTML = old), 1500);
            }).catch(() => {});
        }
        // Asistente por pasos: botones data-pl-step="1" / "-1"
        if ((el = hit('[data-pl-step]'))) {
            const wiz = el.closest('.pl-wizard'), panes = [...wiz.querySelectorAll('[data-step]')];
            const now = panes.findIndex((p) => p.classList.contains('active'));
            const to = Math.min(panes.length - 1, Math.max(0, now + Number(el.dataset.plStep)));
            panes.forEach((p, i) => p.classList.toggle('active', i === to));
            wiz.querySelectorAll('.pl-steps li').forEach((li, i) => { li.classList.toggle('done', i < to); li.classList.toggle('active', i === to); });
        }
        // Mover un carrusel horizontal: data-pl-scroll="#id" data-dir="-1|1"
        if ((el = hit('[data-pl-scroll]'))) {
            const track = document.querySelector(el.dataset.plScroll);
            track?.scrollBy({ left: track.clientWidth * 0.8 * Number(el.dataset.dir || 1), behavior: calm.matches ? 'auto' : 'smooth' });
        }
    });

    document.addEventListener('input', (e) => {
        const t = e.target;
        if (t.closest('.pl-range2')) range2(t.closest('.pl-range2'));
        if (t.closest('.pl-compare')) t.closest('.pl-compare').style.setProperty('--v', `${t.value}%`);
        if (t.dataset.plOutput) document.querySelector(t.dataset.plOutput).textContent = t.value + (t.dataset.plSuffix || '');
        if (t.dataset.plMax) document.querySelector(t.dataset.plMax).textContent = `${t.value.length} / ${t.maxLength}`;
        if (t.dataset.plStrength) {
            const v = t.value;
            document.querySelector(t.dataset.plStrength).dataset.n = v ? Math.max(1, [v.length >= 8, /[A-ZÁÉÍÓÚÑ]/.test(v), /\d/.test(v), /[^\wñáéíóú]/i.test(v)].filter(Boolean).length) : 0;
        }
        if (t.closest('.pl-otp') && t.value) t.nextElementSibling?.focus();
    });
    document.addEventListener('keydown', (e) => {
        const otp = e.target.closest?.('.pl-otp');
        if (otp && e.key === 'Backspace' && !e.target.value) e.target.previousElementSibling?.focus();
        // Etiquetas: Enter añade
        if (e.target.matches?.('.pl-tags > input') && e.key === 'Enter' && e.target.value.trim()) {
            e.preventDefault();
            const tag = document.createElement('span');
            tag.className = 'pl-tag';
            tag.textContent = e.target.value.trim();
            tag.insertAdjacentHTML('beforeend', '<button type="button" data-pl-dismiss=".pl-tag" aria-label="Quitar">&times;</button>');
            e.target.before(tag);
            e.target.value = '';
        }
    });

    // Barra de lectura y navbar que cambia al bajar
    addEventListener('scroll', () => {
        const h = document.documentElement;
        const bar = document.querySelector('.pl-scrollbar[data-pl-auto]');
        bar?.style.setProperty('--p', h.scrollTop / (h.scrollHeight - h.clientHeight || 1));
        document.querySelectorAll('[data-pl-scrolled]').forEach((n) => n.classList.toggle(n.dataset.plScrolled, h.scrollTop > 40));
    }, { passive: true });

    window.PlaneaUI = { init, confetti };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init());
    else init();
})();
