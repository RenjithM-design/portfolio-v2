"use client";

import { useEffect } from "react";

/* Page-wide behaviour from the design: scroll reveal, "View" cursor on case cards,
   the WebGL liquid flame (buttons, case hover, footer frame) and inertia wheel scrolling. */
export default function Effects() {
  useEffect(() => {
    const stops = [startReveal(), startCursor(), safe(() => startFlame(document.body)), safe(startSmooth)];
    return () => stops.forEach((s) => s && s());
  }, []);

  return (
    <div className="cur" id="cur" aria-hidden="true">
      View
    </div>
  );
}

function safe(fn) {
  try {
    return fn();
  } catch (e) {
    return null;
  }
}

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function startReveal() {
  const els = [...document.querySelectorAll("[data-r]")];
  if (!("IntersectionObserver" in window) || reduced()) {
    els.forEach((e) => e.classList.add("shw"));
    return null;
  }
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("shw");
          io.unobserve(en.target);
        }
      }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  els.forEach((e) => io.observe(e));
  return () => io.disconnect();
}

function startCursor() {
  const cur = document.getElementById("cur");
  if (!cur || !window.matchMedia("(hover:hover) and (pointer:fine)").matches) return null;
  const move = (e) => {
    cur.style.left = e.clientX + "px";
    cur.style.top = e.clientY + "px";
    const c = e.target.closest && e.target.closest(".case .im");
    cur.classList.toggle("on", !!c);
  };
  const off = () => cur.classList.remove("on");
  window.addEventListener("pointermove", move, { passive: true });
  document.addEventListener("pointerleave", off);
  window.addEventListener("scroll", off, { passive: true });
  return () => {
    window.removeEventListener("pointermove", move);
    document.removeEventListener("pointerleave", off);
    window.removeEventListener("scroll", off);
  };
}

