const cards = document.querySelectorAll('.cards');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.6
});

cards.forEach(card => {
  observer.observe(card);
});
