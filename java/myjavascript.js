const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Unobserve if you only want the animation to run once
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15 // Triggers when 15% of the element is visible
});

document.querySelectorAll('.revealme').forEach(element => {
  observer.observe(element);
});