/* liquid flame (footer frame + case hover + button borders) */
function startFlame(root) {
  var gl,
    src = document.createElement("canvas");
  src.width = 2;
  src.height = 2;
  try {
    gl = src.getContext("webgl", { preserveDrawingBuffer: true, antialias: false, premultipliedAlpha: false });
  } catch (e) {
    gl = null;
  }
  if (!gl) return null;
  var vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  // Turbulent domain-warp waves, tuned to an orange liquid frame
  var fs = [
    "precision highp float;uniform float t;uniform vec2 r;uniform vec2 o;",
    "vec3 L(vec3 c){return pow(c/255.,vec3(2.2));}",
    "vec3 pal(float x){x=clamp(x,0.,1.)*4.;",
    "vec3 c0=L(vec3(236.,75.,7.)),c1=L(vec3(255.,139.,10.)),c2=L(vec3(236.,75.,7.)),c3=L(vec3(224.,64.,0.)),c4=L(vec3(255.,174.,82.));",
    "if(x<1.)return mix(c0,c1,x);if(x<2.)return mix(c1,c2,x-1.);if(x<3.)return mix(c2,c3,x-2.);return mix(c3,c4,x-3.);}",
    "void main(){vec2 fc=gl_FragCoord.xy+o;vec2 p=(fc*2.-r)/r.y;",
    "float cs=cos(2.34),sn=sin(2.34);p=mat2(cs,-sn,sn,cs)*p;",
    "float tm=t*.27;vec3 O=vec3(.613,.271,.852),P=vec3(.137,.774,.429);",
    "float tot=0.,ws=0.;",
    "for(int ii=1;ii<4;ii++){float i=float(ii);float e=i/4.;vec2 q=p*.73;float a=-1.4,d=2.2;",
    "for(int jj=2;jj<5;jj++){float fj=float(jj);",
    "q+=.8*sin(q.yx*1.26*fj+tm+vec2(a,d)+O.xy*fj)/fj;",
    "a+=cos(fj+d*1.2+q.x*2.-tm+P.z);",
    "d+=sin(fj*q.y+a+O.z+tm+P.y);}",
    "float v=.5+.5*sin(length(q.yx+vec2(a,d)*.2)*3.9+i*i+O.x);",
    "float w=smoothstep(0.,.5,e)*smoothstep(1.,.5,e);tot+=v*w;ws+=w;}",
    "float val=pow(clamp((tot/ws-.3)/.4,0.,1.),1.2);",
    "vec3 col=pal(val)*1.1;",
    "gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(.4545)),1.);}",
  ].join("\n");
  function sh(type, s) {
    var o = gl.createShader(type);
    gl.shaderSource(o, s);
    gl.compileShader(o);
    return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null;
  }
  var v = sh(gl.VERTEX_SHADER, vs),
    f = sh(gl.FRAGMENT_SHADER, fs);
  if (!v || !f) return null;
  var prog = gl.createProgram();
  gl.attachShader(prog, v);
  gl.attachShader(prog, f);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  var b = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  var uT = gl.getUniformLocation(prog, "t"),
    uR = gl.getUniformLocation(prog, "r"),
    uO = gl.getUniformLocation(prog, "o");
  root.classList.add("gl");
  var reduce = reduced();
  var t0 = performance.now(),
    raf = 0,
    alive = true;
  function onScreen(el) {
    var r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < innerHeight && r.width > 0;
  }
  function paint(c, time, seed) {
    var s = c.classList.contains("flamecv") ? 0.5 : 0.6;
    var w = Math.max(2, Math.round(c.clientWidth * s)),
      h = Math.max(2, Math.round(c.clientHeight * s));
    if (c.width !== w || c.height !== h) {
      c.width = w;
      c.height = h;
    }
    if (src.width !== w || src.height !== h) {
      src.width = w;
      src.height = h;
    }
    gl.viewport(0, 0, w, h);
    // every target sees the same liquid at the same scale (a field ~1240px wide), from its own window
    var field = 620 * s * 2,
      fh = field * 0.9;
    gl.uniform2f(uR, field, fh);
    gl.uniform2f(uO, (seed % field) * 0.5, 0);
    gl.uniform1f(uT, time);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    c.getContext("2d").drawImage(src, 0, 0);
  }
  function frame(now) {
    if (!alive) return;
    var time = reduce ? 6 : 7.9 + (now - t0) / 1000;
    var i = 0;
    root.querySelectorAll(".flamecv").forEach(function (c) {
      if (onScreen(c)) paint(c, time, 0);
    });
    root.querySelectorAll(".case").forEach(function (k) {
      i++;
      if (k.matches(":hover") || k.matches(":focus-visible")) {
        var c = k.querySelector(".ccv");
        if (c) paint(c, time, i * 230);
      }
    });
    root.querySelectorAll(".bcv").forEach(function (c, j) {
      if (onScreen(c)) paint(c, time, 400 + j * 170);
    });
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return function stop() {
    alive = false;
    cancelAnimationFrame(raf);
    root.classList.remove("gl");
  };
}

/* smooth inertia wheel scroll */
function startSmooth() {
  if (reduced()) return null;
  var se = document.scrollingElement || document.documentElement;
  se.style.scrollBehavior = "auto";
  var target = window.scrollY,
    cur = window.scrollY,
    run = false,
    last = 0;
  function max() {
    return Math.max(0, se.scrollHeight - window.innerHeight);
  }
  function tick(now) {
    if (!run) return;
    var dt = last ? Math.min(64, now - last) : 16.7;
    last = now;
    var k = 1 - Math.pow(1 - 0.1, dt / 16.7);
    cur += (target - cur) * k;
    if (Math.abs(target - cur) < 0.5) {
      cur = target;
      run = false;
    }
    window.scrollTo(0, cur);
    if (run) requestAnimationFrame(tick);
    else last = 0;
  }
  function go() {
    if (!run) {
      run = true;
      last = 0;
      requestAnimationFrame(tick);
    }
  }
  function onWheel(e) {
    if (e.ctrlKey || max() <= 10 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault();
    var d = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1);
    if (!run) {
      target = cur = window.scrollY;
    }
    target = Math.max(0, Math.min(max(), target + d));
    go();
  }
  function onScroll() {
    if (!run) {
      target = cur = window.scrollY;
    }
  }
  function onClick(e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
    var id = a.getAttribute("href").slice(1),
      el = id ? document.getElementById(id) : null;
    if (id && !el) return;
    e.preventDefault();
    cur = window.scrollY;
    target = Math.max(0, Math.min(max(), el ? el.getBoundingClientRect().top + window.scrollY : 0));
    go();
  }
  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("click", onClick);
  return function stop() {
    run = false;
    se.style.scrollBehavior = "";
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("scroll", onScroll);
    document.removeEventListener("click", onClick);
  };
}
