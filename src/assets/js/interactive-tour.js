{
  const tour = document.querySelector('[data-interactive-tour]');
  if (tour && 'ResizeObserver' in window) {
    let observer;

    function fitTour() {
      observer?.disconnect();
      const frameDocument = tour.contentDocument;
      const content = frameDocument?.querySelector('main.shell');
      if (!content) return;

      // Reserve page scrolling for the parent. The code editor keeps its own scroll area.
      frameDocument.documentElement.style.overflowY = 'hidden';
      // The homepage supplies the spacing above and below the embedded tour.
      content.style.paddingTop = '0';
      content.style.paddingBottom = '0';

      function resize() {
        // The shell includes its padding and can shrink independently of the iframe viewport.
        const height = Math.ceil(content.getBoundingClientRect().height);
        if (height > 0 && tour.height !== String(height)) tour.height = String(height);
      }

      observer = new ResizeObserver(resize);
      observer.observe(content, { box: 'border-box' });
      resize();
    }

    tour.addEventListener('load', fitTour);
    fitTour();
  }
}
