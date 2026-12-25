const message = 'Burn The Boats';

console.log(message);

if (typeof document !== 'undefined') {
  const heading = document.querySelector('h1');

  if (heading) {
    heading.textContent = message;
  }
}
