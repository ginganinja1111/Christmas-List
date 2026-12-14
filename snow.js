(function () {
  var canvas = document.getElementById('snow');
  var ctx = canvas.getContext('2d');
  var flakes = [];
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  function make() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.6 + 0.8,
      speed: Math.random() * 0.9 + 0.4,
      drift: Math.random() * 0.6 - 0.3,
      phase: Math.random() * Math.PI * 2
    };
  }
  function init() {
    resize();
    var count = Math.min(140, Math.floor(canvas.width / 7));
    flakes = [];
    for (var i = 0; i < count; i++) flakes.push(make());
  }
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      if (!reduce) {
        f.phase += 0.01;
        f.y += f.speed;
        f.x += f.drift + Math.sin(f.phase) * 0.4;
        if (f.y > canvas.height + 5) { f.y = -5; f.x = Math.random() * canvas.width; }
        if (f.x > canvas.width + 5) f.x = -5;
        if (f.x < -5) f.x = canvas.width + 5;
      }
    }
    requestAnimationFrame(draw);
  }
  window.addEventListener('resize', init);
  init();
  draw();
})();
