(function () {
  var d = document,
    r = d.documentElement;
  r.classList.add("js");
  var nav = d.getElementById("nav");
  d.getElementById("menu").onclick = function () {
    nav.classList.toggle("open");
  };
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") nav.classList.remove("open");
  });
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (x) {
        if (x.isIntersecting) {
          x.target.classList.add("in");
          io.unobserve(x.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  d.querySelectorAll(".rv").forEach(function (el) {
    io.observe(el);
  });
  var co = new IntersectionObserver(
    function (es) {
      es.forEach(function (x) {
        if (!x.isIntersecting) return;
        co.unobserve(x.target);
        var el = x.target,
          n = +el.dataset.n,
          s = el.dataset.s || "",
          st = null;
        (function step(ts) {
          st = st || ts;
          var p = Math.min((ts - st) / 1200, 1);
          el.textContent = Math.round(n * p) + s;
          if (p < 1) requestAnimationFrame(step);
        })(performance.now());
      });
    },
    { threshold: 0.6 },
  );
  d.querySelectorAll("[data-n]").forEach(function (el) {
    co.observe(el);
  });
  function ic(n) {
    return '<svg class="i" aria-hidden="true"><use href="#i-' + n + '"/></svg>';
  }
  [
    "globe",
    "terminal",
    "activity",
    "layers",
    "shield",
    "server",
    "router",
    "terminal",
    "network",
    "wifi",
    "layers",
  ].forEach(function (n, i) {
    var e = d.querySelectorAll(".eyebrow")[i];
    if (e) e.insertAdjacentHTML("afterbegin", ic(n));
  });
  ["network", "layers", "shield"].forEach(function (n, i) {
    var e = d.querySelectorAll(".stat")[i];
    if (e) e.insertAdjacentHTML("afterbegin", ic(n));
  });
  d.querySelectorAll(".proj").forEach(function (p) {
    var b = "";
    [
      ["demo", "Live Demo", "globe"],
      ["github", "GitHub", "github"],
    ].forEach(function (k) {
      var u = p.dataset[k[0]];
      if (u && /^https?:\/\/[^\s"<>]+$/i.test(u))
        b +=
          '<a class="btn' +
          (k[0] === "demo" ? " p" : "") +
          '" href="' +
          u +
          '" target="_blank" rel="noopener">' +
          ic(k[2]) +
          k[1] +
          "</a>";
    });
    if (b)
      p.insertAdjacentHTML("beforeend", '<div class="pact">' + b + "</div>");
  });
  (function () {
    var c = d.getElementById("net"),
      x = c.getContext("2d"),
      W,
      H,
      N = [],
      P = [],
      mx = -999,
      my = -999,
      col = "#4cd4ff",
      run = !matchMedia("(prefers-reduced-motion:reduce)").matches;
    function rgb() {
      col = getComputedStyle(r).getPropertyValue("--acc").trim() || col;
    }
    function size() {
      var dp = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth;
      H = innerHeight;
      c.width = W * dp;
      c.height = H * dp;
      x.setTransform(dp, 0, 0, dp, 0, 0);
      var n = Math.min(70, Math.round((W * H) / 22000));
      N = [];
      for (var i = 0; i < n; i++)
        N.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() < 0.15 ? 3.2 : 1.8,
        });
      if (!run) draw();
    }
    addEventListener("resize", size);
    addEventListener(
      "pointermove",
      function (e) {
        mx = e.clientX;
        my = e.clientY;
      },
      { passive: true },
    );
    function draw() {
      x.clearRect(0, 0, W, H);
      var L = 140;
      for (var i = 0; i < N.length; i++) {
        var a = N[i];
        if (run) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > W) a.vx *= -1;
          if (a.y < 0 || a.y > H) a.vy *= -1;
          var dx = a.x - mx,
            dy = a.y - my,
            dd = dx * dx + dy * dy;
          if (dd < 14400 && dd > 1) {
            var s = Math.sqrt(dd);
            a.x += (dx / s) * 0.6;
            a.y += (dy / s) * 0.6;
          }
        }
        for (var j = i + 1; j < N.length; j++) {
          var b = N[j],
            ex = a.x - b.x,
            ey = a.y - b.y,
            q = ex * ex + ey * ey;
          if (q < L * L) {
            x.globalAlpha = (1 - Math.sqrt(q) / L) * 0.5;
            x.strokeStyle = col;
            x.lineWidth = 1;
            x.beginPath();
            x.moveTo(a.x, a.y);
            x.lineTo(b.x, b.y);
            x.stroke();
            if (run && Math.random() < 0.0009 && P.length < 14)
              P.push({ a: a, b: b, t: 0 });
          }
        }
        x.globalAlpha = 0.9;
        x.fillStyle = col;
        x.beginPath();
        x.arc(a.x, a.y, a.r, 0, 6.283);
        x.fill();
      }
      for (var k = P.length - 1; k >= 0; k--) {
        var p = P[k];
        p.t += 0.012;
        if (p.t >= 1) {
          P.splice(k, 1);
          continue;
        }
        var px = p.a.x + (p.b.x - p.a.x) * p.t,
          py = p.a.y + (p.b.y - p.a.y) * p.t;
        x.globalAlpha = 1;
        x.shadowBlur = 12;
        x.shadowColor = col;
        x.beginPath();
        x.arc(px, py, 2.6, 0, 6.283);
        x.fill();
        x.shadowBlur = 0;
      }
      x.globalAlpha = 1;
    }
    var f = 0;
    function loop() {
      if (!d.hidden) {
        if (++f % 90 === 0) rgb();
        draw();
      }
      requestAnimationFrame(loop);
    }
    rgb();
    size();
    if (run) loop();
  })();
  // ===== TYPING LINES: edit the sentences in W =====
  (function () {
    var W = [
      "I am a Support Engineer.",
      "I am a quick learner.",
      "MikroTik Certified: MTCNA · MTCRE · MTCSE.",
      "I have learned CCNA.",
      "I troubleshoot network issues.",
      "Building reliable networks.",
    ];
    var el = d.getElementById("tw");
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
      el.textContent = W[0];
      return;
    }
    var i = 0,
      j = 0,
      del = false;
    function tick() {
      var w = W[i],
        ms;
      if (!del) {
        j++;
        el.textContent = w.slice(0, j);
        ms = 75;
        if (j === w.length) {
          del = true;
          ms = 1600;
        }
      } else {
        j--;
        el.textContent = w.slice(0, j);
        ms = 35;
        if (j === 0) {
          del = false;
          i = (i + 1) % W.length;
          ms = 350;
        }
      }
      setTimeout(tick, ms);
    }
    el.textContent = "";
    tick();
  })();
  // ===== PROFILE PHOTO: save your photo as assets/images/photo.jpg (.jpeg, .png or .webp also work) =====
  (function () {
    var box = d.querySelector(".photo");
    if (!box) return;
    var ex = ["jpg", "jpeg", "png", "webp"],
      i = 0;
    function next() {
      if (i >= ex.length) return;
      var t = new Image();
      t.onload = function () {
        var ph = box.querySelector(".mono");
        if (ph) ph.remove();
        t.alt = d.querySelector("h1").textContent;
        box.insertBefore(t, box.firstChild);
      };
      t.onerror = next;
      t.src = "assets/images/photo." + ex[i++];
    }
    next();
  })();
  // ===== CERTIFICATE PREVIEW =====
  (function () {
    var lb = d.getElementById("lb");
    if (!lb) return;
    var im = d.getElementById("lbi"),
      cp = d.getElementById("lbm"),
      last = null;
    function close() {
      lb.hidden = true;
      r.style.overflow = "";
      im.removeAttribute("src");
      if (last) last.focus();
    }
    d.querySelectorAll(".ccard[data-cert]").forEach(function (c) {
      var btn = c.querySelector("[data-pv]"),
        name = c.querySelector("h3").textContent,
        t = new Image();
      t.onload = function () {
        var b = c.querySelector(".badge");
        b.textContent = "";
        t.alt = name;
        b.appendChild(t);
        b.style.cursor = "pointer";
        b.onclick = function () {
          btn.click();
        };
      };
      t.src = c.dataset.cert;
      btn.addEventListener("click", function () {
        last = btn;
        im.hidden = false;
        cp.textContent = "";
        im.alt = name;
        im.onload = function () {
          cp.textContent = name;
        };
        im.onerror = function () {
          im.hidden = true;
          cp.textContent = "Certificate image not found: " + c.dataset.cert;
        };
        im.src = c.dataset.cert;
        lb.hidden = false;
        r.style.overflow = "hidden";
        lb.querySelector(".lbc").focus();
      });
    });
    lb.addEventListener("click", function (e) {
      if (e.target === lb || e.target.closest(".lbc")) close();
    });
    addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !lb.hidden) close();
    });
  })();
  // ===== CHARTS START: edit the numbers in G to match your profile (values 0-100) =====
  (function () {
    var G = {
      radar: {
        labels: [
          "Routing",
          "Switching",
          "Access / PON",
          "Monitoring",
          "Troubleshooting",
          "Security",
        ],
        values: [70, 65, 85, 60, 80, 50],
      },
      bars: [
        ["Tool one", 85],
        ["Tool two", 75],
        ["Tool three", 65],
        ["Tool four", 55],
        ["Tool five", 45],
      ],
      growth: {
        years: ["2022", "2023", "2024", "2025", "2026"],
        series: [
          { name: "Technical depth", v: [20, 35, 55, 70, 82] },
          { name: "Hands-on projects", v: [10, 25, 45, 60, 75] },
        ],
      },
      mix: [
        ["Operations", 40],
        ["Troubleshooting", 30],
        ["Configuration", 20],
        ["Learning", 10],
      ],
    };
    var C = ["#4cd4ff", "#5b8cff", "#2fd37c", "#f5c542", "#8d97a6"];
    function put(id, h) {
      var e = d.getElementById(id);
      if (e) e.innerHTML = h;
    }
    function P(a) {
      return a[0].toFixed(1) + "," + a[1].toFixed(1);
    }
    (function () {
      var L = G.radar.labels,
        V = G.radar.values,
        n = L.length,
        cx = 220,
        cy = 165,
        R = 105,
        h = "";
      function pt(i, k) {
        var a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
        return [cx + Math.cos(a) * R * k, cy + Math.sin(a) * R * k];
      }
      [25, 50, 75, 100].forEach(function (k) {
        h +=
          '<polygon class="gl" points="' +
          L.map(function (_, i) {
            return P(pt(i, k / 100));
          }).join(" ") +
          '"/>';
        h +=
          '<text class="gt" x="' +
          (cx + 4) +
          '" y="' +
          (cy - (R * k) / 100 - 3) +
          '">' +
          k +
          "</text>";
      });
      L.forEach(function (t, i) {
        var p = pt(i, 1),
          q = pt(i, 1.2),
          an = q[0] < cx - 5 ? "end" : q[0] > cx + 5 ? "start" : "middle";
        h +=
          '<line class="gl ax" data-i="' +
          i +
          '" x1="' +
          cx +
          '" y1="' +
          cy +
          '" x2="' +
          p[0].toFixed(1) +
          '" y2="' +
          p[1].toFixed(1) +
          '"/><text class="gt rl" data-i="' +
          i +
          '" text-anchor="' +
          an +
          '" x="' +
          q[0].toFixed(1) +
          '" y="' +
          (q[1] + 3).toFixed(1) +
          '">' +
          t +
          "</text>";
      });
      h +=
        '<g class="rg"><polygon class="rp" points="' +
        V.map(function (v, i) {
          return P(pt(i, v / 100));
        }).join(" ") +
        '"/>';
      V.forEach(function (v, i) {
        var p = pt(i, v / 100);
        h +=
          '<circle class="pt" data-i="' +
          i +
          '" cx="' +
          p[0].toFixed(1) +
          '" cy="' +
          p[1].toFixed(1) +
          '" r="3.5" fill="#4cd4ff"/><text class="gt pvl" data-i="' +
          i +
          '" x="' +
          p[0].toFixed(1) +
          '" y="' +
          (p[1] - 12).toFixed(1) +
          '" text-anchor="middle">' +
          v +
          '</text><circle class="hit" data-i="' +
          i +
          '" cx="' +
          p[0].toFixed(1) +
          '" cy="' +
          p[1].toFixed(1) +
          '" r="16"/>';
      });
      put(
        "g1",
        '<svg viewBox="0 0 440 330" role="img" aria-label="Competency radar chart">' +
          h +
          "</g></svg>",
      );
      var b1 = d.getElementById("g1");
      if (b1) {
        var on1 = function (i) {
          b1.classList.add("hv");
          b1.querySelectorAll("[data-i]").forEach(function (e) {
            e.classList.toggle("on", e.getAttribute("data-i") === i);
          });
        };
        var off1 = function () {
          b1.classList.remove("hv");
          b1.querySelectorAll(".on").forEach(function (e) {
            e.classList.remove("on");
          });
        };
        b1.querySelectorAll(".hit,.rl").forEach(function (e) {
          var i = e.getAttribute("data-i");
          e.addEventListener("pointerenter", function () {
            on1(i);
          });
          e.addEventListener("pointerleave", off1);
        });
      }
    })();
    (function () {
      var b = "";
      G.bars.forEach(function (r, i) {
        b +=
          '<div class="brow"><span>' +
          r[0] +
          '</span><div class="btr"><i class="bfl" style="--w:' +
          r[1] +
          "%;transition-delay:" +
          i * 0.12 +
          's"></i></div><b class="bv">' +
          r[1] +
          "</b></div>";
      });
      b +=
        '<div class="bax mono"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div>';
      put("g2", b);
    })();
    (function () {
      var Y = G.growth.years,
        S = G.growth.series,
        x0 = 50,
        x1 = 500,
        t = 24,
        b = 250,
        h = "";
      function X(i) {
        return x0 + (i * (x1 - x0)) / (Y.length - 1);
      }
      function V(v) {
        return b - (v / 100) * (b - t);
      }
      h +=
        '<defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4cd4ff" stop-opacity=".3"/><stop offset="1" stop-color="#4cd4ff" stop-opacity="0"/></linearGradient></defs>';
      [0, 25, 50, 75, 100].forEach(function (k) {
        h +=
          '<line class="gl" x1="' +
          x0 +
          '" x2="' +
          x1 +
          '" y1="' +
          V(k) +
          '" y2="' +
          V(k) +
          '"/><text class="gt" x="' +
          (x0 - 8) +
          '" y="' +
          (V(k) + 3) +
          '" text-anchor="end">' +
          k +
          "</text>";
      });
      Y.forEach(function (y, i) {
        h +=
          '<text class="gt" x="' +
          X(i) +
          '" y="272" text-anchor="middle">' +
          y +
          "</text>";
      });
      h += '<line class="ch" x1="0" x2="0" y1="' + t + '" y2="' + b + '"/>';
      S.forEach(function (s, si) {
        var p = s.v
          .map(function (v, i) {
            return (i ? "L" : "M") + X(i).toFixed(1) + "," + V(v).toFixed(1);
          })
          .join(" ");
        if (si === 0)
          h +=
            '<path class="area" d="' +
            p +
            " L" +
            x1 +
            "," +
            b +
            " L" +
            x0 +
            "," +
            b +
            ' Z" fill="url(#ga)"/>';
        h +=
          '<path class="ln" data-s="' +
          si +
          '" pathLength="1" d="' +
          p +
          '" stroke="' +
          C[si] +
          '" style="transition-delay:' +
          si * 0.3 +
          's,0s"/>';
        h +=
          '<g class="area">' +
          s.v
            .map(function (v, i) {
              return (
                '<circle class="dp" data-i="' +
                i +
                '" data-s="' +
                si +
                '" cx="' +
                X(i).toFixed(1) +
                '" cy="' +
                V(v).toFixed(1) +
                '" r="3.2" fill="' +
                C[si] +
                '" stroke="#10141b" stroke-width="1.5"/>'
              );
            })
            .join("") +
          "</g>";
      });
      put(
        "g3",
        '<svg viewBox="0 0 520 285" role="img" aria-label="Growth trajectory line chart">' +
          h +
          '</svg><div class="lgd2 mono">' +
          S.map(function (s, i) {
            return (
              '<span data-s="' +
              i +
              '"><i style="background:' +
              C[i] +
              '"></i>' +
              s.name +
              "</span>"
            );
          }).join("") +
          '</div><div class="tip"></div>',
      );
      var b3 = d.getElementById("g3");
      if (b3) {
        var sv = b3.querySelector("svg"),
          tp = b3.querySelector(".tip"),
          ch = b3.querySelector(".ch"),
          dps = b3.querySelectorAll(".dp");
        var mv = function (e) {
          var r = sv.getBoundingClientRect(),
            i = Math.round(
              ((((e.clientX - r.left) / r.width) * 520 - x0) / (x1 - x0)) *
                (Y.length - 1),
            );
          i = Math.max(0, Math.min(Y.length - 1, i));
          ch.setAttribute("x1", X(i));
          ch.setAttribute("x2", X(i));
          b3.classList.add("hv");
          dps.forEach(function (c) {
            c.classList.toggle("on", c.getAttribute("data-i") === String(i));
          });
          tp.innerHTML =
            "<b>" +
            Y[i] +
            "</b>" +
            S.map(function (s, k) {
              return (
                '<span><i style="background:' +
                C[k] +
                '"></i>' +
                s.name +
                "<em>" +
                s.v[i] +
                "</em></span>"
              );
            }).join("");
          tp.style.left = (X(i) / 520) * r.width + "px";
          tp.classList.toggle("fl", X(i) > x0 + (x1 - x0) * 0.6);
          tp.classList.add("show");
        };
        var lv = function () {
          b3.classList.remove("hv");
          dps.forEach(function (c) {
            c.classList.remove("on");
          });
          tp.classList.remove("show");
        };
        sv.addEventListener("pointermove", mv);
        sv.addEventListener("pointerdown", mv);
        sv.addEventListener("pointerleave", lv);
        b3.querySelectorAll(".lgd2 [data-s]").forEach(function (el) {
          var k = el.getAttribute("data-s");
          el.addEventListener("pointerenter", function () {
            b3.classList.add("sh");
            b3.querySelectorAll("[data-s]").forEach(function (e) {
              e.classList.toggle("on", e.getAttribute("data-s") === k);
            });
          });
          el.addEventListener("pointerleave", function () {
            b3.classList.remove("sh");
            b3.querySelectorAll(".on").forEach(function (e) {
              e.classList.remove("on");
            });
          });
        });
      }
    })();
    (function () {
      var m = G.mix,
        cum = 0,
        h =
          '<circle cx="130" cy="130" r="80" fill="none" style="stroke:var(--line)" stroke-width="26" opacity=".5"/>';
      m.forEach(function (s, i) {
        h +=
          '<circle class="seg" data-i="' +
          i +
          '" cx="130" cy="130" r="80" pathLength="100" transform="rotate(-90 130 130)" stroke="' +
          C[i % C.length] +
          '" style="--d:' +
          (s[1] - 1) +
          " " +
          (101 - s[1]) +
          ";stroke-dashoffset:" +
          -cum +
          ";transition-delay:" +
          i * 0.15 +
          's,0s,0s"/>';
        cum += s[1];
      });
      h +=
        '<text class="dbig" id="dv" x="130" y="136" text-anchor="middle">100%</text><text class="gt" id="dl" x="130" y="156" text-anchor="middle">FOCUS SPLIT</text>';
      put(
        "g4",
        '<div class="dn"><svg viewBox="0 0 260 260" role="img" aria-label="Operational focus donut chart">' +
          h +
          '</svg><ul class="lgd">' +
          m
            .map(function (s, i) {
              return (
                '<li data-i="' +
                i +
                '"><i style="background:' +
                C[i % C.length] +
                '"></i>' +
                s[0] +
                "<b>" +
                s[1] +
                "%</b></li>"
              );
            })
            .join("") +
          "</ul></div>",
      );
      var box = d.getElementById("g4");
      if (box) {
        var dv = d.getElementById("dv"),
          dl = d.getElementById("dl");
        var on = function (i) {
          box.classList.add("hv");
          box.querySelectorAll("[data-i]").forEach(function (e) {
            e.classList.toggle("on", e.getAttribute("data-i") === i);
          });
          dv.textContent = m[i][1] + "%";
          dl.textContent = m[i][0].toUpperCase();
        };
        var off = function () {
          box.classList.remove("hv");
          box.querySelectorAll(".on").forEach(function (e) {
            e.classList.remove("on");
          });
          dv.textContent = "100%";
          dl.textContent = "FOCUS SPLIT";
        };
        box.querySelectorAll("[data-i]").forEach(function (e) {
          var i = e.getAttribute("data-i");
          e.addEventListener("pointerenter", function () {
            on(i);
          });
          e.addEventListener("pointerleave", off);
        });
      }
    })();
  })();
  // ===== CHARTS END =====
  (function () {
    var sec = d.getElementById("live");
    if (!sec) return;
    function $(i) {
      return d.getElementById(i);
    }
    var cv = $("pc"),
      cx = cv.getContext("2d"),
      lg = $("pl"),
      H = [],
      L = [],
      seq = 0,
      tm = null,
      bad = 0,
      okAny = false,
      hov = -1,
      host = location.hostname || "localhost";
    var PU = location.href.split("#")[0].split("?")[0] + "?ping=1";
    function qual(ms) {
      return ms < 50
        ? ["Excellent", "#2fd37c"]
        : ms < 100
          ? ["Good", "#9be15d"]
          : ms < 200
            ? ["Fair", "#f5c542"]
            : ["Poor", "#ff6b6b"];
    }
    function status(t, c) {
      $("pt").textContent = t;
      sec.querySelector(".dot").style.background = c;
    }
    function cs(n) {
      return getComputedStyle(r).getPropertyValue(n).trim();
    }
    function mark(ms, c) {
      var m = $("mk");
      if (!m) return;
      if (ms == null) {
        m.style.opacity = 0;
        return;
      }
      m.style.opacity = 1;
      m.style.left = (Math.min(ms, 300) / 300) * 100 + "%";
      if (c) m.style.setProperty("--sc", c);
    }
    var FIT = [
      [
        "Browsing",
        function (a, j, l) {
          return a < 500 && l < 10;
        },
      ],
      [
        "Video calls",
        function (a, j, l) {
          return a < 150 && j < 50 && l < 3;
        },
      ],
      [
        "Remote support",
        function (a, j, l) {
          return a < 120 && l < 3;
        },
      ],
      [
        "Gaming",
        function (a, j, l) {
          return a < 60 && j < 25 && l < 2;
        },
      ],
    ];
    function fit(a, j, l) {
      $("pft").innerHTML = FIT.map(function (f) {
        return (
          '<span class="fit ' +
          (f[1](a, j, l) ? "ok" : "no") +
          '">' +
          f[0] +
          "</span>"
        );
      }).join("");
    }
    function ttfb(t0) {
      var e = performance.getEntriesByName(PU).pop(),
        m = performance.now() - t0;
      try {
        performance.clearResourceTimings();
      } catch (x) {}
      return e && e.responseStart > e.requestStart
        ? e.responseStart - e.requestStart
        : m;
    }
    function plot() {
      var dp = Math.min(devicePixelRatio || 1, 2),
        w = cv.clientWidth,
        h = cv.clientHeight;
      if (!w) return;
      cv.width = w * dp;
      cv.height = h * dp;
      cx.setTransform(dp, 0, 0, dp, 0, 0);
      var acc = cs("--acc"),
        mu = cs("--mute"),
        ink = cs("--ink"),
        mono = cs("--mono");
      cx.clearRect(0, 0, w, h);
      var v = H.filter(function (x) {
          return x !== null;
        }),
        mx = Math.max(120, Math.max.apply(null, v.concat([0])) * 1.25);
      function X(i) {
        return 6 + ((i + 40 - H.length) * (w - 12)) / 39;
      }
      function Y(m) {
        return h - 8 - (m / mx) * (h - 20);
      }
      [
        [0, 50, "47,211,124"],
        [50, 100, "155,225,93"],
        [100, 200, "245,197,66"],
        [200, 1e4, "255,107,107"],
      ].forEach(function (z) {
        if (z[0] >= mx) return;
        var y1 = Y(Math.min(z[1], mx)),
          y0 = Y(z[0]);
        cx.fillStyle = "rgba(" + z[2] + ",.07)";
        cx.fillRect(0, y1, w, y0 - y1);
      });
      cx.fillStyle = mu;
      cx.font = "10px " + mono;
      [50, 100, 200].forEach(function (m) {
        if (m < mx) cx.fillText(m + "", 6, Y(m) - 3);
      });
      if (v.length > 1) {
        var av =
          v.reduce(function (a, b) {
            return a + b;
          }, 0) / v.length;
        cx.setLineDash([4, 4]);
        cx.strokeStyle = mu;
        cx.lineWidth = 1;
        cx.beginPath();
        cx.moveTo(0, Y(av));
        cx.lineTo(w, Y(av));
        cx.stroke();
        cx.setLineDash([]);
        cx.textAlign = "right";
        cx.fillText("avg " + av.toFixed(0) + " ms", w - 6, Y(av) - 4);
        cx.textAlign = "left";
      }
      var runs = [],
        cur = [];
      H.forEach(function (m, i) {
        if (m === null) {
          if (cur.length) runs.push(cur);
          cur = [];
        } else cur.push([X(i), Y(m)]);
      });
      if (cur.length) runs.push(cur);
      var g = cx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "rgba(76,212,255,.28)");
      g.addColorStop(1, "rgba(76,212,255,0)");
      runs.forEach(function (ru) {
        if (ru.length < 2) return;
        cx.beginPath();
        ru.forEach(function (p, k) {
          if (k) cx.lineTo(p[0], p[1]);
          else cx.moveTo(p[0], p[1]);
        });
        cx.lineTo(ru[ru.length - 1][0], h - 8);
        cx.lineTo(ru[0][0], h - 8);
        cx.closePath();
        cx.fillStyle = g;
        cx.fill();
        cx.beginPath();
        ru.forEach(function (p, k) {
          if (k) cx.lineTo(p[0], p[1]);
          else cx.moveTo(p[0], p[1]);
        });
        cx.strokeStyle = acc;
        cx.lineWidth = 2;
        cx.lineJoin = "round";
        cx.shadowColor = acc;
        cx.shadowBlur = 8;
        cx.stroke();
        cx.shadowBlur = 0;
      });
      H.forEach(function (m, i) {
        if (m === null) {
          cx.fillStyle = "#ff6b6b";
          cx.fillRect(X(i) - 1, 0, 2, h);
        }
      });
      var li = H.length - 1;
      while (li >= 0 && H[li] === null) li--;
      if (li >= 0) {
        var q = qual(H[li]);
        cx.fillStyle = q[1];
        cx.shadowColor = q[1];
        cx.shadowBlur = 10;
        cx.beginPath();
        cx.arc(X(li), Y(H[li]), 4, 0, 6.283);
        cx.fill();
        cx.shadowBlur = 0;
      }
      if (hov >= 0 && H[hov] !== null) {
        var hx = X(hov),
          hy = Y(H[hov]);
        cx.strokeStyle = mu;
        cx.lineWidth = 1;
        cx.beginPath();
        cx.moveTo(hx, 0);
        cx.lineTo(hx, h);
        cx.stroke();
        cx.fillStyle = ink;
        cx.beginPath();
        cx.arc(hx, hy, 4, 0, 6.283);
        cx.fill();
        cx.font = "11px " + mono;
        cx.textAlign = hx > w - 70 ? "right" : "left";
        cx.fillText(
          H[hov].toFixed(1) + " ms",
          hx + (hx > w - 70 ? -8 : 8),
          Math.max(14, hy - 8),
        );
        cx.textAlign = "left";
      }
    }
    function info() {
      var c = navigator.connection,
        p = ["Host: " + host, navigator.onLine ? "Online" : "Offline"];
      if (c) {
        if (c.effectiveType) p.push("Type: " + c.effectiveType);
        if (c.downlink) p.push("Downlink: " + c.downlink + " Mbps");
        if (c.rtt != null) p.push("Browser RTT: " + c.rtt + " ms");
      }
      $("pi").innerHTML = p
        .map(function (x) {
          return "<span>" + x + "</span>";
        })
        .join("");
    }
    function rec(ms) {
      seq++;
      H.push(ms);
      if (H.length > 40) H.shift();
      var v = H.filter(function (x) {
          return x !== null;
        }),
        n = H.length,
        lost = n - v.length,
        avg = 0,
        j = 0,
        i;
      for (i = 0; i < v.length; i++) avg += v[i];
      avg = v.length ? avg / v.length : 0;
      for (i = 1; i < v.length; i++) j += Math.abs(v[i] - v[i - 1]);
      j = v.length > 1 ? j / (v.length - 1) : 0;
      var lp = Math.round((lost / n) * 100);
      function f(x) {
        return v.length ? x.toFixed(1) : "--";
      }
      $("pmin").textContent = f(Math.min.apply(null, v));
      $("pavg").textContent = f(avg);
      $("pmax").textContent = f(Math.max.apply(null, v));
      $("pjit").textContent = f(j);
      $("ploss").textContent = lp + "%";
      if (v.length >= 3) fit(avg, j, lp);
      if (ms === null) {
        bad++;
        L.push("Request timeout for seq=" + seq);
        if (!okAny && bad >= 3) {
          $("pv").textContent = "--";
          mark(null);
          status("Cannot reach server", "#ff6b6b");
        } else if (okAny) status("Packet lost", "#ff6b6b");
      } else {
        bad = 0;
        okAny = true;
        var q = qual(ms);
        $("pv").textContent = ms.toFixed(0);
        mark(ms, q[1]);
        status(q[0], q[1]);
        L.push(
          "64 bytes from " +
            host +
            ": seq=" +
            seq +
            " time=<b>" +
            ms.toFixed(1) +
            " ms</b>",
        );
      }
      while (L.length > 4) L.shift();
      lg.innerHTML = L.join("\n");
      info();
      plot();
    }
    function ping() {
      if (d.hidden) return;
      if (!navigator.onLine) {
        rec(null);
        status("Offline", "#ff6b6b");
        return;
      }
      var ctl = new AbortController(),
        to = setTimeout(function () {
          ctl.abort();
        }, 4000),
        t0 = performance.now();
      fetch(PU, { method: "HEAD", cache: "no-store", signal: ctl.signal }).then(
        function () {
          clearTimeout(to);
          rec(ttfb(t0));
        },
        function () {
          clearTimeout(to);
          rec(null);
        },
      );
    }
    function start() {
      if (tm) return;
      tm = -1;
      fetch(PU, { method: "HEAD", cache: "no-store" })
        .catch(function () {})
        .then(function () {
          if (tm === null) return;
          ping();
          tm = setInterval(ping, 2000);
        });
    }
    function stop() {
      clearInterval(tm);
      tm = null;
    }
    cv.addEventListener("pointermove", function (e) {
      var b = cv.getBoundingClientRect(),
        i =
          Math.round(((e.clientX - b.left - 6) * 39) / (b.width - 12)) -
          (40 - H.length);
      hov = i >= 0 && i < H.length ? i : -1;
      plot();
    });
    cv.addEventListener("pointerleave", function () {
      hov = -1;
      plot();
    });
    $("pft").innerHTML = '<span class="fit">Collecting data…</span>';
    info();
    plot();
    if (location.protocol === "file:") {
      status("Open through a web server to measure", "#f5c542");
      return;
    }
    status("Measuring…", "#f5c542");
    addEventListener("offline", function () {
      status("Offline", "#ff6b6b");
      info();
    });
    addEventListener("online", function () {
      info();
    });
    new IntersectionObserver(
      function (es) {
        if (es[0].isIntersecting) start();
        else stop();
      },
      { threshold: 0.1 },
    ).observe(sec);
  })();
  // ===== SUBNET CALCULATOR =====
  (function () {
    var inp = d.getElementById("sn-in");
    if (!inp) return;
    var out = d.getElementById("sn-out"),
      err = d.getElementById("sn-err"),
      bits = d.getElementById("sn-bits");
    function ip2n(s) {
      var p = s.split(".");
      if (p.length !== 4) return null;
      var n = 0;
      for (var i = 0; i < 4; i++) {
        if (!/^\d{1,3}$/.test(p[i]) || +p[i] > 255) return null;
        n = n * 256 + +p[i];
      }
      return n;
    }
    function n2ip(n) {
      return [
        (n / 16777216) & 255,
        (n / 65536) & 255,
        (n / 256) & 255,
        n & 255,
      ].join(".");
    }
    function b32(n) {
      return ("00000000000000000000000000000000" + (n >>> 0).toString(2)).slice(
        -32,
      );
    }
    function parse(v) {
      var m = v.trim().match(/^(\S+?)\s*(?:\/|\s)\s*(\S+)$/);
      if (!m) return null;
      var ip = ip2n(m[1]);
      if (ip === null) return null;
      var pre;
      if (/^\d{1,2}$/.test(m[2])) {
        pre = +m[2];
        if (pre > 32) return null;
      } else {
        var mk = ip2n(m[2]);
        if (mk === null) return null;
        var b = b32(mk);
        if (/01/.test(b)) return null;
        pre = b.indexOf("0") < 0 ? 32 : b.indexOf("0");
      }
      return { ip: ip, pre: pre };
    }
    function calc() {
      var p = parse(inp.value);
      if (!p) {
        err.textContent =
          "Enter an IPv4 address with a prefix, for example 192.168.1.10/24";
        out.innerHTML = "";
        bits.innerHTML = "";
        return;
      }
      err.textContent = "";
      var n = p.pre,
        mask = n === 0 ? 0 : (0xffffffff << (32 - n)) >>> 0,
        net = (p.ip & mask) >>> 0,
        wc = ~mask >>> 0,
        bc = (net | wc) >>> 0,
        tot = Math.pow(2, 32 - n);
      var usable = n >= 31 ? (n === 31 ? 2 : 1) : tot - 2,
        first = n >= 31 ? net : net + 1,
        last = n >= 31 ? bc : bc - 1,
        a = p.ip >>> 24;
      function inr(base, l) {
        return (p.ip & ((0xffffffff << (32 - l)) >>> 0)) >>> 0 === ip2n(base);
      }
      var cls =
          a < 128
            ? "A"
            : a < 192
              ? "B"
              : a < 224
                ? "C"
                : a < 240
                  ? "D (multicast)"
                  : "E (reserved)",
        T = "Public";
      if (inr("10.0.0.0", 8) || inr("172.16.0.0", 12) || inr("192.168.0.0", 16))
        T = "Private";
      else if (inr("127.0.0.0", 8)) T = "Loopback";
      else if (inr("169.254.0.0", 16)) T = "Link-local";
      else if (inr("100.64.0.0", 10)) T = "Shared (CGNAT)";
      else if (a >= 224 && a < 240) T = "Multicast";
      else if (a >= 240) T = "Reserved";
      var rows = [
        ["Network address", n2ip(net)],
        ["Broadcast address", n2ip(bc)],
        ["Subnet mask", n2ip(mask)],
        ["Wildcard mask", n2ip(wc)],
        ["First usable host", n2ip(first)],
        ["Last usable host", n2ip(last)],
        ["Total addresses", tot.toLocaleString("en-US")],
        ["Usable hosts", usable.toLocaleString("en-US")],
        ["CIDR notation", n2ip(net) + "/" + n],
        ["IP class", cls],
        ["Address type", T],
        ["Binary mask", b32(mask).replace(/(.{8})(?=.)/g, "$1.")],
      ];
      out.innerHTML = rows
        .map(function (r, i) {
          return (
            '<div><span class="mono">' +
            r[0] +
            "</span><b" +
            (i === 11 ? ' class="sm"' : "") +
            ">" +
            r[1] +
            "</b></div>"
          );
        })
        .join("");
      var h = "";
      for (var g = 0; g < 4; g++) {
        h += "<div>";
        for (var k = 0; k < 8; k++)
          h += "<i" + (g * 8 + k < n ? ' class="n"' : "") + "></i>";
        h += "</div>";
      }
      bits.innerHTML =
        '<div class="bg">' +
        h +
        '</div><div class="bl mono"><span>Network bits: ' +
        n +
        "</span><span>Host bits: " +
        (32 - n) +
        "</span></div>";
    }
    inp.addEventListener("input", calc);
    calc();
  })();
  // ===== TERMINAL: commands read their data from the page, so they stay in sync =====
  (function () {
    var o = d.getElementById("tmo"),
      inp = d.getElementById("tmi");
    if (!o || !inp) return;
    var PR = "[admin@NaimMahmud] >",
      hist = [],
      hi = 0;
    var Q = [],
      busy = false,
      tok = 0,
      fast = matchMedia("(prefers-reduced-motion:reduce)").matches;
    function act(f) {
      Q.push({ fn: f });
      pump();
    }
    function line(t, c, x) {
      var e = d.createElement("div");
      if (c) e.className = c;
      o.appendChild(e);
      Q.push({ e: e, t: t, x: x });
      pump();
      return e;
    }
    function pump() {
      if (busy) return;
      busy = true;
      var my = tok;
      (function next() {
        if (my !== tok) return;
        var it = Q.shift();
        if (!it) {
          busy = false;
          return;
        }
        if (it.fn) {
          it.fn();
          return next();
        }
        var i = 0,
          n = it.t.length,
          st = fast ? n : Math.max(5, Math.ceil(n / 6));
        it.e.classList.add("cur");
        (function type() {
          if (my !== tok) return;
          i = Math.min(n, i + st);
          it.e.textContent = it.t.slice(0, i);
          o.scrollTop = o.scrollHeight;
          if (i < n) {
            setTimeout(type, 10);
            return;
          }
          it.e.classList.remove("cur");
          if (it.x) it.e.appendChild(it.x);
          o.scrollTop = o.scrollHeight;
          setTimeout(next, fast ? 0 : 12);
        })();
      })();
    }
    function txt(e) {
      return e ? e.textContent.replace(/\s+/g, " ").trim() : "";
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function pad(s, n) {
      return (s + "                        ").slice(0, n);
    }
    var CMD = {
      help: function () {
        line("Available commands:", "ac");
        [
          ["about", "short introduction"],
          ["skills", "technical skills by area"],
          ["projects", "selected projects"],
          ["certs", "certifications"],
          ["experience", "training, activities and leadership"],
          ["contact", "email and profiles"],
          ["resume", "download the CV"],
          [
            "subnet <ip/prefix>",
            "calculate a subnet, e.g. subnet 192.168.1.10/24",
          ],
          ["ping", "latest connection test result"],
          ["whoami", "who am I"],
          ["clear", "clear the screen"],
        ].forEach(function (c) {
          line("  " + pad(c[0], 20) + c[1]);
        });
      },
      about: function () {
        all("#about .about>div:first-child p").forEach(function (p) {
          line(txt(p));
        });
      },
      skills: function () {
        all(".sk").forEach(function (c) {
          line(txt(c.querySelector("h3")), "ac");
          all("li", c).forEach(function (l) {
            line("  - " + txt(l));
          });
        });
      },
      projects: function () {
        all(".proj").forEach(function (c, i) {
          line(i + 1 + ". " + txt(c.querySelector("h3")), "ac");
          line("   " + txt(c.querySelector("p")));
          line("   Tags: " + all(".chip", c).map(txt).join(", "), "cm");
        });
      },
      certs: function () {
        all(".ccard").forEach(function (c) {
          var m = all(".mono", c).filter(function (e) {
            return !e.classList.contains("badge");
          });
          line("- " + txt(c.querySelector("h3")));
          line("  " + txt(m[1]) + ", " + txt(m[0]), "cm");
        });
      },
      experience: function () {
        var t = all("#experience .tl")[0];
        if (t) {
          line(
            txt(t.querySelector("h3")) + " - " + txt(t.querySelector(".co")),
            "ac",
          );
          line("  " + txt(t.querySelector(".mono")), "cm");
        }
        all("#experience .ii").forEach(function (i) {
          line(
            txt(i.querySelector("h3")) + " - " + txt(i.querySelector(".co")),
            "ac",
          );
          line(
            "  " +
              txt(i.querySelector(".sub")) +
              (i.querySelector(".dt")
                ? ", " + txt(i.querySelector(".dt"))
                : ""),
            "cm",
          );
        });
      },
      contact: function () {
        line("Email: " + txt(d.getElementById("mail")));
        all(".plink").forEach(function (l) {
          var a = d.createElement("a");
          a.href = l.href;
          a.target = "_blank";
          a.rel = "noopener";
          a.textContent = "open";
          line(txt(l.querySelector("b")) + ": ", "", a);
        });
      },
      resume: function () {
        var a = d.querySelector("a[download]");
        if (a) {
          line("Downloading resume...", "ac");
          act(function () {
            a.click();
          });
        } else line("Resume is not available.", "er");
      },
      subnet: function (arg) {
        if (!arg) {
          line(
            "Usage: subnet <ip>/<prefix>   e.g. subnet 192.168.1.10/24",
            "er",
          );
          return;
        }
        var si = d.getElementById("sn-in");
        if (!si) {
          line("Subnet calculator is not available.", "er");
          return;
        }
        var prev = si.value;
        si.value = arg;
        si.dispatchEvent(new Event("input"));
        var er = txt(d.getElementById("sn-err")),
          rows = all("#sn-out>div").map(function (r) {
            return (
              pad(txt(r.querySelector("span")), 20) + txt(r.querySelector("b"))
            );
          });
        si.value = prev;
        si.dispatchEvent(new Event("input"));
        if (er) {
          line(er, "er");
          return;
        }
        rows.forEach(function (r) {
          line(r);
        });
      },
      ping: function () {
        var v = txt(d.getElementById("pv"));
        if (!v || v === "--") {
          line(
            "No measurement yet. Scroll to the Live connection test section to start it.",
            "cm",
          );
          return;
        }
        line(
          "Latency: " + v + " ms (" + txt(d.getElementById("pt")) + ")",
          "ac",
        );
        line(
          "Avg: " +
            txt(d.getElementById("pavg")) +
            " ms   Jitter: " +
            txt(d.getElementById("pjit")) +
            " ms   Loss: " +
            txt(d.getElementById("ploss")),
        );
      },
      whoami: function () {
        line(txt(d.querySelector("h1")));
      },
      clear: function () {
        tok++;
        Q.length = 0;
        busy = false;
        o.textContent = "";
      },
    };
    CMD.cls = CMD.clear;
    function run(raw) {
      var s = raw.trim();
      line(PR + " " + raw, "cm");
      if (!s) return;
      hist.push(s);
      hi = hist.length;
      var p = s.split(/\s+/),
        c = p[0].toLowerCase();
      if (Object.prototype.hasOwnProperty.call(CMD, c))
        CMD[c](p.slice(1).join(" "));
      else line("bad command name " + p[0] + " (line 1 column 1)", "er");
      o.scrollTop = o.scrollHeight;
    }
    inp.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        var v = inp.value;
        inp.value = "";
        run(v);
      } else if (e.key === "ArrowUp") {
        if (hi > 0) {
          hi--;
          inp.value = hist[hi];
        }
        e.preventDefault();
      } else if (e.key === "ArrowDown") {
        if (hi < hist.length - 1) {
          hi++;
          inp.value = hist[hi];
        } else {
          hi = hist.length;
          inp.value = "";
        }
        e.preventDefault();
      } else if (e.key === "Tab") {
        e.preventDefault();
        var v = inp.value.trim().toLowerCase();
        if (!v) return;
        var m = Object.keys(CMD).filter(function (k) {
          return k.indexOf(v) === 0;
        });
        if (m.length === 1) inp.value = m[0];
      }
    });
    all("#tmc button").forEach(function (b) {
      b.addEventListener("click", function () {
        run(b.getAttribute("data-c"));
      });
    });
    d.getElementById("term").addEventListener("click", function (e) {
      if (e.target.tagName !== "A" && !String(getSelection()))
        inp.focus({ preventScroll: true });
    });
    line(
      "Welcome to " + txt(d.querySelector("h1")) + "’s portfolio terminal.",
      "ac",
    );
    line(
      "Type help to list the available commands, or use the buttons below.",
      "cm",
    );
  })();
  var bar = d.getElementById("bar"),
    links = [].slice.call(d.querySelectorAll("nav a")),
    secs = links.map(function (a) {
      return d.querySelector(a.getAttribute("href"));
    });
  addEventListener(
    "scroll",
    function () {
      var h = r.scrollHeight - innerHeight;
      bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
      var cur = -1;
      secs.forEach(function (s, i) {
        if (s && s.getBoundingClientRect().top < 140) cur = i;
      });
      links.forEach(function (a, i) {
        a.classList.toggle("on", i === cur);
      });
    },
    { passive: true },
  );
  var mail = d.getElementById("mail").textContent;
  d.getElementById("copy").onclick = function () {
    var b = this;
    (navigator.clipboard
      ? navigator.clipboard.writeText(mail)
      : Promise.reject()
    ).then(
      function () {
        b.textContent = "Copied";
      },
      function () {
        b.textContent = "Select it";
      },
    );
    setTimeout(function () {
      b.textContent = "Copy";
    }, 1600);
  };
  d.getElementById("f").onsubmit = function (e) {
    e.preventDefault();
    var s = d.getElementById("s").value || "Portfolio message",
      body =
        "Name: " +
        d.getElementById("n").value +
        "\nEmail: " +
        d.getElementById("e").value +
        "\n\n" +
        d.getElementById("m").value;
    d.getElementById("ok").textContent = "Opening your email app…";
    location.href =
      "mailto:" +
      mail +
      "?subject=" +
      encodeURIComponent(s) +
      "&body=" +
      encodeURIComponent(body);
  };
})();
