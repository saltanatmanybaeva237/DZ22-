var moiLimit = 50;
var skolkoVvel = document.getElementById('txt');
var typed = document.getElementById('typed');
var skolkoOstalos = document.getElementById('left');

txt.addEventListener('input', function() {
    var len = skolkoVvel.value.length;
    typed.textContent = skolkoVvel.value.length;
    skolkoOstalos.textContent = moiLimit - len;
    if (moiLimit - len <= 10) {
      skolkoOstalos.classList.add('warn');
    } else {
      skolkoOstalos.classList.remove('warn');
    }
  });