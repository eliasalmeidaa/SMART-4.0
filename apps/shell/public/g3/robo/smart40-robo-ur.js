// @__NO_SIDE_EFFECTS__
function lt(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Z = process.env.NODE_ENV !== "production" ? Object.freeze({}) : {}, yt = process.env.NODE_ENV !== "production" ? Object.freeze([]) : [], ce = () => {
}, qs = () => !1, an = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), tn = (e) => e.startsWith("onUpdate:"), te = Object.assign, Mo = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, di = Object.prototype.hasOwnProperty, U = (e, t) => di.call(e, t), A = Array.isArray, rt = (e) => $t(e) === "[object Map]", Cn = (e) => $t(e) === "[object Set]", rs = (e) => $t(e) === "[object Date]", $ = (e) => typeof e == "function", Q = (e) => typeof e == "string", Le = (e) => typeof e == "symbol", z = (e) => e !== null && typeof e == "object", $o = (e) => (z(e) || $(e)) && $(e.then) && $(e.catch), zs = Object.prototype.toString, $t = (e) => zs.call(e), Io = (e) => $t(e).slice(8, -1), Ys = (e) => $t(e) === "[object Object]", Ro = (e) => Q(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, qt = /* @__PURE__ */ lt(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), pi = /* @__PURE__ */ lt(
  "bind,cloak,else-if,else,for,html,if,model,on,once,pre,show,slot,text,memo"
), hi = 1e4, Bn = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((o) => {
    const s = t[o];
    return s !== void 0 ? s : (++n > hi && (t = /* @__PURE__ */ Object.create(null), n = 1), t[o] = e(o));
  });
}, mi = /-\w/g, ye = /* @__PURE__ */ Bn((e) => e.replace(mi, (t) => t.slice(1).toUpperCase())), gi = /\B([A-Z])/g, pt = /* @__PURE__ */ Bn(
  (e) => e.replace(gi, "-$1").toLowerCase()
), Kn = /* @__PURE__ */ Bn((e) => e.charAt(0).toUpperCase() + e.slice(1)), _t = /* @__PURE__ */ Bn((e) => e ? `on${Kn(e)}` : ""), Ge = (e, t) => !Object.is(e, t), Ht = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Tn = (e, t, n, o = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: o,
    value: n
  });
}, vi = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let is;
const fn = () => is || (is = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function jo(e) {
  if (A(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const o = e[n], s = Q(o) ? yi(o) : jo(o);
      if (s)
        for (const r in s)
          t[r] = s[r];
    }
    return t;
  } else if (Q(e) || z(e))
    return e;
}
const _i = /;(?![^(]*\))/g, Ei = /:([^]+)/, bi = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function yi(e) {
  const t = {};
  return e.replace(bi, (n) => n.startsWith("/*") ? "" : n).split(_i).forEach((n) => {
    if (n) {
      const o = n.split(Ei);
      o.length > 1 && (t[o[0].trim()] = o[1].trim());
    }
  }), t;
}
function dt(e) {
  let t = "";
  if (Q(e))
    t = e;
  else if (A(e))
    for (let n = 0; n < e.length; n++) {
      const o = dt(e[n]);
      o && (t += o + " ");
    }
  else if (z(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Ni = "html,body,base,head,link,meta,style,title,address,article,aside,footer,header,hgroup,h1,h2,h3,h4,h5,h6,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,summary,template,blockquote,iframe,tfoot", Oi = "svg,animate,animateMotion,animateTransform,circle,clipPath,color-profile,defs,desc,discard,ellipse,feBlend,feColorMatrix,feComponentTransfer,feComposite,feConvolveMatrix,feDiffuseLighting,feDisplacementMap,feDistantLight,feDropShadow,feFlood,feFuncA,feFuncB,feFuncG,feFuncR,feGaussianBlur,feImage,feMerge,feMergeNode,feMorphology,feOffset,fePointLight,feSpecularLighting,feSpotLight,feTile,feTurbulence,filter,foreignObject,g,hatch,hatchpath,image,line,linearGradient,marker,mask,mesh,meshgradient,meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,radialGradient,rect,set,solidcolor,stop,switch,symbol,text,textPath,title,tspan,unknown,use,view", wi = "annotation,annotation-xml,maction,maligngroup,malignmark,math,menclose,merror,mfenced,mfrac,mfraction,mglyph,mi,mlabeledtr,mlongdiv,mmultiscripts,mn,mo,mover,mpadded,mphantom,mprescripts,mroot,mrow,ms,mscarries,mscarry,msgroup,msline,mspace,msqrt,msrow,mstack,mstyle,msub,msubsup,msup,mtable,mtd,mtext,mtr,munder,munderover,none,semantics", Di = /* @__PURE__ */ lt(Ni), xi = /* @__PURE__ */ lt(Oi), Vi = /* @__PURE__ */ lt(wi), Si = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Ci = /* @__PURE__ */ lt(Si);
function Js(e) {
  return !!e || e === "";
}
function Ti(e, t, n) {
  if (e.length !== t.length) return !1;
  let o = !0;
  for (let s = 0; o && s < e.length; s++)
    o = Wn(e[s], t[s], n);
  return o;
}
function ls(e, t, n) {
  if (e.size !== t.size) return !1;
  const o = Array.from(t), s = new Uint8Array(o.length);
  for (const r of e) {
    let i = -1;
    for (let l = 0; l < o.length; l++)
      if (!s[l] && Wn(r, o[l], n)) {
        i = l;
        break;
      }
    if (i < 0) return !1;
    s[i] = 1;
  }
  return !0;
}
function Pi(e, t, n) {
  let o = rt(e), s = rt(t);
  if (o || s || (o = Cn(e), s = Cn(t), o || s))
    return o && s ? ls(e, t, n) : !1;
  const r = Object.keys(e).length, i = Object.keys(t).length;
  if (r !== i)
    return !1;
  for (const l in e) {
    const u = U(e, l), p = U(t, l);
    if (u && !p || !u && p || !Wn(e[l], t[l], n))
      return !1;
  }
  return us(e) === us(t);
}
function cs(e, t, n, o) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [s, r] = n;
  if (s.has(e) || r.has(t))
    return s.get(e) === t && r.get(t) === e;
  s.set(e, t), r.set(t, e);
  const i = o(e, t, n);
  return s.delete(e), r.delete(t), i;
}
function Wn(e, t, n) {
  if (e === t) return !0;
  let o = rs(e), s = rs(t);
  return o || s ? o && s ? e.getTime() === t.getTime() : !1 : (o = Le(e), s = Le(t), o || s ? e === t : (o = A(e), s = A(t), o || s ? o && s ? cs(e, t, n, Ti) : !1 : (o = z(e), s = z(t), o || s ? !o || !s ? !1 : cs(e, t, n, Pi) : String(e) === String(t))));
}
function us(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? $t(e) : String(e);
}
const Xs = (e) => !!(e && e.__v_isRef === !0), k = (e) => Q(e) ? e : e == null ? "" : A(e) || z(e) && (e.toString === zs || !$(e.toString)) ? Xs(e) ? k(e.value) : JSON.stringify(e, Zs, 2) : String(e), Zs = (e, t) => Xs(t) ? Zs(e, t.value) : rt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [o, s], r) => (n[eo(o, r) + " =>"] = s, n),
    {}
  )
} : Cn(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => eo(n))
} : Le(t) ? eo(t) : z(t) && !A(t) && !Ys(t) ? String(t) : t, eo = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Le(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
function Ce(e, ...t) {
  console.warn(`[Vue warn] ${e}`, ...t);
}
let ie;
class Qs {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && ie && (ie.active ? (this.parent = ie, this.index = (ie.scopes || (ie.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes) {
        const o = this.scopes.slice();
        for (t = 0, n = o.length; t < n; t++)
          o[t].pause();
      }
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes) {
        const s = this.scopes.slice();
        for (t = 0, n = s.length; t < n; t++)
          s[t].resume();
      }
      const o = this.effects.slice();
      for (t = 0, n = o.length; t < n; t++)
        o[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = ie;
      try {
        return ie = this, t();
      } finally {
        ie = n;
      }
    } else process.env.NODE_ENV !== "production" && this._warnOnRun && Ce("cannot run an inactive effect scope.");
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = ie, ie = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (ie === this)
        ie = this.prevScope;
      else {
        let t = ie;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, o;
      for (n = 0, o = this.effects.length; n < o; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, o = this.cleanups.length; n < o; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        const s = this.scopes.slice();
        for (n = 0, o = s.length; n < o; n++)
          s[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const s = this.parent.scopes.pop();
        s && s !== this && (this.parent.scopes[this.index] = s, s.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function er() {
  return ie;
}
function Ai(e, t = !1) {
  ie ? ie.active ? ie.cleanups.push(e) : e() : process.env.NODE_ENV !== "production" && !t && Ce(
    "onScopeDispose() is called when there is no active effect scope to be associated with."
  );
}
let X;
const to = /* @__PURE__ */ new WeakSet();
class tr {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, ie && (ie.active ? ie.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, to.has(this) && (to.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || or(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, as(this), sr(this);
    const t = X, n = Fe;
    X = this, Fe = !0;
    try {
      return this.fn();
    } finally {
      process.env.NODE_ENV !== "production" && X !== this && Ce(
        "Active effect was not restored correctly - this is likely a Vue internal bug."
      ), rr(this), X = t, Fe = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Ho(t);
      this.deps = this.depsTail = void 0, as(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? to.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    mo(this) && this.run();
  }
  get dirty() {
    return mo(this);
  }
}
let nr = 0, zt, Yt;
function or(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Yt, Yt = e;
    return;
  }
  e.next = zt, zt = e;
}
function Fo() {
  nr++;
}
function Lo() {
  if (--nr > 0)
    return;
  if (Yt) {
    let t = Yt;
    for (Yt = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; zt; ) {
    let t = zt;
    for (zt = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (o) {
          e || (e = o);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function sr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function rr(e) {
  let t, n = e.depsTail, o = n;
  for (; o; ) {
    const s = o.prevDep;
    o.version === -1 ? (o === n && (n = s), Ho(o), Mi(o)) : t = o, o.dep.activeLink = o.prevActiveLink, o.prevActiveLink = void 0, o = s;
  }
  e.deps = t, e.depsTail = n;
}
function mo(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (ir(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function ir(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === nn) || (e.globalVersion = nn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !mo(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = X, o = Fe;
  X = e, Fe = !0;
  try {
    sr(e);
    const s = e.fn(e._value);
    (t.version === 0 || Ge(s, e._value)) && (e.flags |= 128, e._value = s, t.version++);
  } catch (s) {
    throw t.version++, s;
  } finally {
    X = n, Fe = o, rr(e), e.flags &= -3;
  }
}
function Ho(e, t = !1) {
  const { dep: n, prevSub: o, nextSub: s } = e;
  if (o && (o.nextSub = s, e.prevSub = void 0), s && (s.prevSub = o, e.nextSub = void 0), process.env.NODE_ENV !== "production" && n.subsHead === e && (n.subsHead = s), n.subs === e && (n.subs = o, !o && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      Ho(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Mi(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Fe = !0;
const lr = [];
function Te() {
  lr.push(Fe), Fe = !1;
}
function Pe() {
  const e = lr.pop();
  Fe = e === void 0 ? !0 : e;
}
function as(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = X;
    X = void 0;
    try {
      t();
    } finally {
      X = n;
    }
  }
}
let nn = 0;
class $i {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class ko {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0, process.env.NODE_ENV !== "production" && (this.subsHead = void 0);
  }
  track(t) {
    if (!X || !Fe || X === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== X)
      n = this.activeLink = new $i(X, this), X.deps ? (n.prevDep = X.depsTail, X.depsTail.nextDep = n, X.depsTail = n) : X.deps = X.depsTail = n, cr(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const o = n.nextDep;
      o.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = o), n.prevDep = X.depsTail, n.nextDep = void 0, X.depsTail.nextDep = n, X.depsTail = n, X.deps === n && (X.deps = o);
    }
    return process.env.NODE_ENV !== "production" && X.onTrack && X.onTrack(
      te(
        {
          effect: X
        },
        t
      )
    ), n;
  }
  trigger(t) {
    this.version++, nn++, this.notify(t);
  }
  notify(t) {
    Fo();
    try {
      if (process.env.NODE_ENV !== "production")
        for (let n = this.subsHead; n; n = n.nextSub)
          n.sub.onTrigger && !(n.sub.flags & 8) && n.sub.onTrigger(
            te(
              {
                effect: n.sub
              },
              t
            )
          );
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Lo();
    }
  }
}
function cr(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let o = t.deps; o; o = o.nextDep)
        cr(o);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), process.env.NODE_ENV !== "production" && e.dep.subsHead === void 0 && (e.dep.subsHead = e), e.dep.subs = e;
  }
}
const go = /* @__PURE__ */ new WeakMap(), Nt = /* @__PURE__ */ Symbol(
  process.env.NODE_ENV !== "production" ? "Object iterate" : ""
), vo = /* @__PURE__ */ Symbol(
  process.env.NODE_ENV !== "production" ? "Map keys iterate" : ""
), Mt = /* @__PURE__ */ Symbol(
  process.env.NODE_ENV !== "production" ? "Array iterate" : ""
);
function le(e, t, n) {
  if (Fe && X) {
    let o = go.get(e);
    o || go.set(e, o = /* @__PURE__ */ new Map());
    let s = o.get(n);
    s || (o.set(n, s = new ko()), s.map = o, s.key = n), process.env.NODE_ENV !== "production" ? s.track({
      target: e,
      type: t,
      key: n
    }) : s.track();
  }
}
function qe(e, t, n, o, s, r) {
  const i = go.get(e);
  if (!i) {
    nn++;
    return;
  }
  const l = (u) => {
    u && (process.env.NODE_ENV !== "production" ? u.trigger({
      target: e,
      type: t,
      key: n,
      newValue: o,
      oldValue: s,
      oldTarget: r
    }) : u.trigger());
  };
  if (Fo(), t === "clear")
    i.forEach(l);
  else {
    const u = A(e), p = u && Ro(n);
    if (u && n === "length") {
      const f = Number(o);
      i.forEach((d, g) => {
        (g === "length" || g === Mt || !Le(g) && g >= f) && l(d);
      });
    } else
      switch ((n !== void 0 || i.has(void 0)) && l(i.get(n)), p && l(i.get(Mt)), t) {
        case "add":
          u ? p && l(i.get("length")) : (l(i.get(Nt)), rt(e) && l(i.get(vo)));
          break;
        case "delete":
          u || (l(i.get(Nt)), rt(e) && l(i.get(vo)));
          break;
        case "set":
          rt(e) && l(i.get(Nt));
          break;
      }
  }
  Lo();
}
function St(e) {
  const t = /* @__PURE__ */ F(e);
  return t === e || (le(t, "iterate", Mt), /* @__PURE__ */ pe(e)) ? t : /* @__PURE__ */ Ve(e) ? /* @__PURE__ */ Ye(e) ? t.map((n) => ht(Se(n))) : t.map(ht) : t.map(Se);
}
function Gn(e) {
  return le(e = /* @__PURE__ */ F(e), "iterate", Mt), e;
}
const Ii = (e) => ht(Se(e));
function tt(e) {
  return /* @__PURE__ */ Ve(e) ? /* @__PURE__ */ Ye(e) ? Ii : ht : Se;
}
const Ri = {
  __proto__: null,
  [Symbol.iterator]() {
    return no(this, Symbol.iterator, tt(this));
  },
  concat(...e) {
    return St(this).concat(
      ...e.map((t) => A(t) ? St(t) : t)
    );
  },
  entries() {
    const e = tt(this);
    return no(this, "entries", (t) => (t[1] = e(t[1]), t));
  },
  every(e, t) {
    return Qe(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Qe(
      this,
      "filter",
      e,
      t,
      (n) => n.map(tt(this)),
      arguments
    );
  },
  find(e, t) {
    return Qe(
      this,
      "find",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => tt(this)(n),
      arguments
    );
  },
  findIndex(e, t) {
    return Qe(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Qe(
      this,
      "findLast",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => tt(this)(n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return Qe(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Qe(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return oo(this, "includes", e);
  },
  indexOf(...e) {
    return oo(this, "indexOf", e);
  },
  join(e) {
    return St(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return oo(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Qe(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return kt(this, "pop");
  },
  push(...e) {
    return kt(this, "push", e);
  },
  reduce(e, ...t) {
    return ds(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return ds(this, "reduceRight", e, t);
  },
  shift() {
    return kt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Qe(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return kt(this, "splice", e);
  },
  toReversed() {
    return St(this).toReversed();
  },
  toSorted(e) {
    return St(this).toSorted(e);
  },
  toSpliced(...e) {
    return St(this).toSpliced(...e);
  },
  unshift(...e) {
    return kt(this, "unshift", e);
  },
  values() {
    return no(this, "values", tt(this));
  }
};
function no(e, t, n) {
  const o = Gn(e), s = o[t], r = s.call(o);
  if (o !== e && !/* @__PURE__ */ pe(e)) {
    if (r[Symbol.toStringTag] === "Array Iterator") {
      const i = Object.create(Object.getPrototypeOf(r));
      return i.next = () => fs(r.next(), n), s !== ur[t] && Object.defineProperties(i, {
        return: {
          get() {
            const l = r.return;
            return typeof l == "function" ? l.bind(r) : l;
          }
        },
        throw: {
          get() {
            const l = r.throw;
            return typeof l == "function" ? l.bind(r) : l;
          }
        }
      }), i;
    }
    r._next = r.next, r.next = () => fs(r._next(), n);
  }
  return r;
}
function fs(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const ur = Array.prototype;
function Qe(e, t, n, o, s, r) {
  const i = Gn(e), l = i !== e && !/* @__PURE__ */ pe(e), u = i[t];
  if (u !== ur[t]) {
    const d = u.apply(e, r);
    return l ? Se(d) : d;
  }
  let p = n;
  if (i !== e)
    if (l) {
      const d = tt(e);
      p = function(g, C) {
        return n.call(this, d(g), C, e);
      };
    } else n.length > 2 && (p = function(d, g) {
      return n.call(this, d, g, e);
    });
  const f = u.call(i, p, o);
  return l && s ? s(f) : f;
}
function ds(e, t, n, o) {
  const s = Gn(e), r = s !== e && !/* @__PURE__ */ pe(e);
  let i = n, l = !1;
  if (s !== e)
    if (r) {
      const p = tt(e);
      l = o.length === 0, i = function(f, d, g) {
        return l && (l = !1, f = p(f)), n.call(this, f, p(d), g, e);
      };
    } else n.length > 3 && (i = function(p, f, d) {
      return n.call(this, p, f, d, e);
    });
  const u = s[t](i, ...o);
  return l ? tt(e)(u) : u;
}
function oo(e, t, n) {
  const o = /* @__PURE__ */ F(e);
  le(o, "iterate", Mt);
  const s = o[t](...n);
  return (s === -1 || s === !1) && /* @__PURE__ */ Pn(n[0]) ? (n[0] = /* @__PURE__ */ F(n[0]), o[t](...n)) : s;
}
function kt(e, t, n = []) {
  Te(), Fo();
  const o = (/* @__PURE__ */ F(e))[t].apply(e, n);
  return Lo(), Pe(), o;
}
const ji = /* @__PURE__ */ lt("__proto__,__v_isRef,__isVue"), ar = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Le)
);
function Fi(e) {
  Le(e) || (e = String(e));
  const t = /* @__PURE__ */ F(this);
  return le(t, "has", e), t.hasOwnProperty(e);
}
class fr {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, o) {
    if (n === "__v_skip") return t.__v_skip;
    const s = this._isReadonly, r = this._isShallow;
    if (n === "__v_isReactive")
      return !s;
    if (n === "__v_isReadonly")
      return s;
    if (n === "__v_isShallow")
      return r;
    if (n === "__v_raw")
      return o === (s ? r ? vr : gr : r ? mr : hr).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(o) ? t : void 0;
    const i = A(t);
    if (!s) {
      let u;
      if (i && (u = Ri[n]))
        return u;
      if (n === "hasOwnProperty")
        return Fi;
    }
    const l = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ se(t) ? t : o
    );
    if ((Le(n) ? ar.has(n) : ji(n)) || (s || le(t, "get", n), r))
      return l;
    if (/* @__PURE__ */ se(l)) {
      const u = i && Ro(n) ? l : l.value;
      return s && z(u) ? /* @__PURE__ */ Eo(u) : u;
    }
    return z(l) ? s ? /* @__PURE__ */ Eo(l) : /* @__PURE__ */ Uo(l) : l;
  }
}
class dr extends fr {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, o, s) {
    let r = t[n];
    const i = A(t) && Ro(n);
    if (!this._isShallow) {
      const p = /* @__PURE__ */ Ve(r);
      if (!/* @__PURE__ */ pe(o) && !/* @__PURE__ */ Ve(o) && (r = /* @__PURE__ */ F(r), o = /* @__PURE__ */ F(o)), !i && /* @__PURE__ */ se(r) && !/* @__PURE__ */ se(o))
        return p ? (process.env.NODE_ENV !== "production" && Ce(
          `Set operation on key "${String(n)}" failed: target is readonly.`,
          t[n]
        ), !0) : (r.value = o, !0);
    }
    const l = i ? Number(n) < t.length : U(t, n), u = Reflect.set(
      t,
      n,
      o,
      /* @__PURE__ */ se(t) ? t : s
    );
    return t === /* @__PURE__ */ F(s) && u && (l ? Ge(o, r) && qe(t, "set", n, o, r) : qe(t, "add", n, o)), u;
  }
  deleteProperty(t, n) {
    const o = U(t, n), s = t[n], r = Reflect.deleteProperty(t, n);
    return r && o && qe(t, "delete", n, void 0, s), r;
  }
  has(t, n) {
    const o = Reflect.has(t, n);
    return (!Le(n) || !ar.has(n)) && le(t, "has", n), o;
  }
  ownKeys(t) {
    return le(
      t,
      "iterate",
      A(t) ? "length" : Nt
    ), Reflect.ownKeys(t);
  }
}
class pr extends fr {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return process.env.NODE_ENV !== "production" && Ce(
      `Set operation on key "${String(n)}" failed: target is readonly.`,
      t
    ), !0;
  }
  deleteProperty(t, n) {
    return process.env.NODE_ENV !== "production" && Ce(
      `Delete operation on key "${String(n)}" failed: target is readonly.`,
      t
    ), !0;
  }
}
const Li = /* @__PURE__ */ new dr(), Hi = /* @__PURE__ */ new pr(), ki = /* @__PURE__ */ new dr(!0), Ui = /* @__PURE__ */ new pr(!0), _o = (e) => e, En = (e) => Reflect.getPrototypeOf(e);
function Bi(e, t, n) {
  return function(...o) {
    const s = this.__v_raw, r = /* @__PURE__ */ F(s), i = rt(r), l = e === "entries" || e === Symbol.iterator && i, u = e === "keys" && i, p = s[e](...o), f = n ? _o : t ? ht : Se;
    return !t && le(
      r,
      "iterate",
      u ? vo : Nt
    ), te(
      // inheriting all iterator properties
      Object.create(p),
      {
        // iterator protocol
        next() {
          const { value: d, done: g } = p.next();
          return g ? { value: d, done: g } : {
            value: l ? [f(d[0]), f(d[1])] : f(d),
            done: g
          };
        }
      }
    );
  };
}
function bn(e) {
  return function(...t) {
    if (process.env.NODE_ENV !== "production") {
      const n = t[0] ? `on key "${t[0]}" ` : "";
      Ce(
        `${Kn(e)} operation ${n}failed: target is readonly.`,
        /* @__PURE__ */ F(this)
      );
    }
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Ki(e, t) {
  const n = {
    get(s) {
      const r = this.__v_raw, i = /* @__PURE__ */ F(r), l = /* @__PURE__ */ F(s);
      e || (Ge(s, l) && le(i, "get", s), le(i, "get", l));
      const { has: u } = En(i), p = t ? _o : e ? ht : Se;
      if (u.call(i, s))
        return p(r.get(s));
      if (u.call(i, l))
        return p(r.get(l));
      r !== i && r.get(s);
    },
    get size() {
      const s = this.__v_raw;
      return !e && le(/* @__PURE__ */ F(s), "iterate", Nt), s.size;
    },
    has(s) {
      const r = this.__v_raw, i = /* @__PURE__ */ F(r), l = /* @__PURE__ */ F(s);
      return e || (Ge(s, l) && le(i, "has", s), le(i, "has", l)), s === l ? r.has(s) : r.has(s) || r.has(l);
    },
    forEach(s, r) {
      const i = this, l = i.__v_raw, u = /* @__PURE__ */ F(l), p = t ? _o : e ? ht : Se;
      return !e && le(u, "iterate", Nt), l.forEach((f, d) => s.call(r, p(f), p(d), i));
    }
  };
  return te(
    n,
    e ? {
      add: bn("add"),
      set: bn("set"),
      delete: bn("delete"),
      clear: bn("clear")
    } : {
      add(s) {
        const r = /* @__PURE__ */ F(this), i = En(r), l = /* @__PURE__ */ F(s), u = !t && !/* @__PURE__ */ pe(s) && !/* @__PURE__ */ Ve(s) ? l : s;
        return i.has.call(r, u) || Ge(s, u) && i.has.call(r, s) || Ge(l, u) && i.has.call(r, l) || (r.add(u), qe(r, "add", u, u)), this;
      },
      set(s, r) {
        !t && !/* @__PURE__ */ pe(r) && !/* @__PURE__ */ Ve(r) && (r = /* @__PURE__ */ F(r));
        const i = /* @__PURE__ */ F(this), { has: l, get: u } = En(i);
        let p = l.call(i, s);
        p ? process.env.NODE_ENV !== "production" && ps(i, l, s) : (s = /* @__PURE__ */ F(s), p = l.call(i, s));
        const f = u.call(i, s);
        return i.set(s, r), p ? Ge(r, f) && qe(i, "set", s, r, f) : qe(i, "add", s, r), this;
      },
      delete(s) {
        const r = /* @__PURE__ */ F(this), { has: i, get: l } = En(r);
        let u = i.call(r, s);
        u ? process.env.NODE_ENV !== "production" && ps(r, i, s) : (s = /* @__PURE__ */ F(s), u = i.call(r, s));
        const p = l ? l.call(r, s) : void 0, f = r.delete(s);
        return u && qe(r, "delete", s, void 0, p), f;
      },
      clear() {
        const s = /* @__PURE__ */ F(this), r = s.size !== 0, i = process.env.NODE_ENV !== "production" ? rt(s) ? new Map(s) : new Set(s) : void 0, l = s.clear();
        return r && qe(
          s,
          "clear",
          void 0,
          void 0,
          i
        ), l;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((s) => {
    n[s] = Bi(s, e, t);
  }), n;
}
function qn(e, t) {
  const n = Ki(e, t);
  return (o, s, r) => s === "__v_isReactive" ? !e : s === "__v_isReadonly" ? e : s === "__v_isShallow" ? t : s === "__v_raw" ? o : Reflect.get(
    U(n, s) && s in o ? n : o,
    s,
    r
  );
}
const Wi = {
  get: /* @__PURE__ */ qn(!1, !1)
}, Gi = {
  get: /* @__PURE__ */ qn(!1, !0)
}, qi = {
  get: /* @__PURE__ */ qn(!0, !1)
}, zi = {
  get: /* @__PURE__ */ qn(!0, !0)
};
function ps(e, t, n) {
  const o = /* @__PURE__ */ F(n);
  if (o !== n && t.call(e, o)) {
    const s = Io(e);
    Ce(
      `Reactive ${s} contains both the raw and reactive versions of the same object${s === "Map" ? " as keys" : ""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`
    );
  }
}
const hr = /* @__PURE__ */ new WeakMap(), mr = /* @__PURE__ */ new WeakMap(), gr = /* @__PURE__ */ new WeakMap(), vr = /* @__PURE__ */ new WeakMap();
function Yi(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function Uo(e) {
  return /* @__PURE__ */ Ve(e) ? e : zn(
    e,
    !1,
    Li,
    Wi,
    hr
  );
}
// @__NO_SIDE_EFFECTS__
function Ji(e) {
  return zn(
    e,
    !1,
    ki,
    Gi,
    mr
  );
}
// @__NO_SIDE_EFFECTS__
function Eo(e) {
  return zn(
    e,
    !0,
    Hi,
    qi,
    gr
  );
}
// @__NO_SIDE_EFFECTS__
function ze(e) {
  return zn(
    e,
    !0,
    Ui,
    zi,
    vr
  );
}
function zn(e, t, n, o, s) {
  if (!z(e))
    return process.env.NODE_ENV !== "production" && Ce(
      `value cannot be made ${t ? "readonly" : "reactive"}: ${String(
        e
      )}`
    ), e;
  if (e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const r = s.get(e);
  if (r)
    return r;
  const i = Yi(Io(e));
  if (i === 0)
    return e;
  const l = new Proxy(
    e,
    i === 2 ? o : n
  );
  return s.set(e, l), l;
}
// @__NO_SIDE_EFFECTS__
function Ye(e) {
  return /* @__PURE__ */ Ve(e) ? /* @__PURE__ */ Ye(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Ve(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function pe(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Pn(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function F(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ F(t) : e;
}
function Xi(e) {
  return !U(e, "__v_skip") && Object.isExtensible(e) && Tn(e, "__v_skip", !0), e;
}
const Se = (e) => z(e) ? /* @__PURE__ */ Uo(e) : e, ht = (e) => z(e) ? /* @__PURE__ */ Eo(e) : e;
// @__NO_SIDE_EFFECTS__
function se(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function Oe(e) {
  return Zi(e, !1);
}
function Zi(e, t) {
  return /* @__PURE__ */ se(e) ? e : new Qi(e, t);
}
class Qi {
  constructor(t, n) {
    this.dep = new ko(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ F(t), this._value = n ? t : Se(t), this.__v_isShallow = n;
  }
  get value() {
    return process.env.NODE_ENV !== "production" ? this.dep.track({
      target: this,
      type: "get",
      key: "value"
    }) : this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, o = this.__v_isShallow || /* @__PURE__ */ pe(t) || /* @__PURE__ */ Ve(t);
    t = o ? t : /* @__PURE__ */ F(t), Ge(t, n) && (this._rawValue = t, this._value = o ? t : Se(t), process.env.NODE_ENV !== "production" ? this.dep.trigger({
      target: this,
      type: "set",
      key: "value",
      newValue: t,
      oldValue: n
    }) : this.dep.trigger());
  }
}
function el(e) {
  return /* @__PURE__ */ se(e) ? e.value : e;
}
const tl = {
  get: (e, t, n) => t === "__v_raw" ? e : el(Reflect.get(e, t, n)),
  set: (e, t, n, o) => {
    const s = e[t];
    return /* @__PURE__ */ se(s) && !/* @__PURE__ */ se(n) ? (s.value = n, !0) : Reflect.set(e, t, n, o);
  }
};
function _r(e) {
  return /* @__PURE__ */ Ye(e) ? e : new Proxy(e, tl);
}
class nl {
  constructor(t, n, o) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new ko(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = nn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = o;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    X !== this)
      return or(this, !0), !0;
    process.env.NODE_ENV;
  }
  get value() {
    const t = process.env.NODE_ENV !== "production" ? this.dep.track({
      target: this,
      type: "get",
      key: "value"
    }) : this.dep.track();
    return ir(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter ? this.setter(t) : process.env.NODE_ENV !== "production" && Ce("Write operation failed: computed value is readonly");
  }
}
// @__NO_SIDE_EFFECTS__
function ol(e, t, n = !1) {
  let o, s;
  $(e) ? o = e : (o = e.get, s = e.set);
  const r = new nl(o, s, n);
  return process.env.NODE_ENV, r;
}
const yn = {}, An = /* @__PURE__ */ new WeakMap();
let Et;
function sl(e, t = !1, n = Et) {
  if (n) {
    let o = An.get(n);
    o || An.set(n, o = []), o.push(e);
  } else process.env.NODE_ENV !== "production" && !t && Ce(
    "onWatcherCleanup() was called when there was no active watcher to associate with."
  );
}
function rl(e, t, n = Z) {
  const { immediate: o, deep: s, once: r, scheduler: i, augmentJob: l, call: u, onStop: p } = n, f = (j) => {
    (n.onWarn || Ce)(
      "Invalid watch source: ",
      j,
      "A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types."
    );
  }, d = (j) => s ? j : /* @__PURE__ */ pe(j) || s === !1 || s === 0 ? nt(j, 1) : nt(j);
  let g, C, x, S, ee = !1, G = !1;
  if (/* @__PURE__ */ se(e) ? (C = () => e.value, ee = /* @__PURE__ */ pe(e)) : /* @__PURE__ */ Ye(e) ? (C = () => d(e), ee = !0) : A(e) ? (G = !0, ee = e.some((j) => /* @__PURE__ */ Ye(j) || /* @__PURE__ */ pe(j)), C = () => e.map((j) => {
    if (/* @__PURE__ */ se(j))
      return j.value;
    if (/* @__PURE__ */ Ye(j))
      return d(j);
    if ($(j))
      return u ? u(j, 2) : j();
    process.env.NODE_ENV !== "production" && f(j);
  })) : $(e) ? t ? C = u ? () => u(e, 2) : e : C = () => {
    if (x) {
      Te();
      try {
        x();
      } finally {
        Pe();
      }
    }
    const j = Et;
    Et = g;
    try {
      return u ? u(e, 3, [S]) : e(S);
    } finally {
      Et = j;
    }
  } : (C = ce, process.env.NODE_ENV !== "production" && f(e)), t && s) {
    const j = C, R = s === !0 ? 1 / 0 : s;
    C = () => nt(j(), G ? R + 1 : R);
  }
  const K = er(), L = () => {
    g.stop(), K && K.active && Mo(K.effects, g);
  };
  let Ee = !1;
  if (r && t) {
    const j = t;
    t = (...R) => {
      Ee = !0;
      try {
        return j(...R);
      } finally {
        L();
      }
    };
  }
  let H = G ? new Array(e.length).fill(yn) : yn;
  const fe = (j) => {
    if (!(Ee || !(g.flags & 1) || !g.dirty && !j))
      if (t) {
        const R = g.run();
        if (j || s || ee || (G ? R.some((m, M) => Ge(m, H[M])) : Ge(R, H))) {
          const m = Et;
          Te();
          try {
            x && x(), Et = g;
            const M = [
              R,
              // pass undefined as the old value when it's changed for the first time
              H === yn ? void 0 : G && H[0] === yn ? [] : H,
              S
            ];
            H = R, u ? u(t, 3, M) : (
              // @ts-expect-error
              t(...M)
            );
          } finally {
            Et = m, Pe();
          }
        }
      } else
        g.run();
  };
  return l && l(fe), g = new tr(C), g.scheduler = i ? () => i(fe, !1) : fe, S = (j) => sl(j, !1, g), x = g.onStop = () => {
    const j = An.get(g);
    if (j) {
      if (u)
        u(j, 4);
      else
        for (const R of j) R();
      An.delete(g);
    }
  }, p && (g.onStop = () => {
    x(), p();
  }), process.env.NODE_ENV !== "production" && (g.onTrack = n.onTrack, g.onTrigger = n.onTrigger), t ? o ? fe(!0) : H = g.run() : i ? i(fe.bind(null, !0), !0) : g.run(), L.pause = g.pause.bind(g), L.resume = g.resume.bind(g), L.stop = L, L;
}
function nt(e, t = 1 / 0, n) {
  if (t <= 0 || !z(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ se(e))
    nt(e.value, t, n);
  else if (A(e))
    if (/* @__PURE__ */ Ye(e) && !/* @__PURE__ */ Ve(e) && !/* @__PURE__ */ pe(e)) {
      const o = /* @__PURE__ */ F(e);
      le(o, "iterate", Mt);
      for (let s = 0; s < o.length; s++) {
        const r = o[s];
        nt(/* @__PURE__ */ se(r) ? r : Se(r), t, n);
      }
    } else
      for (let o = 0; o < e.length; o++)
        nt(e[o], t, n);
  else if (Cn(e) || rt(e))
    e.forEach((o) => {
      nt(o, t, n);
    });
  else if (Ys(e)) {
    for (const s in e)
      nt(e[s], t, n);
    const o = /* @__PURE__ */ F(e);
    for (const s of Object.getOwnPropertySymbols(o))
      Object.prototype.propertyIsEnumerable.call(o, s) && nt(e[s], t, n);
  }
  return e;
}
const Ot = [];
function On(e) {
  Ot.push(e);
}
function wn() {
  Ot.pop();
}
let so = !1;
function w(e, ...t) {
  if (so) return;
  so = !0, Te();
  const n = Ot.length ? Ot[Ot.length - 1].component : null, o = n && n.appContext.config.warnHandler, s = il();
  if (o)
    It(
      o,
      n,
      11,
      [
        // eslint-disable-next-line no-restricted-syntax
        e + t.map((r) => {
          var i, l;
          return (l = (i = r.toString) == null ? void 0 : i.call(r)) != null ? l : JSON.stringify(r);
        }).join(""),
        n && n.proxy,
        s.map(
          ({ vnode: r }) => `at <${gn(n, r.type)}>`
        ).join(`
`),
        s
      ]
    );
  else {
    const r = [`[Vue warn]: ${e}`, ...t];
    s.length && r.push(`
`, ...ll(s)), console.warn(...r);
  }
  Pe(), so = !1;
}
function il() {
  let e = Ot[Ot.length - 1];
  if (!e)
    return [];
  const t = [];
  for (; e; ) {
    const n = t[0];
    n && n.vnode === e ? n.recurseCount++ : t.push({
      vnode: e,
      recurseCount: 0
    });
    const o = e.component && e.component.parent;
    e = o && o.vnode;
  }
  return t;
}
function ll(e) {
  const t = [];
  return e.forEach((n, o) => {
    t.push(...o === 0 ? [] : [`
`], ...cl(n));
  }), t;
}
function cl({ vnode: e, recurseCount: t }) {
  const n = t > 0 ? `... (${t} recursive calls)` : "", o = e.component ? e.component.parent == null : !1, s = ` at <${gn(
    e.component,
    e.type,
    o
  )}`, r = ">" + n;
  return e.props ? [s, ...ul(e.props), r] : [s + r];
}
function ul(e) {
  const t = [], n = Object.keys(e);
  return n.slice(0, 3).forEach((o) => {
    t.push(...Er(o, e[o]));
  }), n.length > 3 && t.push(" ..."), t;
}
function Er(e, t, n) {
  return Q(t) ? (t = JSON.stringify(t), n ? t : [`${e}=${t}`]) : typeof t == "number" || typeof t == "boolean" || t == null ? n ? t : [`${e}=${t}`] : /* @__PURE__ */ se(t) ? (t = Er(e, /* @__PURE__ */ F(t.value), !0), n ? t : [`${e}=Ref<`, t, ">"]) : $(t) ? [`${e}=fn${t.name ? `<${t.name}>` : ""}`] : (t = /* @__PURE__ */ F(t), n ? t : [`${e}=`, t]);
}
const Bo = {
  sp: "serverPrefetch hook",
  bc: "beforeCreate hook",
  c: "created hook",
  bm: "beforeMount hook",
  m: "mounted hook",
  bu: "beforeUpdate hook",
  u: "updated",
  bum: "beforeUnmount hook",
  um: "unmounted hook",
  a: "activated hook",
  da: "deactivated hook",
  ec: "errorCaptured hook",
  rtc: "renderTracked hook",
  rtg: "renderTriggered hook",
  0: "setup function",
  1: "render function",
  2: "watcher getter",
  3: "watcher callback",
  4: "watcher cleanup function",
  5: "native event handler",
  6: "component event handler",
  7: "vnode hook",
  8: "directive hook",
  9: "transition hook",
  10: "app errorHandler",
  11: "app warnHandler",
  12: "ref function",
  13: "async component loader",
  14: "scheduler flush",
  15: "component update",
  16: "app unmount cleanup function"
};
function It(e, t, n, o) {
  try {
    return o ? e(...o) : e();
  } catch (s) {
    dn(s, t, n);
  }
}
function He(e, t, n, o) {
  if ($(e)) {
    const s = It(e, t, n, o);
    return s && $o(s) && s.catch((r) => {
      dn(r, t, n, void 0, !0);
    }), s;
  }
  if (A(e)) {
    const s = [];
    for (let r = 0; r < e.length; r++)
      s.push(He(e[r], t, n, o));
    return s;
  } else process.env.NODE_ENV !== "production" && w(
    `Invalid value type passed to callWithAsyncErrorHandling(): ${typeof e}`
  );
}
function dn(e, t, n, o = !0, s = !1) {
  const r = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: l } = t && t.appContext.config || Z;
  if (t) {
    let u = t.parent;
    const p = t.proxy, f = process.env.NODE_ENV !== "production" ? Bo[n] : `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; u; ) {
      const d = u.ec;
      if (d && !u.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!s || u.scope.active)) {
        for (let g = 0; g < d.length; g++)
          if (d[g](e, p, f) === !1)
            return;
      }
      u = u.parent;
    }
    if (i) {
      Te(), It(i, null, 10, [
        e,
        p,
        f
      ]), Pe();
      return;
    }
  }
  al(e, n, r, o, l);
}
function al(e, t, n, o = !0, s = !1) {
  if (process.env.NODE_ENV !== "production") {
    const r = Bo[t];
    if (n && On(n), w(`Unhandled error${r ? ` during execution of ${r}` : ""}`), n && wn(), o)
      throw e;
    console.error(e);
  } else {
    if (s)
      throw e;
    console.error(e);
  }
}
const _e = [];
let Ie = -1;
const We = [];
let ft = null, Pt = 0;
const br = /* @__PURE__ */ Promise.resolve();
let Mn = null;
const fl = 100;
function dl(e) {
  const t = Mn || br;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function pl(e) {
  let t = Ie + 1, n = _e.length;
  for (; t < n; ) {
    const o = t + n >>> 1, s = _e[o], r = sn(s);
    r < e || r === e && s.flags & 2 ? t = o + 1 : n = o;
  }
  return t;
}
function on(e) {
  if (!(e.flags & 1)) {
    const t = sn(e), n = _e[_e.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= sn(n) ? _e.push(e) : _e.splice(pl(t), 0, e), e.flags |= 1, yr();
  }
}
function yr() {
  Mn || (Mn = br.then(wr));
}
function bo(e) {
  if (!A(e))
    ft && e.id === -1 ? ft.splice(Pt + 1, 0, e) : e.flags & 1 || (We.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      We.push(e[t]);
  yr();
}
function Nr(e, t, n, o = Ie + 1) {
  for (process.env.NODE_ENV !== "production" && (n = n || /* @__PURE__ */ new Map()); o < _e.length; o++) {
    const s = _e[o];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid || t !== void 0 && !(s.id >= t) || process.env.NODE_ENV !== "production" && Ko(n, s))
        continue;
      _e.splice(o, 1), o = e ? o - 1 : Ie, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function Or(e, t, n = 0) {
  if (We.length) {
    let o = We, s = 0;
    if (t) {
      o = [];
      for (let i = 0; i < We.length; i++) {
        const l = We[i];
        (l.i !== void 0 ? !l.i || l.i.uid < n : t.has(l)) ? We[s++] = l : o.push(l);
      }
    }
    const r = [...new Set(o)].sort((i, l) => sn(i) - sn(l));
    if (We.length = s, ft) {
      for (let i = 0; i < r.length; i++)
        ft.push(r[i]);
      return;
    }
    for (ft = r, process.env.NODE_ENV !== "production" && (e = e || /* @__PURE__ */ new Map()), Pt = 0; Pt < ft.length; Pt++) {
      const i = ft[Pt];
      process.env.NODE_ENV !== "production" && Ko(e, i) || (i.flags & 4 && (i.flags &= -2), i.flags & 8 || i(), i.flags &= -2);
    }
    ft = null, Pt = 0;
  }
}
let ro = !1;
function hl(e, t) {
  if (ro) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(We);
  e(), ro = !0;
  try {
    Nr(void 0, t), Or(void 0, n, t);
  } finally {
    ro = !1;
  }
}
const sn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function wr(e) {
  process.env.NODE_ENV !== "production" && (e = e || /* @__PURE__ */ new Map());
  const t = process.env.NODE_ENV !== "production" ? (n) => Ko(e, n) : ce;
  try {
    for (Ie = 0; Ie < _e.length; Ie++) {
      const n = _e[Ie];
      if (n && !(n.flags & 8)) {
        if (process.env.NODE_ENV !== "production" && t(n))
          continue;
        n.flags & 4 && (n.flags &= -2), It(
          n,
          n.i,
          n.i ? 15 : 14
        ), n.flags & 4 || (n.flags &= -2);
      }
    }
  } finally {
    for (; Ie < _e.length; Ie++) {
      const n = _e[Ie];
      n && (n.flags &= -2);
    }
    Ie = -1, _e.length = 0, Or(e), Mn = null, (_e.length || We.length) && wr(e);
  }
}
function Ko(e, t) {
  const n = e.get(t) || 0;
  if (n > fl) {
    const o = t.i, s = o && ci(o.type);
    return dn(
      `Maximum recursive updates exceeded${s ? ` in component <${s}>` : ""}. This means you have a reactive effect that is mutating its own dependencies and thus recursively triggering itself. Possible sources include component template, render function, updated hook or watcher source function.`,
      null,
      10
    ), !0;
  }
  return e.set(t, n + 1), !1;
}
let we = !1;
const hs = (e) => {
  try {
    return we;
  } finally {
    we = e;
  }
}, bt = /* @__PURE__ */ new Map();
process.env.NODE_ENV !== "production" && (fn().__VUE_HMR_RUNTIME__ = {
  createRecord: io(Dr),
  rerender: io(vl),
  reload: io(_l)
});
const xt = /* @__PURE__ */ new Map();
function ml(e) {
  const t = e.type.__hmrId;
  let n = xt.get(t);
  n || (Dr(t, e.type), n = xt.get(t)), n.instances.add(e);
}
function gl(e) {
  xt.get(e.type.__hmrId).instances.delete(e);
}
function Dr(e, t) {
  return xt.has(e) ? !1 : (xt.set(e, {
    initialDef: $n(t),
    instances: /* @__PURE__ */ new Set()
  }), !0);
}
function $n(e) {
  return ui(e) ? e.__vccOpts : e;
}
function vl(e, t) {
  const n = xt.get(e);
  n && (n.initialDef.render = t, [...n.instances].forEach((o) => {
    t && (o.render = t, $n(o.type).render = t), o.renderCache = [], we = !0, o.job.flags & 8 || o.update(), we = !1;
  }));
}
function _l(e, t) {
  const n = xt.get(e);
  if (!n) return;
  t = $n(t), ms(n.initialDef, t);
  const o = [...n.instances];
  for (let s = 0; s < o.length; s++) {
    const r = o[s], i = $n(r.type);
    let l = bt.get(i);
    if (l || (i !== n.initialDef && ms(i, t), bt.set(i, l = /* @__PURE__ */ new Set())), l.add(r), r.appContext.propsCache.delete(r.type), r.appContext.emitsCache.delete(r.type), r.appContext.optionsCache.delete(r.type), r.ceReload)
      l.add(r), r.ceReload(t.styles), l.delete(r);
    else if (r.parent) {
      const u = () => {
        if (!r.scope.active) return;
        const p = r.asyncDep && !r.asyncResolved ? r : Jo(r.parent);
        if (p) {
          p.asyncDep.catch(ce).then(() => {
            r.scope.active && (p.asyncResolved || !p.scope.active) && on(u);
          });
          return;
        }
        l = bt.get(i), l || bt.set(i, l = /* @__PURE__ */ new Set()), l.add(r), we = !0;
        try {
          r.parent.update();
        } finally {
          we = !1, l.delete(r), bo(() => bt.clear());
        }
      };
      on(u);
    } else r.appContext.reload ? r.appContext.reload() : typeof window < "u" ? window.location.reload() : console.warn(
      "[HMR] Root or manually mounted instance modified. Full reload required."
    );
    r.root.ce && r !== r.root && r.root.ce._removeChildStyle(i);
  }
  bo(() => {
    bt.clear();
  });
}
function ms(e, t) {
  te(e, t);
  for (const n in e)
    n !== "__file" && !(n in t) && delete e[n];
}
function io(e) {
  return (t, n) => {
    try {
      return e(t, n);
    } catch (o) {
      console.error(o), console.warn(
        "[HMR] Something went wrong during Vue component hot-reload. Full reload required."
      );
    }
  };
}
let je, Kt = [], yo = !1;
function pn(e, ...t) {
  je ? je.emit(e, ...t) : yo || Kt.push({ event: e, args: t });
}
function Wo(e, t) {
  var n, o;
  je = e, je ? (je.enabled = !0, Kt.forEach(({ event: s, args: r }) => je.emit(s, ...r)), Kt = []) : /* handle late devtools injection - only do this if we are in an actual */ /* browser environment to avoid the timer handle stalling test runner exit */ /* (#4815) */ typeof window < "u" && // some envs mock window but not fully
  window.HTMLElement && // also exclude jsdom
  // eslint-disable-next-line no-restricted-syntax
  !((o = (n = window.navigator) == null ? void 0 : n.userAgent) != null && o.includes("jsdom")) ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((r) => {
    Wo(r, t);
  }), setTimeout(() => {
    je || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, yo = !0, Kt = []);
  }, 3e3)) : (yo = !0, Kt = []);
}
function El(e, t) {
  pn("app:init", e, t, {
    Fragment: ae,
    Text: hn,
    Comment: Ne,
    Static: en
  });
}
function bl(e) {
  pn("app:unmount", e);
}
const yl = /* @__PURE__ */ Go(
  "component:added"
  /* COMPONENT_ADDED */
), xr = /* @__PURE__ */ Go(
  "component:updated"
  /* COMPONENT_UPDATED */
), Nl = /* @__PURE__ */ Go(
  "component:removed"
  /* COMPONENT_REMOVED */
), Ol = (e) => {
  je && typeof je.cleanupBuffer == "function" && // remove the component if it wasn't buffered
  !je.cleanupBuffer(e) && Nl(e);
};
// @__NO_SIDE_EFFECTS__
function Go(e) {
  return (t) => {
    pn(
      e,
      t.appContext.app,
      t.uid,
      t.parent ? t.parent.uid : void 0,
      t
    );
  };
}
const wl = /* @__PURE__ */ Vr(
  "perf:start"
  /* PERFORMANCE_START */
), Dl = /* @__PURE__ */ Vr(
  "perf:end"
  /* PERFORMANCE_END */
);
function Vr(e) {
  return (t, n, o) => {
    pn(e, t.appContext.app, t.uid, t, n, o);
  };
}
function xl(e, t, n) {
  pn(
    "component:emit",
    e.appContext.app,
    e,
    t,
    n
  );
}
let De = null, Sr = null;
function In(e) {
  const t = De;
  return De = e, Sr = e && e.type.__scopeId || null, t;
}
function Vl(e, t = De, n) {
  if (!t || e._n)
    return e;
  const o = (...s) => {
    o._d && Ts(-1);
    const r = In(t), i = Dt.length;
    let l;
    try {
      l = e(...s);
    } finally {
      for (let u = Dt.length; u > i; u--) Qr();
      In(r), o._d && Ts(1);
    }
    return process.env.NODE_ENV !== "production" && xr(t), l;
  };
  return o._n = !0, o._c = !0, o._d = !0, o;
}
function Cr(e) {
  pi(e) && w("Do not use built-in directive ids as custom directive id: " + e);
}
function gt(e, t, n, o) {
  let s = e;
  if (o === "beforeMount")
    e._mount = e;
  else if (o === "beforeUpdate") {
    const l = t && t._mount;
    l && (l._latest = e, e._mount = l);
  } else if (o === "mounted") {
    const l = e._latest;
    e._mount = e._latest = void 0, l && (s = l, l._mount = void 0);
  }
  const r = s.dirs, i = t && t.dirs;
  for (let l = 0; l < r.length; l++) {
    let u = r[l];
    i ? u.oldValue = i[l].value : o === "mounted" && u.oldValue !== void 0 && (u = te({}, u, { oldValue: void 0 }));
    let p = u.dir[o];
    p && (Te(), He(p, n, 8, [
      e.el,
      u,
      s,
      t
    ]), Pe());
  }
}
function Sl(e, t) {
  if (process.env.NODE_ENV !== "production" && (!ue || ue.isMounted) && w("provide() can only be used inside setup()."), ue) {
    let n = ue.provides;
    const o = ue.parent && ue.parent.provides;
    o === n && (n = ue.provides = Object.create(o)), n[e] = t;
  }
}
function Dn(e, t, n = !1) {
  const o = ri();
  if (o || At) {
    let s = At ? At._context.provides : o ? o.parent == null || o.ce ? o.vnode.appContext && o.vnode.appContext.provides : o.parent.provides : void 0;
    if (s && e in s)
      return s[e];
    if (arguments.length > 1)
      return n && $(t) ? t.call(o && o.proxy) : t;
    process.env.NODE_ENV !== "production" && w(`injection "${String(e)}" not found.`);
  } else process.env.NODE_ENV !== "production" && w("inject() can only be used inside setup() or functional components.");
}
const Cl = /* @__PURE__ */ Symbol.for("v-scx"), Tl = () => {
  {
    const e = Dn(Cl);
    return e || process.env.NODE_ENV !== "production" && w(
      "Server rendering context not provided. Make sure to only call useSSRContext() conditionally in the server build."
    ), e;
  }
};
function lo(e, t, n) {
  return process.env.NODE_ENV !== "production" && !$(t) && w(
    "`watch(fn, options?)` signature has been moved to a separate API. Use `watchEffect(fn, options?)` instead. `watch` now only supports `watch(source, cb, options?) signature."
  ), Tr(e, t, n);
}
function Tr(e, t, n = Z) {
  const { immediate: o, deep: s, flush: r, once: i } = n;
  process.env.NODE_ENV !== "production" && !t && (o !== void 0 && w(
    'watch() "immediate" option is only respected when using the watch(source, callback, options?) signature.'
  ), s !== void 0 && w(
    'watch() "deep" option is only respected when using the watch(source, callback, options?) signature.'
  ), i !== void 0 && w(
    'watch() "once" option is only respected when using the watch(source, callback, options?) signature.'
  ));
  const l = te({}, n);
  process.env.NODE_ENV !== "production" && (l.onWarn = w);
  const u = t && o || !t && r !== "post";
  let p;
  if (un) {
    if (r === "sync") {
      const x = Tl();
      p = x.__watcherHandles || (x.__watcherHandles = []);
    } else if (!u) {
      const x = () => {
      };
      return x.stop = ce, x.resume = ce, x.pause = ce, x;
    }
  }
  let f = ue, d;
  if (f && er() !== f.scope)
    if (f.scope.active) {
      const x = f.scope.run(() => new Qs());
      x.run(
        () => Ai(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              f = null, d && (d.i = null);
            })
          )
        )
      ), l.onStop = () => x.stop();
    } else
      f = null;
  l.call = (x, S, ee) => He(x, f, S, ee);
  let g = !1;
  r === "post" ? l.scheduler = (x) => {
    x.i = f, ve(x, f && f.suspense);
  } : r !== "sync" && (g = !0, l.scheduler = (x, S) => {
    S ? x() : on(x);
  }), l.augmentJob = (x) => {
    d = x, t && (x.flags |= 4), g && (x.flags |= 2, f && (x.id = f.uid, x.i = f));
  };
  const C = rl(e, t, l);
  return un && (p ? p.push(C) : u && C()), C;
}
function Pl(e, t, n) {
  const o = this.proxy, s = Q(e) ? e.includes(".") ? Pr(o, e) : () => o[e] : e.bind(o, o);
  let r;
  $(t) ? r = t : (r = t.handler, n = t);
  const i = mn(this), l = Tr(s, r.bind(o), n);
  return i(), l;
}
function Pr(e, t) {
  const n = t.split(".");
  return () => {
    let o = e;
    for (let s = 0; s < n.length && o; s++)
      o = o[n[s]];
    return o;
  };
}
const Al = /* @__PURE__ */ Symbol("_vte"), Yn = (e) => e.__isTeleport, co = /* @__PURE__ */ Symbol("_leaveCb");
function Ml(e) {
  let t = e[0];
  if (e.length > 1) {
    let n = !1;
    for (const o of e)
      if (o.type !== Ne) {
        if (process.env.NODE_ENV !== "production" && n) {
          w(
            "<transition> can only be used on a single element or component. Use <transition-group> for lists."
          );
          break;
        }
        if (t = o, n = !0, process.env.NODE_ENV === "production") break;
      }
  }
  return t;
}
function Ar(e) {
  if (!Jn(e))
    return Yn(e.type) && e.children ? Ml(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && $(n.default))
      return n.default();
  }
}
function Jt(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    Jt(
      Yn(n.type) && Ar(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const o = n.isHydrating ? n.pendingBranch : n.activeBranch;
      o && Jt(o, t.clone(o));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === ae && A(e.children)) {
    const n = Rt(e.children, !1);
    n && Jt(n, t);
  }
}
function No(e) {
  if (e.component)
    return No(e.component.subTree);
  if (e.type === ae) {
    const t = A(e.children) && Rt(e.children, !1);
    return t ? No(t) : void 0;
  }
  if (e.type !== Ne)
    return e;
}
// @__NO_SIDE_EFFECTS__
function $l(e, t) {
  return $(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    te({ name: e.name }, t, { setup: e })
  ) : e;
}
function Mr(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const gs = /* @__PURE__ */ new WeakSet();
function vs(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const Rn = /* @__PURE__ */ new WeakMap();
function Xt(e, t, n, o, s = !1) {
  if (A(e)) {
    e.forEach(
      (S, ee) => Xt(
        S,
        t && (A(t) ? t[ee] : t),
        n,
        o,
        s
      )
    );
    return;
  }
  if (Zt(o) && !s) {
    o.shapeFlag & 512 && o.type.__asyncResolved && o.component.subTree.component && Xt(e, t, n, o.component.subTree);
    return;
  }
  const r = o.shapeFlag & 4 ? Xo(o.component) : o.el, i = s ? null : r, { i: l, r: u } = e;
  if (process.env.NODE_ENV !== "production" && !l) {
    w(
      "Missing ref owner context. ref cannot be used on hoisted vnodes. A vnode with ref must be created inside the render function."
    );
    return;
  }
  const p = t && t.r, f = l.refs === Z ? l.refs = {} : l.refs, d = l.setupState, g = /* @__PURE__ */ F(d), C = d === Z ? qs : (S) => process.env.NODE_ENV !== "production" && (U(g, S) && !/* @__PURE__ */ se(g[S]) && w(
    `Template ref "${S}" used on a non-ref value. It will not work in the production build.`
  ), gs.has(g[S])) || vs(f, S) ? !1 : U(g, S), x = (S, ee) => !(process.env.NODE_ENV !== "production" && gs.has(S) || ee && vs(f, ee));
  if (p != null && p !== u) {
    if (_s(t), Q(p))
      f[p] = null, C(p) && (d[p] = null);
    else if (/* @__PURE__ */ se(p)) {
      const S = t;
      x(p, S.k) && (p.value = null), S.k && (f[S.k] = null);
    }
  }
  if ($(u))
    It(u, l, 12, [i, f]);
  else {
    const S = Q(u), ee = /* @__PURE__ */ se(u);
    if (S || ee) {
      const G = () => {
        if (e.f) {
          const K = S ? C(u) ? d[u] : f[u] : x(u) || !e.k ? u.value : f[e.k];
          if (s)
            A(K) && Mo(K, r);
          else if (A(K))
            K.includes(r) || K.push(r);
          else if (S)
            f[u] = [r], C(u) && (d[u] = f[u]);
          else {
            const L = [r];
            x(u, e.k) && (u.value = L), e.k && (f[e.k] = L);
          }
        } else S ? (f[u] = i, C(u) && (d[u] = i)) : ee ? (x(u, e.k) && (u.value = i), e.k && (f[e.k] = i)) : process.env.NODE_ENV !== "production" && w("Invalid template ref type:", u, `(${typeof u})`);
      };
      if (i) {
        const K = () => {
          G(), Rn.delete(e);
        };
        K.id = -1, Rn.set(e, K), ve(K, n);
      } else
        _s(e), G();
    } else process.env.NODE_ENV !== "production" && w("Invalid template ref type:", u, `(${typeof u})`);
  }
}
function _s(e) {
  const t = Rn.get(e);
  t && (t.flags |= 8, Rn.delete(e));
}
fn().requestIdleCallback;
fn().cancelIdleCallback;
const Zt = (e) => !!e.type.__asyncLoader, Jn = (e) => e.type.__isKeepAlive;
function Il(e, t) {
  $r(e, "a", t);
}
function Rl(e, t) {
  $r(e, "da", t);
}
function $r(e, t, n = ue) {
  const o = e.__wdc || (e.__wdc = () => {
    let s = n;
    for (; s; ) {
      if (s.isDeactivated)
        return;
      s = s.parent;
    }
    return e();
  });
  if (rn(t, o, n), n) {
    let s = n.parent;
    for (; s && s.parent; )
      Jn(s.parent.vnode) && jl(o, t, n, s), s = s.parent;
  }
}
function jl(e, t, n, o) {
  const s = rn(
    t,
    e,
    o,
    !0
    /* prepend */
  ), r = rn(
    "um",
    () => Mo(o[t], s),
    n
  );
  r.flags = 16;
}
function rn(e, t, n = ue, o = !1) {
  if (n) {
    const s = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...i) => {
      Te();
      const l = mn(n), u = He(t, n, e, i);
      return l(), Pe(), u;
    });
    return o ? s.unshift(r) : s.push(r), r;
  } else if (process.env.NODE_ENV !== "production") {
    const s = _t(Bo[e].replace(/ hook$/, ""));
    w(
      `${s} is called when there is no active component instance to be associated with. Lifecycle injection APIs can only be used during execution of setup(). If you are using async setup(), make sure to register lifecycle hooks before the first await statement.`
    );
  }
}
const ct = (e) => (t, n = ue) => {
  (!un || e === "sp") && rn(e, (...o) => t(...o), n);
}, Fl = ct("bm"), Ir = ct("m"), Ll = ct(
  "bu"
), Hl = ct("u"), Rr = ct(
  "bum"
), kl = ct("um"), Ul = ct(
  "sp"
), Bl = ct("rtg"), Kl = ct("rtc");
function Wl(e, t = ue) {
  rn("ec", e, t);
}
const Gl = /* @__PURE__ */ Symbol.for("v-ndc");
function uo(e, t, n, o) {
  let s;
  const r = n, i = A(e);
  if (i || Q(e)) {
    const l = i && /* @__PURE__ */ Ye(e);
    let u = !1, p = !1;
    l && (u = !/* @__PURE__ */ pe(e), p = /* @__PURE__ */ Ve(e), e = Gn(e)), s = new Array(e.length);
    for (let f = 0, d = e.length; f < d; f++)
      s[f] = t(
        u ? p ? ht(Se(e[f])) : Se(e[f]) : e[f],
        f,
        void 0,
        r
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      process.env.NODE_ENV !== "production" && w(
        `The v-for range expects a positive integer value but got ${e}.`
      ), s = [];
    else {
      s = new Array(e);
      for (let l = 0; l < e; l++)
        s[l] = t(l + 1, l, void 0, r);
    }
  else if (z(e))
    if (e[Symbol.iterator])
      s = Array.from(
        e,
        (l, u) => t(l, u, void 0, r)
      );
    else {
      const l = Object.keys(e);
      s = new Array(l.length);
      for (let u = 0, p = l.length; u < p; u++) {
        const f = l[u];
        s[u] = t(e[f], f, u, r);
      }
    }
  else
    s = [];
  return s;
}
const Oo = (e) => e ? ii(e) ? Xo(e) : Oo(e.parent) : null, ql = (e) => {
  let t = !1;
  for (; ; ) {
    if (e.patchFlag > 0 && e.patchFlag & 2048) {
      const s = Rt(e.children);
      if (!s)
        return;
      e = s, t = !0;
      continue;
    }
    const n = e.component;
    if (n && n.subTree) {
      e = n.subTree;
      continue;
    }
    const o = e.suspense;
    if (o && o.activeBranch) {
      e = o.activeBranch;
      continue;
    }
    return t ? e.el : void 0;
  }
}, zl = (e) => {
  const t = e.subTree && ql(e.subTree);
  return t === void 0 ? e.vnode.el : t;
}, wt = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ te(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => process.env.NODE_ENV !== "production" ? zl(e) : e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => process.env.NODE_ENV !== "production" ? /* @__PURE__ */ ze(e.props) : e.props,
    $attrs: (e) => process.env.NODE_ENV !== "production" ? /* @__PURE__ */ ze(e.attrs) : e.attrs,
    $slots: (e) => process.env.NODE_ENV !== "production" ? /* @__PURE__ */ ze(e.slots) : e.slots,
    $refs: (e) => process.env.NODE_ENV !== "production" ? /* @__PURE__ */ ze(e.refs) : e.refs,
    $parent: (e) => Oo(e.parent),
    $root: (e) => Oo(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Lr(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      on(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = dl.bind(e.proxy)),
    $watch: (e) => Pl.bind(e)
  })
), qo = (e) => e === "_" || e === "$", ao = (e, t) => e !== Z && !e.__isScriptSetup && U(e, t), jr = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: o, data: s, props: r, accessCache: i, type: l, appContext: u } = e;
    if (process.env.NODE_ENV !== "production" && t === "__isVue")
      return !0;
    if (t[0] !== "$") {
      const g = i[t];
      if (g !== void 0)
        switch (g) {
          case 1:
            return o[t];
          case 2:
            return s[t];
          case 4:
            return n[t];
          case 3:
            return r[t];
        }
      else {
        if (ao(o, t))
          return i[t] = 1, o[t];
        if (s !== Z && U(s, t))
          return i[t] = 2, s[t];
        if (U(r, t))
          return i[t] = 3, r[t];
        if (n !== Z && U(n, t))
          return i[t] = 4, n[t];
        wo && (i[t] = 0);
      }
    }
    const p = wt[t];
    let f, d;
    if (p)
      return t === "$attrs" ? (le(e.attrs, "get", ""), process.env.NODE_ENV !== "production" && Fn()) : process.env.NODE_ENV !== "production" && t === "$slots" && le(e, "get", t), p(e);
    if (
      // css module (injected by vue-loader)
      (f = l.__cssModules) && (f = f[t])
    )
      return f;
    if (n !== Z && U(n, t))
      return i[t] = 4, n[t];
    if (
      // global properties
      d = u.config.globalProperties, U(d, t)
    )
      return d[t];
    process.env.NODE_ENV !== "production" && De && (!Q(t) || // #1091 avoid internal isRef/isVNode checks on component instance leading
    // to infinite warning loop
    t.indexOf("__v") !== 0) && (s !== Z && qo(t[0]) && U(s, t) ? w(
      `Property ${JSON.stringify(
        t
      )} must be accessed via $data because it starts with a reserved character ("$" or "_") and is not proxied on the render context.`
    ) : e === De && w(
      `Property ${JSON.stringify(t)} was accessed during render but is not defined on instance.`
    ));
  },
  set({ _: e }, t, n) {
    const { data: o, setupState: s, ctx: r } = e;
    return ao(s, t) ? (s[t] = n, !0) : process.env.NODE_ENV !== "production" && s.__isScriptSetup && U(s, t) ? (w(`Cannot mutate <script setup> binding "${t}" from Options API.`), !1) : o !== Z && U(o, t) ? (o[t] = n, !0) : U(e.props, t) ? (process.env.NODE_ENV !== "production" && w(`Attempting to mutate prop "${t}". Props are readonly.`), !1) : t[0] === "$" && t.slice(1) in e ? (process.env.NODE_ENV !== "production" && w(
      `Attempting to mutate public property "${t}". Properties starting with $ are reserved and readonly.`
    ), !1) : (process.env.NODE_ENV !== "production" && t in e.appContext.config.globalProperties ? Object.defineProperty(r, t, {
      enumerable: !0,
      configurable: !0,
      value: n
    }) : r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: o, appContext: s, props: r, type: i }
  }, l) {
    let u;
    return !!(n[l] || e !== Z && l[0] !== "$" && U(e, l) || ao(t, l) || U(r, l) || U(o, l) || U(wt, l) || U(s.config.globalProperties, l) || (u = i.__cssModules) && u[l]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : U(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
process.env.NODE_ENV !== "production" && (jr.ownKeys = (e) => (w(
  "Avoid app logic that relies on enumerating keys on a component instance. The keys will be empty in production mode to avoid performance overhead."
), Reflect.ownKeys(e)));
function Yl(e) {
  const t = {};
  return Object.defineProperty(t, "_", {
    configurable: !0,
    enumerable: !1,
    get: () => e
  }), Object.keys(wt).forEach((n) => {
    Object.defineProperty(t, n, {
      configurable: !0,
      enumerable: !1,
      get: () => wt[n](e),
      // intercepted by the proxy so no need for implementation,
      // but needed to prevent set errors
      set: ce
    });
  }), t;
}
function Jl(e) {
  const {
    ctx: t,
    propsOptions: [n]
  } = e;
  n && Object.keys(n).forEach((o) => {
    Object.defineProperty(t, o, {
      enumerable: !0,
      configurable: !0,
      get: () => e.props[o],
      set: ce
    });
  });
}
function Xl(e) {
  const { ctx: t, setupState: n } = e;
  Object.keys(/* @__PURE__ */ F(n)).forEach((o) => {
    if (!n.__isScriptSetup) {
      if (qo(o[0])) {
        w(
          `setup() return property ${JSON.stringify(
            o
          )} should not start with "$" or "_" which are reserved prefixes for Vue internals.`
        );
        return;
      }
      Object.defineProperty(t, o, {
        enumerable: !0,
        configurable: !0,
        get: () => n[o],
        set: ce
      });
    }
  });
}
function Es(e) {
  return A(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function Zl() {
  const e = /* @__PURE__ */ Object.create(null);
  return (t, n) => {
    e[n] ? w(`${t} property "${n}" is already defined in ${e[n]}.`) : e[n] = t;
  };
}
let wo = !0;
function Ql(e) {
  const t = Lr(e), n = e.proxy, o = e.ctx;
  wo = !1, t.beforeCreate && bs(t.beforeCreate, e, "bc");
  const {
    // state
    data: s,
    computed: r,
    methods: i,
    watch: l,
    provide: u,
    inject: p,
    // lifecycle
    created: f,
    beforeMount: d,
    mounted: g,
    beforeUpdate: C,
    updated: x,
    activated: S,
    deactivated: ee,
    beforeDestroy: G,
    beforeUnmount: K,
    destroyed: L,
    unmounted: Ee,
    render: H,
    renderTracked: fe,
    renderTriggered: j,
    errorCaptured: R,
    serverPrefetch: m,
    // public API
    expose: M,
    inheritAttrs: ut,
    // assets
    components: Ae,
    directives: vn,
    filters: Zo
  } = t, at = process.env.NODE_ENV !== "production" ? Zl() : null;
  if (process.env.NODE_ENV !== "production") {
    const [W] = e.propsOptions;
    if (W)
      for (const B in W)
        at("Props", B);
  }
  if (p && ec(p, o, at), i)
    for (const W in i) {
      const B = i[W];
      $(B) ? (process.env.NODE_ENV !== "production" ? Object.defineProperty(o, W, {
        value: B.bind(n),
        configurable: !0,
        enumerable: !0,
        writable: !0
      }) : o[W] = B.bind(n), process.env.NODE_ENV !== "production" && at("Methods", W)) : process.env.NODE_ENV !== "production" && w(
        `Method "${W}" has type "${typeof B}" in the component definition. Did you reference the function correctly?`
      );
    }
  if (s) {
    process.env.NODE_ENV !== "production" && !$(s) && w(
      "The data option must be a function. Plain object usage is no longer supported."
    );
    const W = s.call(n, n);
    if (process.env.NODE_ENV !== "production" && $o(W) && w(
      "data() returned a Promise - note data() cannot be async; If you intend to perform data fetching before component renders, use async setup() + <Suspense>."
    ), !z(W))
      process.env.NODE_ENV !== "production" && w("data() should return an object.");
    else if (e.data = /* @__PURE__ */ Uo(W), process.env.NODE_ENV !== "production")
      for (const B in W)
        at("Data", B), qo(B[0]) || Object.defineProperty(o, B, {
          configurable: !0,
          enumerable: !0,
          get: () => W[B],
          set: ce
        });
  }
  if (wo = !0, r)
    for (const W in r) {
      const B = r[W], ke = $(B) ? B.bind(n, n) : $(B.get) ? B.get.bind(n, n) : ce;
      process.env.NODE_ENV !== "production" && ke === ce && w(`Computed property "${W}" has no getter.`);
      const Qn = !$(B) && $(B.set) ? B.set.bind(n) : process.env.NODE_ENV !== "production" ? () => {
        w(
          `Write operation failed: computed property "${W}" is readonly.`
        );
      } : ce, jt = Sn({
        get: ke,
        set: Qn
      });
      Object.defineProperty(o, W, {
        enumerable: !0,
        configurable: !0,
        get: () => jt.value,
        set: (Vt) => jt.value = Vt
      }), process.env.NODE_ENV !== "production" && at("Computed", W);
    }
  if (l)
    for (const W in l)
      Fr(l[W], o, n, W);
  if (u) {
    const W = $(u) ? u.call(n) : u;
    Reflect.ownKeys(W).forEach((B) => {
      Sl(B, W[B]);
    });
  }
  f && bs(f, e, "c");
  function be(W, B) {
    A(B) ? B.forEach((ke) => W(ke.bind(n))) : B && W(B.bind(n));
  }
  if (be(Fl, d), be(Ir, g), be(Ll, C), be(Hl, x), be(Il, S), be(Rl, ee), be(Wl, R), be(Kl, fe), be(Bl, j), be(Rr, K), be(kl, Ee), be(Ul, m), A(M))
    if (M.length) {
      const W = e.exposed || (e.exposed = {});
      M.forEach((B) => {
        Object.defineProperty(W, B, {
          get: () => n[B],
          set: (ke) => n[B] = ke,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  H && e.render === ce && (e.render = H), ut != null && (e.inheritAttrs = ut), Ae && (e.components = Ae), vn && (e.directives = vn), m && Mr(e);
}
function ec(e, t, n = ce) {
  A(e) && (e = Do(e));
  for (const o in e) {
    const s = e[o];
    let r;
    z(s) ? "default" in s ? r = Dn(
      s.from || o,
      s.default,
      !0
    ) : r = Dn(s.from || o) : r = Dn(s), /* @__PURE__ */ se(r) ? Object.defineProperty(t, o, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (i) => r.value = i
    }) : t[o] = r, process.env.NODE_ENV !== "production" && n("Inject", o);
  }
}
function bs(e, t, n) {
  He(
    A(e) ? e.map((o) => o.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Fr(e, t, n, o) {
  let s = o.includes(".") ? Pr(n, o) : () => n[o];
  if (Q(e)) {
    const r = t[e];
    $(r) ? lo(s, r) : process.env.NODE_ENV !== "production" && w(`Invalid watch handler specified by key "${e}"`, r);
  } else if ($(e))
    lo(s, e.bind(n));
  else if (z(e))
    if (A(e))
      e.forEach((r) => Fr(r, t, n, o));
    else {
      const r = $(e.handler) ? e.handler.bind(n) : t[e.handler];
      $(r) ? lo(s, r, e) : process.env.NODE_ENV !== "production" && w(`Invalid watch handler specified by key "${e.handler}"`, r);
    }
  else process.env.NODE_ENV !== "production" && w(`Invalid watch option: "${o}"`, e);
}
function Lr(e) {
  const t = e.type, { mixins: n, extends: o } = t, {
    mixins: s,
    optionsCache: r,
    config: { optionMergeStrategies: i }
  } = e.appContext, l = r.get(t);
  let u;
  return l ? u = l : !s.length && !n && !o ? u = t : (u = {}, s.length && s.forEach(
    (p) => jn(u, p, i, !0)
  ), jn(u, t, i)), z(t) && r.set(t, u), u;
}
function jn(e, t, n, o = !1) {
  const { mixins: s, extends: r } = t;
  r && jn(e, r, n, !0), s && s.forEach(
    (i) => jn(e, i, n, !0)
  );
  for (const i in t)
    if (o && i === "expose")
      process.env.NODE_ENV !== "production" && w(
        '"expose" option is ignored when declared in mixins or extends. It should only be declared in the base component itself.'
      );
    else {
      const l = tc[i] || n && n[i];
      e[i] = l ? l(e[i], t[i]) : t[i];
    }
  return e;
}
const tc = {
  data: ys,
  props: Ns,
  emits: Ns,
  // objects
  methods: Wt,
  computed: Wt,
  // lifecycle
  beforeCreate: me,
  created: me,
  beforeMount: me,
  mounted: me,
  beforeUpdate: me,
  updated: me,
  beforeDestroy: me,
  beforeUnmount: me,
  destroyed: me,
  unmounted: me,
  activated: me,
  deactivated: me,
  errorCaptured: me,
  serverPrefetch: me,
  // assets
  components: Wt,
  directives: Wt,
  // watch
  watch: oc,
  // provide / inject
  provide: ys,
  inject: nc
};
function ys(e, t) {
  return t ? e ? function() {
    return te(
      $(e) ? e.call(this, this) : e,
      $(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function nc(e, t) {
  return Wt(Do(e), Do(t));
}
function Do(e) {
  if (A(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function me(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Wt(e, t) {
  return e ? te(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ns(e, t) {
  return e ? A(e) && A(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : te(
    /* @__PURE__ */ Object.create(null),
    Es(e),
    Es(t ?? {})
  ) : t;
}
function oc(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = te(/* @__PURE__ */ Object.create(null), e);
  for (const o in t)
    n[o] = me(e[o], t[o]);
  return n;
}
function Hr() {
  return {
    app: null,
    config: {
      isNativeTag: qs,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let sc = 0;
function rc(e, t) {
  return function(o, s = null) {
    $(o) || (o = te({}, o)), s != null && !z(s) && (process.env.NODE_ENV !== "production" && w("root props passed to app.mount() must be an object."), s = null);
    const r = Hr(), i = /* @__PURE__ */ new WeakSet(), l = [];
    let u = !1;
    const p = r.app = {
      _uid: sc++,
      _component: o,
      _props: s,
      _container: null,
      _context: r,
      _instance: null,
      version: Is,
      get config() {
        return r.config;
      },
      set config(f) {
        process.env.NODE_ENV !== "production" && w(
          "app.config cannot be replaced. Modify individual options instead."
        );
      },
      use(f, ...d) {
        return i.has(f) ? process.env.NODE_ENV !== "production" && w("Plugin has already been applied to target app.") : f && $(f.install) ? (i.add(f), f.install(p, ...d)) : $(f) ? (i.add(f), f(p, ...d)) : process.env.NODE_ENV !== "production" && w(
          'A plugin must either be a function or an object with an "install" function.'
        ), p;
      },
      mixin(f) {
        return r.mixins.includes(f) ? process.env.NODE_ENV !== "production" && w(
          "Mixin has already been applied to target app" + (f.name ? `: ${f.name}` : "")
        ) : r.mixins.push(f), p;
      },
      component(f, d) {
        return process.env.NODE_ENV !== "production" && Co(f, r.config), d ? (process.env.NODE_ENV !== "production" && r.components[f] && w(`Component "${f}" has already been registered in target app.`), r.components[f] = d, p) : r.components[f];
      },
      directive(f, d) {
        return process.env.NODE_ENV !== "production" && Cr(f), d ? (process.env.NODE_ENV !== "production" && r.directives[f] && w(`Directive "${f}" has already been registered in target app.`), r.directives[f] = d, p) : r.directives[f];
      },
      mount(f, d, g) {
        if (u)
          process.env.NODE_ENV !== "production" && w(
            "App has already been mounted.\nIf you want to remount the same app, move your app creation logic into a factory function and create fresh app instances for each mount - e.g. `const createMyApp = () => createApp(App)`"
          );
        else {
          process.env.NODE_ENV !== "production" && f.__vue_app__ && w(
            "There is already an app instance mounted on the host container.\n If you want to mount another app on the same host container, you need to unmount the previous app by calling `app.unmount()` first."
          );
          const C = p._ceVNode || Je(o, s);
          return C.appContext = r, g === !0 ? g = "svg" : g === !1 && (g = void 0), process.env.NODE_ENV !== "production" && (r.reload = () => {
            const x = mt(C);
            x.el = null, e(x, f, g);
          }), e(C, f, g), u = !0, p._container = f, f.__vue_app__ = p, process.env.NODE_ENV !== "production" && (p._instance = C.component, El(p, Is)), Xo(C.component);
        }
      },
      onUnmount(f) {
        process.env.NODE_ENV !== "production" && typeof f != "function" && w(
          `Expected function as first argument to app.onUnmount(), but got ${typeof f}`
        ), l.push(f);
      },
      unmount() {
        u ? (He(
          l,
          p._instance,
          16
        ), e(null, p._container), process.env.NODE_ENV !== "production" && (p._instance = null, bl(p)), delete p._container.__vue_app__) : process.env.NODE_ENV !== "production" && w("Cannot unmount an app that is not mounted.");
      },
      provide(f, d) {
        return process.env.NODE_ENV !== "production" && f in r.provides && (U(r.provides, f) ? w(
          `App already provides property with key "${String(f)}". It will be overwritten with the new value.`
        ) : w(
          `App already provides property with key "${String(f)}" inherited from its parent element. It will be overwritten with the new value.`
        )), r.provides[f] = d, p;
      },
      runWithContext(f) {
        const d = At;
        At = p;
        try {
          return f();
        } finally {
          At = d;
        }
      }
    };
    return p;
  };
}
let At = null;
const ic = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ye(t)}Modifiers`] || e[`${pt(t)}Modifiers`];
function lc(e, t, ...n) {
  if (e.isUnmounted) return;
  const o = e.vnode.props || Z;
  if (process.env.NODE_ENV !== "production") {
    const {
      emitsOptions: f,
      propsOptions: [d]
    } = e;
    if (f)
      if (!(t in f))
        (!d || !(_t(ye(t)) in d)) && w(
          `Component emitted event "${t}" but it is neither declared in the emits option nor as an "${_t(ye(t))}" prop.`
        );
      else {
        const g = f[t];
        $(g) && (g(...n) || w(
          `Invalid event arguments: event validation failed for event "${t}".`
        ));
      }
  }
  let s = n;
  const r = t.startsWith("update:"), i = r && ic(o, t.slice(7));
  if (i && (i.trim && (s = n.map((f) => Q(f) ? f.trim() : f)), i.number && (s = s.map(vi))), process.env.NODE_ENV !== "production" && xl(e, t, s), process.env.NODE_ENV !== "production") {
    const f = t.toLowerCase();
    f !== t && o[_t(f)] && w(
      `Event "${f}" is emitted in component ${gn(
        e,
        e.type
      )} but the handler is registered for "${t}". Note that HTML attributes are case-insensitive and you cannot use v-on to listen to camelCase events when using in-DOM templates. You should probably use "${pt(
        t
      )}" instead of "${t}".`
    );
  }
  let l, u = o[l = _t(t)] || // also try camelCase event handler (#2249)
  o[l = _t(ye(t))];
  !u && r && (u = o[l = _t(pt(t))]), u && He(
    u,
    e,
    6,
    s
  );
  const p = o[l + "Once"];
  if (p) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[l])
      return;
    e.emitted[l] = !0, He(
      p,
      e,
      6,
      s
    );
  }
}
const cc = /* @__PURE__ */ new WeakMap();
function kr(e, t, n = !1) {
  const o = n ? cc : t.emitsCache, s = o.get(e);
  if (s !== void 0)
    return s;
  const r = e.emits;
  let i = {}, l = !1;
  if (!$(e)) {
    const u = (p) => {
      const f = kr(p, t, !0);
      f && (l = !0, te(i, f));
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  return !r && !l ? (z(e) && o.set(e, null), null) : (A(r) ? r.forEach((u) => i[u] = null) : te(i, r), z(e) && o.set(e, i), i);
}
function Xn(e, t) {
  return !e || !an(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), U(e, t[0].toLowerCase() + t.slice(1)) || U(e, pt(t)) || U(e, t));
}
let xo = !1;
function Fn() {
  xo = !0;
}
function Os(e) {
  const {
    type: t,
    vnode: n,
    proxy: o,
    withProxy: s,
    propsOptions: [r],
    slots: i,
    attrs: l,
    emit: u,
    render: p,
    renderCache: f,
    props: d,
    data: g,
    setupState: C,
    ctx: x,
    inheritAttrs: S
  } = e, ee = In(e);
  let G, K;
  process.env.NODE_ENV !== "production" && (xo = !1);
  try {
    if (n.shapeFlag & 4) {
      const H = s || o, fe = process.env.NODE_ENV !== "production" && C.__isScriptSetup ? new Proxy(H, {
        get(j, R, m) {
          return w(
            `Property '${String(
              R
            )}' was accessed via 'this'. Avoid using 'this' in templates.`
          ), Reflect.get(j, R, m);
        }
      }) : H;
      G = Re(
        p.call(
          fe,
          H,
          f,
          process.env.NODE_ENV !== "production" ? /* @__PURE__ */ ze(d) : d,
          C,
          g,
          x
        )
      ), K = l;
    } else {
      const H = t;
      process.env.NODE_ENV !== "production" && l === d && Fn(), G = Re(
        H.length > 1 ? H(
          process.env.NODE_ENV !== "production" ? /* @__PURE__ */ ze(d) : d,
          process.env.NODE_ENV !== "production" ? {
            get attrs() {
              return Fn(), /* @__PURE__ */ ze(l);
            },
            slots: i,
            emit: u
          } : { attrs: l, slots: i, emit: u }
        ) : H(
          process.env.NODE_ENV !== "production" ? /* @__PURE__ */ ze(d) : d,
          null
        )
      ), K = t.props ? l : uc(l);
    }
  } catch (H) {
    Dt.length = 0, dn(H, e, 1), G = Je(Ne);
  }
  let L = G, Ee;
  if (process.env.NODE_ENV !== "production" && G.patchFlag > 0 && G.patchFlag & 2048 && ([L, Ee] = Ur(G)), K && S !== !1) {
    const H = Object.keys(K), { shapeFlag: fe } = L;
    if (H.length) {
      if (fe & 7)
        r && H.some(tn) && (K = ac(
          K,
          r
        )), L = mt(L, K, !1, !0);
      else if (process.env.NODE_ENV !== "production" && !xo && L.type !== Ne) {
        const j = Object.keys(l), R = [], m = [];
        for (let M = 0, ut = j.length; M < ut; M++) {
          const Ae = j[M];
          an(Ae) ? tn(Ae) || R.push(Ae[2].toLowerCase() + Ae.slice(3)) : m.push(Ae);
        }
        m.length && w(
          `Extraneous non-props attributes (${m.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.`
        ), R.length && w(
          `Extraneous non-emits event listeners (${R.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text root nodes. If the listener is intended to be a component custom event listener only, declare it using the "emits" option.`
        );
      }
    }
  }
  if (n.dirs && (process.env.NODE_ENV !== "production" && !ws(L) && w(
    "Runtime directive used on component with non-element root node. The directives will not function as intended."
  ), L = mt(L, null, !1, !0), L.dirs = L.dirs ? L.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const H = Yn(L.type) && Ar(L) || L;
    process.env.NODE_ENV !== "production" && !ws(H) && w(
      "Component inside <Transition> renders non-element root node that cannot be animated."
    ), Jt(H, n.transition);
  }
  return process.env.NODE_ENV !== "production" && Ee ? Ee(L) : G = L, In(ee), G;
}
const Ur = (e) => {
  const t = e.children, n = e.dynamicChildren, o = Rt(t, !1);
  if (o) {
    if (process.env.NODE_ENV !== "production" && o.patchFlag > 0 && o.patchFlag & 2048)
      return Ur(o);
  } else return [e, void 0];
  const s = t.indexOf(o), r = n ? n.indexOf(o) : -1, i = (l) => {
    t[s] = l, n && (r > -1 ? n[r] = l : l.patchFlag > 0 && (e.dynamicChildren = [...n, l]));
  };
  return [Re(o), i];
};
function Rt(e, t = !0) {
  let n;
  for (let o = 0; o < e.length; o++) {
    const s = e[o];
    if (Zn(s)) {
      if (s.type !== Ne || s.children === "v-if") {
        if (n)
          return;
        if (n = s, process.env.NODE_ENV !== "production" && t && n.patchFlag > 0 && n.patchFlag & 2048)
          return Rt(n.children);
      }
    } else
      return;
  }
  return n;
}
const uc = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || an(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, ac = (e, t) => {
  const n = {};
  for (const o in e)
    (!tn(o) || !(o.slice(9) in t)) && (n[o] = e[o]);
  return n;
}, ws = (e) => e.shapeFlag & 7 || e.type === Ne;
function fc(e, t, n) {
  const { props: o, children: s, component: r } = e, { props: i, children: l, patchFlag: u } = t, p = r.emitsOptions;
  if (process.env.NODE_ENV !== "production" && (s || l) && we || t.dirs || t.transition)
    return !0;
  if (n && u >= 0) {
    if (u & 1024)
      return !0;
    if (u & 16)
      return o ? Ds(o, i, p) : !!i;
    if (u & 8) {
      const f = t.dynamicProps;
      for (let d = 0; d < f.length; d++) {
        const g = f[d];
        if (Br(i, o, g) && !Xn(p, g))
          return !0;
      }
    }
  } else
    return (s || l) && (!l || !l.$stable) ? !0 : o === i ? !1 : o ? i ? Ds(o, i, p) : !0 : !!i;
  return !1;
}
function Ds(e, t, n) {
  const o = Object.keys(t);
  if (o.length !== Object.keys(e).length)
    return !0;
  for (let s = 0; s < o.length; s++) {
    const r = o[s];
    if (!U(e, r) || Br(t, e, r) && !Xn(n, r))
      return !0;
  }
  return !1;
}
function Br(e, t, n) {
  const o = e[n], s = t[n];
  return n === "style" && z(o) && z(s) ? !Wn(o, s) : o !== s;
}
function dc({ vnode: e, parent: t, suspense: n }, o) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.suspense.vnode.el = s.el = o, e = s), s === e)
      (e = t.vnode).el = o, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = o);
}
const Kr = {}, Wr = () => Object.create(Kr), Gr = (e) => Object.getPrototypeOf(e) === Kr;
function pc(e, t, n, o = !1) {
  const s = {}, r = Wr();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), qr(e, t, s, r);
  for (const i in e.propsOptions[0])
    i in s || (s[i] = void 0);
  process.env.NODE_ENV !== "production" && Yr(t || {}, s, e), n ? e.props = o ? s : /* @__PURE__ */ Ji(s) : e.type.props ? e.props = s : e.props = r, e.attrs = r;
}
function hc(e) {
  for (; e; ) {
    if (e.type.__hmrId) return !0;
    e = e.parent;
  }
}
function mc(e, t, n, o) {
  const {
    props: s,
    attrs: r,
    vnode: { patchFlag: i }
  } = e, l = /* @__PURE__ */ F(s), [u] = e.propsOptions;
  let p = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    !(process.env.NODE_ENV !== "production" && hc(e)) && (o || i > 0) && !(i & 16)
  ) {
    if (i & 8) {
      const f = e.vnode.dynamicProps;
      for (let d = 0; d < f.length; d++) {
        let g = f[d];
        if (Xn(e.emitsOptions, g))
          continue;
        const C = t[g];
        if (u)
          if (U(r, g))
            C !== r[g] && (r[g] = C, p = !0);
          else {
            const x = ye(g);
            s[x] = Vo(
              u,
              l,
              x,
              C,
              e,
              !1
            );
          }
        else
          C !== r[g] && (r[g] = C, p = !0);
      }
    }
  } else {
    qr(e, t, s, r) && (p = !0);
    let f;
    for (const d in l)
      (!t || // for camelCase
      !U(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = pt(d)) === d || !U(t, f))) && (u ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[f] !== void 0) && (s[d] = Vo(
        u,
        l,
        d,
        void 0,
        e,
        !0
      )) : delete s[d]);
    if (r !== l)
      for (const d in r)
        (!t || !U(t, d)) && (delete r[d], p = !0);
  }
  p && qe(e.attrs, "set", ""), process.env.NODE_ENV !== "production" && Yr(t || {}, s, e);
}
function qr(e, t, n, o) {
  const [s, r] = e.propsOptions;
  let i = !1, l;
  if (t)
    for (let u in t) {
      if (qt(u))
        continue;
      const p = t[u];
      let f;
      s && U(s, f = ye(u)) ? !r || !r.includes(f) ? n[f] = p : (l || (l = {}))[f] = p : Xn(e.emitsOptions, u) || (!(u in o) || p !== o[u]) && (o[u] = p, i = !0);
    }
  if (r) {
    const u = /* @__PURE__ */ F(n), p = l || Z;
    for (let f = 0; f < r.length; f++) {
      const d = r[f];
      n[d] = Vo(
        s,
        u,
        d,
        p[d],
        e,
        !U(p, d)
      );
    }
  }
  return i;
}
function Vo(e, t, n, o, s, r) {
  const i = e[n];
  if (i != null) {
    const l = U(i, "default");
    if (l && o === void 0) {
      const u = i.default;
      if (i.type !== Function && !i.skipFactory && $(u)) {
        const { propsDefaults: p } = s;
        if (n in p)
          o = p[n];
        else {
          const f = mn(s);
          o = p[n] = u.call(
            null,
            t
          ), f();
        }
      } else
        o = u;
      s.ce && s.ce._setProp(n, o);
    }
    i[
      0
      /* shouldCast */
    ] && (r && !l ? o = !1 : i[
      1
      /* shouldCastTrue */
    ] && (o === "" || o === pt(n)) && (o = !0));
  }
  return o;
}
const gc = /* @__PURE__ */ new WeakMap();
function zr(e, t, n = !1) {
  const o = n ? gc : t.propsCache, s = o.get(e);
  if (s)
    return s;
  const r = e.props, i = {}, l = [];
  let u = !1;
  if (!$(e)) {
    const f = (d) => {
      u = !0;
      const [g, C] = zr(d, t, !0);
      te(i, g), C && l.push(...C);
    };
    !n && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!r && !u)
    return z(e) && o.set(e, yt), yt;
  if (A(r))
    for (let f = 0; f < r.length; f++) {
      process.env.NODE_ENV !== "production" && !Q(r[f]) && w("props must be strings when using array syntax.", r[f]);
      const d = ye(r[f]);
      xs(d) && (i[d] = Z);
    }
  else if (r) {
    process.env.NODE_ENV !== "production" && !z(r) && w("invalid props options", r);
    for (const f in r) {
      const d = ye(f);
      if (xs(d)) {
        const g = r[f], C = i[d] = A(g) || $(g) ? { type: g } : te({}, g), x = C.type;
        let S = !1, ee = !0;
        if (A(x))
          for (let G = 0; G < x.length; ++G) {
            const K = x[G], L = $(K) && K.name;
            if (L === "Boolean") {
              S = !0;
              break;
            } else L === "String" && (ee = !1);
          }
        else
          S = $(x) && x.name === "Boolean";
        C[
          0
          /* shouldCast */
        ] = S, C[
          1
          /* shouldCastTrue */
        ] = ee, (S || U(C, "default")) && l.push(d);
      }
    }
  }
  const p = [i, l];
  return z(e) && o.set(e, p), p;
}
function xs(e) {
  return e[0] !== "$" && !qt(e) ? !0 : (process.env.NODE_ENV !== "production" && w(`Invalid prop name: "${e}" is a reserved property.`), !1);
}
function vc(e) {
  return e === null ? "null" : typeof e == "function" ? e.name || "" : typeof e == "object" && e.constructor && e.constructor.name || "";
}
function Yr(e, t, n) {
  const o = /* @__PURE__ */ F(t), s = n.propsOptions[0], r = Object.keys(e).map((i) => ye(i));
  for (const i in s) {
    let l = s[i];
    l != null && _c(
      i,
      o[i],
      l,
      process.env.NODE_ENV !== "production" ? /* @__PURE__ */ ze(o) : o,
      !r.includes(i)
    );
  }
}
function _c(e, t, n, o, s) {
  const { type: r, required: i, validator: l, skipCheck: u } = n;
  if (i && s) {
    w('Missing required prop: "' + e + '"');
    return;
  }
  if (!(t == null && !i)) {
    if (r != null && r !== !0 && !u) {
      let p = !1;
      const f = A(r) ? r : [r], d = [];
      for (let g = 0; g < f.length && !p; g++) {
        const { valid: C, expectedType: x } = bc(t, f[g]);
        d.push(x || ""), p = C;
      }
      if (!p) {
        w(yc(e, t, d));
        return;
      }
    }
    l && !l(t, o) && w('Invalid prop: custom validator check failed for prop "' + e + '".');
  }
}
const Ec = /* @__PURE__ */ lt(
  "String,Number,Boolean,Function,Symbol,BigInt"
);
function bc(e, t) {
  let n;
  const o = vc(t);
  if (o === "null")
    n = e === null;
  else if (Ec(o)) {
    const s = typeof e;
    n = s === o.toLowerCase(), !n && s === "object" && (n = e instanceof t);
  } else o === "Object" ? n = z(e) : o === "Array" ? n = A(e) : n = e instanceof t;
  return {
    valid: n,
    expectedType: o
  };
}
function yc(e, t, n) {
  if (n.length === 0)
    return `Prop type [] for prop "${e}" won't match anything. Did you mean to use type Array instead?`;
  let o = `Invalid prop: type check failed for prop "${e}". Expected ${n.map(Kn).join(" | ")}`;
  const s = n[0], r = Io(t), i = Vs(t, s), l = Vs(t, r);
  return n.length === 1 && Ss(s) && Nc(s, r) && (o += ` with value ${i}`), o += `, got ${r} `, Ss(r) && (o += `with value ${l}.`), o;
}
function Vs(e, t) {
  return Le(e) ? e.toString() : t === "String" ? `"${e}"` : t === "Number" ? `${Number(e)}` : `${e}`;
}
function Ss(e) {
  return ["string", "number", "boolean"].some((n) => e.toLowerCase() === n);
}
function Nc(...e) {
  return e.every((t) => {
    const n = t.toLowerCase();
    return n !== "boolean" && n !== "symbol";
  });
}
const zo = (e) => e === "_" || e === "_ctx" || e === "$stable", Yo = (e) => A(e) ? e.map(Re) : [Re(e)], Oc = (e, t, n) => {
  if (t._n)
    return t;
  const o = Vl((...s) => (process.env.NODE_ENV !== "production" && ue && !(n === null && De) && !(n && n.root !== ue.root) && w(
    `Slot "${e}" invoked outside of the render function: this will not track dependencies used in the slot. Invoke the slot function inside the render function instead.`
  ), Yo(t(...s))), n);
  return o._c = !1, o;
}, Jr = (e, t, n) => {
  const o = e._ctx;
  for (const s in e) {
    if (zo(s)) continue;
    const r = e[s];
    if ($(r))
      t[s] = Oc(s, r, o);
    else if (r != null) {
      process.env.NODE_ENV !== "production" && w(
        `Non-function value encountered for slot "${s}". Prefer function slots for better performance.`
      );
      const i = Yo(r);
      t[s] = () => i;
    }
  }
}, Xr = (e, t) => {
  process.env.NODE_ENV !== "production" && !Jn(e.vnode) && w(
    "Non-function value encountered for default slot. Prefer function slots for better performance."
  );
  const n = Yo(t);
  e.slots.default = () => n;
}, So = (e, t, n) => {
  for (const o in t)
    (n || !zo(o)) && (e[o] = t[o]);
}, wc = (e, t, n) => {
  const o = e.slots = Wr();
  if (e.vnode.shapeFlag & 32) {
    const s = t._;
    s ? (So(o, t, n), n && Tn(o, "_", s, !0)) : Jr(t, o);
  } else t && Xr(e, t);
}, Dc = (e, t, n) => {
  const { vnode: o, slots: s } = e;
  let r = !0, i = Z;
  if (o.shapeFlag & 32) {
    const l = t._;
    l ? process.env.NODE_ENV !== "production" && we ? (So(s, t, n), qe(e, "set", "$slots")) : n && l === 1 ? r = !1 : So(s, t, n) : (r = !t.$stable, Jr(t, s)), i = t;
  } else t && (Xr(e, t), i = { default: 1 });
  if (r)
    for (const l in s)
      !zo(l) && i[l] == null && delete s[l];
};
let Ut, ot;
function Ct(e, t) {
  e.appContext.config.performance && Ln() && ot.mark(`vue-${t}-${e.uid}`), process.env.NODE_ENV !== "production" && wl(e, t, Ln() ? ot.now() : Date.now());
}
function Tt(e, t) {
  if (e.appContext.config.performance && Ln()) {
    const n = `vue-${t}-${e.uid}`, o = n + ":end", s = `<${gn(e, e.type)}> ${t}`;
    ot.mark(o), ot.measure(s, n, o), ot.clearMeasures(s), ot.clearMarks(n), ot.clearMarks(o);
  }
  process.env.NODE_ENV !== "production" && Dl(e, t, Ln() ? ot.now() : Date.now());
}
function Ln() {
  return Ut !== void 0 || (typeof window < "u" && window.performance ? (Ut = !0, ot = window.performance) : Ut = !1), Ut;
}
function xc() {
  const e = [];
  if (process.env.NODE_ENV !== "production" && e.length) {
    const t = e.length > 1;
    console.warn(
      `Feature flag${t ? "s" : ""} ${e.join(", ")} ${t ? "are" : "is"} not explicitly defined. You are running the esm-bundler build of Vue, which expects these compile-time feature flags to be globally injected via the bundler config in order to get better tree-shaking in the production bundle.

For more details, see https://link.vuejs.org/feature-flags.`
    );
  }
}
const ve = Ac;
function Vc(e) {
  return Sc(e);
}
function Sc(e, t) {
  xc();
  const n = fn();
  n.__VUE__ = !0, process.env.NODE_ENV !== "production" && Wo(n.__VUE_DEVTOOLS_GLOBAL_HOOK__, n);
  const {
    insert: o,
    remove: s,
    patchProp: r,
    createElement: i,
    createText: l,
    createComment: u,
    setText: p,
    setElementText: f,
    parentNode: d,
    nextSibling: g,
    setScopeId: C = ce,
    insertStaticContent: x
  } = e, S = (c, a, h, b = null, v = null, _ = null, V = void 0, N = null, O = process.env.NODE_ENV !== "production" && we ? !1 : !!a.dynamicChildren) => {
    if (c === a)
      return;
    c && !Bt(c, a) && (b = _n(c), Xe(c, v, _, !0), c = null), a.patchFlag === -2 && (O = !1, a.dynamicChildren = null), a.dynamicChildren && c && c.dynamicChildren && c.dynamicChildren.hasOnce && (a.dynamicChildren === yt && (a.dynamicChildren = []), a.dynamicChildren.hasOnce = !0);
    const { type: E, ref: T, shapeFlag: D } = a;
    switch (E) {
      case hn:
        ee(c, a, h, b);
        break;
      case Ne:
        G(c, a, h, b);
        break;
      case en:
        c == null ? K(a, h, b, V) : process.env.NODE_ENV !== "production" && L(c, a, h, V);
        break;
      case ae:
        vn(
          c,
          a,
          h,
          b,
          v,
          _,
          V,
          N,
          O
        );
        break;
      default:
        D & 1 ? fe(
          c,
          a,
          h,
          b,
          v,
          _,
          V,
          N,
          O
        ) : D & 6 ? Zo(
          c,
          a,
          h,
          b,
          v,
          _,
          V,
          N,
          O
        ) : D & 64 || D & 128 ? E.process(
          c,
          a,
          h,
          b,
          v,
          _,
          V,
          N,
          O,
          Lt
        ) : process.env.NODE_ENV !== "production" && w("Invalid VNode type:", E, `(${typeof E})`);
    }
    T != null && v ? Xt(T, c && c.ref, _, a || c, !a) : T == null && c && c.ref != null && Xt(c.ref, null, _, c, !0);
  }, ee = (c, a, h, b) => {
    if (c == null)
      o(
        a.el = l(a.children),
        h,
        b
      );
    else {
      const v = a.el = c.el;
      a.children !== c.children && p(v, a.children);
    }
  }, G = (c, a, h, b) => {
    c == null ? o(
      a.el = u(a.children || ""),
      h,
      b
    ) : a.el = c.el;
  }, K = (c, a, h, b) => {
    [c.el, c.anchor] = x(
      c.children,
      a,
      h,
      b,
      c.el,
      c.anchor
    );
  }, L = (c, a, h, b) => {
    if (a.children !== c.children) {
      const v = g(c.anchor);
      H(c), [a.el, a.anchor] = x(
        a.children,
        h,
        v,
        b
      );
    } else
      a.el = c.el, a.anchor = c.anchor;
  }, Ee = ({ el: c, anchor: a }, h, b) => {
    let v;
    for (; c && c !== a; )
      v = g(c), o(c, h, b), c = v;
    o(a, h, b);
  }, H = ({ el: c, anchor: a }) => {
    let h;
    for (; c && c !== a; )
      h = g(c), s(c), c = h;
    s(a);
  }, fe = (c, a, h, b, v, _, V, N, O) => {
    if (a.type === "svg" ? V = "svg" : a.type === "math" && (V = "mathml"), c == null)
      j(
        a,
        h,
        b,
        v,
        _,
        V,
        N,
        O
      );
    else {
      const E = c.el && c.el._isVueCE ? c.el : null;
      try {
        E && E._beginPatch(), M(
          c,
          a,
          v,
          _,
          V,
          N,
          O
        );
      } finally {
        E && E._endPatch();
      }
    }
  }, j = (c, a, h, b, v, _, V, N) => {
    let O, E;
    const { props: T, shapeFlag: D, transition: P, dirs: I } = c;
    if (O = c.el = i(
      c.type,
      _,
      T && T.is,
      T
    ), D & 8 ? f(O, c.children) : D & 16 && m(
      c.children,
      O,
      null,
      b,
      v,
      fo(c, _),
      V,
      N
    ), I && gt(c, null, b, "created"), R(O, c, c.scopeId, V, b), T) {
      for (const J in T)
        J !== "value" && !qt(J) && r(O, J, null, T[J], _, b);
      "value" in T && r(O, "value", null, T.value, _), (E = T.onVnodeBeforeMount) && Ke(E, b, c);
    }
    process.env.NODE_ENV !== "production" && (Tn(O, "__vnode", c, !0), Tn(O, "__vueParentComponent", b, !0)), I && gt(c, null, b, "beforeMount");
    const q = Cc(v, P);
    if (q ? P.beforeEnter(O) : P && !P.persisted && (O[Pc] = !0), o(O, a, h), (E = T && T.onVnodeMounted) || q || I) {
      const J = process.env.NODE_ENV !== "production" && we;
      ve(() => {
        let Y;
        process.env.NODE_ENV !== "production" && (Y = hs(J));
        try {
          E && Ke(E, b, c), q && P.enter(O), I && gt(c, null, b, "mounted");
        } finally {
          process.env.NODE_ENV !== "production" && hs(Y);
        }
      }, v);
    }
  }, R = (c, a, h, b, v) => {
    if (h && C(c, h), b)
      for (let _ = 0; _ < b.length; _++)
        C(c, b[_]);
    if (v) {
      let _ = v.subTree;
      if (process.env.NODE_ENV !== "production" && _.patchFlag > 0 && _.patchFlag & 2048 && (_ = Rt(_.children) || _), a === _ || Zr(_.type) && (_.ssContent === a || _.ssFallback === a)) {
        const V = v.vnode;
        R(
          c,
          V,
          V.scopeId,
          V.slotScopeIds,
          v.parent
        );
      }
    }
  }, m = (c, a, h, b, v, _, V, N, O = 0) => {
    for (let E = O; E < c.length; E++) {
      const T = c[E] = N ? st(c[E]) : Re(c[E]);
      S(
        null,
        T,
        a,
        h,
        b,
        v,
        _,
        V,
        N
      );
    }
  }, M = (c, a, h, b, v, _, V) => {
    const N = a.el = c.el;
    process.env.NODE_ENV !== "production" && (N.__vnode = a);
    let { patchFlag: O, dynamicChildren: E, dirs: T } = a;
    O |= c.patchFlag & 16;
    const D = c.props || Z, P = a.props || Z;
    let I;
    if (h && vt(h, !1), (I = P.onVnodeBeforeUpdate) && Ke(I, h, a, c), T && gt(a, c, h, "beforeUpdate"), h && vt(h, !0), // HMR updated, force full diff
    (process.env.NODE_ENV !== "production" && we || // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    E && (!c.dynamicChildren || c.dynamicChildren.length !== E.length)) && (O = 0, V = !1, E = null), (D.innerHTML && P.innerHTML == null || D.textContent && P.textContent == null) && f(N, ""), E ? (ut(
      c.dynamicChildren,
      E,
      N,
      h,
      b,
      fo(a, v),
      _
    ), process.env.NODE_ENV !== "production" && xn(c, a)) : V || ke(
      c,
      a,
      N,
      null,
      h,
      b,
      fo(a, v),
      _,
      !1
    ), O > 0) {
      if (O & 16)
        Ae(N, D, P, h, v);
      else if (O & 2 && D.class !== P.class && r(N, "class", null, P.class, v), O & 4 && r(N, "style", D.style, P.style, v), O & 8) {
        const q = a.dynamicProps;
        for (let J = 0; J < q.length; J++) {
          const Y = q[J], re = D[Y], de = P[Y];
          (de !== re || Y === "value") && r(N, Y, re, de, v, h);
        }
      }
      O & 1 && c.children !== a.children && f(N, a.children);
    } else !V && E == null && Ae(N, D, P, h, v);
    ((I = P.onVnodeUpdated) || T) && ve(() => {
      I && Ke(I, h, a, c), T && gt(a, c, h, "updated");
    }, b);
  }, ut = (c, a, h, b, v, _, V) => {
    for (let N = 0; N < a.length; N++) {
      const O = c[N], E = a[N], T = O.el || Qt(O), D = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        T && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (O.type === ae || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Bt(O, E) || // - In the case of a component, it could contain anything.
        O.shapeFlag & 198) ? d(T) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          h
        )
      );
      S(
        O,
        E,
        D,
        null,
        b,
        v,
        _,
        V,
        !0
      );
    }
  }, Ae = (c, a, h, b, v) => {
    if (a !== h) {
      if (a !== Z)
        for (const _ in a)
          !qt(_) && !(_ in h) && r(
            c,
            _,
            a[_],
            null,
            v,
            b
          );
      for (const _ in h) {
        if (qt(_)) continue;
        const V = h[_], N = a[_];
        V !== N && _ !== "value" && r(c, _, N, V, v, b);
      }
      "value" in h && r(c, "value", a.value, h.value, v);
    }
  }, vn = (c, a, h, b, v, _, V, N, O) => {
    const E = a.el = c ? c.el : l(""), T = a.anchor = c ? c.anchor : l("");
    let { patchFlag: D, dynamicChildren: P, slotScopeIds: I } = a;
    process.env.NODE_ENV !== "production" && // #5523 dev root fragment may inherit directives
    (we || D & 2048) && (D = 0, O = !1, P = null), I && (N = N ? N.concat(I) : I), c == null ? (o(E, h, b), o(T, h, b), m(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      a.children || [],
      h,
      T,
      v,
      _,
      V,
      N,
      O
    )) : D > 0 && D & 64 && P && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren && c.dynamicChildren.length === P.length ? (ut(
      c.dynamicChildren,
      P,
      h,
      v,
      _,
      V,
      N
    ), process.env.NODE_ENV !== "production" ? xn(c, a) : (
      // #2080 if the stable fragment has a key, it's a <template v-for> that may
      //  get moved around. Make sure all root level vnodes inherit el.
      // #2134 or if it's a component root, it may also get moved around
      // as the component is being moved.
      (a.key != null || v && a === v.subTree) && xn(
        c,
        a,
        !0
        /* shallow */
      )
    )) : ke(
      c,
      a,
      h,
      T,
      v,
      _,
      V,
      N,
      O
    );
  }, Zo = (c, a, h, b, v, _, V, N, O) => {
    a.slotScopeIds = N, c == null ? a.shapeFlag & 512 ? v.ctx.activate(
      a,
      h,
      b,
      V,
      O
    ) : at(
      a,
      h,
      b,
      v,
      _,
      V,
      O
    ) : be(c, a, O);
  }, at = (c, a, h, b, v, _, V) => {
    const N = c.component = Hc(
      c,
      b,
      v
    );
    if (process.env.NODE_ENV !== "production" && N.type.__hmrId && ml(N), process.env.NODE_ENV !== "production" && (On(c), Ct(N, "mount")), Jn(c) && (N.ctx.renderer = Lt), process.env.NODE_ENV !== "production" && Ct(N, "init"), Uc(N, !1, V), process.env.NODE_ENV !== "production" && Tt(N, "init"), process.env.NODE_ENV !== "production" && we && (c.el = null), N.asyncDep) {
      if (v && v.registerDep(
        N,
        W,
        V,
        _
      ), !c.el) {
        const O = N.subTree = Je(Ne);
        G(null, O, a, h), c.placeholder = O.el;
      }
    } else
      W(
        N,
        c,
        a,
        h,
        v,
        _,
        V
      );
    process.env.NODE_ENV !== "production" && (wn(), Tt(N, "mount"));
  }, be = (c, a, h) => {
    const b = a.component = c.component;
    if (fc(c, a, h))
      if (b.asyncDep && !b.asyncResolved) {
        process.env.NODE_ENV !== "production" && On(a), a.el = c.el, a.placeholder = c.placeholder, B(b, a, h), process.env.NODE_ENV !== "production" && wn();
        return;
      } else
        b.next = a, b.update();
    else
      a.el = c.el, a.placeholder = c.placeholder, b.vnode = a;
  }, W = (c, a, h, b, v, _, V) => {
    const N = () => {
      if (c.isMounted) {
        let { next: D, bu: P, u: I, parent: q, vnode: J } = c;
        {
          const Ue = Jo(c);
          if (Ue) {
            D && (D.el = J.el, B(c, D, V)), Ue.asyncDep.then(() => {
              const Ze = () => {
                c.job.flags & 8 || (v && v.pendingBranch ? ve(Ze, v) : E());
              };
              Ze.flags = 48, ve(Ze, v);
            });
            return;
          }
        }
        let Y = D, re;
        process.env.NODE_ENV !== "production" && On(D || c.vnode), vt(c, !1), D ? (D.el = J.el, B(c, D, V)) : D = J, P && Ht(P), (re = D.props && D.props.onVnodeBeforeUpdate) && Ke(re, q, D, J), vt(c, !0), process.env.NODE_ENV !== "production" && Ct(c, "render");
        const de = Os(c);
        process.env.NODE_ENV !== "production" && Tt(c, "render");
        const Me = c.subTree;
        c.subTree = de, process.env.NODE_ENV !== "production" && Ct(c, "patch"), S(
          Me,
          de,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          d(
            Me.el || Qt(Me)
          ),
          // anchor may have changed if it's in a fragment
          _n(Me),
          c,
          v,
          _
        ), process.env.NODE_ENV !== "production" && Tt(c, "patch"), D.el = de.el, Y === null && dc(c, de.el), I && ve(I, v), (re = D.props && D.props.onVnodeUpdated) && ve(
          () => Ke(re, q, D, J),
          v
        ), process.env.NODE_ENV !== "production" && xr(c), process.env.NODE_ENV !== "production" && wn();
      } else {
        let D;
        const { el: P, props: I } = a, { bm: q, m: J, parent: Y, root: re, type: de } = c, Me = Zt(a);
        vt(c, !1), q && Ht(q), !Me && (D = I && I.onVnodeBeforeMount) && Ke(D, Y, a), vt(c, !0);
        {
          re.ce && re.ce._hasShadowRoot() && re.ce._injectChildStyle(
            de,
            c.parent ? c.parent.type : void 0
          ), process.env.NODE_ENV !== "production" && Ct(c, "render");
          const Ue = c.subTree = Os(c);
          process.env.NODE_ENV !== "production" && Tt(c, "render"), process.env.NODE_ENV !== "production" && Ct(c, "patch"), S(
            null,
            Ue,
            h,
            b,
            c,
            v,
            _
          ), process.env.NODE_ENV !== "production" && Tt(c, "patch"), a.el = Ue.el;
        }
        if (J && ve(J, v), !Me && (D = I && I.onVnodeMounted)) {
          const Ue = a;
          ve(
            () => Ke(D, Y, Ue),
            v
          );
        }
        (a.shapeFlag & 256 || Y && Zt(Y.vnode) && Y.vnode.shapeFlag & 256) && c.a && ve(c.a, v), c.isMounted = !0, process.env.NODE_ENV !== "production" && yl(c), a = h = b = null;
      }
    };
    c.scope.on();
    const O = c.effect = new tr(N);
    c.scope.off();
    const E = c.update = O.run.bind(O), T = c.job = O.runIfDirty.bind(O);
    T.i = c, T.id = c.uid, O.scheduler = () => on(T), vt(c, !0), process.env.NODE_ENV !== "production" && (O.onTrack = c.rtc ? (D) => Ht(c.rtc, D) : void 0, O.onTrigger = c.rtg ? (D) => Ht(c.rtg, D) : void 0), E();
  }, B = (c, a, h) => {
    a.component = c;
    const b = c.vnode.props;
    c.vnode = a, c.next = null, mc(c, a.props, b, h), Dc(c, a.children, h), Te(), Nr(c), Pe();
  }, ke = (c, a, h, b, v, _, V, N, O = !1) => {
    const E = c && c.children, T = c ? c.shapeFlag : 0, D = a.children, { patchFlag: P, shapeFlag: I } = a;
    if (P > 0) {
      if (P & 128) {
        jt(
          E,
          D,
          h,
          b,
          v,
          _,
          V,
          N,
          O
        );
        return;
      } else if (P & 256) {
        Qn(
          E,
          D,
          h,
          b,
          v,
          _,
          V,
          N,
          O
        );
        return;
      }
    }
    I & 8 ? (T & 16 && Ft(E, v, _), D !== E && f(h, D)) : T & 16 ? I & 16 ? jt(
      E,
      D,
      h,
      b,
      v,
      _,
      V,
      N,
      O
    ) : Ft(E, v, _, !0) : (T & 8 && f(h, ""), I & 16 && m(
      D,
      h,
      b,
      v,
      _,
      V,
      N,
      O
    ));
  }, Qn = (c, a, h, b, v, _, V, N, O) => {
    c = c || yt, a = a || yt;
    const E = c.length, T = a.length, D = Math.min(E, T);
    let P;
    for (P = 0; P < D; P++) {
      const I = a[P] = O ? st(a[P]) : Re(a[P]);
      S(
        c[P],
        I,
        h,
        null,
        v,
        _,
        V,
        N,
        O
      );
    }
    E > T ? Ft(
      c,
      v,
      _,
      !0,
      !1,
      D
    ) : m(
      a,
      h,
      b,
      v,
      _,
      V,
      N,
      O,
      D
    );
  }, jt = (c, a, h, b, v, _, V, N, O) => {
    let E = 0;
    const T = a.length;
    let D = c.length - 1, P = T - 1;
    for (; E <= D && E <= P; ) {
      const I = c[E], q = a[E] = O ? st(a[E]) : Re(a[E]);
      if (Bt(I, q))
        S(
          I,
          q,
          h,
          null,
          v,
          _,
          V,
          N,
          O
        );
      else
        break;
      E++;
    }
    for (; E <= D && E <= P; ) {
      const I = c[D], q = a[P] = O ? st(a[P]) : Re(a[P]);
      if (Bt(I, q))
        S(
          I,
          q,
          h,
          null,
          v,
          _,
          V,
          N,
          O
        );
      else
        break;
      D--, P--;
    }
    if (E > D) {
      if (E <= P) {
        const I = P + 1, q = I < T ? a[I].el : b;
        for (; E <= P; )
          S(
            null,
            a[E] = O ? st(a[E]) : Re(a[E]),
            h,
            q,
            v,
            _,
            V,
            N,
            O
          ), E++;
      }
    } else if (E > P)
      for (; E <= D; )
        Xe(c[E], v, _, !0), E++;
    else {
      const I = E, q = E, J = /* @__PURE__ */ new Map();
      for (E = q; E <= P; E++) {
        const he = a[E] = O ? st(a[E]) : Re(a[E]);
        he.key != null && (process.env.NODE_ENV !== "production" && J.has(he.key) && w(
          "Duplicate keys found during update:",
          JSON.stringify(he.key),
          "Make sure keys are unique."
        ), J.set(he.key, E));
      }
      let Y, re = 0;
      const de = P - q + 1;
      let Me = !1, Ue = 0;
      const Ze = new Array(de);
      for (E = 0; E < de; E++) Ze[E] = 0;
      for (E = I; E <= D; E++) {
        const he = c[E];
        if (re >= de) {
          Xe(he, v, _, !0);
          continue;
        }
        let Be;
        if (he.key != null)
          Be = J.get(he.key);
        else
          for (Y = q; Y <= P; Y++)
            if (Ze[Y - q] === 0 && Bt(he, a[Y])) {
              Be = Y;
              break;
            }
        Be === void 0 ? Xe(he, v, _, !0) : (Ze[Be - q] = E + 1, Be >= Ue ? Ue = Be : Me = !0, S(
          he,
          a[Be],
          h,
          null,
          v,
          _,
          V,
          N,
          O
        ), re++);
      }
      const ns = Me ? Tc(Ze) : yt;
      for (Y = ns.length - 1, E = de - 1; E >= 0; E--) {
        const he = q + E, Be = a[he], os = a[he + 1], ss = he + 1 < T ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          os.el || Qt(os)
        ) : b;
        Ze[E] === 0 ? S(
          null,
          Be,
          h,
          ss,
          v,
          _,
          V,
          N,
          O
        ) : Me && (Y < 0 || E !== ns[Y] ? Vt(Be, h, ss, 2) : Y--);
      }
    }
  }, Vt = (c, a, h, b, v = null) => {
    const { el: _, type: V, transition: N, children: O, shapeFlag: E } = c;
    if (E & 6) {
      Vt(c.component.subTree, a, h, b);
      return;
    }
    if (E & 128) {
      c.suspense.move(a, h, b);
      return;
    }
    if (E & 64) {
      V.move(c, a, h, Lt);
      return;
    }
    if (V === ae) {
      o(_, a, h);
      for (let D = 0; D < O.length; D++)
        Vt(O[D], a, h, b);
      o(c.anchor, a, h);
      return;
    }
    if (V === en) {
      Ee(c, a, h);
      return;
    }
    if (b !== 2 && E & 1 && N)
      if (b === 0)
        N.persisted && !_[co] ? o(_, a, h) : (N.beforeEnter(_), o(_, a, h), ve(() => N.enter(_), v));
      else {
        const { leave: D, delayLeave: P, afterLeave: I } = N, q = () => {
          c.ctx.isUnmounted ? s(_) : o(_, a, h);
        }, J = () => {
          const Y = _._isLeaving || !!_[co];
          _._isLeaving && _[co](
            !0
            /* cancelled */
          ), N.persisted && !Y ? q() : D(_, () => {
            q(), I && I();
          });
        };
        P ? P(_, q, J) : J();
      }
    else
      o(_, a, h);
  }, Xe = (c, a, h, b = !1, v = !1) => {
    const {
      type: _,
      props: V,
      ref: N,
      children: O,
      dynamicChildren: E,
      shapeFlag: T,
      patchFlag: D,
      dirs: P,
      cacheIndex: I,
      memo: q
    } = c;
    if ((D === -2 || E && E.hasOnce) && (v = !1), N != null && (Te(), Xt(N, null, h, c, !0), Pe()), I != null && (!c.ctx || c.ctx === a) && (a.renderCache[I] = void 0), T & 256 && a.ctx.deactivate(c))
      return;
    const J = T & 1 && P, Y = !Zt(c);
    let re;
    if (Y && (re = V && V.onVnodeBeforeUnmount) && Ke(re, a, c), T & 6)
      fi(c.component, h, b);
    else {
      if (T & 128) {
        c.suspense.unmount(h, b);
        return;
      }
      J && gt(c, null, a, "beforeUnmount"), T & 64 ? c.type.remove(
        c,
        a,
        h,
        Lt,
        b
      ) : E && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !E.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (_ !== ae || D > 0 && D & 64) ? Ft(
        E,
        a,
        h,
        !1,
        !0
      ) : (_ === ae && D & 384 || !v && T & 16) && Ft(O, a, h), b && Qo(c);
    }
    const de = q != null && I == null;
    (Y && (re = V && V.onVnodeUnmounted) || J || de) && ve(() => {
      re && Ke(re, a, c), J && gt(c, null, a, "unmounted"), de && (c.el = null);
    }, h);
  }, Qo = (c) => {
    const { type: a, el: h, anchor: b, transition: v } = c, _ = a === ae;
    if (_ && !v) {
      es(h, b);
      return;
    }
    if (a === en) {
      H(c), v && !v.persisted && v.afterLeave && v.afterLeave();
      return;
    }
    const V = _ ? No(c) : c, N = () => {
      _ ? d(h) && es(h, b) : s(h), v && !v.persisted && v.afterLeave && v.afterLeave();
    };
    if (V && V.shapeFlag & 1 && v && !v.persisted) {
      const { leave: O, delayLeave: E } = v, T = V.el, D = () => O(T, N);
      E ? E(T, N, D) : D();
    } else
      N();
  }, es = (c, a) => {
    let h;
    for (; c !== a; )
      h = g(c), s(c), c = h;
    s(a);
  }, fi = (c, a, h) => {
    process.env.NODE_ENV !== "production" && c.type.__hmrId && gl(c);
    const { bum: b, scope: v, job: _, subTree: V, um: N, m: O, a: E } = c;
    Cs(O), Cs(E), b && Ht(b), v.stop(), _ ? (_.flags |= 8, Xe(V, c, a, h)) : V && (V.transition = c.vnode.transition, Xe(V, c, a, h)), N && ve(N, a);
    const T = () => {
      c.isUnmounted = !0;
    };
    T.flags = 16, ve(T, a), process.env.NODE_ENV !== "production" && Ol(c);
  }, Ft = (c, a, h, b = !1, v = !1, _ = 0) => {
    for (let V = _; V < c.length; V++)
      Xe(c[V], a, h, b, v);
  }, _n = (c) => {
    if (c.shapeFlag & 6)
      return _n(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const a = g(c.anchor || c.el), h = a && a[Al];
    return h ? g(h) : a;
  }, ts = (c, a, h) => {
    const b = c && a._vnode ? void 0 : c && c.component ? c.component.uid : Lc();
    hl(() => {
      c == null ? a._vnode && Xe(a._vnode, null, null, !0) : S(
        a._vnode || null,
        c,
        a,
        null,
        null,
        null,
        h
      ), a._vnode = c;
    }, b);
  }, Lt = {
    p: S,
    um: Xe,
    m: Vt,
    r: Qo,
    mt: at,
    mc: m,
    pc: ke,
    pbc: ut,
    n: _n,
    o: e
  };
  return {
    render: ts,
    hydrate: void 0,
    createApp: rc(ts)
  };
}
function fo({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function vt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Cc(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function xn(e, t, n = !1) {
  const o = e.children, s = t.children;
  if (A(o) && A(s))
    for (let r = 0; r < o.length; r++) {
      const i = o[r];
      let l = s[r];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = s[r] = st(s[r]), l.el = i.el), !n && l.patchFlag !== -2 && xn(i, l)), l.type === hn && (l.patchFlag === -1 && (l = s[r] = st(l)), l.el = i.el), l.type === Ne && !l.el && (l.el = i.el), process.env.NODE_ENV !== "production" && l.el && (l.el.__vnode = l);
    }
}
function Tc(e) {
  const t = e.slice(), n = [0];
  let o, s, r, i, l;
  const u = e.length;
  for (o = 0; o < u; o++) {
    const p = e[o];
    if (p !== 0) {
      if (s = n[n.length - 1], e[s] < p) {
        t[o] = s, n.push(o);
        continue;
      }
      for (r = 0, i = n.length - 1; r < i; )
        l = r + i >> 1, e[n[l]] < p ? r = l + 1 : i = l;
      p < e[n[r]] && (r > 0 && (t[o] = n[r - 1]), n[r] = o);
    }
  }
  for (r = n.length, i = n[r - 1]; r-- > 0; )
    n[r] = i, i = t[i];
  return n;
}
function Jo(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Jo(t);
}
function Cs(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Qt(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return Qt(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? Qt(n.activeBranch) : null;
}
const Zr = (e) => e.__isSuspense, Pc = /* @__PURE__ */ Symbol("_deferredEnter");
function Ac(e, t) {
  t && t.pendingBranch ? A(e) ? t.effects.push(...e) : t.effects.push(e) : bo(e);
}
const ae = /* @__PURE__ */ Symbol.for("v-fgt"), hn = /* @__PURE__ */ Symbol.for("v-txt"), Ne = /* @__PURE__ */ Symbol.for("v-cmt"), en = /* @__PURE__ */ Symbol.for("v-stc"), Dt = [];
let xe = null;
function ne(e = !1) {
  Dt.push(xe = e ? null : []);
}
function Qr() {
  Dt.pop(), xe = Dt[Dt.length - 1] || null;
}
let ln = 1;
function Ts(e, t = !1) {
  ln += e, e < 0 && xe && t && (xe.hasOnce = !0);
}
function ei(e) {
  return e.dynamicChildren = ln > 0 ? xe || yt : null, Qr(), ln > 0 && xe && xe.push(e), e;
}
function oe(e, t, n, o, s, r) {
  return ei(
    y(
      e,
      t,
      n,
      o,
      s,
      r,
      !0
    )
  );
}
function Mc(e, t, n, o, s) {
  return ei(
    Je(
      e,
      t,
      n,
      o,
      s,
      !0
    )
  );
}
function Zn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Bt(e, t) {
  if (process.env.NODE_ENV !== "production" && t.shapeFlag & 6 && e.component) {
    const n = bt.get(t.type);
    if (n && n.has(e.component))
      return e.shapeFlag &= -257, t.shapeFlag &= -513, !1;
  }
  return e.type === t.type && e.key === t.key;
}
const $c = (...e) => ni(
  ...e
), ti = ({ key: e }) => e ?? null, Vn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Q(e) || /* @__PURE__ */ se(e) || $(e) ? { i: De, r: e, k: t, f: !!n } : e : null);
function y(e, t = null, n = null, o = 0, s = null, r = e === ae ? 0 : 1, i = !1, l = !1) {
  const u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && ti(t),
    ref: t && Vn(t),
    scopeId: Sr,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: r,
    patchFlag: o,
    dynamicProps: s,
    dynamicChildren: null,
    appContext: null,
    ctx: De
  };
  if (l ? (Hn(u, n), r & 128 && e.normalize(u)) : n && (u.shapeFlag |= Q(n) ? 8 : 16), process.env.NODE_ENV !== "production" && u.key !== u.key && w("VNode created with invalid key (NaN). VNode type:", u.type), process.env.NODE_ENV !== "production" && t && u.shapeFlag & 1) {
    const p = t.innerHTML != null ? "innerHTML" : t.textContent != null ? "textContent" : null;
    p && Ic(u.children) && w(
      `The \`${p}\` prop on <${u.type}> will override its children. Remove either the \`${p}\` prop or the children.`
    );
  }
  return ln > 0 && // avoid a block node from tracking itself
  !i && // has current parent block
  xe && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (u.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  u.patchFlag !== 32 && xe.push(u), u;
}
function Ic(e) {
  return Q(e) ? e !== "" : A(e) ? e.length > 0 : !1;
}
const Je = process.env.NODE_ENV !== "production" ? $c : ni;
function ni(e, t = null, n = null, o = 0, s = null, r = !1) {
  if ((!e || e === Gl) && (process.env.NODE_ENV !== "production" && !e && w(`Invalid vnode type when creating vnode: ${e}.`), e = Ne), Zn(e)) {
    const l = mt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Hn(l, n), ln > 0 && !r && xe && (l.shapeFlag & 6 ? xe[xe.indexOf(e)] = l : xe.push(l)), l.patchFlag = -2, l;
  }
  if (ui(e) && (e = e.__vccOpts), t) {
    t = Rc(t);
    let { class: l, style: u } = t;
    l && !Q(l) && (t.class = dt(l)), z(u) && (/* @__PURE__ */ Pn(u) && !A(u) && (u = te({}, u)), t.style = jo(u));
  }
  const i = Q(e) ? 1 : Zr(e) ? 128 : Yn(e) ? 64 : z(e) ? 4 : $(e) ? 2 : 0;
  return process.env.NODE_ENV !== "production" && i & 4 && /* @__PURE__ */ Pn(e) && (e = /* @__PURE__ */ F(e), w(
    "Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`.",
    `
Component that was made reactive: `,
    e
  )), y(
    e,
    t,
    n,
    o,
    s,
    i,
    r,
    !0
  );
}
function Rc(e) {
  return e ? /* @__PURE__ */ Pn(e) ? te({}, e) : Gr(e) ? te({}, e[To] || e) : e : null;
}
function mt(e, t, n = !1, o = !1) {
  const { props: s, ref: r, patchFlag: i, children: l, transition: u } = e, p = t ? jc(s || {}, t) : s, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: p,
    key: p && ti(p),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? A(r) ? r.concat(Vn(t)) : [r, Vn(t)] : Vn(t)
    ) : r,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: process.env.NODE_ENV !== "production" && i === -1 && A(l) ? l.map(oi) : l,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== ae ? i === -1 ? 16 : i | 16 : i,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: u,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && mt(e.ssContent),
    ssFallback: e.ssFallback && mt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return u && o && Jt(
    f,
    u.clone(f)
  ), f;
}
function oi(e) {
  const t = mt(e);
  return A(e.children) && (t.children = e.children.map(oi)), t;
}
function ge(e = " ", t = 0) {
  return Je(hn, null, e, t);
}
function Ps(e, t) {
  const n = Je(en, null, e);
  return n.staticCount = t, n;
}
function $e(e = "", t = !1) {
  return t ? (ne(), Mc(Ne, null, e)) : Je(Ne, null, e);
}
function Re(e) {
  return e == null || typeof e == "boolean" ? Je(Ne) : A(e) ? Je(
    ae,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Zn(e) ? st(e) : Je(hn, null, String(e));
}
function st(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : mt(e);
}
function Hn(e, t) {
  let n = 0;
  const { shapeFlag: o } = e;
  if (t == null)
    t = null;
  else if (A(t))
    n = 16;
  else if (typeof t == "object")
    if (o & 65) {
      const s = t.default;
      s && (s._c && (s._d = !1), Hn(e, s()), s._c && (s._d = !0));
      return;
    } else {
      n = 32;
      const s = t._;
      !s && !Gr(t) ? t._ctx = De : s === 3 && De && (De.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if ($(t)) {
    if (o & 65) {
      Hn(e, { default: t });
      return;
    }
    t = { default: t, _ctx: De }, n = 32;
  } else
    t = String(t), o & 64 ? (n = 16, t = [ge(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function jc(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const o = e[n];
    for (const s in o)
      if (s === "class")
        t.class !== o.class && (t.class = dt([t.class, o.class]));
      else if (s === "style")
        t.style = jo([t.style, o.style]);
      else if (an(s)) {
        const r = t[s], i = o[s];
        i && r !== i && !(A(r) && r.includes(i)) ? t[s] = r ? [].concat(r, i) : i : i == null && r == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !tn(s) && (t[s] = i);
      } else s !== "" && (t[s] = o[s]);
  }
  return t;
}
function Ke(e, t, n, o = null) {
  He(e, t, 7, [
    n,
    o
  ]);
}
const Fc = /* @__PURE__ */ Hr();
let si = 0;
function Lc() {
  return si;
}
function Hc(e, t, n) {
  const o = e.type, s = (t ? t.appContext : e.appContext) || Fc, r = {
    uid: si++,
    vnode: e,
    type: o,
    parent: t,
    appContext: s,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Qs(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(s.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: zr(o, s),
    emitsOptions: kr(o, s),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Z,
    // inheritAttrs
    inheritAttrs: o.inheritAttrs,
    // state
    ctx: Z,
    data: Z,
    props: Z,
    attrs: Z,
    slots: Z,
    refs: Z,
    setupState: Z,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return process.env.NODE_ENV !== "production" ? r.ctx = Yl(r) : r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = lc.bind(null, r), e.ce && e.ce(r), r;
}
let ue = null;
const ri = () => ue || De;
let kn, cn;
{
  const e = fn(), t = (n, o) => {
    let s;
    return (s = e[n]) || (s = e[n] = []), s.push(o), (r) => {
      s.length > 1 ? s.forEach((i) => i(r)) : s[0](r);
    };
  };
  kn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => ue = n
  ), cn = t(
    "__VUE_SSR_SETTERS__",
    (n) => un = n
  );
}
const mn = (e) => {
  const t = ue;
  return kn(e), e.scope.on(), () => {
    e.scope.off(), kn(t);
  };
}, As = () => {
  ue && ue.scope.off(), kn(null);
}, kc = /* @__PURE__ */ lt("slot,component");
function Co(e, { isNativeTag: t }) {
  (kc(e) || t(e)) && w(
    "Do not use built-in or reserved HTML elements as component id: " + e
  );
}
function ii(e) {
  return e.vnode.shapeFlag & 4;
}
let un = !1;
function Uc(e, t = !1, n = !1) {
  t && cn(t);
  const { props: o, children: s } = e.vnode, r = ii(e);
  pc(e, o, r, t), wc(e, s, n || t);
  const i = r ? Bc(e, t) : void 0;
  return t && cn(!1), i;
}
function Bc(e, t) {
  const n = e.type;
  if (process.env.NODE_ENV !== "production") {
    if (n.name && Co(n.name, e.appContext.config), n.components) {
      const s = Object.keys(n.components);
      for (let r = 0; r < s.length; r++)
        Co(s[r], e.appContext.config);
    }
    if (n.directives) {
      const s = Object.keys(n.directives);
      for (let r = 0; r < s.length; r++)
        Cr(s[r]);
    }
    n.compilerOptions && Kc() && w(
      '"compilerOptions" is only supported when using a build of Vue that includes the runtime compiler. Since you are using a runtime-only build, the options should be passed via your build tool config instead.'
    );
  }
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, jr), process.env.NODE_ENV !== "production" && Jl(e);
  const { setup: o } = n;
  if (o) {
    Te();
    const s = e.setupContext = o.length > 1 ? Gc(e) : null, r = mn(e), i = It(
      o,
      e,
      0,
      [
        process.env.NODE_ENV !== "production" ? /* @__PURE__ */ ze(e.props) : e.props,
        s
      ]
    ), l = $o(i);
    if (Pe(), r(), (l || e.sp) && !Zt(e) && Mr(e), l) {
      if (i.then(As, As), t)
        return i.then((u) => {
          cn(!0);
          try {
            Ms(e, u, t);
          } finally {
            cn(!1);
          }
        }).catch((u) => {
          dn(u, e, 0, void 0, !0), e.ssrRender = (p, f) => f("<!---->");
        });
      if (e.asyncDep = i, process.env.NODE_ENV !== "production" && !e.suspense) {
        const u = gn(e, n);
        w(
          `Component <${u}>: setup function returned a promise, but no <Suspense> boundary was found in the parent component tree. A component with async setup() must be nested in a <Suspense> in order to be rendered.`
        );
      }
    } else
      Ms(e, i, t);
  } else
    li(e, t);
}
function Ms(e, t, n) {
  $(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : z(t) ? (process.env.NODE_ENV !== "production" && Zn(t) && w(
    "setup() should not return VNodes directly - return a render function instead."
  ), process.env.NODE_ENV !== "production" && (e.devtoolsRawSetupState = t), e.setupState = _r(t), process.env.NODE_ENV !== "production" && Xl(e)) : process.env.NODE_ENV !== "production" && t !== void 0 && w(
    `setup() should return an object. Received: ${t === null ? "null" : typeof t}`
  ), li(e, n);
}
const Kc = () => !0;
function li(e, t, n) {
  const o = e.type;
  e.render || (e.render = o.render || ce);
  {
    const s = mn(e);
    Te();
    try {
      Ql(e);
    } finally {
      Pe(), s();
    }
  }
  process.env.NODE_ENV !== "production" && !o.render && e.render === ce && !t && (o.template ? w(
    'Component provided template option but runtime compilation is not supported in this build of Vue. Configure your bundler to alias "vue" to "vue/dist/vue.esm-bundler.js".'
  ) : w("Component is missing template or render function: ", o));
}
const To = /* @__PURE__ */ Symbol(), $s = process.env.NODE_ENV !== "production" ? {
  get(e, t) {
    return Fn(), le(e, "get", ""), t === To ? e : e[t];
  },
  set() {
    return w("setupContext.attrs is readonly."), !1;
  },
  deleteProperty() {
    return w("setupContext.attrs is readonly."), !1;
  }
} : {
  get(e, t) {
    return le(e, "get", ""), t === To ? e : e[t];
  }
};
function Wc(e) {
  return new Proxy(e.slots, {
    get(t, n) {
      return le(e, "get", "$slots"), t[n];
    }
  });
}
function Gc(e) {
  const t = (n) => {
    if (process.env.NODE_ENV !== "production" && (e.exposed && w("expose() should be called only once per setup()."), n != null)) {
      let o = typeof n;
      o === "object" && (A(n) ? o = "array" : /* @__PURE__ */ se(n) && (o = "ref")), o !== "object" && w(
        `expose() should be passed a plain object, received ${o}.`
      );
    }
    e.exposed = n || {};
  };
  if (process.env.NODE_ENV !== "production") {
    let n, o;
    return Object.freeze({
      get attrs() {
        return n || (n = new Proxy(e.attrs, $s));
      },
      get slots() {
        return o || (o = Wc(e));
      },
      get emit() {
        return (s, ...r) => e.emit(s, ...r);
      },
      expose: t
    });
  } else
    return {
      attrs: new Proxy(e.attrs, $s),
      slots: e.slots,
      emit: e.emit,
      expose: t
    };
}
function Xo(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(_r(Xi(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in wt)
        return wt[n](e);
    },
    has(t, n) {
      return n in t || n in wt;
    }
  })) : e.proxy;
}
const qc = /(?:^|[-_])\w/g, zc = (e) => e.replace(qc, (t) => t.toUpperCase()).replace(/[-_]/g, "");
function ci(e, t = !0) {
  return $(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function gn(e, t, n = !1) {
  let o = ci(t);
  if (!o && t.__file) {
    const s = t.__file.match(/([^/\\]+)\.\w+$/);
    s && (o = s[1]);
  }
  if (!o && e) {
    const s = (r) => {
      for (const i in r)
        if (r[i] === t)
          return i;
    };
    o = s(e.components) || e.parent && s(
      e.parent.type.components
    ) || s(e.appContext.components);
  }
  return o ? zc(o) : n ? "App" : "Anonymous";
}
function ui(e) {
  return $(e) && "__vccOpts" in e;
}
const Sn = (e, t) => {
  const n = /* @__PURE__ */ ol(e, t, un);
  if (process.env.NODE_ENV !== "production") {
    const o = ri();
    o && o.appContext.config.warnRecursiveComputed && (n._warnRecursive = !0);
  }
  return n;
};
function Yc() {
  if (process.env.NODE_ENV === "production" || typeof window > "u")
    return;
  const e = { style: "color:#3ba776" }, t = { style: "color:#1677ff" }, n = { style: "color:#f5222d" }, o = { style: "color:#eb2f96" }, s = {
    __vue_custom_formatter: !0,
    header(d) {
      if (!z(d))
        return null;
      if (d.__isVue)
        return ["div", e, "VueInstance"];
      if (/* @__PURE__ */ se(d)) {
        Te();
        const g = d.value;
        return Pe(), [
          "div",
          {},
          ["span", e, f(d)],
          "<",
          l(g),
          ">"
        ];
      } else {
        if (/* @__PURE__ */ Ye(d))
          return [
            "div",
            {},
            ["span", e, /* @__PURE__ */ pe(d) ? "ShallowReactive" : "Reactive"],
            "<",
            l(d),
            `>${/* @__PURE__ */ Ve(d) ? " (readonly)" : ""}`
          ];
        if (/* @__PURE__ */ Ve(d))
          return [
            "div",
            {},
            ["span", e, /* @__PURE__ */ pe(d) ? "ShallowReadonly" : "Readonly"],
            "<",
            l(d),
            ">"
          ];
      }
      return null;
    },
    hasBody(d) {
      return d && d.__isVue;
    },
    body(d) {
      if (d && d.__isVue)
        return [
          "div",
          {},
          ...r(d.$)
        ];
    }
  };
  function r(d) {
    const g = [];
    d.type.props && d.props && g.push(i("props", /* @__PURE__ */ F(d.props))), d.setupState !== Z && g.push(i("setup", d.setupState)), d.data !== Z && g.push(i("data", /* @__PURE__ */ F(d.data)));
    const C = u(d, "computed");
    C && g.push(i("computed", C));
    const x = u(d, "inject");
    return x && g.push(i("injected", x)), g.push([
      "div",
      {},
      [
        "span",
        {
          style: o.style + ";opacity:0.66"
        },
        "$ (internal): "
      ],
      ["object", { object: d }]
    ]), g;
  }
  function i(d, g) {
    return g = te({}, g), Object.keys(g).length ? [
      "div",
      { style: "line-height:1.25em;margin-bottom:0.6em" },
      [
        "div",
        {
          style: "color:#476582"
        },
        d
      ],
      [
        "div",
        {
          style: "padding-left:1.25em"
        },
        ...Object.keys(g).map((C) => [
          "div",
          {},
          ["span", o, C + ": "],
          l(g[C], !1)
        ])
      ]
    ] : ["span", {}];
  }
  function l(d, g = !0) {
    return typeof d == "number" ? ["span", t, d] : typeof d == "string" ? ["span", n, JSON.stringify(d)] : typeof d == "boolean" ? ["span", o, d] : z(d) ? ["object", { object: g ? /* @__PURE__ */ F(d) : d }] : ["span", n, String(d)];
  }
  function u(d, g) {
    const C = d.type;
    if ($(C))
      return;
    const x = {};
    for (const S in d.ctx)
      p(C, S, g) && (x[S] = d.ctx[S]);
    return x;
  }
  function p(d, g, C) {
    const x = d[C];
    if (A(x) && x.includes(g) || z(x) && g in x || d.extends && p(d.extends, g, C) || d.mixins && d.mixins.some((S) => p(S, g, C)))
      return !0;
  }
  function f(d) {
    return /* @__PURE__ */ pe(d) ? "ShallowRef" : d.effect ? "ComputedRef" : "Ref";
  }
  window.devtoolsFormatters ? window.devtoolsFormatters.push(s) : window.devtoolsFormatters = [s];
}
const Is = "3.5.47", it = process.env.NODE_ENV !== "production" ? w : ce;
process.env.NODE_ENV;
process.env.NODE_ENV;
let Po;
const Rs = typeof window < "u" && window.trustedTypes;
if (Rs)
  try {
    Po = /* @__PURE__ */ Rs.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch (e) {
    process.env.NODE_ENV !== "production" && it(`Error creating trusted types policy: ${e}`);
  }
const ai = Po ? (e) => Po.createHTML(e) : (e) => e, Jc = "http://www.w3.org/2000/svg", Xc = "http://www.w3.org/1998/Math/MathML", et = typeof document < "u" ? document : null, js = et && /* @__PURE__ */ et.createElement("template"), Zc = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, o) => {
    const s = t === "svg" ? et.createElementNS(Jc, e) : t === "mathml" ? et.createElementNS(Xc, e) : n ? et.createElement(e, { is: n }) : et.createElement(e);
    return e === "select" && o && o.multiple != null && s.setAttribute("multiple", o.multiple), s;
  },
  createText: (e) => et.createTextNode(e),
  createComment: (e) => et.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => et.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, o, s, r) {
    const i = n ? n.previousSibling : t.lastChild;
    if (s && (s === r || s.nextSibling))
      for (; t.insertBefore(s.cloneNode(!0), n), !(s === r || !(s = s.nextSibling)); )
        ;
    else {
      js.innerHTML = ai(
        o === "svg" ? `<svg>${e}</svg>` : o === "mathml" ? `<math>${e}</math>` : e
      );
      const l = js.content;
      if (o === "svg" || o === "mathml") {
        const u = l.firstChild;
        for (; u.firstChild; )
          l.appendChild(u.firstChild);
        l.removeChild(u);
      }
      t.insertBefore(l, n);
    }
    return [
      // first
      i ? i.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, Qc = /* @__PURE__ */ Symbol("_vtc");
function eu(e, t, n) {
  const o = e[Qc];
  o && (t = (t ? [t, ...o] : [...o]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Fs = /* @__PURE__ */ Symbol("_vod"), tu = /* @__PURE__ */ Symbol("_vsh"), nu = /* @__PURE__ */ Symbol(process.env.NODE_ENV !== "production" ? "CSS_VAR_TEXT" : "");
process.env.NODE_ENV;
const ou = /(?:^|;)\s*display\s*:/;
function su(e, t, n) {
  const o = e.style, s = Q(n);
  let r = !1;
  if (n && !s) {
    if (t)
      if (Q(t))
        for (const i of t.split(";")) {
          const l = i.slice(0, i.indexOf(":")).trim();
          n[l] == null && Gt(o, l, "");
        }
      else
        for (const i in t)
          n[i] == null && Gt(o, i, "");
    for (const i in n) {
      i === "display" && (r = !0);
      const l = n[i];
      l != null ? lu(
        e,
        i,
        !Q(t) && t ? t[i] : void 0,
        l
      ) || Gt(o, i, l) : Gt(o, i, "");
    }
  } else if (s) {
    if (t !== n) {
      const i = o[nu];
      i && (n += ";" + i), o.cssText = n, r = ou.test(n);
    }
  } else t && e.removeAttribute("style");
  Fs in e && ((!s || t !== n) && (e[Fs] = r ? o.display : ""), e[tu] && (o.display = "none"));
}
const ru = /[^\\];\s*$/, Nn = /\s*!important$/;
function Gt(e, t, n) {
  if (A(n))
    n.forEach((o) => Gt(e, t, o));
  else if (n == null && (n = ""), process.env.NODE_ENV !== "production" && ru.test(n) && it(
    `Unexpected semicolon at the end of '${t}' style value: '${n}'`
  ), t.startsWith("--"))
    Nn.test(n) ? e.setProperty(t, n.replace(Nn, ""), "important") : e.setProperty(t, n);
  else {
    const o = iu(e, t);
    Nn.test(n) ? e.setProperty(
      pt(o),
      n.replace(Nn, ""),
      "important"
    ) : e[o] = n;
  }
}
const Ls = ["Webkit", "Moz", "ms"], po = {};
function iu(e, t) {
  const n = po[t];
  if (n)
    return n;
  let o = ye(t);
  if (o !== "filter" && o in e)
    return po[t] = o;
  o = Kn(o);
  for (let s = 0; s < Ls.length; s++) {
    const r = Ls[s] + o;
    if (r in e)
      return po[t] = r;
  }
  return t;
}
function lu(e, t, n, o) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Q(o) && n === o;
}
const Hs = "http://www.w3.org/1999/xlink";
function ks(e, t, n, o, s, r = Ci(t)) {
  o && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Hs, t.slice(6, t.length)) : e.setAttributeNS(Hs, t, n) : n == null || r && !Js(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : Le(n) ? String(n) : n
  );
}
function Us(e, t, n, o, s) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? ai(n) : n);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const l = r === "OPTION" ? e.getAttribute("value") || "" : e.value, u = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (l !== u || !("_value" in e)) && (e.value = u), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let i = !1;
  if (n === "" || n == null) {
    const l = typeof e[t];
    l === "boolean" ? n = Js(n) : n == null && l === "string" ? (n = "", i = !0) : l === "number" && (n = 0, i = !0);
  }
  try {
    e[t] = n;
  } catch (l) {
    process.env.NODE_ENV !== "production" && !i && it(
      `Failed setting prop "${t}" on <${r.toLowerCase()}>: value ${n} is invalid.`,
      l
    );
  }
  i && e.removeAttribute(s || t);
}
function cu(e, t, n, o) {
  e.addEventListener(t, n, o);
}
function uu(e, t, n, o) {
  e.removeEventListener(t, n, o);
}
const Bs = /* @__PURE__ */ Symbol("_vei");
function au(e, t, n, o, s = null) {
  const r = e[Bs] || (e[Bs] = {}), i = r[t];
  if (o && i)
    i.value = process.env.NODE_ENV !== "production" ? Ks(o, t) : o;
  else {
    const [l, u] = pu(t);
    if (o) {
      const p = r[t] = gu(
        process.env.NODE_ENV !== "production" ? Ks(o, t) : o,
        s
      );
      cu(e, l, p, u);
    } else i && (uu(e, l, i, u), r[t] = void 0);
  }
}
const fu = /(Once|Passive|Capture)$/, du = /^on:?(?:Once|Passive|Capture)$/;
function pu(e) {
  let t, n;
  for (; (n = e.match(fu)) && !du.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : pt(e.slice(2)), t];
}
let ho = 0;
const hu = /* @__PURE__ */ Promise.resolve(), mu = () => ho || (hu.then(() => ho = 0), ho = Date.now());
function gu(e, t) {
  const n = (o) => {
    if (!o._vts)
      o._vts = Date.now();
    else if (o._vts <= n.attached)
      return;
    const s = n.value;
    if (A(s)) {
      const r = o.stopImmediatePropagation;
      o.stopImmediatePropagation = () => {
        r.call(o), o._stopped = !0;
      };
      const i = s.slice(), l = [o];
      for (let u = 0; u < i.length && !o._stopped; u++) {
        const p = i[u];
        p && He(
          p,
          t,
          5,
          l
        );
      }
    } else
      He(
        s,
        t,
        5,
        [o]
      );
  };
  return n.value = e, n.attached = mu(), n;
}
function Ks(e, t) {
  return $(e) || A(e) ? e : (it(
    `Wrong type passed as event handler to ${t} - did you forget @ or : in front of your prop?
Expected function or array of functions, received type ${typeof e}.`
  ), ce);
}
const Ws = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, vu = (e, t, n, o, s, r) => {
  const i = s === "svg";
  t === "class" ? eu(e, o, i) : t === "style" ? su(e, n, o) : an(t) ? tn(t) || au(e, t, n, o, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : _u(e, t, o, i)) ? (Us(e, t, o), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ks(e, t, o, i, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Eu(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !Q(o))) ? Us(e, ye(t), o, r, t) : (t === "true-value" ? e._trueValue = o : t === "false-value" && (e._falseValue = o), ks(e, t, o, i));
};
function _u(e, t, n, o) {
  if (o)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Ws(t) && $(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const s = e.tagName;
    if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE")
      return !1;
  }
  return Ws(t) && Q(n) ? !1 : t in e;
}
function Eu(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const o = ye(t);
  return Array.isArray(n) ? n.some((s) => ye(s) === o) : Object.keys(n).some((s) => ye(s) === o);
}
const bu = /* @__PURE__ */ te({ patchProp: vu }, Zc);
let Gs;
function yu() {
  return Gs || (Gs = Vc(bu));
}
const Nu = ((...e) => {
  const t = yu().createApp(...e);
  process.env.NODE_ENV !== "production" && (wu(t), Du(t));
  const { mount: n } = t;
  return t.mount = (o) => {
    const s = xu(o);
    if (!s) return;
    const r = t._component;
    !$(r) && !r.render && !r.template && (r.template = s.innerHTML), s.nodeType === 1 && (s.textContent = "");
    const i = n(s, !1, Ou(s));
    return s instanceof Element && (s.removeAttribute("v-cloak"), s.setAttribute("data-v-app", "")), i;
  }, t;
});
function Ou(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function wu(e) {
  Object.defineProperty(e.config, "isNativeTag", {
    value: (t) => Di(t) || xi(t) || Vi(t),
    writable: !1
  });
}
function Du(e) {
  {
    const t = e.config.isCustomElement;
    Object.defineProperty(e.config, "isCustomElement", {
      get() {
        return t;
      },
      set() {
        it(
          "The `isCustomElement` config option is deprecated. Use `compilerOptions.isCustomElement` instead."
        );
      }
    });
    const n = e.config.compilerOptions, o = 'The `compilerOptions` config option is only respected when using a build of Vue.js that includes the runtime compiler (aka "full build"). Since you are using the runtime-only build, `compilerOptions` must be passed to `@vue/compiler-dom` in the build setup instead.\n- For vue-loader: pass it via vue-loader\'s `compilerOptions` loader option.\n- For vue-cli: see https://cli.vuejs.org/guide/webpack.html#modifying-options-of-a-loader\n- For vite: pass it via @vitejs/plugin-vue options. See https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue#example-for-passing-options-to-vuecompiler-sfc';
    Object.defineProperty(e.config, "compilerOptions", {
      get() {
        return it(o), n;
      },
      set() {
        it(o);
      }
    });
  }
}
function xu(e) {
  if (Q(e)) {
    const t = document.querySelector(e);
    return process.env.NODE_ENV !== "production" && !t && it(
      `Failed to mount app: mount target selector "${e}" returned null.`
    ), t;
  }
  return process.env.NODE_ENV !== "production" && window.ShadowRoot && e instanceof window.ShadowRoot && e.mode === "closed" && it(
    'mounting on a ShadowRoot with `{mode: "closed"}` may lead to unpredictable bugs'
  ), e;
}
function Vu() {
  Yc();
}
process.env.NODE_ENV !== "production" && Vu();
const Su = { class: "ur-shell" }, Cu = { style: { padding: "10px", background: "#e6eef8", color: "#172b45" } }, Tu = { class: "ur-top" }, Pu = { class: "ur-nav" }, Au = {
  key: 0,
  class: "ur-execute"
}, Mu = { class: "ur-left" }, $u = {
  class: "ur-empty",
  style: { "overflow-wrap": "anywhere", padding: "12px" }
}, Iu = { class: "ur-big-controls" }, Ru = ["disabled"], ju = ["disabled"], Fu = ["disabled"], Lu = { class: "ur-muted" }, Hu = {
  key: 0,
  role: "status",
  style: { padding: "8px", "overflow-wrap": "anywhere" }
}, ku = { class: "ur-variables" }, Uu = { class: "ur-row" }, Bu = {
  key: 1,
  class: "ur-install"
}, Ku = {
  key: 2,
  class: "ur-move"
}, Wu = { class: "ur-footer" }, Gu = { class: "ur-diagnostics" }, qu = ["disabled"], zu = { key: 0 }, Yu = { key: 1 }, Ju = { class: "ur-devices" }, Xu = { key: 0 }, Zu = {
  class: "ur-diagnostics",
  style: { "margin-top": "12px" }
}, Qu = ["disabled"], ea = ["disabled"], ta = { key: 0 }, na = {
  key: 0,
  class: "warn"
}, oa = {
  key: 1,
  class: "warn"
}, sa = {
  key: 2,
  class: "warn"
}, ra = { key: 3 }, ia = { style: { "overflow-x": "auto" } }, la = { style: { width: "100%", "border-collapse": "collapse", "text-align": "left" } }, ca = { style: { padding: "6px", "border-bottom": "1px solid #bbb" } }, ua = { style: { padding: "6px", "border-bottom": "1px solid #bbb" } }, aa = { style: { padding: "6px", "border-bottom": "1px solid #bbb" } }, fa = {
  class: "ur-diagnostics",
  style: { "margin-top": "12px" }
}, da = ["disabled"], pa = ["disabled"], ha = ["disabled"], ma = /* @__PURE__ */ $l({
  __name: "App",
  setup(e) {
    const t = /* @__PURE__ */ Oe(null), n = /* @__PURE__ */ Oe(!1), o = /* @__PURE__ */ Oe(!1), s = /* @__PURE__ */ Oe(null), r = /* @__PURE__ */ Oe(!1), i = /* @__PURE__ */ Oe("");
    async function l() {
      try {
        const R = await fetch("/api/montagem/mapa");
        if (!R.ok) throw Error("HTTP " + R.status);
        s.value = await R.json(), i.value = "";
      } catch (R) {
        i.value = String(R);
      }
    }
    const u = /* @__PURE__ */ Oe(null), p = /* @__PURE__ */ Oe("");
    async function f(R = "principal") {
      if (!o.value) {
        o.value = !0;
        try {
          const m = await fetch("/api/montagem/valores?grupo=" + R, { signal: AbortSignal.timeout(17e3) });
          if (!m.ok) throw Error("HTTP " + m.status);
          u.value = await m.json(), p.value = u.value.connected ? "" : u.value.error || "CLP não conectado";
        } catch (m) {
          u.value = null, p.value = String(m);
        } finally {
          o.value = !1;
        }
      }
    }
    const d = /* @__PURE__ */ Oe("Backend de diagnóstico não conectado. Execute npm.cmd run diagnostico em outro terminal.");
    let g;
    async function C() {
      if (!n.value) {
        n.value = !0;
        try {
          const R = await fetch("/api/status", { signal: AbortSignal.timeout(22e3) });
          if (!R.ok) throw new Error("HTTP " + R.status);
          t.value = await R.json(), d.value = t.value.version === "smart40-v5-controle-supervisionado" ? "" : "Atenção: backend de outra versão. Pare o servidor antigo e inicie o desta pasta.";
        } catch (R) {
          d.value = "Backend indisponível: " + String(R), t.value = null;
        } finally {
          n.value = !1;
        }
      }
    }
    Ir(() => {
      l(), C(), g = setInterval(C, 15e3);
    });
    const x = /* @__PURE__ */ Oe("executar"), S = Sn(() => t.value?.dashboard), ee = { play: "Iniciar", pause: "Pausar", stop: "Parar" }, G = /* @__PURE__ */ Oe(!1), K = /* @__PURE__ */ Oe(""), L = Sn(() => t.value?.controlCommissioned === !0 && !d.value);
    async function Ee(R) {
      if (!(G.value || !L.value) && window.confirm(ee[R] + " o programa físico? Confirme somente em operação supervisionada, conforme o procedimento da estação.")) {
        G.value = !0, K.value = "Verificando pré-condições no CLP e no UR...";
        try {
          const m = await fetch("/api/robo/comando?acao=" + R, { method: "POST", headers: { "X-Smart40-Confirmacao": "operador-supervisionado" }, signal: AbortSignal.timeout(3e4) }), M = await m.json();
          K.value = m.ok && M.ok ? M.message + " " + M.response : "Não autorizado ou não confirmado: " + (M.error || "HTTP " + m.status);
        } catch (m) {
          K.value = "Resposta não confirmada. Confira o pendant antes de repetir. " + String(m);
        } finally {
          G.value = !1, await C();
        }
      }
    }
    const H = /* @__PURE__ */ Oe("STOPPED"), fe = (R) => {
      R === "play" ? H.value = "PLAYING" : R === "pause" && H.value === "PLAYING" ? H.value = "PAUSED" : R === "stop" && (H.value = "STOPPED");
    }, j = Sn(() => [
      { name: "Modelo informado", value: S.value?.robotmodel },
      { name: "Versão PolyScope", value: S.value?.polyscope },
      { name: "Controle remoto (consulta)", value: S.value?.remote },
      { name: "Modo do robô", value: S.value?.robotmode },
      { name: "Programa em execução", value: S.value?.running },
      { name: "Estado de segurança", value: S.value?.safetystatus },
      { name: "Estado do programa", value: S.value?.programState },
      { name: "Programa carregado", value: S.value?.loadedProgram }
    ]);
    return Rr(() => {
      g && clearInterval(g);
    }), (R, m) => (ne(), oe(ae, null, [
      y("div", Su, [
        y("div", Cu, [
          m[13] || (m[13] = y("b", null, "Robô físico · monitoramento real:", -1)),
          ge(" " + k(S.value?.robotmode || "Estado não confirmado") + " · " + k(S.value?.safetystatus || "Segurança não confirmada"), 1)
        ]),
        y("div", Tu, [
          y("div", Pu, [
            y("button", {
              class: dt({ selected: x.value === "executar" }),
              onClick: m[0] || (m[0] = (M) => x.value = "executar")
            }, [...m[14] || (m[14] = [
              y("b", { class: "ur-logo" }, "UR", -1),
              y("small", null, "Executar", -1)
            ])], 2),
            y("button", {
              class: dt({ selected: x.value === "programa" }),
              onClick: m[1] || (m[1] = (M) => x.value = "programa")
            }, [...m[15] || (m[15] = [
              y("span", null, "▤", -1),
              y("small", null, "Programa", -1)
            ])], 2),
            y("button", {
              class: dt({ selected: x.value === "instalacao" }),
              onClick: m[2] || (m[2] = (M) => x.value = "instalacao")
            }, [...m[16] || (m[16] = [
              y("span", null, "⚒", -1),
              y("small", null, "Instalação", -1)
            ])], 2),
            y("button", {
              class: dt({ selected: x.value === "mover" }),
              onClick: m[3] || (m[3] = (M) => x.value = "mover")
            }, [...m[17] || (m[17] = [
              y("span", null, "✥", -1),
              y("small", null, "Mover", -1)
            ])], 2)
          ]),
          m[18] || (m[18] = y("div", { class: "ur-file" }, [
            ge("SMART 4.0 · Estação de montagem"),
            y("small", null, "Controlador real · rede da bancada")
          ], -1))
        ]),
        x.value === "executar" || x.value === "programa" ? (ne(), oe("div", Au, [
          y("div", Mu, [
            m[19] || (m[19] = y("div", { class: "ur-heading" }, "Programa real", -1)),
            y("div", $u, k(S.value?.loadedProgram || "Não confirmado"), 1),
            m[20] || (m[20] = y("p", { class: "ur-muted" }, "Estado informado pelo controlador", -1)),
            y("strong", null, k(S.value?.programState || "Não confirmado"), 1),
            m[21] || (m[21] = y("div", { class: "ur-heading control" }, "Controle de programa · supervisionado", -1)),
            y("div", Iu, [
              y("button", {
                disabled: !L.value || G.value,
                class: "round-play",
                title: "Iniciar programa",
                onClick: m[4] || (m[4] = (M) => Ee("play"))
              }, "▶", 8, Ru),
              y("button", {
                disabled: !L.value || G.value,
                title: "Pausar programa",
                onClick: m[5] || (m[5] = (M) => Ee("pause"))
              }, "Ⅱ", 8, ju),
              y("button", {
                disabled: !L.value || G.value,
                class: "round-stop",
                title: "Parar programa",
                onClick: m[6] || (m[6] = (M) => Ee("stop"))
              }, "■", 8, Fu)
            ]),
            y("p", Lu, k(L.value ? "Pré-condições verificadas antes de cada comando." : "Controle físico não comissionado."), 1),
            K.value ? (ne(), oe("p", Hu, k(K.value), 1)) : $e("", !0)
          ]),
          y("div", ku, [
            m[23] || (m[23] = y("div", { class: "ur-heading" }, "Dados reais do controlador", -1)),
            (ne(!0), oe(ae, null, uo(j.value, (M) => (ne(), oe("div", {
              key: M.name,
              class: "ur-row"
            }, [
              y("b", null, k(M.name), 1),
              y("p", null, k(M.value || "Não confirmado"), 1)
            ]))), 128)),
            y("div", Uu, [
              m[22] || (m[22] = y("b", null, "Última consulta", -1)),
              y("p", null, k(t.value?.timestamp ? new Date(t.value.timestamp).toLocaleString() : "Sem leitura"), 1)
            ])
          ])
        ])) : x.value === "instalacao" ? (ne(), oe("div", Bu, [...m[24] || (m[24] = [
          Ps('<div class="ur-side"><div class="ur-sideitem on">SCHUNK EGH</div></div><div class="ur-installmain"><div class="ur-heading">Garra física</div><div class="ur-placeholder"><p>IP: configurado na rede da bancada</p><p>Posição, curso e estado da garra: não medidos pela aplicação.</p><p>Utilize o URCap original no pendant físico sob supervisão.</p><button disabled>Abrir</button> <button disabled>Fechar</button></div></div>', 2)
        ])])) : (ne(), oe("div", Ku, [...m[25] || (m[25] = [
          y("h2", null, "Movimentação física", -1),
          y("p", null, "Posição e velocidade reais não disponíveis nesta interface.", -1),
          y("p", null, "Movimente somente pelo Teach Pendant original, sob supervisão.", -1),
          y("button", { disabled: "" }, "Mover robô", -1)
        ])])),
        y("div", Wu, [
          y("span", null, k(S.value?.robotmode || "Estado não confirmado"), 1),
          m[26] || (m[26] = y("span", null, "Monitoramento real · controle supervisionado", -1)),
          m[27] || (m[27] = y("span", null, "Velocidade: não medida", -1))
        ])
      ]),
      y("section", Gu, [
        m[30] || (m[30] = y("h3", null, "Diagnóstico da rede da bancada · SOMENTE LEITURA", -1)),
        m[31] || (m[31] = y("p", null, "Esta seção mostra somente dados consultados. O controle de programa é separado e depende de comissionamento presencial.", -1)),
        y("button", {
          disabled: n.value,
          onClick: C
        }, k(n.value ? "Consultando equipamentos..." : "Atualizar conexões"), 9, qu),
        t.value ? (ne(), oe("p", zu, [
          y("small", null, "Última consulta: " + k(new Date(t.value.timestamp).toLocaleString()), 1)
        ])) : $e("", !0),
        d.value ? (ne(), oe("p", Yu, k(d.value), 1)) : $e("", !0),
        t.value ? (ne(), oe(ae, { key: 2 }, [
          y("div", Ju, [
            (ne(!0), oe(ae, null, uo(t.value.devices, (M) => (ne(), oe("div", {
              key: M.name
            }, [
              y("b", null, k(M.name), 1),
              y("code", null, k(M.ip), 1),
              y("span", {
                class: dt(M.status === "acessível" ? "ok" : "warn")
              }, k(M.status), 3),
              y("small", null, k(M.detail), 1)
            ]))), 128))
          ]),
          t.value.dashboard ? (ne(), oe("p", Xu, [
            m[28] || (m[28] = y("b", null, "Estado real informado pelo controlador:", -1)),
            ge(" " + k(t.value.dashboard.robotmode) + " · " + k(t.value.dashboard.running) + " · " + k(t.value.dashboard.safetystatus) + " · " + k(t.value.dashboard.programState) + " · " + k(t.value.dashboard.loadedProgram), 1)
          ])) : $e("", !0),
          m[29] || (m[29] = y("small", null, '"Não testado" não significa desconectado: não há porta de diagnóstico confirmada. Uma porta TCP acessível não confirma operação segura.', -1))
        ], 64)) : $e("", !0)
      ]),
      y("section", Zu, [
        m[38] || (m[38] = y("h3", null, "Integração MONTAGEM · Mapa real do Node-RED", -1)),
        m[39] || (m[39] = y("p", null, [
          y("b", null, "Origem:"),
          ge(" flows (1).json — CLP S7 da estação (rede da bancada), rack 0, slot 1.")
        ], -1)),
        m[40] || (m[40] = y("p", null, [
          ge("Os endereços abaixo foram extraídos do fluxo real. Os valores são consultados diretamente no CLP quando a conexão S7 estiver disponível. "),
          y("b", null, "Não são realizadas escritas no CLP.")
        ], -1)),
        y("button", {
          disabled: o.value,
          onClick: m[7] || (m[7] = (M) => {
            l(), f("principal");
          })
        }, k(o.value ? "Consultando CLP..." : "Atualizar mapa e valores reais"), 9, Qu),
        m[41] || (m[41] = ge()),
        y("button", {
          disabled: o.value,
          onClick: m[8] || (m[8] = (M) => f("ihm"))
        }, "Consultar sinais da IHM", 8, ea),
        m[42] || (m[42] = y("p", null, [
          y("small", null, "Use um grupo por vez, com 30 segundos entre consultas. Dados de monitoramento não são autorização de movimento.")
        ], -1)),
        y("p", null, [
          m[32] || (m[32] = y("b", null, "Leitura S7:", -1)),
          ge(" " + k(u.value?.connected ? "Conectado · leitura real" : "Sem conexão") + " ", 1),
          u.value?.connected ? (ne(), oe("span", ta, " · " + k(u.value.group) + " · " + k(u.value.readCount) + " variáveis · " + k(u.value.timestamp) + " · " + k(u.value.cached ? "cache" : "nova consulta"), 1)) : $e("", !0)
        ]),
        u.value?.connected && u.value.values?.segurancaOK === !1 ? (ne(), oe("p", na, [...m[33] || (m[33] = [
          y("b", null, "segurancaOK = false:", -1),
          ge(" sinal deve ser conferido com o responsável pela estação; não inverter nem forçar.", -1)
        ])])) : $e("", !0),
        u.value?.connected && u.value.values?.condicaoIniciar === !1 ? (ne(), oe("p", oa, [...m[34] || (m[34] = [
          y("b", null, "condicaoIniciar = false:", -1),
          ge(" condição de início não sinalizada.", -1)
        ])])) : $e("", !0),
        p.value ? (ne(), oe("p", sa, k(p.value), 1)) : $e("", !0),
        i.value ? (ne(), oe("p", ra, k(i.value), 1)) : $e("", !0),
        s.value ? (ne(), oe(ae, { key: 4 }, [
          y("p", null, [
            m[35] || (m[35] = y("b", null, "Variáveis mapeadas:", -1)),
            ge(" " + k(s.value.allVariables.length) + " · ", 1),
            m[36] || (m[36] = y("b", null, "Valores ao vivo:", -1)),
            ge(" " + k(u.value?.connected ? "última leitura manual (cache de 30 segundos)" : "aguardando consulta manual") + ".", 1)
          ]),
          y("div", ia, [
            y("table", la, [
              m[37] || (m[37] = y("thead", null, [
                y("tr", null, [
                  y("th", null, "Variável do CLP"),
                  y("th", null, "Endereço S7"),
                  y("th", null, "Valor real")
                ])
              ], -1)),
              y("tbody", null, [
                (ne(!0), oe(ae, null, uo(r.value ? s.value.allVariables : s.value.variables, (M) => (ne(), oe("tr", {
                  key: M.name
                }, [
                  y("td", ca, k(M.name), 1),
                  y("td", ua, [
                    y("code", null, k(M.addr), 1)
                  ]),
                  y("td", aa, k(u.value?.connected && Object.prototype.hasOwnProperty.call(u.value.values, M.name) ? String(u.value.values[M.name]) : "Sem leitura"), 1)
                ]))), 128))
              ])
            ])
          ]),
          y("button", {
            onClick: m[9] || (m[9] = (M) => r.value = !r.value)
          }, k(r.value ? "Mostrar principais" : "Mostrar todas as variáveis"), 1)
        ], 64)) : $e("", !0)
      ]),
      m[47] || (m[47] = Ps('<section class="ur-diagnostics" style="margin-top:12px;"><h3>Controle físico · Robô UR / Garra SCHUNK</h3><p><b>Preparado para integração, mas bloqueado.</b> O mapa S7 não contém a especificação dos comandos seguros de movimento do UR nem do protocolo de acionamento da EGH. Não há comandos físicos implementados.</p><div style="display:flex;gap:10px;flex-wrap:wrap;"><button disabled title="Aguardando programa e intertravamentos validados">Mover robô real — bloqueado</button><button disabled title="Aguardando interface e intertravamentos validados">Abrir garra real — bloqueado</button><button disabled title="Aguardando interface e intertravamentos validados">Fechar garra real — bloqueado</button></div><p><small>Movimento direto e garra continuam indisponíveis. O controle de programa não substitui o pendant físico, o circuito de segurança nem a parada de emergência.</small></p></section>', 1)),
      y("section", fa, [
        m[44] || (m[44] = y("h3", null, "Demonstração local · SEM COMUNICAÇÃO COM A MÁQUINA", -1)),
        y("p", null, [
          m[43] || (m[43] = ge("Teste visual separado do robô real. Estado simulado: ", -1)),
          y("b", null, k(H.value), 1)
        ]),
        y("button", {
          disabled: H.value === "PLAYING",
          onClick: m[10] || (m[10] = (M) => fe("play"))
        }, "Play (simulação)", 8, da),
        m[45] || (m[45] = ge()),
        y("button", {
          disabled: H.value !== "PLAYING",
          onClick: m[11] || (m[11] = (M) => fe("pause"))
        }, "Pause (simulação)", 8, pa),
        m[46] || (m[46] = ge()),
        y("button", {
          disabled: H.value === "STOPPED",
          onClick: m[12] || (m[12] = (M) => fe("stop"))
        }, "Stop (simulação)", 8, ha)
      ]),
      m[48] || (m[48] = y("div", { class: "ur-outside" }, "ESTAÇÃO DE MONTAGEM · MONITORAMENTO REAL · CONTROLE SUPERVISIONADO", -1))
    ], 64));
  }
});
let Un = null, Ao = null;
async function va() {
  return Promise.resolve();
}
async function _a(e = {}) {
  Ao = e.domElement || document.getElementById("app") || document.body, Un = Nu(ma), Un.mount(Ao);
}
async function Ea() {
  Un?.unmount(), Un = null, Ao = null;
}
export {
  va as bootstrap,
  _a as mount,
  Ea as unmount
};
//# sourceMappingURL=smart40-robo-ur.js.map
