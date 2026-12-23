// Draws an elementary cellular automaton behind the page header. Each cell is set by the
// three cells above it; the rule number's eight bits say what each combination produces.
// The home page grows it row by row. Other pages, and visitors who ask for reduced motion, get it finished.
(function () {
  var canvas = document.querySelector("[data-automaton]");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var button = document.querySelector("[data-next-rule]");
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var CELL = 7, ROW_MS = 28;
  var rules = [30, 90, 110, 150], current = 0, timer = 0, width = 0, height = 0;

  function draw(animate) {
    cancelAnimationFrame(timer);
    var ratio = window.devicePixelRatio || 1;
    width = canvas.clientWidth; height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.fillStyle = getComputedStyle(canvas).color;

    // Extra columns on each side keep the edges of the page from affecting the pattern.
    var rows = Math.ceil(height / CELL), visible = Math.ceil(width / CELL), pad = rows + 1;
    var cells = new Uint8Array(visible + pad * 2), y = 0, start = null;
    cells[pad + Math.floor(visible * 0.78)] = 1;

    function row() {
      var next = new Uint8Array(cells.length);
      for (var i = 1; i < cells.length - 1; i++) {
        if (cells[i] && i >= pad && i < pad + visible) ctx.fillRect((i - pad) * CELL, y * CELL, CELL - 1, CELL - 1);
        next[i] = (rules[current] >> (cells[i - 1] * 4 + cells[i] * 2 + cells[i + 1])) & 1;
      }
      cells = next; y++;
    }
    function frame(now) {
      if (start === null) start = now;
      while (y < rows && y * ROW_MS <= now - start) row();
      if (y < rows) timer = requestAnimationFrame(frame);
    }
    if (animate && !still) timer = requestAnimationFrame(frame);
    else while (y < rows) row();
  }

  if (button) {
    button.hidden = false;
    button.addEventListener("click", function () {
      current = (current + 1) % rules.length;
      button.querySelector("[data-rule]").textContent = rules[current];
      draw(true);
    });
  }
  var resizing;
  window.addEventListener("resize", function () {
    clearTimeout(resizing);
    resizing = setTimeout(function () {
      if (canvas.clientWidth !== width || canvas.clientHeight !== height) draw(false);
    }, 150);
  });
  draw(canvas.hasAttribute("data-grow"));
})();
