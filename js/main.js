(() => {
  const root = document.documentElement;
  const frame = document.querySelector('[data-tilt-frame]');
  const heroImage = document.querySelector('.dynamic-image');
  const toggle = document.querySelector('.sound-toggle');
  const lazyImages = document.querySelectorAll('img[data-src]');

  const preloadImage = (src) => new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = 'async';
    image.onload = resolve;
    image.onerror = reject;
    image.src = src;
  });

  const markImageReady = () => {
    frame?.classList.add('is-image-ready');
    root.classList.add('is-ready');
  };

  if (heroImage?.complete && heroImage.naturalWidth > 0) {
    markImageReady();
  } else {
    heroImage?.addEventListener('load', markImageReady, { once: true });
    heroImage?.addEventListener('error', markImageReady, { once: true });
  }

  preloadImage('./assets/images/animated-scene.svg').catch(() => undefined);

  const loadLazyImage = (image) => {
    const src = image.dataset.src;
    if (!src) return;
    image.src = src;
    image.removeAttribute('data-src');
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          loadLazyImage(entry.target);
          currentObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '160px 0px' });

    lazyImages.forEach((image) => observer.observe(image));
  } else {
    lazyImages.forEach(loadLazyImage);
  }

  const setTilt = (clientX, clientY) => {
    if (!frame || toggle?.getAttribute('aria-pressed') === 'true') return;
    const rect = frame.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((clientY - rect.top) / rect.height - 0.5) * -8;
    frame.style.setProperty('--tilt-x', `${x.toFixed(2)}deg`);
    frame.style.setProperty('--tilt-y', `${y.toFixed(2)}deg`);
  };

  frame?.addEventListener('pointermove', (event) => setTilt(event.clientX, event.clientY), { passive: true });
  frame?.addEventListener('pointerleave', () => {
    frame.style.removeProperty('--tilt-x');
    frame.style.removeProperty('--tilt-y');
  });

  toggle?.addEventListener('click', () => {
    const isPressed = toggle.getAttribute('aria-pressed') === 'true';
    toggle.setAttribute('aria-pressed', String(!isPressed));
    frame?.style.removeProperty('--tilt-x');
    frame?.style.removeProperty('--tilt-y');
  });

  document.querySelectorAll('[data-scroll-target]').forEach((button) => {
    button.addEventListener('click', () => {
      const target = document.getElementById(button.dataset.scrollTarget);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();
