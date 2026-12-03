var Qs = { exports: {} }, hu = {};
var Vv;
function xE() {
  if (Vv) return hu;
  Vv = 1;
  var o = /* @__PURE__ */ Symbol.for("react.transitional.element"), r = /* @__PURE__ */ Symbol.for("react.fragment");
  function f(d, T, b) {
    var M = null;
    if (b !== void 0 && (M = "" + b), T.key !== void 0 && (M = "" + T.key), "key" in T) {
      b = {};
      for (var G in T)
        G !== "key" && (b[G] = T[G]);
    } else b = T;
    return T = b.ref, {
      $$typeof: o,
      type: d,
      key: M,
      ref: T !== void 0 ? T : null,
      props: b
    };
  }
  return hu.Fragment = r, hu.jsx = f, hu.jsxs = f, hu;
}
var Yv;
function RE() {
  return Yv || (Yv = 1, Qs.exports = xE()), Qs.exports;
}
var i = RE(), Zs = { exports: {} }, gu = {}, Ks = { exports: {} }, Js = {};
var Xv;
function jE() {
  return Xv || (Xv = 1, (function(o) {
    function r(U, B) {
      var q = U.length;
      U.push(B);
      e: for (; 0 < q; ) {
        var I = q - 1 >>> 1, ue = U[I];
        if (0 < T(ue, B))
          U[I] = B, U[q] = ue, q = I;
        else break e;
      }
    }
    function f(U) {
      return U.length === 0 ? null : U[0];
    }
    function d(U) {
      if (U.length === 0) return null;
      var B = U[0], q = U.pop();
      if (q !== B) {
        U[0] = q;
        e: for (var I = 0, ue = U.length, Ke = ue >>> 1; I < Ke; ) {
          var it = 2 * (I + 1) - 1, Wt = U[it], h = it + 1, D = U[h];
          if (0 > T(Wt, q))
            h < ue && 0 > T(D, Wt) ? (U[I] = D, U[h] = q, I = h) : (U[I] = Wt, U[it] = q, I = it);
          else if (h < ue && 0 > T(D, q))
            U[I] = D, U[h] = q, I = h;
          else break e;
        }
      }
      return B;
    }
    function T(U, B) {
      var q = U.sortIndex - B.sortIndex;
      return q !== 0 ? q : U.id - B.id;
    }
    if (o.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var b = performance;
      o.unstable_now = function() {
        return b.now();
      };
    } else {
      var M = Date, G = M.now();
      o.unstable_now = function() {
        return M.now() - G;
      };
    }
    var C = [], R = [], z = 1, p = null, j = 3, H = !1, $ = !1, te = !1, ne = !1, he = typeof setTimeout == "function" ? setTimeout : null, K = typeof clearTimeout == "function" ? clearTimeout : null, le = typeof setImmediate < "u" ? setImmediate : null;
    function V(U) {
      for (var B = f(R); B !== null; ) {
        if (B.callback === null) d(R);
        else if (B.startTime <= U)
          d(R), B.sortIndex = B.expirationTime, r(C, B);
        else break;
        B = f(R);
      }
    }
    function ce(U) {
      if (te = !1, V(U), !$)
        if (f(C) !== null)
          $ = !0, pe || (pe = !0, se());
        else {
          var B = f(R);
          B !== null && Q(ce, B.startTime - U);
        }
    }
    var pe = !1, w = -1, W = 5, _e = -1;
    function ua() {
      return ne ? !0 : !(o.unstable_now() - _e < W);
    }
    function oa() {
      if (ne = !1, pe) {
        var U = o.unstable_now();
        _e = U;
        var B = !0;
        try {
          e: {
            $ = !1, te && (te = !1, K(w), w = -1), H = !0;
            var q = j;
            try {
              a: {
                for (V(U), p = f(C); p !== null && !(p.expirationTime > U && ua()); ) {
                  var I = p.callback;
                  if (typeof I == "function") {
                    p.callback = null, j = p.priorityLevel;
                    var ue = I(
                      p.expirationTime <= U
                    );
                    if (U = o.unstable_now(), typeof ue == "function") {
                      p.callback = ue, V(U), B = !0;
                      break a;
                    }
                    p === f(C) && d(C), V(U);
                  } else d(C);
                  p = f(C);
                }
                if (p !== null) B = !0;
                else {
                  var Ke = f(R);
                  Ke !== null && Q(
                    ce,
                    Ke.startTime - U
                  ), B = !1;
                }
              }
              break e;
            } finally {
              p = null, j = q, H = !1;
            }
            B = void 0;
          }
        } finally {
          B ? se() : pe = !1;
        }
      }
    }
    var se;
    if (typeof le == "function")
      se = function() {
        le(oa);
      };
    else if (typeof MessageChannel < "u") {
      var Ye = new MessageChannel(), Ue = Ye.port2;
      Ye.port1.onmessage = oa, se = function() {
        Ue.postMessage(null);
      };
    } else
      se = function() {
        he(oa, 0);
      };
    function Q(U, B) {
      w = he(function() {
        U(o.unstable_now());
      }, B);
    }
    o.unstable_IdlePriority = 5, o.unstable_ImmediatePriority = 1, o.unstable_LowPriority = 4, o.unstable_NormalPriority = 3, o.unstable_Profiling = null, o.unstable_UserBlockingPriority = 2, o.unstable_cancelCallback = function(U) {
      U.callback = null;
    }, o.unstable_forceFrameRate = function(U) {
      0 > U || 125 < U ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : W = 0 < U ? Math.floor(1e3 / U) : 5;
    }, o.unstable_getCurrentPriorityLevel = function() {
      return j;
    }, o.unstable_next = function(U) {
      switch (j) {
        case 1:
        case 2:
        case 3:
          var B = 3;
          break;
        default:
          B = j;
      }
      var q = j;
      j = B;
      try {
        return U();
      } finally {
        j = q;
      }
    }, o.unstable_requestPaint = function() {
      ne = !0;
    }, o.unstable_runWithPriority = function(U, B) {
      switch (U) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          U = 3;
      }
      var q = j;
      j = U;
      try {
        return B();
      } finally {
        j = q;
      }
    }, o.unstable_scheduleCallback = function(U, B, q) {
      var I = o.unstable_now();
      switch (typeof q == "object" && q !== null ? (q = q.delay, q = typeof q == "number" && 0 < q ? I + q : I) : q = I, U) {
        case 1:
          var ue = -1;
          break;
        case 2:
          ue = 250;
          break;
        case 5:
          ue = 1073741823;
          break;
        case 4:
          ue = 1e4;
          break;
        default:
          ue = 5e3;
      }
      return ue = q + ue, U = {
        id: z++,
        callback: B,
        priorityLevel: U,
        startTime: q,
        expirationTime: ue,
        sortIndex: -1
      }, q > I ? (U.sortIndex = q, r(R, U), f(C) === null && U === f(R) && (te ? (K(w), w = -1) : te = !0, Q(ce, q - I))) : (U.sortIndex = ue, r(C, U), $ || H || ($ = !0, pe || (pe = !0, se()))), U;
    }, o.unstable_shouldYield = ua, o.unstable_wrapCallback = function(U) {
      var B = j;
      return function() {
        var q = j;
        j = B;
        try {
          return U.apply(this, arguments);
        } finally {
          j = q;
        }
      };
    };
  })(Js)), Js;
}
var qv;
function CE() {
  return qv || (qv = 1, Ks.exports = jE()), Ks.exports;
}
var Is = { exports: {} }, ae = {};
var wv;
function ME() {
  if (wv) return ae;
  wv = 1;
  var o = /* @__PURE__ */ Symbol.for("react.transitional.element"), r = /* @__PURE__ */ Symbol.for("react.portal"), f = /* @__PURE__ */ Symbol.for("react.fragment"), d = /* @__PURE__ */ Symbol.for("react.strict_mode"), T = /* @__PURE__ */ Symbol.for("react.profiler"), b = /* @__PURE__ */ Symbol.for("react.consumer"), M = /* @__PURE__ */ Symbol.for("react.context"), G = /* @__PURE__ */ Symbol.for("react.forward_ref"), C = /* @__PURE__ */ Symbol.for("react.suspense"), R = /* @__PURE__ */ Symbol.for("react.memo"), z = /* @__PURE__ */ Symbol.for("react.lazy"), p = /* @__PURE__ */ Symbol.for("react.activity"), j = /* @__PURE__ */ Symbol.for("react.view_transition"), H = Symbol.iterator;
  function $(h) {
    return h === null || typeof h != "object" ? null : (h = H && h[H] || h["@@iterator"], typeof h == "function" ? h : null);
  }
  var te = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, ne = Object.assign, he = {};
  function K(h, D, P) {
    this.props = h, this.context = D, this.refs = he, this.updater = P || te;
  }
  K.prototype.isReactComponent = {}, K.prototype.setState = function(h, D) {
    if (typeof h != "object" && typeof h != "function" && h != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, h, D, "setState");
  }, K.prototype.forceUpdate = function(h) {
    this.updater.enqueueForceUpdate(this, h, "forceUpdate");
  };
  function le() {
  }
  le.prototype = K.prototype;
  function V(h, D, P) {
    this.props = h, this.context = D, this.refs = he, this.updater = P || te;
  }
  var ce = V.prototype = new le();
  ce.constructor = V, ne(ce, K.prototype), ce.isPureReactComponent = !0;
  var pe = Array.isArray;
  function w() {
  }
  var W = { H: null, A: null, T: null, S: null }, _e = Object.prototype.hasOwnProperty;
  function ua(h, D, P) {
    var F = P.ref;
    return {
      $$typeof: o,
      type: h,
      key: D,
      ref: F !== void 0 ? F : null,
      props: P
    };
  }
  function oa(h, D) {
    return ua(h.type, D, h.props);
  }
  function se(h) {
    return typeof h == "object" && h !== null && h.$$typeof === o;
  }
  function Ye(h) {
    var D = { "=": "=0", ":": "=2" };
    return "$" + h.replace(/[=:]/g, function(P) {
      return D[P];
    });
  }
  var Ue = /\/+/g;
  function Q(h, D) {
    return typeof h == "object" && h !== null && h.key != null ? Ye("" + h.key) : D.toString(36);
  }
  function U(h) {
    switch (h.status) {
      case "fulfilled":
        return h.value;
      case "rejected":
        throw h.reason;
      default:
        switch (typeof h.status == "string" ? h.then(w, w) : (h.status = "pending", h.then(
          function(D) {
            h.status === "pending" && (h.status = "fulfilled", h.value = D);
          },
          function(D) {
            h.status === "pending" && (h.status = "rejected", h.reason = D);
          }
        )), h.status) {
          case "fulfilled":
            return h.value;
          case "rejected":
            throw h.reason;
        }
    }
    throw h;
  }
  function B(h, D, P, F, Ee) {
    var Ae = typeof h;
    (Ae === "undefined" || Ae === "boolean") && (h = null);
    var ye = !1;
    if (h === null) ye = !0;
    else
      switch (Ae) {
        case "bigint":
        case "string":
        case "number":
          ye = !0;
          break;
        case "object":
          switch (h.$$typeof) {
            case o:
            case r:
              ye = !0;
              break;
            case z:
              return ye = h._init, B(
                ye(h._payload),
                D,
                P,
                F,
                Ee
              );
          }
      }
    if (ye)
      return Ee = Ee(h), ye = F === "" ? "." + Q(h, 0) : F, pe(Ee) ? (P = "", ye != null && (P = ye.replace(Ue, "$&/") + "/"), B(Ee, D, P, "", function(ot) {
        return ot;
      })) : Ee != null && (se(Ee) && (Ee = oa(
        Ee,
        P + (Ee.key == null || h && h.key === Ee.key ? "" : ("" + Ee.key).replace(
          Ue,
          "$&/"
        ) + "/") + ye
      )), D.push(Ee)), 1;
    ye = 0;
    var Z = F === "" ? "." : F + ":";
    if (pe(h))
      for (var ee = 0; ee < h.length; ee++)
        F = h[ee], Ae = Z + Q(F, ee), ye += B(
          F,
          D,
          P,
          Ae,
          Ee
        );
    else if (ee = $(h), typeof ee == "function")
      for (h = ee.call(h), ee = 0; !(F = h.next()).done; )
        F = F.value, Ae = Z + Q(F, ee++), ye += B(
          F,
          D,
          P,
          Ae,
          Ee
        );
    else if (Ae === "object") {
      if (typeof h.then == "function")
        return B(
          U(h),
          D,
          P,
          F,
          Ee
        );
      throw D = String(h), Error(
        "Objects are not valid as a React child (found: " + (D === "[object Object]" ? "object with keys {" + Object.keys(h).join(", ") + "}" : D) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ye;
  }
  function q(h, D, P) {
    if (h == null) return h;
    var F = [], Ee = 0;
    return B(h, F, "", "", function(Ae) {
      return D.call(P, Ae, Ee++);
    }), F;
  }
  function I(h) {
    if (h._status === -1) {
      var D = h._result, P = D();
      P.then(
        function(F) {
          (h._status === 0 || h._status === -1) && (h._status = 1, h._result = F, P.status === void 0 && (P.status = "fulfilled", P.value = F));
        },
        function(F) {
          (h._status === 0 || h._status === -1) && (h._status = 2, h._result = F, P.status === void 0 && (P.status = "rejected", P.reason = F));
        }
      ), h._status === -1 && (h._status = 0, h._result = P);
    }
    if (h._status === 1) return h._result.default;
    throw h._result;
  }
  var ue = typeof reportError == "function" ? reportError : function(h) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var D = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof h == "object" && h !== null && typeof h.message == "string" ? String(h.message) : String(h),
        error: h
      });
      if (!window.dispatchEvent(D)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", h);
      return;
    }
    console.error(h);
  };
  function Ke(h) {
    var D = W.T, P = {};
    P.types = D !== null ? D.types : null, W.T = P;
    try {
      var F = h(), Ee = W.S;
      Ee !== null && Ee(P, F), typeof F == "object" && F !== null && typeof F.then == "function" && F.then(w, ue);
    } catch (Ae) {
      ue(Ae);
    } finally {
      D !== null && P.types !== null && (D.types = P.types), W.T = D;
    }
  }
  function it(h) {
    var D = W.T;
    if (D !== null) {
      var P = D.types;
      P === null ? D.types = [h] : P.indexOf(h) === -1 && P.push(h);
    } else Ke(it.bind(null, h));
  }
  var Wt = {
    map: q,
    forEach: function(h, D, P) {
      q(
        h,
        function() {
          D.apply(this, arguments);
        },
        P
      );
    },
    count: function(h) {
      var D = 0;
      return q(h, function() {
        D++;
      }), D;
    },
    toArray: function(h) {
      return q(h, function(D) {
        return D;
      }) || [];
    },
    only: function(h) {
      if (!se(h))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return h;
    }
  };
  return ae.Activity = p, ae.Children = Wt, ae.Component = K, ae.Fragment = f, ae.Profiler = T, ae.PureComponent = V, ae.StrictMode = d, ae.Suspense = C, ae.ViewTransition = j, ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = W, ae.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(h) {
      return W.H.useMemoCache(h);
    }
  }, ae.addTransitionType = it, ae.cache = function(h) {
    return function() {
      return h.apply(null, arguments);
    };
  }, ae.cacheSignal = function() {
    return null;
  }, ae.cloneElement = function(h, D, P) {
    if (h == null)
      throw Error(
        "The argument must be a React element, but you passed " + h + "."
      );
    var F = ne({}, h.props), Ee = h.key;
    if (D != null)
      for (Ae in D.key !== void 0 && (Ee = "" + D.key), D)
        !_e.call(D, Ae) || Ae === "key" || Ae === "__self" || Ae === "__source" || Ae === "ref" && D.ref === void 0 || (F[Ae] = D[Ae]);
    var Ae = arguments.length - 2;
    if (Ae === 1) F.children = P;
    else if (1 < Ae) {
      for (var ye = Array(Ae), Z = 0; Z < Ae; Z++)
        ye[Z] = arguments[Z + 2];
      F.children = ye;
    }
    return ua(h.type, Ee, F);
  }, ae.createContext = function(h) {
    return h = {
      $$typeof: M,
      _currentValue: h,
      _currentValue2: h,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, h.Provider = h, h.Consumer = {
      $$typeof: b,
      _context: h
    }, h;
  }, ae.createElement = function(h, D, P) {
    var F, Ee = {}, Ae = null;
    if (D != null)
      for (F in D.key !== void 0 && (Ae = "" + D.key), D)
        _e.call(D, F) && F !== "key" && F !== "__self" && F !== "__source" && (Ee[F] = D[F]);
    var ye = arguments.length - 2;
    if (ye === 1) Ee.children = P;
    else if (1 < ye) {
      for (var Z = Array(ye), ee = 0; ee < ye; ee++)
        Z[ee] = arguments[ee + 2];
      Ee.children = Z;
    }
    if (h && h.defaultProps)
      for (F in ye = h.defaultProps, ye)
        Ee[F] === void 0 && (Ee[F] = ye[F]);
    return ua(h, Ae, Ee);
  }, ae.createRef = function() {
    return { current: null };
  }, ae.forwardRef = function(h) {
    return { $$typeof: G, render: h };
  }, ae.isValidElement = se, ae.lazy = function(h) {
    return {
      $$typeof: z,
      _payload: { _status: -1, _result: h },
      _init: I
    };
  }, ae.memo = function(h, D) {
    return {
      $$typeof: R,
      type: h,
      compare: D === void 0 ? null : D
    };
  }, ae.startTransition = Ke, ae.unstable_useCacheRefresh = function() {
    return W.H.useCacheRefresh();
  }, ae.use = function(h) {
    return W.H.use(h);
  }, ae.useActionState = function(h, D, P) {
    return W.H.useActionState(h, D, P);
  }, ae.useCallback = function(h, D) {
    return W.H.useCallback(h, D);
  }, ae.useContext = function(h) {
    return W.H.useContext(h);
  }, ae.useDebugValue = function() {
  }, ae.useDeferredValue = function(h, D) {
    return W.H.useDeferredValue(h, D);
  }, ae.useEffect = function(h, D) {
    return W.H.useEffect(h, D);
  }, ae.useEffectEvent = function(h) {
    return W.H.useEffectEvent(h);
  }, ae.useId = function() {
    return W.H.useId();
  }, ae.useImperativeHandle = function(h, D, P) {
    return W.H.useImperativeHandle(h, D, P);
  }, ae.useInsertionEffect = function(h, D) {
    return W.H.useInsertionEffect(h, D);
  }, ae.useLayoutEffect = function(h, D) {
    return W.H.useLayoutEffect(h, D);
  }, ae.useMemo = function(h, D) {
    return W.H.useMemo(h, D);
  }, ae.useOptimistic = function(h, D) {
    return W.H.useOptimistic(h, D);
  }, ae.useReducer = function(h, D, P) {
    return W.H.useReducer(h, D, P);
  }, ae.useRef = function(h) {
    return W.H.useRef(h);
  }, ae.useState = function(h) {
    return W.H.useState(h);
  }, ae.useSyncExternalStore = function(h, D, P) {
    return W.H.useSyncExternalStore(
      h,
      D,
      P
    );
  }, ae.useTransition = function() {
    return W.H.useTransition();
  }, ae.version = "19.3.0", ae;
}
var Qv;
function sr() {
  return Qv || (Qv = 1, Is.exports = ME()), Is.exports;
}
var Ps = { exports: {} }, na = {};
var Zv;
function DE() {
  if (Zv) return na;
  Zv = 1;
  var o = sr();
  function r(z) {
    var p = "https://react.dev/errors/" + z;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var j = 2; j < arguments.length; j++)
        p += "&args[]=" + encodeURIComponent(arguments[j]);
    }
    return "Minified React error #" + z + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function f() {
  }
  var d = {
    d: {
      f,
      r: function() {
        throw Error(r(522));
      },
      D: f,
      C: f,
      L: f,
      m: f,
      X: f,
      S: f,
      M: f
    },
    p: 0,
    findDOMNode: null
  }, T = /* @__PURE__ */ Symbol.for("react.portal"), b = /* @__PURE__ */ Symbol.for("react.recoverable"), M = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function G(z, p, j) {
    var H = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: T,
      key: H == null ? null : H === M ? M : "" + H,
      children: z,
      containerInfo: p,
      implementation: j
    };
  }
  var C = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function R(z, p) {
    if (z === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return na.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = d, na.browser = function(z) {
    return { $$typeof: b, _reason: z };
  }, na.createPortal = function(z, p) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(r(299));
    return G(z, p, null, j);
  }, na.flushSync = function(z) {
    var p = C.T, j = d.p;
    try {
      if (C.T = null, d.p = 2, z) return z();
    } finally {
      C.T = p, d.p = j, d.d.f();
    }
  }, na.preconnect = function(z, p) {
    typeof z == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, d.d.C(z, p));
  }, na.prefetchDNS = function(z) {
    typeof z == "string" && d.d.D(z);
  }, na.preinit = function(z, p) {
    if (typeof z == "string" && p && typeof p.as == "string") {
      var j = p.as, H = R(j, p.crossOrigin), $ = typeof p.integrity == "string" ? p.integrity : void 0, te = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      j === "style" ? d.d.S(
        z,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: H,
          integrity: $,
          fetchPriority: te
        }
      ) : j === "script" && d.d.X(z, {
        crossOrigin: H,
        integrity: $,
        fetchPriority: te,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, na.preinitModule = function(z, p) {
    if (typeof z == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var j = R(
            p.as,
            p.crossOrigin
          );
          d.d.M(z, {
            crossOrigin: j,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
          });
        }
      } else p == null && d.d.M(z);
  }, na.preload = function(z, p) {
    if (typeof z == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var j = p.as, H = R(j, p.crossOrigin);
      d.d.L(z, j, {
        crossOrigin: H,
        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0,
        type: typeof p.type == "string" ? p.type : void 0,
        fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
        referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
        imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
        imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
        media: typeof p.media == "string" ? p.media : void 0
      });
    }
  }, na.preloadModule = function(z, p) {
    if (typeof z == "string")
      if (p) {
        var j = R(p.as, p.crossOrigin);
        d.d.m(z, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: j,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
        });
      } else d.d.m(z);
  }, na.requestFormReset = function(z) {
    d.d.r(z);
  }, na.unstable_batchedUpdates = function(z, p) {
    return z(p);
  }, na.useFormState = function(z, p, j) {
    return C.H.useFormState(z, p, j);
  }, na.useFormStatus = function() {
    return C.H.useHostTransitionStatus();
  }, na.version = "19.3.0", na;
}
var Kv;
function _E() {
  if (Kv) return Ps.exports;
  Kv = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (r) {
        console.error(r);
      }
  }
  return o(), Ps.exports = DE(), Ps.exports;
}
var Jv;
function zE() {
  if (Jv) return gu;
  Jv = 1;
  var o = CE(), r = sr(), f = _E();
  function d(e) {
    var a = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      a += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var t = 2; t < arguments.length; t++)
        a += "&args[]=" + encodeURIComponent(arguments[t]);
    }
    return "Minified React error #" + e + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function T(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function b(e) {
    for (var a = e, t = a; t && !t.alternate; )
      a = t, (a.flags & 4098) !== 0 && (e = a.return), t = a.return;
    for (; a.return; ) a = a.return;
    return a.tag === 3 ? e : null;
  }
  function M(e) {
    if (e.tag === 13) {
      var a = e.memoizedState;
      if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
    }
    return null;
  }
  function G(e) {
    if (e.tag === 31) {
      var a = e.memoizedState;
      if (a === null && (e = e.alternate, e !== null && (a = e.memoizedState)), a !== null) return a.dehydrated;
    }
    return null;
  }
  function C(e) {
    if (b(e) !== e)
      throw Error(d(188));
  }
  function R(e) {
    var a = e.alternate;
    if (!a) {
      if (a = b(e), a === null) throw Error(d(188));
      return a !== e ? null : e;
    }
    for (var t = e, l = a; ; ) {
      var n = t.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (l = n.return, l !== null) {
          t = l;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === t) return C(n), e;
          if (u === l) return C(n), a;
          u = u.sibling;
        }
        throw Error(d(188));
      }
      if (t.return !== l.return) t = n, l = u;
      else {
        for (var c = !1, s = n.child; s; ) {
          if (s === t) {
            c = !0, t = n, l = u;
            break;
          }
          if (s === l) {
            c = !0, l = n, t = u;
            break;
          }
          s = s.sibling;
        }
        if (!c) {
          for (s = u.child; s; ) {
            if (s === t) {
              c = !0, t = u, l = n;
              break;
            }
            if (s === l) {
              c = !0, l = u, t = n;
              break;
            }
            s = s.sibling;
          }
          if (!c) throw Error(d(189));
        }
      }
      if (t.alternate !== l) throw Error(d(190));
    }
    if (t.tag !== 3) throw Error(d(188));
    return t.stateNode.current === t ? e : a;
  }
  function z(e) {
    var a = e.tag;
    if (a === 5 || a === 26 || a === 27 || a === 6) return e;
    for (e = e.child; e !== null; ) {
      if (a = z(e), a !== null) return a;
      e = e.sibling;
    }
    return null;
  }
  function p(e, a, t, l, n, u) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && t(e, l, n, u) || (e.tag !== 22 || e.memoizedState === null) && (a || e.tag !== 5 && e.tag !== 27) && p(
        e.child,
        a,
        t,
        l,
        n,
        u
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function j(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function H(e) {
    var a = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (a = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return a;
  }
  function $(e) {
    var a = [null, null], t = j(e);
    return t === null || te(
      a,
      e,
      t.child,
      { foundSelf: !1 }
    ), a;
  }
  function te(e, a, t, l) {
    for (; t !== null; ) {
      if (t === a) l.foundSelf = !0;
      else if (t.tag === 5 || t.tag === 27 || t.tag === 6) {
        if (l.foundSelf) return e[1] = t, !0;
        e[0] = t;
      } else if ((t.tag !== 22 || t.memoizedState === null) && te(
        e,
        a,
        t.child,
        l
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function ne(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(d(559));
    }
  }
  var he = null, K = null;
  function le(e, a, t) {
    return e === t ? !0 : e === a ? (he = e, !0) : !1;
  }
  function V(e, a, t) {
    return e === t ? (K = e, !1) : e === a ? (K !== null && (he = e), !0) : !1;
  }
  function ce(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function pe(e, a, t) {
    for (var l = 0, n = e; n; n = t(n)) l++;
    n = 0;
    for (var u = a; u; u = t(u)) n++;
    for (; 0 < l - n; ) e = t(e), l--;
    for (; 0 < n - l; ) a = t(a), n--;
    for (; l--; ) {
      if (e === a || a !== null && e === a.alternate)
        return e;
      e = t(e), a = t(a);
    }
    return null;
  }
  var w = Object.assign, W = /* @__PURE__ */ Symbol.for("react.element"), _e = /* @__PURE__ */ Symbol.for("react.transitional.element"), ua = /* @__PURE__ */ Symbol.for("react.portal"), oa = /* @__PURE__ */ Symbol.for("react.fragment"), se = /* @__PURE__ */ Symbol.for("react.strict_mode"), Ye = /* @__PURE__ */ Symbol.for("react.profiler"), Ue = /* @__PURE__ */ Symbol.for("react.consumer"), Q = /* @__PURE__ */ Symbol.for("react.context"), U = /* @__PURE__ */ Symbol.for("react.forward_ref"), B = /* @__PURE__ */ Symbol.for("react.suspense"), q = /* @__PURE__ */ Symbol.for("react.suspense_list"), I = /* @__PURE__ */ Symbol.for("react.memo"), ue = /* @__PURE__ */ Symbol.for("react.lazy"), Ke = /* @__PURE__ */ Symbol.for("react.activity"), it = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Wt = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), h = /* @__PURE__ */ Symbol.for("react.view_transition"), D = /* @__PURE__ */ Symbol.for("react.recoverable"), P = Symbol.iterator;
  function F(e) {
    return e === null || typeof e != "object" ? null : (e = P && e[P] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Ee = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Ae(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Ee ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case oa:
        return "Fragment";
      case Ye:
        return "Profiler";
      case se:
        return "StrictMode";
      case B:
        return "Suspense";
      case q:
        return "SuspenseList";
      case Ke:
        return "Activity";
      case h:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ua:
          return "Portal";
        case Q:
          return e.displayName || "Context";
        case Ue:
          return (e._context.displayName || "Context") + ".Consumer";
        case U:
          var a = e.render;
          return e = e.displayName, e || (e = a.displayName || a.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case I:
          return a = e.displayName || null, a !== null ? a : Ae(e.type) || "Memo";
        case ue:
          a = e._payload, e = e._init;
          try {
            return Ae(e(a));
          } catch {
          }
      }
    return null;
  }
  var ye = Array.isArray, Z = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ee = f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ot = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, co = [], Nl = -1;
  function Ka(e) {
    return { current: e };
  }
  function ke(e) {
    0 > Nl || (e.current = co[Nl], co[Nl] = null, Nl--);
  }
  function Ce(e, a) {
    Nl++, co[Nl] = e.current, e.current = a;
  }
  var Ja = Ka(null), yn = Ka(null), bt = Ka(null), Tu = Ka(null);
  function bu(e, a) {
    switch (Ce(bt, a), Ce(yn, e), Ce(Ja, null), a.nodeType) {
      case 9:
      case 11:
        e = (e = a.documentElement) && (e = e.namespaceURI) ? Im(e) : 0;
        break;
      default:
        if (e = a.tagName, a = a.namespaceURI)
          a = Im(a), e = Pm(a, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    ke(Ja), Ce(Ja, e);
  }
  function xl() {
    ke(Ja), ke(yn), ke(bt);
  }
  function so(e) {
    var a = e.memoizedState;
    a !== null && (vn._currentValue = a.memoizedState, Ce(Tu, e)), a = Ja.current;
    var t = Pm(a, e.type);
    a !== t && (Ce(yn, e), Ce(Ja, t));
  }
  function Nu(e) {
    yn.current === e && (ke(Ja), ke(yn)), Tu.current === e && (ke(Tu), vn._currentValue = ot);
  }
  var ro, vr;
  function Nt(e) {
    if (ro === void 0)
      try {
        throw Error();
      } catch (t) {
        var a = t.stack.trim().match(/\n( *(at )?)/);
        ro = a && a[1] || "", vr = -1 < t.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < t.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ro + e + vr;
  }
  var fo = !1;
  function mo(e, a) {
    if (!e || fo) return "";
    fo = !0;
    var t = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (a) {
              var x = function() {
                throw Error();
              };
              if (Object.defineProperty(x.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(x, []);
                } catch (L) {
                  var g = L;
                }
                Reflect.construct(e, [], x);
              } else {
                try {
                  x.call();
                } catch (L) {
                  g = L;
                }
                x = !1;
                try {
                  var y = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), x = !0, new e();
                } finally {
                  x && (y !== void 0 ? Object.defineProperty(e.prototype, "props", y) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (L) {
                g = L;
              }
              (x = e()) && typeof x.catch == "function" && x.catch(function() {
              });
            }
          } catch (L) {
            if (L && g && typeof L.stack == "string")
              return [L.stack, g.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = l.DetermineComponentFrameRoot(), c = u[0], s = u[1];
      if (c && s) {
        var m = c.split(`
`), A = s.split(`
`);
        for (n = l = 0; l < m.length && !m[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; n < A.length && !A[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (l === m.length || n === A.length)
          for (l = m.length - 1, n = A.length - 1; 1 <= l && 0 <= n && m[l] !== A[n]; )
            n--;
        for (; 1 <= l && 0 <= n; l--, n--)
          if (m[l] !== A[n]) {
            if (l !== 1 || n !== 1)
              do
                if (l--, n--, 0 > n || m[l] !== A[n]) {
                  var O = `
` + m[l].replace(" at new ", " at ");
                  return e.displayName && O.includes("<anonymous>") && (O = O.replace("<anonymous>", e.displayName)), O;
                }
              while (1 <= l && 0 <= n);
            break;
          }
      }
    } finally {
      fo = !1, Error.prepareStackTrace = t;
    }
    return (t = e ? e.displayName || e.name : "") ? Nt(t) : "";
  }
  function Mh(e, a) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Nt(e.type);
      case 16:
        return Nt("Lazy");
      case 13:
        return e.child !== a && a !== null ? Nt("Suspense Fallback") : Nt("Suspense");
      case 19:
        return Nt("SuspenseList");
      case 0:
      case 15:
        return mo(e.type, !1);
      case 11:
        return mo(e.type.render, !1);
      case 1:
        return mo(e.type, !0);
      case 31:
        return Nt("Activity");
      case 30:
        return Nt("ViewTransition");
      default:
        return "";
    }
  }
  function hr(e) {
    try {
      var a = "", t = null;
      do
        a += Mh(e, t), t = e, e = e.return;
      while (e);
      return a;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var vo = Object.prototype.hasOwnProperty, ho = o.unstable_scheduleCallback, go = o.unstable_cancelCallback, Dh = o.unstable_shouldYield, _h = o.unstable_requestPaint, Aa = o.unstable_now, zh = o.unstable_getCurrentPriorityLevel, gr = o.unstable_ImmediatePriority, Er = o.unstable_UserBlockingPriority, xu = o.unstable_NormalPriority, Uh = o.unstable_LowPriority, Ar = o.unstable_IdlePriority, Lh = o.log, Hh = o.unstable_setDisableYieldValue, On = null, Sa = null;
  function xt(e) {
    if (typeof Lh == "function" && Hh(e), Sa && typeof Sa.setStrictMode == "function")
      try {
        Sa.setStrictMode(On, e);
      } catch {
      }
  }
  var pa = Math.clz32 ? Math.clz32 : Vh, Gh = Math.log, Bh = Math.LN2;
  function Vh(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Gh(e) / Bh | 0) | 0;
  }
  var Ru = 256, ju = 262144, Cu = 4194304;
  function el(e) {
    var a = e & 42;
    if (a !== 0) return a;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function Mu(e, a, t) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var n = 0, u = e.suspendedLanes, c = e.pingedLanes;
    e = e.warmLanes;
    var s = l & 134217727;
    return s !== 0 ? (l = s & ~u, l !== 0 ? n = el(l) : (c &= s, c !== 0 ? n = el(c) : t || (t = s & ~e, t !== 0 && (n = el(t))))) : (s = l & ~u, s !== 0 ? n = el(s) : c !== 0 ? n = el(c) : t || (t = l & ~e, t !== 0 && (n = el(t)))), n === 0 ? 0 : a !== 0 && a !== n && (a & u) === 0 && (u = n & -n, t = a & -a, u >= t || u === 32 && (t & 4194048) !== 0) ? a : n;
  }
  function Tn(e, a) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & a) === 0;
  }
  function Sr(e, a) {
    (a & 8) !== 0 && (a |= a & 32);
    var t = e.entangledLanes;
    if (t !== 0)
      for (e = e.entanglements, t &= a; 0 < t; ) {
        var l = 31 - pa(t), n = 1 << l;
        a |= e[l], t &= ~n;
      }
    return a;
  }
  function Yh(e, a) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return a + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return a + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function pr() {
    var e = Cu;
    return Cu <<= 1, (Cu & 62914560) === 0 && (Cu = 4194304), e;
  }
  function Eo(e) {
    for (var a = [], t = 0; 31 > t; t++) a.push(e);
    return a;
  }
  function bn(e, a) {
    e.pendingLanes |= a, a !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Xh(e, a, t, l, n, u) {
    var c = e.pendingLanes;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= t, e.entangledLanes &= t, e.errorRecoveryDisabledLanes &= t, e.shellSuspendCounter = 0;
    var s = e.entanglements, m = e.expirationTimes, A = e.hiddenUpdates;
    for (t = c & ~t; 0 < t; ) {
      var O = 31 - pa(t), x = 1 << O;
      s[O] = 0, m[O] = -1;
      var g = A[O];
      if (g !== null)
        for (A[O] = null, O = 0; O < g.length; O++) {
          var y = g[O];
          y !== null && (y.lane &= -536870913);
        }
      t &= ~x;
    }
    l !== 0 && yr(e, l, 0), u !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(c & ~a));
  }
  function yr(e, a, t) {
    e.pendingLanes |= a, e.suspendedLanes &= ~a;
    var l = 31 - pa(a);
    e.entangledLanes |= a, e.entanglements[l] = e.entanglements[l] | 1073741824 | t & 261930;
  }
  function Or(e, a) {
    var t = e.entangledLanes |= a;
    for (e = e.entanglements; t; ) {
      var l = 31 - pa(t), n = 1 << l;
      n & a | e[l] & a && (e[l] |= a), t &= ~n;
    }
  }
  function Tr(e, a) {
    var t = a & -a;
    return t = (t & 42) !== 0 ? 1 : Ao(t), (t & (e.suspendedLanes | a)) !== 0 ? 0 : t;
  }
  function Ao(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function So(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function br() {
    var e = ee.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : _v(e.type));
  }
  function Nr(e, a) {
    var t = ee.p;
    try {
      return ee.p = e, a();
    } finally {
      ee.p = t;
    }
  }
  var ct = Math.random().toString(36).slice(2), $e = "__reactFiber$" + ct, da = "__reactProps$" + ct, Rl = "__reactContainer$" + ct, xr = "__reactEvents$" + ct, qh = "__reactListeners$" + ct, wh = "__reactHandles$" + ct, Rr = "__reactResources$" + ct, Nn = "__reactMarker$" + ct, Du = "__reactLoad$" + ct;
  function _u(e) {
    delete e[$e], delete e[da], delete e[qh], delete e[wh];
  }
  function al(e) {
    var a;
    if (a = e[$e]) return a;
    for (var t = e.parentNode; t; ) {
      if (a = t[Rl] || t[$e]) {
        if (t = a.alternate, a.child !== null || t !== null && t.child !== null)
          for (e = dv(e); e !== null; ) {
            if (t = e[$e]) return t;
            e = dv(e);
          }
        return a;
      }
      e = t, t = e.parentNode;
    }
    return null;
  }
  function jl(e) {
    if (e = e[$e] || e[Rl]) {
      var a = e.tag;
      if (a === 5 || a === 6 || a === 13 || a === 31 || a === 26 || a === 27 || a === 3)
        return e;
    }
    return null;
  }
  function xn(e) {
    var a = e.tag;
    if (a === 5 || a === 26 || a === 27 || a === 6) return e.stateNode;
    throw Error(d(33));
  }
  function Cl(e) {
    var a = e[Rr];
    return a || (a = e[Rr] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), a;
  }
  function Je(e) {
    e[Nn] = !0;
  }
  function jr(e) {
    e[Du] = void 0;
  }
  var Cr = /* @__PURE__ */ new Set(), Mr = {};
  function tl(e, a) {
    Ml(e, a), Ml(e + "Capture", a);
  }
  function Ml(e, a) {
    for (Mr[e] = a, e = 0; e < a.length; e++)
      Cr.add(a[e]);
  }
  var Qh = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Dr = {}, _r = {};
  function Zh(e) {
    return vo.call(_r, e) ? !0 : vo.call(Dr, e) ? !1 : Qh.test(e) ? _r[e] = !0 : (Dr[e] = !0, !1);
  }
  var Se = !1;
  function zr() {
    var e = Se;
    return Se = !1, e;
  }
  function zu(e, a, t) {
    if (Zh(a))
      if (t === null) e.removeAttribute(a);
      else {
        switch (typeof t) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(a);
            return;
          case "boolean":
            var l = a.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              e.removeAttribute(a);
              return;
            }
        }
        e.setAttribute(a, t);
      }
  }
  function Uu(e, a, t) {
    if (t === null) e.removeAttribute(a);
    else {
      switch (typeof t) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttribute(a, t);
    }
  }
  function st(e, a, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttributeNS(a, t, l);
    }
  }
  function ya(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Ur(e) {
    var a = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (a === "checkbox" || a === "radio");
  }
  function Kh(e, a, t) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      a
    );
    if (!e.hasOwnProperty(a) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var n = l.get, u = l.set;
      return Object.defineProperty(e, a, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(c) {
          t = "" + c, u.call(this, c);
        }
      }), Object.defineProperty(e, a, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return t;
        },
        setValue: function(c) {
          t = "" + c;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[a];
        }
      };
    }
  }
  function po(e) {
    if (!e._valueTracker) {
      var a = Ur(e) ? "checked" : "value";
      e._valueTracker = Kh(
        e,
        a,
        "" + e[a]
      );
    }
  }
  function Lr(e) {
    if (!e) return !1;
    var a = e._valueTracker;
    if (!a) return !0;
    var t = a.getValue(), l = "";
    return e && (l = Ur(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== t ? (a.setValue(e), !0) : !1;
  }
  var Jh = /[\n"\\]/g;
  function Ca(e) {
    return e.replace(
      Jh,
      function(a) {
        return "\\" + a.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function yo(e, a, t, l, n, u, c, s) {
    e.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.type = c : e.removeAttribute("type"), a != null ? c === "number" ? (a === 0 && e.value === "" || e.value != a) && (e.value = "" + ya(a)) : e.value !== "" + ya(a) && (e.value = "" + ya(a)) : c !== "submit" && c !== "reset" || e.removeAttribute("value"), a != null ? c === "number" && e.value == a ? Oo(e, ya(e.value)) : Oo(e, ya(a)) : t != null ? Oo(e, ya(t)) : l != null && e.removeAttribute("value"), n == null && u != null && (e.defaultChecked = !!u), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + ya(s) : e.removeAttribute("name");
  }
  function Hr(e, a, t, l, n, u, c, s) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), a != null || t != null) {
      if (!(u !== "submit" && u !== "reset" || a != null)) {
        po(e);
        return;
      }
      t = t != null ? "" + ya(t) : "", a = a != null ? "" + ya(a) : t, s || a === e.value || (e.value = a), e.defaultValue = a;
    }
    l = l ?? n, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = s ? e.checked : !!l, e.defaultChecked = !!l, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.name = c), po(e);
  }
  function Oo(e, a) {
    e.defaultValue !== "" + a && (e.defaultValue = "" + a);
  }
  function Dl(e, a, t, l) {
    if (e = e.options, a) {
      a = {};
      for (var n = 0; n < t.length; n++)
        a["$" + t[n]] = !0;
      for (t = 0; t < e.length; t++)
        n = a.hasOwnProperty("$" + e[t].value), e[t].selected !== n && (e[t].selected = n), n && l && (e[t].defaultSelected = !0);
    } else {
      for (t = "" + ya(t), a = null, n = 0; n < e.length; n++) {
        if (e[n].value === t) {
          e[n].selected = !0, l && (e[n].defaultSelected = !0);
          return;
        }
        a !== null || e[n].disabled || (a = e[n]);
      }
      a !== null && (a.selected = !0);
    }
  }
  function Gr(e, a, t) {
    if (a != null && (a = "" + ya(a), a !== e.value && (e.value = a), t == null)) {
      e.defaultValue !== a && (e.defaultValue = a);
      return;
    }
    e.defaultValue = t != null ? "" + ya(t) : "";
  }
  function Br(e, a, t, l) {
    if (a == null) {
      if (l != null) {
        if (t != null) throw Error(d(92));
        if (ye(l)) {
          if (1 < l.length) throw Error(d(93));
          l = l[0];
        }
        t = l;
      }
      t == null && (t = ""), a = t;
    }
    t = ya(a), e.defaultValue = t, l = e.textContent, l === t && l !== "" && l !== null && (e.value = l), po(e);
  }
  function _l(e, a) {
    if (a) {
      var t = e.firstChild;
      if (t && t === e.lastChild && t.nodeType === 3) {
        t.nodeValue = a;
        return;
      }
    }
    e.textContent = a;
  }
  var Ih = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Vr(e, a, t) {
    var l = a.indexOf("--") === 0;
    t == null || typeof t == "boolean" || t === "" ? l ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "" : l ? e.setProperty(a, t) : typeof t != "number" || t === 0 || Ih.has(a) ? a === "float" ? e.cssFloat = t : e[a] = ("" + t).trim() : e[a] = t + "px";
  }
  function Yr(e, a, t) {
    if (a != null && typeof a != "object")
      throw Error(d(62));
    if (e = e.style, t != null) {
      for (var l in t)
        !t.hasOwnProperty(l) || a != null && a.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "", Se = !0);
      for (var n in a)
        l = a[n], a.hasOwnProperty(n) && t[n] !== l && (Vr(e, n, l), Se = !0);
    } else
      for (var u in a)
        a.hasOwnProperty(u) && Vr(e, u, a[u]);
  }
  function To(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Ph = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), Fh = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Lu(e) {
    return Fh.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Ia() {
  }
  var bo = null;
  function No(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var zl = null, Ul = null;
  function Xr(e) {
    var a = jl(e);
    if (a && (e = a.stateNode)) {
      var t = e[da] || null;
      e: switch (e = a.stateNode, a.type) {
        case "input":
          if (yo(
            e,
            t.value,
            t.defaultValue,
            t.defaultValue,
            t.checked,
            t.defaultChecked,
            t.type,
            t.name
          ), a = t.name, t.type === "radio" && a != null) {
            for (t = e; t.parentNode; ) t = t.parentNode;
            for (t = t.querySelectorAll(
              'input[name="' + Ca(
                "" + a
              ) + '"][type="radio"]'
            ), a = 0; a < t.length; a++) {
              var l = t[a];
              if (l !== e && l.form === e.form) {
                var n = l[da] || null;
                if (!n) throw Error(d(90));
                yo(
                  l,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (a = 0; a < t.length; a++)
              l = t[a], l.form === e.form && Lr(l);
          }
          break e;
        case "textarea":
          Gr(e, t.value, t.defaultValue);
          break e;
        case "select":
          a = t.value, a != null && Dl(e, !!t.multiple, a, !1);
      }
    }
  }
  var xo = !1;
  function qr(e, a, t) {
    if (xo) return e(a, t);
    xo = !0;
    try {
      var l = e(a);
      return l;
    } finally {
      if (xo = !1, (zl !== null || Ul !== null) && (Li(), zl && (a = zl, e = Ul, Ul = zl = null, Xr(a), e)))
        for (a = 0; a < e.length; a++) Xr(e[a]);
    }
  }
  function Rn(e, a) {
    var t = e.stateNode;
    if (t === null) return null;
    var l = t[da] || null;
    if (l === null) return null;
    t = l[a];
    e: switch (a) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (l = !l.disabled) || (e = e.type, l = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !l;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (t && typeof t != "function")
      throw Error(
        d(231, a, typeof t)
      );
    return t;
  }
  var rt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ro = !1;
  if (rt)
    try {
      var jn = {};
      Object.defineProperty(jn, "passive", {
        get: function() {
          Ro = !0;
        }
      }), window.addEventListener("test", jn, jn), window.removeEventListener("test", jn, jn);
    } catch {
      Ro = !1;
    }
  var Rt = null, jo = null, Hu = null;
  function wr() {
    if (Hu) return Hu;
    var e, a = jo, t = a.length, l, n = "value" in Rt ? Rt.value : Rt.textContent, u = n.length;
    for (e = 0; e < t && a[e] === n[e]; e++) ;
    var c = t - e;
    for (l = 1; l <= c && a[t - l] === n[u - l]; l++) ;
    return Hu = n.slice(e, 1 < l ? 1 - l : void 0);
  }
  function Gu(e) {
    var a = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && a === 13 && (e = 13)) : e = a, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Bu() {
    return !0;
  }
  function Qr() {
    return !1;
  }
  function ca(e) {
    function a(t, l, n, u, c) {
      this._reactName = t, this._targetInst = n, this.type = l, this.nativeEvent = u, this.target = c, this.currentTarget = null;
      for (var s in e)
        e.hasOwnProperty(s) && (t = e[s], this[s] = t ? t(u) : u[s]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Bu : Qr, this.isPropagationStopped = Qr, this;
    }
    return w(a.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var t = this.nativeEvent;
        t && (t.preventDefault ? t.preventDefault() : typeof t.returnValue != "unknown" && (t.returnValue = !1), this.isDefaultPrevented = Bu);
      },
      stopPropagation: function() {
        var t = this.nativeEvent;
        t && (t.stopPropagation ? t.stopPropagation() : typeof t.cancelBubble != "unknown" && (t.cancelBubble = !0), this.isPropagationStopped = Bu);
      },
      persist: function() {
      },
      isPersistent: Bu
    }), a;
  }
  var jt = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Vu = ca(jt), Cn = w({}, jt, { view: 0, detail: 0 }), kh = ca(Cn), Co, Mo, Mn, Yu = w({}, Cn, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: _o,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Mn && (Mn && e.type === "mousemove" ? (Co = e.screenX - Mn.screenX, Mo = e.screenY - Mn.screenY) : Mo = Co = 0, Mn = e), Co);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Mo;
    }
  }), Zr = ca(Yu), $h = w({}, Yu, { dataTransfer: 0 }), Wh = ca($h), e0 = w({}, Cn, { relatedTarget: 0 }), Do = ca(e0), a0 = w({}, jt, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), t0 = ca(a0), l0 = w({}, jt, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), n0 = ca(l0), u0 = w({}, jt, { data: 0 }), Kr = ca(u0), i0 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, o0 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, c0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function s0(e) {
    var a = this.nativeEvent;
    return a.getModifierState ? a.getModifierState(e) : (e = c0[e]) ? !!a[e] : !1;
  }
  function _o() {
    return s0;
  }
  var r0 = w({}, Cn, {
    key: function(e) {
      if (e.key) {
        var a = i0[e.key] || e.key;
        if (a !== "Unidentified") return a;
      }
      return e.type === "keypress" ? (e = Gu(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? o0[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: _o,
    charCode: function(e) {
      return e.type === "keypress" ? Gu(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Gu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), f0 = ca(r0), d0 = w({}, Yu, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Jr = ca(d0), m0 = w({}, jt, { submitter: 0 }), v0 = ca(m0), h0 = w({}, Cn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: _o
  }), g0 = ca(h0), E0 = w({}, jt, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), A0 = ca(E0), S0 = w({}, Yu, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), p0 = ca(S0), y0 = w({}, jt, {
    newState: 0,
    oldState: 0,
    source: 0
  }), O0 = ca(y0), T0 = [9, 13, 27, 32], zo = rt && "CompositionEvent" in window, Dn = null;
  rt && "documentMode" in document && (Dn = document.documentMode);
  var b0 = rt && "TextEvent" in window && !Dn, Ir = rt && (!zo || Dn && 8 < Dn && 11 >= Dn), Pr = " ", Fr = !1;
  function kr(e, a) {
    switch (e) {
      case "keyup":
        return T0.indexOf(a.keyCode) !== -1;
      case "keydown":
        return a.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function $r(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Ll = !1;
  function N0(e, a) {
    switch (e) {
      case "compositionend":
        return $r(a);
      case "keypress":
        return a.which !== 32 ? null : (Fr = !0, Pr);
      case "textInput":
        return e = a.data, e === Pr && Fr ? null : e;
      default:
        return null;
    }
  }
  function x0(e, a) {
    if (Ll)
      return e === "compositionend" || !zo && kr(e, a) ? (e = wr(), Hu = jo = Rt = null, Ll = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(a.ctrlKey || a.altKey || a.metaKey) || a.ctrlKey && a.altKey) {
          if (a.char && 1 < a.char.length)
            return a.char;
          if (a.which) return String.fromCharCode(a.which);
        }
        return null;
      case "compositionend":
        return Ir && a.locale !== "ko" ? null : a.data;
      default:
        return null;
    }
  }
  var R0 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function Wr(e) {
    var a = e && e.nodeName && e.nodeName.toLowerCase();
    return a === "input" ? !!R0[e.type] : a === "textarea";
  }
  function ef(e, a, t, l) {
    zl ? Ul ? Ul.push(l) : Ul = [l] : zl = l, a = Xi(a, "onChange"), 0 < a.length && (t = new Vu(
      "onChange",
      "change",
      null,
      t,
      l
    ), e.push({ event: t, listeners: a }));
  }
  var _n = null, zn = null;
  function j0(e) {
    qm(e, 0);
  }
  function Xu(e) {
    var a = xn(e);
    if (Lr(a)) return e;
  }
  function af(e, a) {
    if (e === "change") return a;
  }
  var tf = !1;
  if (rt) {
    var Uo;
    if (rt) {
      var Lo = "oninput" in document;
      if (!Lo) {
        var lf = document.createElement("div");
        lf.setAttribute("oninput", "return;"), Lo = typeof lf.oninput == "function";
      }
      Uo = Lo;
    } else Uo = !1;
    tf = Uo && (!document.documentMode || 9 < document.documentMode);
  }
  function nf() {
    _n && (_n.detachEvent("onpropertychange", uf), zn = _n = null);
  }
  function uf(e) {
    if (e.propertyName === "value" && Xu(zn)) {
      var a = [];
      ef(
        a,
        zn,
        e,
        No(e)
      ), qr(j0, a);
    }
  }
  function C0(e, a, t) {
    e === "focusin" ? (nf(), _n = a, zn = t, _n.attachEvent("onpropertychange", uf)) : e === "focusout" && nf();
  }
  function M0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Xu(zn);
  }
  function D0(e, a) {
    if (e === "click") return Xu(a);
  }
  function _0(e, a) {
    if (e === "input" || e === "change")
      return Xu(a);
  }
  function z0(e, a) {
    return e === a && (e !== 0 || 1 / e === 1 / a) || e !== e && a !== a;
  }
  var Oa = typeof Object.is == "function" ? Object.is : z0;
  function Un(e, a) {
    if (Oa(e, a)) return !0;
    if (typeof e != "object" || e === null || typeof a != "object" || a === null)
      return !1;
    var t = Object.keys(e), l = Object.keys(a);
    if (t.length !== l.length) return !1;
    for (l = 0; l < t.length; l++) {
      var n = t[l];
      if (!vo.call(a, n) || !Oa(e[n], a[n]))
        return !1;
    }
    return !0;
  }
  function Ho(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function of(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function cf(e, a) {
    var t = of(e);
    e = 0;
    for (var l; t; ) {
      if (t.nodeType === 3) {
        if (l = e + t.textContent.length, e <= a && l >= a)
          return { node: t, offset: a - e };
        e = l;
      }
      e: {
        for (; t; ) {
          if (t.nextSibling) {
            t = t.nextSibling;
            break e;
          }
          t = t.parentNode;
        }
        t = void 0;
      }
      t = of(t);
    }
  }
  function sf(e, a) {
    return e && a ? e === a ? !0 : e && e.nodeType === 3 ? !1 : a && a.nodeType === 3 ? sf(e, a.parentNode) : "contains" in e ? e.contains(a) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(a) & 16) : !1 : !1;
  }
  function rf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var a = Ho(e.document); a instanceof e.HTMLIFrameElement; ) {
      try {
        var t = typeof a.contentWindow.location.href == "string";
      } catch {
        t = !1;
      }
      if (t) e = a.contentWindow;
      else break;
      a = Ho(e.document);
    }
    return a;
  }
  function Go(e) {
    var a = e && e.nodeName && e.nodeName.toLowerCase();
    return a && (a === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || a === "textarea" || e.contentEditable === "true");
  }
  var U0 = rt && "documentMode" in document && 11 >= document.documentMode, Hl = null, Bo = null, Ln = null, Vo = !1;
  function ff(e, a, t) {
    var l = t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
    Vo || Hl == null || Hl !== Ho(l) || (l = Hl, "selectionStart" in l && Go(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), Ln && Un(Ln, l) || (Ln = l, l = Xi(Bo, "onSelect"), 0 < l.length && (a = new Vu(
      "onSelect",
      "select",
      null,
      a,
      t
    ), e.push({ event: a, listeners: l }), a.target = Hl)));
  }
  function ll(e, a) {
    var t = {};
    return t[e.toLowerCase()] = a.toLowerCase(), t["Webkit" + e] = "webkit" + a, t["Moz" + e] = "moz" + a, t;
  }
  var Gl = {
    animationend: ll("Animation", "AnimationEnd"),
    animationiteration: ll("Animation", "AnimationIteration"),
    animationstart: ll("Animation", "AnimationStart"),
    transitionrun: ll("Transition", "TransitionRun"),
    transitionstart: ll("Transition", "TransitionStart"),
    transitioncancel: ll("Transition", "TransitionCancel"),
    transitionend: ll("Transition", "TransitionEnd")
  }, Yo = {}, df = {};
  rt && (df = document.createElement("div").style, "AnimationEvent" in window || (delete Gl.animationend.animation, delete Gl.animationiteration.animation, delete Gl.animationstart.animation), "TransitionEvent" in window || delete Gl.transitionend.transition);
  function nl(e) {
    if (Yo[e]) return Yo[e];
    if (!Gl[e]) return e;
    var a = Gl[e], t;
    for (t in a)
      if (a.hasOwnProperty(t) && t in df)
        return Yo[e] = a[t];
    return e;
  }
  var mf = nl("animationend"), vf = nl("animationiteration"), hf = nl("animationstart"), L0 = nl("transitionrun"), H0 = nl("transitionstart"), G0 = nl("transitioncancel"), gf = nl("transitionend"), Ef = /* @__PURE__ */ new Map(), Xo = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Xo.push("scrollEnd");
  function Ba(e, a) {
    Ef.set(e, a), tl(a, [e]);
  }
  var B0 = 0;
  function ft(e, a) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (a.autoName !== null) return a.autoName;
    e = qa.identifierPrefix;
    var t = B0++;
    return e = "_" + e + "t_" + t.toString(32) + "_", a.autoName = e;
  }
  function Af(e) {
    if (e == null || typeof e == "string")
      return e;
    var a = null, t = ln;
    if (t !== null)
      for (var l = 0; l < t.length; l++) {
        var n = e[t[l]];
        if (n != null) {
          if (n === "none") return "none";
          a = a == null ? n : a + (" " + n);
        }
      }
    return a ?? e.default;
  }
  function dt(e, a) {
    return e = Af(e), a = Af(a), a == null ? e === "auto" ? null : e : a === "auto" ? null : a;
  }
  var qu = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var a = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(a)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, Ma = [], Bl = 0, qo = 0;
  function wu() {
    for (var e = Bl, a = qo = Bl = 0; a < e; ) {
      var t = Ma[a];
      Ma[a++] = null;
      var l = Ma[a];
      Ma[a++] = null;
      var n = Ma[a];
      Ma[a++] = null;
      var u = Ma[a];
      if (Ma[a++] = null, l !== null && n !== null) {
        var c = l.pending;
        c === null ? n.next = n : (n.next = c.next, c.next = n), l.pending = n;
      }
      u !== 0 && Sf(t, n, u);
    }
  }
  function Qu(e, a, t, l) {
    Ma[Bl++] = e, Ma[Bl++] = a, Ma[Bl++] = t, Ma[Bl++] = l, qo |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function wo(e, a, t, l) {
    return Qu(e, a, t, l), Zu(e);
  }
  function ul(e, a) {
    return Qu(e, null, null, a), Zu(e);
  }
  function Sf(e, a, t) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t);
    for (var n = !1, u = e.return; u !== null; )
      u.childLanes |= t, l = u.alternate, l !== null && (l.childLanes |= t), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (n = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, n && a !== null && (n = 31 - pa(t), e = u.hiddenUpdates, l = e[n], l === null ? e[n] = [a] : l.push(a), a.lane = t | 536870912), u) : null;
  }
  function Zu(e) {
    if (50 < lu)
      throw lu = 0, Ui = null, Error(d(185));
    for (var a = e.return; a !== null; )
      e = a, a = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Vl = {};
  function V0(e, a, t, l) {
    this.tag = e, this.key = t, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = a, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ma(e, a, t, l) {
    return new V0(e, a, t, l);
  }
  function Qo(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function mt(e, a) {
    var t = e.alternate;
    return t === null ? (t = ma(
      e.tag,
      a,
      e.key,
      e.mode
    ), t.elementType = e.elementType, t.type = e.type, t.stateNode = e.stateNode, t.alternate = e, e.alternate = t) : (t.pendingProps = a, t.type = e.type, t.flags = 0, t.subtreeFlags = 0, t.deletions = null), t.flags = e.flags & 1206910976, t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, a = e.dependencies, t.dependencies = a === null ? null : { lanes: a.lanes, firstContext: a.firstContext }, t.sibling = e.sibling, t.index = e.index, t.ref = e.ref, t.refCleanup = e.refCleanup, t;
  }
  function pf(e, a) {
    e.flags &= 1206910978;
    var t = e.alternate;
    return t === null ? (e.childLanes = 0, e.lanes = a, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, e.type = t.type, a = t.dependencies, e.dependencies = a === null ? null : {
      lanes: a.lanes,
      firstContext: a.firstContext
    }), e;
  }
  function Ku(e, a, t, l, n, u) {
    var c = 0;
    if (l = e, typeof l == "function") Qo(l) && (c = 1);
    else if (typeof l == "string")
      c = mE(
        e,
        t,
        Ja.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (l) {
        case Ke:
          return e = ma(31, t, a, n), e.elementType = Ke, e.lanes = u, e;
        case oa:
          return il(t.children, n, u, a);
        case se:
          c = 8, n |= 24;
          break;
        case Ye:
          return e = ma(12, t, a, n | 2), e.elementType = Ye, e.lanes = u, e;
        case B:
          return e = ma(13, t, a, n), e.elementType = B, e.lanes = u, e;
        case q:
          return e = ma(19, t, a, n), e.elementType = q, e.lanes = u, e;
        case it:
        case h:
          return e = n | 32, e = ma(30, t, a, e), e.elementType = h, e.lanes = u, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case Q:
                c = 10;
                break e;
              case Ue:
                c = 9;
                break e;
              case U:
                c = 11;
                break e;
              case I:
                c = 14;
                break e;
              case ue:
                c = 16, l = null;
                break e;
            }
          c = 29, t = Error(
            d(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return a = ma(c, t, a, n), a.elementType = e, a.type = l, a.lanes = u, a;
  }
  function il(e, a, t, l) {
    return e = ma(7, e, l, a), e.lanes = t, e;
  }
  function Zo(e, a, t) {
    return e = ma(6, e, null, a), e.lanes = t, e;
  }
  function yf(e) {
    var a = ma(18, null, null, 0);
    return a.stateNode = e, a;
  }
  function Ko(e, a, t) {
    return a = ma(
      4,
      e.children !== null ? e.children : [],
      e.key,
      a
    ), a.lanes = t, a.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, a;
  }
  var Of = /* @__PURE__ */ new WeakMap();
  function Da(e, a) {
    if (typeof e == "object" && e !== null) {
      var t = Of.get(e);
      return t !== void 0 ? t : (a = {
        value: e,
        source: a,
        stack: hr(a)
      }, Of.set(e, a), a);
    }
    return {
      value: e,
      source: a,
      stack: hr(a)
    };
  }
  var Yl = [], Xl = 0, Ju = null, Hn = 0, _a = [], za = 0, Ct = null, Pa = 1, Fa = "";
  function vt(e, a) {
    Yl[Xl++] = Hn, Yl[Xl++] = Ju, Ju = e, Hn = a;
  }
  function Tf(e, a, t) {
    _a[za++] = Pa, _a[za++] = Fa, _a[za++] = Ct, Ct = e;
    var l = Pa;
    e = Fa;
    var n = 32 - pa(l) - 1;
    l &= ~(1 << n), t += 1;
    var u = 32 - pa(a) + n;
    if (30 < u) {
      var c = n - n % 5;
      u = (l & (1 << c) - 1).toString(32), l >>= c, n -= c, Pa = 1 << 32 - pa(a) + n | t << n | l, Fa = u + e;
    } else
      Pa = 1 << u | t << n | l, Fa = e;
  }
  function Iu(e) {
    e.return !== null && (vt(e, 1), Tf(e, 1, 0));
  }
  function Jo(e) {
    for (; e === Ju; )
      Ju = Yl[--Xl], Yl[Xl] = null, Hn = Yl[--Xl], Yl[Xl] = null;
    for (; e === Ct; )
      Ct = _a[--za], _a[za] = null, Fa = _a[--za], _a[za] = null, Pa = _a[--za], _a[za] = null;
  }
  function bf(e, a) {
    _a[za++] = Pa, _a[za++] = Fa, _a[za++] = Ct, Pa = a.id, Fa = a.overflow, Ct = e;
  }
  var Ie = null, Me = null, re = !1, Mt = null, Ua = !1, Io = Error(d(519));
  function Dt(e) {
    var a = Error(
      d(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Gn(Da(a, e)), Io;
  }
  function Nf(e) {
    var a = e.stateNode, t = e.type, l = e.memoizedProps;
    switch (a[$e] = e, a[da] = l, t) {
      case "dialog":
        de("cancel", a), de("close", a);
        break;
      case "iframe":
      case "object":
      case "embed":
        de("load", a);
        break;
      case "video":
      case "audio":
        for (t = 0; t < uu.length; t++)
          de(uu[t], a);
        break;
      case "source":
        de("error", a);
        break;
      case "img":
      case "image":
      case "link":
        de("error", a), de("load", a);
        break;
      case "details":
        de("toggle", a);
        break;
      case "input":
        de("invalid", a), Hr(
          a,
          l.value,
          l.defaultValue,
          l.checked,
          l.defaultChecked,
          l.type,
          l.name,
          !0
        );
        break;
      case "select":
        de("invalid", a);
        break;
      case "textarea":
        de("invalid", a), Br(a, l.value, l.defaultValue, l.children);
    }
    t = l.children, typeof t != "string" && typeof t != "number" && typeof t != "bigint" || a.textContent === "" + t || l.suppressHydrationWarning === !0 || Km(a.textContent, t) ? (l.popover != null && (de("beforetoggle", a), de("toggle", a)), l.onScroll != null && de("scroll", a), l.onScrollEnd != null && de("scrollend", a), l.onClick != null && (a.onclick = Ia), a = !0) : a = !1, a || Dt(e, !0);
  }
  function Pu(e) {
    for (Ie = e.return; Ie; )
      switch (Ie.tag) {
        case 5:
        case 31:
        case 13:
          Ua = !1;
          return;
        case 27:
        case 3:
          Ua = !0;
          return;
        default:
          Ie = Ie.return;
      }
  }
  function ql(e) {
    if (e !== Ie) return !1;
    if (!re) return Pu(e), re = !0, !1;
    var a = e.tag, t;
    if ((t = a !== 3 && a !== 27) && ((t = a === 5) && (t = e.type, t = !(t !== "form" && t !== "button") || bs(e.type, e.memoizedProps)), t = !t), t && Me && Dt(e), Pu(e), a === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(d(317));
      Me = fv(e);
    } else if (a === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(d(317));
      Me = fv(e);
    } else
      a === 27 ? (a = Me, Jt(e.type) ? (e = zs, zs = null, Me = e) : Me = a) : Me = Ie ? Ha(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ol() {
    Me = Ie = null, re = !1;
  }
  function Po() {
    var e = Mt;
    return e !== null && (ga === null ? ga = e : ga.push.apply(
      ga,
      e
    ), Mt = null), e;
  }
  function Gn(e) {
    Mt === null ? Mt = [e] : Mt.push(e);
  }
  var Fo = Ka(null), cl = null, ht = null;
  function _t(e, a, t) {
    Ce(Fo, a._currentValue), a._currentValue = t;
  }
  function gt(e) {
    e._currentValue = Fo.current, ke(Fo);
  }
  function Fu(e, a, t) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & a) !== a ? (e.childLanes |= a, l !== null && (l.childLanes |= a)) : l !== null && (l.childLanes & a) !== a && (l.childLanes |= a), e === t) break;
      e = e.return;
    }
  }
  function ko(e, a, t, l) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var c = n.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var s = u;
          u = n;
          for (var m = 0; m < a.length; m++)
            if (s.context === a[m]) {
              u.lanes |= t, s = u.alternate, s !== null && (s.lanes |= t), Fu(
                u.return,
                t,
                e
              ), l || (c = null);
              break e;
            }
          u = s.next;
        }
      } else if (n.tag === 18) {
        if (c = n.return, c === null) throw Error(d(341));
        c.lanes |= t, u = c.alternate, u !== null && (u.lanes |= t), Fu(c, t, e), c = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= t, c = n.alternate, c !== null && (c.lanes |= t), Fu(
          n.return,
          t,
          e
        ), c = n.child, c = c !== null ? c.sibling : null) : c = n.child;
      if (c !== null) c.return = n;
      else
        for (c = n; c !== null; ) {
          if (c === e) {
            c = null;
            break;
          }
          if (n = c.sibling, n !== null) {
            n.return = c.return, c = n;
            break;
          }
          c = c.return;
        }
      n = c;
    }
  }
  function sl(e, a, t, l) {
    e = null;
    for (var n = a, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var c = n.alternate;
        if (c === null) throw Error(d(387));
        if (c = c.memoizedProps, c !== null) {
          var s = n.type;
          Oa(n.pendingProps.value, c.value) || (e !== null ? e.push(s) : e = [s]);
        }
      } else if (n === Tu.current) {
        if (c = n.alternate, c === null) throw Error(d(387));
        c.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(vn) : e = [vn]);
      }
      n = n.return;
    }
    return e !== null && ko(
      a,
      e,
      t,
      l
    ), a.flags |= 262144, e !== null;
  }
  function ku(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Oa(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function rl(e) {
    cl = e, ht = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function We(e) {
    return xf(cl, e);
  }
  function $u(e, a) {
    return cl === null && rl(e), xf(e, a);
  }
  function xf(e, a) {
    var t = a._currentValue;
    if (a = { context: a, memoizedValue: t, next: null }, ht === null) {
      if (e === null) throw Error(d(308));
      ht = a, e.dependencies = { lanes: 0, firstContext: a }, e.flags |= 524288;
    } else ht = ht.next = a;
    return t;
  }
  var Y0 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], a = this.signal = {
      aborted: !1,
      addEventListener: function(t, l) {
        e.push(l);
      }
    };
    this.abort = function() {
      a.aborted = !0, e.forEach(function(t) {
        return t();
      });
    };
  }, X0 = o.unstable_scheduleCallback, q0 = o.unstable_NormalPriority, Xe = {
    $$typeof: Q,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function $o() {
    return {
      controller: new Y0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Bn(e) {
    e.refCount--, e.refCount === 0 && X0(q0, function() {
      e.controller.abort();
    });
  }
  function Rf(e, a) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var t = e.transitionTypes;
      for (t === null && (t = e.transitionTypes = []), e = 0; e < a.length; e++) {
        var l = a[e];
        t.indexOf(l) === -1 && t.push(l);
      }
    }
  }
  var Vn = null;
  function w0(e) {
    var a = e.transitionTypes;
    return e.transitionTypes = null, a;
  }
  var Yn = null, Wo = 0, fl = 0, wl = null;
  function Q0(e, a) {
    if (Yn === null) {
      var t = Yn = [];
      Wo = 0, fl = hs(), wl = {
        status: "pending",
        value: void 0,
        then: function(l) {
          t.push(l);
        }
      };
    }
    return Wo++, a.then(jf, jf), a;
  }
  function jf() {
    if (--Wo === 0 && (Vn = null, Yn !== null)) {
      wl !== null && (wl.status = "fulfilled");
      var e = Yn;
      Yn = null, fl = 0, wl = null;
      for (var a = 0; a < e.length; a++) (0, e[a])();
    }
  }
  function Z0(e, a) {
    var t = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        t.push(n);
      }
    };
    return e.then(
      function() {
        l.status = "fulfilled", l.value = a;
        for (var n = 0; n < t.length; n++) (0, t[n])(a);
      },
      function(n) {
        for (l.status = "rejected", l.reason = n, n = 0; n < t.length; n++)
          (0, t[n])(void 0);
      }
    ), l;
  }
  var Cf = Z.S;
  Z.S = function(e, a) {
    if (ym = Aa(), typeof a == "object" && a !== null && typeof a.then == "function" && Q0(e, a), Vn !== null)
      for (var t = cn; t !== null; )
        Rf(t, Vn), t = t.next;
    if (t = e.types, t !== null) {
      for (var l = cn; l !== null; )
        Rf(l, t), l = l.next;
      if (fl !== 0) {
        l = Vn, l === null && (l = Vn = []);
        for (var n = 0; n < t.length; n++) {
          var u = t[n];
          l.indexOf(u) === -1 && l.push(u);
        }
      }
    }
    Cf !== null && Cf(e, a);
  };
  var dl = Ka(null);
  function ec() {
    var e = dl.current;
    return e !== null ? e : je.pooledCache;
  }
  function Wu(e, a) {
    a === null ? Ce(dl, dl.current) : Ce(dl, a.pool);
  }
  function Mf() {
    var e = ec();
    return e === null ? null : { parent: Xe._currentValue, pool: e };
  }
  var Ql = Error(d(460)), ac = Error(d(474)), ei = Error(d(542)), ai = { then: function() {
  } };
  function Df(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function _f(e, a, t) {
    switch (t = e[t], t === void 0 ? e.push(a) : t !== a && (a.then(Ia, Ia), a = t), a.status) {
      case "fulfilled":
        return a.value;
      case "rejected":
        throw e = a.reason, Uf(e), e === void 0 && !("reason" in a) ? Error(d(600)) : e;
      default:
        if (typeof a.status == "string") a.then(Ia, Ia);
        else {
          if (e = je, e !== null && 100 < e.shellSuspendCounter)
            throw Error(d(482));
          e = a, e.status = "pending", e.then(
            function(l) {
              if (a.status === "pending") {
                var n = a;
                n.status = "fulfilled", n.value = l;
              }
            },
            function(l) {
              if (a.status === "pending") {
                var n = a;
                n.status = "rejected", n.reason = l;
              }
            }
          );
        }
        switch (a.status) {
          case "fulfilled":
            return a.value;
          case "rejected":
            throw e = a.reason, Uf(e), e;
        }
        throw vl = a, Ql;
    }
  }
  function ml(e) {
    try {
      var a = e._init;
      return a(e._payload);
    } catch (t) {
      throw t !== null && typeof t == "object" && typeof t.then == "function" ? (vl = t, Ql) : t;
    }
  }
  var vl = null;
  function zf() {
    if (vl === null) throw Error(d(459));
    var e = vl;
    return vl = null, e;
  }
  function Uf(e) {
    if (e === Ql || e === ei)
      throw Error(d(483));
  }
  var Zl = null, Xn = 0;
  function ti(e) {
    var a = Xn;
    return Xn += 1, Zl === null && (Zl = []), _f(Zl, e, a);
  }
  function zt(e, a) {
    a = a.props.ref, e.ref = a !== void 0 ? a : null;
  }
  function li(e, a) {
    throw a.$$typeof === W ? Error(d(525)) : (e = Object.prototype.toString.call(a), Error(
      d(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(a).join(", ") + "}" : e
      )
    ));
  }
  function Lf(e) {
    function a(E, v) {
      if (e) {
        var S = E.deletions;
        S === null ? (E.deletions = [v], E.flags |= 16) : S.push(v);
      }
    }
    function t(E, v) {
      if (!e) return null;
      for (; v !== null; )
        a(E, v), v = v.sibling;
      return null;
    }
    function l(E) {
      for (var v = /* @__PURE__ */ new Map(); E !== null; )
        E.key === null ? v.set(E.index, E) : v.set(E.key, E), E = E.sibling;
      return v;
    }
    function n(E, v) {
      return E = mt(E, v), E.index = 0, E.sibling = null, E;
    }
    function u(E, v, S) {
      return E.index = S, e ? (S = E.alternate, S !== null ? (S = S.index, S < v ? (E.flags |= 2, v) : S) : (E.flags |= 134217730, v)) : (E.flags |= 1048576, v);
    }
    function c(E) {
      return e && E.alternate === null && (E.flags |= 134217730), E;
    }
    function s(E, v, S, N) {
      return v === null || v.tag !== 6 ? (v = Zo(S, E.mode, N), v.return = E, v) : (v = n(v, S), v.return = E, v);
    }
    function m(E, v, S, N) {
      var Y = S.type;
      return Y === oa ? (E = O(
        E,
        v,
        S.props.children,
        N,
        S.key
      ), zt(E, S), E) : v !== null && (v.elementType === Y || typeof Y == "object" && Y !== null && Y.$$typeof === ue && ml(Y) === v.type) ? (v = n(v, S.props), zt(v, S), v.return = E, v) : (v = Ku(
        S.type,
        S.key,
        S.props,
        null,
        E.mode,
        N
      ), zt(v, S), v.return = E, v);
    }
    function A(E, v, S, N) {
      return v === null || v.tag !== 4 || v.stateNode.containerInfo !== S.containerInfo || v.stateNode.implementation !== S.implementation ? (v = Ko(S, E.mode, N), v.return = E, v) : (v = n(v, S.children || []), v.return = E, v);
    }
    function O(E, v, S, N, Y) {
      return v === null || v.tag !== 7 ? (v = il(
        S,
        E.mode,
        N,
        Y
      ), v.return = E, v) : (v = n(v, S), v.return = E, v);
    }
    function x(E, v, S) {
      if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
        return v = Zo(
          "" + v,
          E.mode,
          S
        ), v.return = E, v;
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case _e:
            return S = Ku(
              v.type,
              v.key,
              v.props,
              null,
              E.mode,
              S
            ), zt(S, v), S.return = E, S;
          case ua:
            return v = Ko(
              v,
              E.mode,
              S
            ), v.return = E, v;
          case ue:
            return v = ml(v), x(E, v, S);
        }
        if (ye(v) || F(v))
          return v = il(
            v,
            E.mode,
            S,
            null
          ), v.return = E, v;
        if (typeof v.then == "function")
          return x(E, ti(v), S);
        if (v.$$typeof === Q)
          return x(
            E,
            $u(E, v),
            S
          );
        li(E, v);
      }
      return null;
    }
    function g(E, v, S, N) {
      var Y = v !== null ? v.key : null;
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return Y !== null ? null : s(E, v, "" + S, N);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case _e:
            return S.key === Y ? m(E, v, S, N) : null;
          case ua:
            return S.key === Y ? A(E, v, S, N) : null;
          case ue:
            return S = ml(S), g(E, v, S, N);
        }
        if (ye(S) || F(S))
          return Y !== null ? null : O(E, v, S, N, null);
        if (typeof S.then == "function")
          return g(
            E,
            v,
            ti(S),
            N
          );
        if (S.$$typeof === Q)
          return g(
            E,
            v,
            $u(E, S),
            N
          );
        li(E, S);
      }
      return null;
    }
    function y(E, v, S, N, Y) {
      if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
        return E = E.get(S) || null, s(v, E, "" + N, Y);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case _e:
            return E = E.get(
              N.key === null ? S : N.key
            ) || null, m(v, E, N, Y);
          case ua:
            return E = E.get(
              N.key === null ? S : N.key
            ) || null, A(v, E, N, Y);
          case ue:
            return N = ml(N), y(
              E,
              v,
              S,
              N,
              Y
            );
        }
        if (ye(N) || F(N))
          return E = E.get(S) || null, O(v, E, N, Y, null);
        if (typeof N.then == "function")
          return y(
            E,
            v,
            S,
            ti(N),
            Y
          );
        if (N.$$typeof === Q)
          return y(
            E,
            v,
            S,
            $u(v, N),
            Y
          );
        li(v, N);
      }
      return null;
    }
    function L(E, v, S, N) {
      for (var Y = null, ve = null, J = v, k = v = 0, Qe = null; J !== null && k < S.length; k++) {
        J.index > k ? (Qe = J, J = null) : Qe = J.sibling;
        var ge = g(
          E,
          J,
          S[k],
          N
        );
        if (ge === null) {
          J === null && (J = Qe);
          break;
        }
        e && J && ge.alternate === null && a(E, J), v = u(ge, v, k), ve === null ? Y = ge : ve.sibling = ge, ve = ge, J = Qe;
      }
      if (k === S.length)
        return t(E, J), re && vt(E, k), Y;
      if (J === null) {
        for (; k < S.length; k++)
          J = x(E, S[k], N), J !== null && (v = u(
            J,
            v,
            k
          ), ve === null ? Y = J : ve.sibling = J, ve = J);
        return re && vt(E, k), Y;
      }
      for (J = l(J); k < S.length; k++)
        Qe = y(
          J,
          E,
          k,
          S[k],
          N
        ), Qe !== null && (e && (ge = Qe.alternate, ge !== null && J.delete(ge.key === null ? k : ge.key)), v = u(
          Qe,
          v,
          k
        ), ve === null ? Y = Qe : ve.sibling = Qe, ve = Qe);
      return e && J.forEach(function($t) {
        return a(E, $t);
      }), re && vt(E, k), Y;
    }
    function X(E, v, S, N) {
      if (S == null) throw Error(d(151));
      for (var Y = null, ve = null, J = v, k = v = 0, Qe = null, ge = S.next(); J !== null && !ge.done; k++, ge = S.next()) {
        J.index > k ? (Qe = J, J = null) : Qe = J.sibling;
        var $t = g(E, J, ge.value, N);
        if ($t === null) {
          J === null && (J = Qe);
          break;
        }
        e && J && $t.alternate === null && a(E, J), v = u($t, v, k), ve === null ? Y = $t : ve.sibling = $t, ve = $t, J = Qe;
      }
      if (ge.done)
        return t(E, J), re && vt(E, k), Y;
      if (J === null) {
        for (; !ge.done; k++, ge = S.next())
          ge = x(E, ge.value, N), ge !== null && (v = u(ge, v, k), ve === null ? Y = ge : ve.sibling = ge, ve = ge);
        return re && vt(E, k), Y;
      }
      for (J = l(J); !ge.done; k++, ge = S.next())
        ge = y(J, E, k, ge.value, N), ge !== null && (e && (Qe = ge.alternate, Qe !== null && J.delete(
          Qe.key === null ? k : Qe.key
        )), v = u(ge, v, k), ve === null ? Y = ge : ve.sibling = ge, ve = ge);
      return e && J.forEach(function(NE) {
        return a(E, NE);
      }), re && vt(E, k), Y;
    }
    function oe(E, v, S, N) {
      if (typeof S == "object" && S !== null && S.type === oa && S.key === null && S.props.ref === void 0 && (S = S.props.children), typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case _e:
            e: {
              for (var Y = S.key; v !== null; ) {
                if (v.key === Y) {
                  if (Y = S.type, Y === oa) {
                    if (v.tag === 7) {
                      t(
                        E,
                        v.sibling
                      ), N = n(
                        v,
                        S.props.children
                      ), zt(N, S), N.return = E, E = N;
                      break e;
                    }
                  } else if (v.elementType === Y || typeof Y == "object" && Y !== null && Y.$$typeof === ue && ml(Y) === v.type) {
                    t(
                      E,
                      v.sibling
                    ), N = n(v, S.props), zt(N, S), N.return = E, E = N;
                    break e;
                  }
                  t(E, v);
                  break;
                } else a(E, v);
                v = v.sibling;
              }
              S.type === oa ? (N = il(
                S.props.children,
                E.mode,
                N,
                S.key
              ), zt(N, S), N.return = E, E = N) : (N = Ku(
                S.type,
                S.key,
                S.props,
                null,
                E.mode,
                N
              ), zt(N, S), N.return = E, E = N);
            }
            return c(E);
          case ua:
            e: {
              for (Y = S.key; v !== null; ) {
                if (v.key === Y)
                  if (v.tag === 4 && v.stateNode.containerInfo === S.containerInfo && v.stateNode.implementation === S.implementation) {
                    t(
                      E,
                      v.sibling
                    ), N = n(v, S.children || []), N.return = E, E = N;
                    break e;
                  } else {
                    t(E, v);
                    break;
                  }
                else a(E, v);
                v = v.sibling;
              }
              N = Ko(S, E.mode, N), N.return = E, E = N;
            }
            return c(E);
          case ue:
            return S = ml(S), oe(
              E,
              v,
              S,
              N
            );
        }
        if (ye(S))
          return L(
            E,
            v,
            S,
            N
          );
        if (F(S)) {
          if (Y = F(S), typeof Y != "function") throw Error(d(150));
          return S = Y.call(S), X(
            E,
            v,
            S,
            N
          );
        }
        if (typeof S.then == "function")
          return oe(
            E,
            v,
            ti(S),
            N
          );
        if (S.$$typeof === Q)
          return oe(
            E,
            v,
            $u(E, S),
            N
          );
        li(E, S);
      }
      return typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint" ? (S = "" + S, v !== null && v.tag === 6 ? (t(E, v.sibling), N = n(v, S), N.return = E, E = N) : (t(E, v), N = Zo(S, E.mode, N), N.return = E, E = N), c(E)) : t(E, v);
    }
    return function(E, v, S, N) {
      try {
        Xn = 0;
        var Y = oe(
          E,
          v,
          S,
          N
        );
        return Zl = null, Y;
      } catch (J) {
        if (J === Ql || J === ei) throw J;
        var ve = ma(29, J, null, E.mode);
        return ve.lanes = N, ve.return = E, ve;
      }
    };
  }
  var hl = Lf(!0), Hf = Lf(!1), Ut = !1;
  function tc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function lc(e, a) {
    e = e.updateQueue, a.updateQueue === e && (a.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Lt(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Ht(e, a, t) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Oe & 2) !== 0) {
      var n = l.pending;
      return n === null ? a.next = a : (a.next = n.next, n.next = a), l.pending = a, a = Zu(e), Sf(e, null, t), a;
    }
    return Qu(e, l, a, t), Zu(e);
  }
  function qn(e, a, t) {
    if (a = a.updateQueue, a !== null && (a = a.shared, (t & 4194048) !== 0)) {
      var l = a.lanes;
      l &= e.pendingLanes, t |= l, a.lanes = t, Or(e, t);
    }
  }
  function nc(e, a) {
    var t = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, t === l)) {
      var n = null, u = null;
      if (t = t.firstBaseUpdate, t !== null) {
        do {
          var c = {
            lane: t.lane,
            tag: t.tag,
            payload: t.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = c : u = u.next = c, t = t.next;
        } while (t !== null);
        u === null ? n = u = a : u = u.next = a;
      } else n = u = a;
      t = {
        baseState: l.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = t;
      return;
    }
    e = t.lastBaseUpdate, e === null ? t.firstBaseUpdate = a : e.next = a, t.lastBaseUpdate = a;
  }
  var uc = !1;
  function wn() {
    if (uc) {
      var e = wl;
      if (e !== null) throw e;
    }
  }
  function Qn(e, a, t, l) {
    uc = !1;
    var n = e.updateQueue;
    Ut = !1;
    var u = n.firstBaseUpdate, c = n.lastBaseUpdate, s = n.shared.pending;
    if (s !== null) {
      n.shared.pending = null;
      var m = s, A = m.next;
      m.next = null, c === null ? u = A : c.next = A, c = m;
      var O = e.alternate;
      O !== null && (O = O.updateQueue, s = O.lastBaseUpdate, s !== c && (s === null ? O.firstBaseUpdate = A : s.next = A, O.lastBaseUpdate = m));
    }
    if (u !== null) {
      var x = n.baseState;
      c = 0, O = A = m = null, s = u;
      do {
        var g = s.lane & -536870913, y = g !== s.lane;
        if (y ? (me & g) === g : (l & g) === g) {
          g !== 0 && g === fl && (uc = !0), O !== null && (O = O.next = {
            lane: 0,
            tag: s.tag,
            payload: s.payload,
            callback: null,
            next: null
          });
          e: {
            var L = e, X = s;
            g = a;
            var oe = t;
            switch (X.tag) {
              case 1:
                if (L = X.payload, typeof L == "function") {
                  x = L.call(oe, x, g);
                  break e;
                }
                x = L;
                break e;
              case 3:
                L.flags = L.flags & -65537 | 128;
              case 0:
                if (L = X.payload, g = typeof L == "function" ? L.call(oe, x, g) : L, g == null) break e;
                x = w({}, x, g);
                break e;
              case 2:
                Ut = !0;
            }
          }
          g = s.callback, g !== null && (e.flags |= 64, y && (e.flags |= 8192), y = n.callbacks, y === null ? n.callbacks = [g] : y.push(g));
        } else
          y = {
            lane: g,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null
          }, O === null ? (A = O = y, m = x) : O = O.next = y, c |= g;
        if (s = s.next, s === null) {
          if (s = n.shared.pending, s === null)
            break;
          y = s, s = y.next, y.next = null, n.lastBaseUpdate = y, n.shared.pending = null;
        }
      } while (!0);
      O === null && (m = x), n.baseState = m, n.firstBaseUpdate = A, n.lastBaseUpdate = O, u === null && (n.shared.lanes = 0), wt |= c, e.lanes = c, e.memoizedState = x;
    }
  }
  function Gf(e, a) {
    if (typeof e != "function")
      throw Error(d(191, e));
    e.call(a);
  }
  function Bf(e, a) {
    var t = e.callbacks;
    if (t !== null)
      for (e.callbacks = null, e = 0; e < t.length; e++)
        Gf(t[e], a);
  }
  var Gt = Ka(null), ni = Ka(0);
  function Vf(e, a) {
    e = yt, Ce(ni, e), Ce(Gt, a), yt = e | a.baseLanes;
  }
  function ic() {
    Ce(ni, yt), Ce(Gt, Gt.current);
  }
  function oc() {
    yt = ni.current, ke(Gt), ke(ni);
  }
  var ea = Ka(null), ia = null;
  function Bt(e) {
    var a = e.alternate;
    Ce(aa, aa.current & 1), Ce(ea, e), ia === null && (a === null || Gt.current !== null || a.memoizedState !== null) && (ia = e);
  }
  function cc(e) {
    Ce(aa, aa.current), Ce(ea, e), ia === null && (ia = e);
  }
  function Yf(e) {
    e.tag === 22 ? (Ce(aa, aa.current), Ce(ea, e), ia === null && (ia = e)) : Vt();
  }
  function Vt() {
    Ce(aa, aa.current), Ce(ea, ea.current);
  }
  function Ta(e) {
    ke(ea), ia === e && (ia = null), ke(aa);
  }
  var aa = Ka(0);
  function Zn(e, a) {
    Ce(ea, ea.current), Ce(aa, a);
  }
  function sc(e) {
    ke(aa), ke(ea), ia === e && (ia = null);
  }
  function ui(e) {
    for (var a = e; a !== null; ) {
      if (a.tag === 13) {
        var t = a.memoizedState;
        if (t !== null && (t = t.dehydrated, t === null || Ds(t) || _s(t)))
          return a;
      } else if (a.tag === 19 && a.memoizedProps.revealOrder !== "independent") {
        if ((a.flags & 128) !== 0) return a;
      } else if (a.child !== null) {
        a.child.return = a, a = a.child;
        continue;
      }
      if (a === e) break;
      for (; a.sibling === null; ) {
        if (a.return === null || a.return === e) return null;
        a = a.return;
      }
      a.sibling.return = a.return, a = a.sibling;
    }
    return null;
  }
  var Et = 0, ie = null, Re = null, qe = null, ii = !1, Kl = !1, gl = !1, oi = 0, Kn = 0, Jl = null, K0 = 0;
  function Ge() {
    throw Error(d(321));
  }
  function rc(e, a) {
    if (a === null) return !1;
    for (var t = 0; t < a.length && t < e.length; t++)
      if (!Oa(e[t], a[t])) return !1;
    return !0;
  }
  function fc(e, a, t, l, n, u) {
    return Et = u, ie = a, a.memoizedState = null, a.updateQueue = null, a.lanes = 0, Z.H = e === null || e.memoizedState === null ? Td : bd, gl = !1, u = t(l, n), gl = !1, Kl && (u = qf(
      a,
      t,
      l,
      n
    )), Xf(e), u;
  }
  function Xf(e) {
    Z.H = vi;
    var a = Re !== null && Re.next !== null;
    if (Et = 0, qe = Re = ie = null, ii = !1, Kn = 0, Jl = null, a) throw Error(d(300));
    e === null || we || (e = e.dependencies, e !== null && ku(e) && (we = !0));
  }
  function qf(e, a, t, l) {
    ie = e;
    var n = 0;
    do {
      if (Kl && (Jl = null), Kn = 0, Kl = !1, 25 <= n) throw Error(d(301));
      if (n += 1, qe = Re = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      Z.H = eg, u = a(t, l);
    } while (Kl);
    return u;
  }
  function J0() {
    var e = Z.H, a = e.useState()[0];
    return a = typeof a.then == "function" ? Jn(a) : a, e = e.useState()[0], (Re !== null ? Re.memoizedState : null) !== e && (ie.flags |= 1024), a;
  }
  function dc() {
    var e = oi !== 0;
    return oi = 0, e;
  }
  function mc(e, a, t) {
    a.updateQueue = e.updateQueue, a.flags &= -2053, e.lanes &= ~t;
  }
  function vc(e) {
    if (ii) {
      for (e = e.memoizedState; e !== null; ) {
        var a = e.queue;
        a !== null && (a.pending = null), e = e.next;
      }
      ii = !1;
    }
    Et = 0, qe = Re = ie = null, Kl = !1, Kn = oi = 0, Jl = null;
  }
  function sa() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return qe === null ? ie.memoizedState = qe = e : qe = qe.next = e, qe;
  }
  function Ve() {
    if (Re === null) {
      var e = ie.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Re.next;
    var a = qe === null ? ie.memoizedState : qe.next;
    if (a !== null)
      qe = a, Re = e;
    else {
      if (e === null)
        throw ie.alternate === null ? Error(d(467)) : Error(d(310));
      Re = e, e = {
        memoizedState: Re.memoizedState,
        baseState: Re.baseState,
        baseQueue: Re.baseQueue,
        queue: Re.queue,
        next: null
      }, qe === null ? ie.memoizedState = qe = e : qe = qe.next = e;
    }
    return qe;
  }
  function ci() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Jn(e) {
    var a = Kn;
    return Kn += 1, Jl === null && (Jl = []), e = _f(Jl, e, a), a = ie, (qe === null ? a.memoizedState : qe.next) === null && (a = a.alternate, Z.H = a === null || a.memoizedState === null ? Td : bd), e;
  }
  function si(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Jn(e);
      if (e.$$typeof === D) return;
      if (e.$$typeof === Q) return We(e);
    }
    throw Error(d(438, String(e)));
  }
  function hc(e) {
    var a = null, t = ie.updateQueue;
    if (t !== null && (a = t.memoCache), a == null) {
      var l = ie.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (a = {
        data: l.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (a == null && (a = { data: [], index: 0 }), t === null && (t = ci(), ie.updateQueue = t), t.memoCache = a, t = a.data[a.index], t === void 0)
      for (t = a.data[a.index] = Array(e), l = 0; l < e; l++)
        t[l] = Wt;
    return a.index++, t;
  }
  function At(e, a) {
    return typeof a == "function" ? a(e) : a;
  }
  function ri(e) {
    var a = Ve();
    return gc(a, Re, e);
  }
  function gc(e, a, t) {
    var l = e.queue;
    if (l === null) throw Error(d(311));
    l.lastRenderedReducer = t;
    var n = e.baseQueue, u = l.pending;
    if (u !== null) {
      if (n !== null) {
        var c = n.next;
        n.next = u.next, u.next = c;
      }
      a.baseQueue = n = u, l.pending = null;
    }
    if (u = e.baseState, n === null) e.memoizedState = u;
    else {
      a = n.next;
      var s = c = null, m = null, A = a, O = !1;
      do {
        var x = A.lane & -536870913;
        if (x !== A.lane ? (me & x) === x : (Et & x) === x) {
          var g = A.revertLane;
          if (g === 0)
            m !== null && (m = m.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: A.action,
              hasEagerState: A.hasEagerState,
              eagerState: A.eagerState,
              next: null
            }), x === fl && (O = !0);
          else if ((Et & g) === g) {
            A = A.next, g === fl && (O = !0);
            continue;
          } else
            x = {
              lane: 0,
              revertLane: A.revertLane,
              gesture: null,
              action: A.action,
              hasEagerState: A.hasEagerState,
              eagerState: A.eagerState,
              next: null
            }, m === null ? (s = m = x, c = u) : m = m.next = x, ie.lanes |= g, wt |= g;
          x = A.action, gl && t(u, x), u = A.hasEagerState ? A.eagerState : t(u, x);
        } else
          g = {
            lane: x,
            revertLane: A.revertLane,
            gesture: A.gesture,
            action: A.action,
            hasEagerState: A.hasEagerState,
            eagerState: A.eagerState,
            next: null
          }, m === null ? (s = m = g, c = u) : m = m.next = g, ie.lanes |= x, wt |= x;
        A = A.next;
      } while (A !== null && A !== a);
      if (m === null ? c = u : m.next = s, !Oa(u, e.memoizedState) && (we = !0, O && (t = wl, t !== null)))
        throw t;
      e.memoizedState = u, e.baseState = c, e.baseQueue = m, l.lastRenderedState = u;
    }
    return n === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function Ec(e) {
    var a = Ve(), t = a.queue;
    if (t === null) throw Error(d(311));
    t.lastRenderedReducer = e;
    var l = t.dispatch, n = t.pending, u = a.memoizedState;
    if (n !== null) {
      t.pending = null;
      var c = n = n.next;
      do
        u = e(u, c.action), c = c.next;
      while (c !== n);
      Oa(u, a.memoizedState) || (we = !0), a.memoizedState = u, a.baseQueue === null && (a.baseState = u), t.lastRenderedState = u;
    }
    return [u, l];
  }
  function wf(e, a, t) {
    var l = ie, n = Ve(), u = re;
    if (u) {
      if (t === void 0) throw Error(d(407));
      t = t();
    } else t = a();
    var c = !Oa(
      (Re || n).memoizedState,
      t
    );
    if (c && (n.memoizedState = t, we = !0), n = n.queue, pc(Kf.bind(null, l, n, e), [
      e
    ]), e = n.getSnapshot !== a || c || qe !== null && (qe.memoizedState.tag & 1) !== 0, Il(
      e ? 9 : 8,
      { destroy: void 0 },
      Zf.bind(null, l, n, t, a),
      null
    ), e) {
      if (l.flags |= 2048, je === null) throw Error(d(349));
      u || (Et & 127) !== 0 || Qf(l, a, t);
    }
    return t;
  }
  function Qf(e, a, t) {
    e.flags |= 16384, e = { getSnapshot: a, value: t }, a = ie.updateQueue, a === null ? (a = ci(), ie.updateQueue = a, a.stores = [e]) : (t = a.stores, t === null ? a.stores = [e] : t.push(e));
  }
  function Zf(e, a, t, l) {
    a.value = t, a.getSnapshot = l, Jf(a) && If(e);
  }
  function Kf(e, a, t) {
    return t(function() {
      Jf(a) && If(e);
    });
  }
  function Jf(e) {
    var a = e.getSnapshot;
    e = e.value;
    try {
      var t = a();
      return !Oa(e, t);
    } catch {
      return !0;
    }
  }
  function If(e) {
    var a = ul(e, 2);
    a !== null && Ea(a, e, 2);
  }
  function Ac(e) {
    var a = sa();
    if (typeof e == "function") {
      var t = e;
      if (e = t(), gl) {
        xt(!0);
        try {
          t();
        } finally {
          xt(!1);
        }
      }
    }
    return a.memoizedState = a.baseState = e, a.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: At,
      lastRenderedState: e
    }, a;
  }
  function Pf(e, a, t, l) {
    return e.baseState = t, gc(
      e,
      Re,
      typeof l == "function" ? l : At
    );
  }
  function I0(e, a, t, l, n) {
    if (mi(e)) throw Error(d(485));
    if (e = a.action, e !== null) {
      var u = {
        payload: n,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(c) {
          u.listeners.push(c);
        }
      };
      Z.T !== null ? t(!0) : u.isTransition = !1, l(u), t = a.pending, t === null ? (u.next = a.pending = u, Ff(a, u)) : (u.next = t.next, a.pending = t.next = u);
    }
  }
  function Ff(e, a) {
    var t = a.action, l = a.payload, n = e.state;
    if (a.isTransition) {
      var u = Z.T, c = {};
      c.types = u !== null ? u.types : null, Z.T = c;
      try {
        var s = t(n, l), m = Z.S;
        m !== null && m(c, s), kf(e, a, s);
      } catch (A) {
        Sc(e, a, A);
      } finally {
        u !== null && c.types !== null && (u.types = c.types), Z.T = u;
      }
    } else
      try {
        u = t(n, l), kf(e, a, u);
      } catch (A) {
        Sc(e, a, A);
      }
  }
  function kf(e, a, t) {
    t !== null && typeof t == "object" && typeof t.then == "function" ? t.then(
      function(l) {
        $f(e, a, l);
      },
      function(l) {
        return Sc(e, a, l);
      }
    ) : $f(e, a, t);
  }
  function $f(e, a, t) {
    a.status = "fulfilled", a.value = t, Wf(a), e.state = t, a = e.pending, a !== null && (t = a.next, t === a ? e.pending = null : (t = t.next, a.next = t, Ff(e, t)));
  }
  function Sc(e, a, t) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        a.status = "rejected", a.reason = t, Wf(a), a = a.next;
      while (a !== l);
    }
    e.action = null;
  }
  function Wf(e) {
    e = e.listeners;
    for (var a = 0; a < e.length; a++) (0, e[a])();
  }
  function ed(e, a) {
    return a;
  }
  function ad(e, a) {
    if (re) {
      var t = je.formState;
      if (t !== null) {
        e: {
          var l = ie;
          if (re) {
            if (Me) {
              a: {
                for (var n = Me, u = Ua; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break a;
                  }
                  if (n = Ha(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break a;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                Me = Ha(
                  n.nextSibling
                ), l = n.data === "F!";
                break e;
              }
            }
            Dt(l);
          }
          l = !1;
        }
        l && (a = t[0]);
      }
    }
    return t = sa(), t.memoizedState = t.baseState = a, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ed,
      lastRenderedState: a
    }, t.queue = l, t = pd.bind(
      null,
      ie,
      l
    ), l.dispatch = t, l = Ac(!1), u = Nc.bind(
      null,
      ie,
      !1,
      l.queue
    ), l = sa(), n = {
      state: a,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = n, t = I0.bind(
      null,
      ie,
      n,
      u,
      t
    ), n.dispatch = t, l.memoizedState = e, [a, t, !1];
  }
  function td(e) {
    var a = Ve();
    return ld(a, Re, e);
  }
  function ld(e, a, t) {
    if (a = gc(
      e,
      a,
      ed
    )[0], e = ri(At)[0], typeof a == "object" && a !== null && typeof a.then == "function")
      try {
        var l = Jn(a);
      } catch (c) {
        throw c === Ql ? ei : c;
      }
    else l = a;
    a = Ve();
    var n = a.queue, u = n.dispatch;
    return t !== a.memoizedState && (ie.flags |= 2048, Il(
      9,
      { destroy: void 0 },
      P0.bind(null, n, t),
      null
    )), [l, u, e];
  }
  function P0(e, a) {
    e.action = a;
  }
  function nd(e) {
    var a = Ve(), t = Re;
    if (t !== null)
      return ld(a, t, e);
    Ve(), a = a.memoizedState, t = Ve();
    var l = t.queue.dispatch;
    return t.memoizedState = e, [a, l, !1];
  }
  function Il(e, a, t, l) {
    return e = { tag: e, create: t, deps: l, inst: a, next: null }, a = ie.updateQueue, a === null && (a = ci(), ie.updateQueue = a), t = a.lastEffect, t === null ? a.lastEffect = e.next = e : (l = t.next, t.next = e, e.next = l, a.lastEffect = e), e;
  }
  function ud() {
    return Ve().memoizedState;
  }
  function fi(e, a, t, l) {
    var n = sa();
    ie.flags |= e, n.memoizedState = Il(
      1 | a,
      { destroy: void 0 },
      t,
      l === void 0 ? null : l
    );
  }
  function di(e, a, t, l) {
    var n = Ve();
    l = l === void 0 ? null : l;
    var u = n.memoizedState.inst;
    Re !== null && l !== null && rc(l, Re.memoizedState.deps) ? n.memoizedState = Il(a, u, t, l) : (ie.flags |= e, n.memoizedState = Il(
      1 | a,
      u,
      t,
      l
    ));
  }
  function id(e, a) {
    fi(8390656, 8, e, a);
  }
  function pc(e, a) {
    di(2048, 8, e, a);
  }
  function F0(e) {
    ie.flags |= 4;
    var a = ie.updateQueue;
    if (a === null)
      a = ci(), ie.updateQueue = a, a.events = [e];
    else {
      var t = a.events;
      t === null ? a.events = [e] : t.push(e);
    }
  }
  function od(e) {
    var a = Ve().memoizedState;
    return F0({ ref: a, nextImpl: e }), function() {
      if ((Oe & 2) !== 0) throw Error(d(440));
      return a.impl.apply(void 0, arguments);
    };
  }
  function cd(e, a) {
    return di(4, 2, e, a);
  }
  function sd(e, a) {
    return di(4, 4, e, a);
  }
  function rd(e, a) {
    if (typeof a == "function") {
      e = e();
      var t = a(e);
      return function() {
        typeof t == "function" ? t() : a(null);
      };
    }
    if (a != null)
      return e = e(), a.current = e, function() {
        a.current = null;
      };
  }
  function fd(e, a, t) {
    t = t != null ? t.concat([e]) : null, di(4, 4, rd.bind(null, a, e), t);
  }
  function yc() {
  }
  function dd(e, a) {
    var t = Ve();
    a = a === void 0 ? null : a;
    var l = t.memoizedState;
    return a !== null && rc(a, l[1]) ? l[0] : (t.memoizedState = [e, a], e);
  }
  function md(e, a) {
    var t = Ve();
    a = a === void 0 ? null : a;
    var l = t.memoizedState;
    if (a !== null && rc(a, l[1]))
      return l[0];
    if (l = e(), gl) {
      xt(!0);
      try {
        e();
      } finally {
        xt(!1);
      }
    }
    return t.memoizedState = [l, a], l;
  }
  function Oc(e, a, t) {
    return t === void 0 || (Et & 1073741824) !== 0 && (me & 261930) === 0 ? e.memoizedState = a : (e.memoizedState = t, e = Tm(), ie.lanes |= e, wt |= e, t);
  }
  function vd(e, a, t, l) {
    return Oa(t, a) ? t : Gt.current !== null ? (e = Oc(e, t, l), Oa(e, a) || (we = !0), e) : (Et & 106) === 0 || (Et & 1073741824) !== 0 && (me & 261930) === 0 ? (we = !0, e.memoizedState = t) : (e = Tm(), ie.lanes |= e, wt |= e, a);
  }
  function hd(e, a, t, l, n) {
    var u = ee.p;
    ee.p = u !== 0 && 8 > u ? u : 8;
    var c = Z.T, s = {};
    s.types = c !== null ? c.types : null, Z.T = s, Nc(e, !1, a, t);
    try {
      var m = n(), A = Z.S;
      if (A !== null && A(s, m), m !== null && typeof m == "object" && typeof m.then == "function") {
        var O = Z0(
          m,
          l
        );
        In(
          e,
          a,
          O,
          Ra(e)
        );
      } else
        In(
          e,
          a,
          l,
          Ra(e)
        );
    } catch (x) {
      In(
        e,
        a,
        { then: function() {
        }, status: "rejected", reason: x },
        Ra()
      );
    } finally {
      ee.p = u, c !== null && s.types !== null && (c.types = s.types), Z.T = c;
    }
  }
  function k0() {
  }
  function Tc(e, a, t, l) {
    if (e.tag !== 5) throw Error(d(476));
    var n = gd(e).queue;
    hd(
      e,
      n,
      a,
      ot,
      t === null ? k0 : function() {
        return Ed(e), t(l);
      }
    );
  }
  function gd(e) {
    var a = e.memoizedState;
    if (a !== null) return a;
    a = {
      memoizedState: ot,
      baseState: ot,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: At,
        lastRenderedState: ot
      },
      next: null
    };
    var t = {};
    return a.next = {
      memoizedState: t,
      baseState: t,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: At,
        lastRenderedState: t
      },
      next: null
    }, e.memoizedState = a, e = e.alternate, e !== null && (e.memoizedState = a), a;
  }
  function Ed(e) {
    var a = gd(e);
    a.next === null && (a = e.alternate.memoizedState), In(
      e,
      a.next.queue,
      {},
      Ra()
    );
  }
  function bc() {
    return We(vn);
  }
  function Ad() {
    return Ve().memoizedState;
  }
  function Sd() {
    return Ve().memoizedState;
  }
  function $0(e) {
    for (var a = e.return; a !== null; ) {
      switch (a.tag) {
        case 24:
        case 3:
          var t = Ra();
          e = Lt(t);
          var l = Ht(a, e, t);
          l !== null && (Ea(l, a, t), qn(l, a, t)), a = { cache: $o() }, e.payload = a;
          return;
      }
      a = a.return;
    }
  }
  function W0(e, a, t) {
    var l = Ra();
    t = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: t,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, mi(e) ? yd(a, t) : (t = wo(e, a, t, l), t !== null && (Ea(t, e, l), Od(t, a, l)));
  }
  function pd(e, a, t) {
    var l = Ra();
    In(e, a, t, l);
  }
  function In(e, a, t, l) {
    var n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: t,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (mi(e)) yd(a, n);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = a.lastRenderedReducer, u !== null))
        try {
          var c = a.lastRenderedState, s = u(c, t);
          if (n.hasEagerState = !0, n.eagerState = s, Oa(s, c))
            return Qu(e, a, n, 0), je === null && wu(), !1;
        } catch {
        }
      if (t = wo(e, a, n, l), t !== null)
        return Ea(t, e, l), Od(t, a, l), !0;
    }
    return !1;
  }
  function Nc(e, a, t, l) {
    if (l = {
      lane: 2,
      revertLane: hs(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, mi(e)) {
      if (a) throw Error(d(479));
    } else
      a = wo(
        e,
        t,
        l,
        2
      ), a !== null && Ea(a, e, 2);
  }
  function mi(e) {
    var a = e.alternate;
    return e === ie || a !== null && a === ie;
  }
  function yd(e, a) {
    Kl = ii = !0;
    var t = e.pending;
    t === null ? a.next = a : (a.next = t.next, t.next = a), e.pending = a;
  }
  function Od(e, a, t) {
    if ((t & 4194048) !== 0) {
      var l = a.lanes;
      l &= e.pendingLanes, t |= l, a.lanes = t, Or(e, t);
    }
  }
  var vi = {
    readContext: We,
    use: si,
    useCallback: Ge,
    useContext: Ge,
    useEffect: Ge,
    useImperativeHandle: Ge,
    useLayoutEffect: Ge,
    useInsertionEffect: Ge,
    useMemo: Ge,
    useReducer: Ge,
    useRef: Ge,
    useState: Ge,
    useDebugValue: Ge,
    useDeferredValue: Ge,
    useTransition: Ge,
    useSyncExternalStore: Ge,
    useId: Ge,
    useHostTransitionStatus: Ge,
    useFormState: Ge,
    useActionState: Ge,
    useOptimistic: Ge,
    useMemoCache: Ge,
    useCacheRefresh: Ge,
    useEffectEvent: Ge
  }, Td = {
    readContext: We,
    use: si,
    useCallback: function(e, a) {
      return sa().memoizedState = [
        e,
        a === void 0 ? null : a
      ], e;
    },
    useContext: We,
    useEffect: id,
    useImperativeHandle: function(e, a, t) {
      t = t != null ? t.concat([e]) : null, fi(
        4194308,
        4,
        rd.bind(null, a, e),
        t
      );
    },
    useLayoutEffect: function(e, a) {
      return fi(4194308, 4, e, a);
    },
    useInsertionEffect: function(e, a) {
      fi(4, 2, e, a);
    },
    useMemo: function(e, a) {
      var t = sa();
      a = a === void 0 ? null : a;
      var l = e();
      if (gl) {
        xt(!0);
        try {
          e();
        } finally {
          xt(!1);
        }
      }
      return t.memoizedState = [l, a], l;
    },
    useReducer: function(e, a, t) {
      var l = sa();
      if (t !== void 0) {
        var n = t(a);
        if (gl) {
          xt(!0);
          try {
            t(a);
          } finally {
            xt(!1);
          }
        }
      } else n = a;
      return l.memoizedState = l.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, l.queue = e, e = e.dispatch = W0.bind(
        null,
        ie,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var a = sa();
      return e = { current: e }, a.memoizedState = e;
    },
    useState: function(e) {
      e = Ac(e);
      var a = e.queue, t = pd.bind(null, ie, a);
      return a.dispatch = t, [e.memoizedState, t];
    },
    useDebugValue: yc,
    useDeferredValue: function(e, a) {
      var t = sa();
      return Oc(t, e, a);
    },
    useTransition: function() {
      var e = Ac(!1);
      return e = hd.bind(
        null,
        ie,
        e.queue,
        !0,
        !1
      ), sa().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, a, t) {
      var l = ie, n = sa();
      if (re) {
        if (t === void 0)
          throw Error(d(407));
        t = t();
      } else {
        if (t = a(), je === null)
          throw Error(d(349));
        (me & 127) !== 0 || Qf(l, a, t);
      }
      n.memoizedState = t;
      var u = { value: t, getSnapshot: a };
      return n.queue = u, id(Kf.bind(null, l, u, e), [
        e
      ]), l.flags |= 2048, Il(
        9,
        { destroy: void 0 },
        Zf.bind(
          null,
          l,
          u,
          t,
          a
        ),
        null
      ), t;
    },
    useId: function() {
      var e = sa(), a = je.identifierPrefix;
      if (re) {
        var t = Fa, l = Pa;
        t = (l & ~(1 << 32 - pa(l) - 1)).toString(32) + t, a = "_" + a + "R_" + t, t = oi++, 0 < t && (a += "H" + t.toString(32)), a += "_";
      } else
        t = K0++, a = "_" + a + "r_" + t.toString(32) + "_";
      return e.memoizedState = a;
    },
    useHostTransitionStatus: bc,
    useFormState: ad,
    useActionState: ad,
    useOptimistic: function(e) {
      var a = sa();
      a.memoizedState = a.baseState = e;
      var t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return a.queue = t, a = Nc.bind(
        null,
        ie,
        !0,
        t
      ), t.dispatch = a, [e, a];
    },
    useMemoCache: hc,
    useCacheRefresh: function() {
      return sa().memoizedState = $0.bind(
        null,
        ie
      );
    },
    useEffectEvent: function(e) {
      var a = sa(), t = { impl: e };
      return a.memoizedState = t, function() {
        if ((Oe & 2) !== 0)
          throw Error(d(440));
        return t.impl.apply(void 0, arguments);
      };
    }
  }, bd = {
    readContext: We,
    use: si,
    useCallback: dd,
    useContext: We,
    useEffect: pc,
    useImperativeHandle: fd,
    useInsertionEffect: cd,
    useLayoutEffect: sd,
    useMemo: md,
    useReducer: ri,
    useRef: ud,
    useState: function() {
      return ri(At);
    },
    useDebugValue: yc,
    useDeferredValue: function(e, a) {
      var t = Ve();
      return vd(
        t,
        Re.memoizedState,
        e,
        a
      );
    },
    useTransition: function() {
      var e = ri(At)[0], a = Ve().memoizedState;
      return [
        typeof e == "boolean" ? e : Jn(e),
        a
      ];
    },
    useSyncExternalStore: wf,
    useId: Ad,
    useHostTransitionStatus: bc,
    useFormState: td,
    useActionState: td,
    useOptimistic: function(e, a) {
      var t = Ve();
      return Pf(t, Re, e, a);
    },
    useMemoCache: hc,
    useCacheRefresh: Sd,
    useEffectEvent: od
  }, eg = {
    readContext: We,
    use: si,
    useCallback: dd,
    useContext: We,
    useEffect: pc,
    useImperativeHandle: fd,
    useInsertionEffect: cd,
    useLayoutEffect: sd,
    useMemo: md,
    useReducer: Ec,
    useRef: ud,
    useState: function() {
      return Ec(At);
    },
    useDebugValue: yc,
    useDeferredValue: function(e, a) {
      var t = Ve();
      return Re === null ? Oc(t, e, a) : vd(
        t,
        Re.memoizedState,
        e,
        a
      );
    },
    useTransition: function() {
      var e = Ec(At)[0], a = Ve().memoizedState;
      return [
        typeof e == "boolean" ? e : Jn(e),
        a
      ];
    },
    useSyncExternalStore: wf,
    useId: Ad,
    useHostTransitionStatus: bc,
    useFormState: nd,
    useActionState: nd,
    useOptimistic: function(e, a) {
      var t = Ve();
      return Re !== null ? Pf(t, Re, e, a) : (t.baseState = e, [e, t.queue.dispatch]);
    },
    useMemoCache: hc,
    useCacheRefresh: Sd,
    useEffectEvent: od
  };
  function xc(e, a, t, l) {
    a = e.memoizedState, t = t(l, a), t = t == null ? a : w({}, a, t), e.memoizedState = t, e.lanes === 0 && (e.updateQueue.baseState = t);
  }
  var Rc = {
    enqueueSetState: function(e, a, t) {
      e = e._reactInternals;
      var l = Ra(), n = Lt(l);
      n.payload = a, t != null && (n.callback = t), a = Ht(e, n, l), a !== null && (Ea(a, e, l), qn(a, e, l));
    },
    enqueueReplaceState: function(e, a, t) {
      e = e._reactInternals;
      var l = Ra(), n = Lt(l);
      n.tag = 1, n.payload = a, t != null && (n.callback = t), a = Ht(e, n, l), a !== null && (Ea(a, e, l), qn(a, e, l));
    },
    enqueueForceUpdate: function(e, a) {
      e = e._reactInternals;
      var t = Ra(), l = Lt(t);
      l.tag = 2, a != null && (l.callback = a), a = Ht(e, l, t), a !== null && (Ea(a, e, t), qn(a, e, t));
    }
  };
  function Nd(e, a, t, l, n, u, c) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, c) : a.prototype && a.prototype.isPureReactComponent ? !Un(t, l) || !Un(n, u) : !0;
  }
  function xd(e, a, t, l) {
    e = a.state, typeof a.componentWillReceiveProps == "function" && a.componentWillReceiveProps(t, l), typeof a.UNSAFE_componentWillReceiveProps == "function" && a.UNSAFE_componentWillReceiveProps(t, l), a.state !== e && Rc.enqueueReplaceState(a, a.state, null);
  }
  function El(e, a) {
    var t = a;
    if ("ref" in a) {
      t = {};
      for (var l in a)
        l !== "ref" && (t[l] = a[l]);
    }
    if (e = e.defaultProps) {
      t === a && (t = w({}, t));
      for (var n in e)
        t[n] === void 0 && (t[n] = e[n]);
    }
    return t;
  }
  function Rd(e) {
    qu(e);
  }
  function jd(e) {
    console.error(e);
  }
  function Cd(e) {
    qu(e);
  }
  function hi(e, a) {
    try {
      var t = e.onUncaughtError;
      t(a.value, { componentStack: a.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Md(e, a, t) {
    try {
      var l = e.onCaughtError;
      l(t.value, {
        componentStack: t.stack,
        errorBoundary: a.tag === 1 ? a.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function jc(e, a, t) {
    return t = Lt(t), t.tag = 3, t.payload = { element: null }, t.callback = function() {
      hi(e, a);
    }, t;
  }
  function Dd(e) {
    return e = Lt(e), e.tag = 3, e;
  }
  function _d(e, a, t, l) {
    var n = t.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = l.value;
      e.payload = function() {
        return n(u);
      }, e.callback = function() {
        Md(a, t, l);
      };
    }
    var c = t.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (e.callback = function() {
      Md(a, t, l), typeof n != "function" && (Qt === null ? Qt = /* @__PURE__ */ new Set([this]) : Qt.add(this));
      var s = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: s !== null ? s : ""
      });
    });
  }
  function ag(e, a, t, l, n) {
    if (t.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (a = t.alternate, a !== null && sl(
        a,
        t,
        n,
        !0
      ), t = ea.current, t !== null) {
        switch (t.tag) {
          case 31:
          case 13:
          case 19:
            return ia === null ? Hi() : t.alternate === null && Be === 0 && (Be = 3), t.flags &= -257, t.flags |= 65536, t.lanes = n, l === ai ? t.flags |= 16384 : (a = t.updateQueue, a === null ? t.updateQueue = /* @__PURE__ */ new Set([l]) : a.add(l), ds(e, l, n)), !1;
          case 22:
            return t.flags |= 65536, l === ai ? t.flags |= 16384 : (a = t.updateQueue, a === null ? (a = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, t.updateQueue = a) : (t = a.retryQueue, t === null ? a.retryQueue = /* @__PURE__ */ new Set([l]) : t.add(l)), ds(e, l, n)), !1;
        }
        throw Error(d(435, t.tag));
      }
      return ds(e, l, n), Hi(), !1;
    }
    if (re)
      return a = ea.current, a !== null ? ((a.flags & 65536) === 0 && (a.flags |= 256), a.flags |= 65536, a.lanes = n, l !== Io && (e = Error(d(422), { cause: l }), Gn(Da(e, t)))) : (l !== Io && (a = Error(d(423), {
        cause: l
      }), Gn(
        Da(a, t)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, l = Da(l, t), n = jc(
        e.stateNode,
        l,
        n
      ), nc(e, n), Be !== 4 && (Be = 2)), !1;
    var u = Error(d(520), { cause: l });
    if (u = Da(u, t), tu === null ? tu = [u] : tu.push(u), Be !== 4 && (Be = 2), a === null) return !0;
    l = Da(l, t), t = a;
    do {
      switch (t.tag) {
        case 3:
          return t.flags |= 65536, e = n & -n, t.lanes |= e, e = jc(t.stateNode, l, e), nc(t, e), !1;
        case 1:
          if (a = t.type, u = t.stateNode, (t.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Qt === null || !Qt.has(u))))
            return t.flags |= 65536, n &= -n, t.lanes |= n, n = Dd(n), _d(
              n,
              e,
              t,
              l
            ), nc(t, n), !1;
          break;
        case 22:
          if (t.memoizedState !== null)
            return t.flags |= 65536, !1;
      }
      t = t.return;
    } while (t !== null);
    return !1;
  }
  var Cc = Error(d(461)), we = !1;
  function Ze(e, a, t, l) {
    a.child = e === null ? Hf(a, null, t, l) : hl(
      a,
      e.child,
      t,
      l
    );
  }
  function zd(e, a, t, l, n) {
    t = t.render;
    var u = a.ref;
    if ("ref" in l) {
      var c = {};
      for (var s in l)
        s !== "ref" && (c[s] = l[s]);
    } else c = l;
    return rl(a), l = fc(
      e,
      a,
      t,
      c,
      u,
      n
    ), s = dc(), e !== null && !we ? (mc(e, a, n), St(e, a, n)) : (re && s && Iu(a), a.flags |= 1, Ze(e, a, l, n), a.child);
  }
  function Ud(e, a, t, l, n) {
    if (e === null) {
      var u = t.type;
      return typeof u == "function" && !Qo(u) && u.defaultProps === void 0 && t.compare === null ? (a.tag = 15, a.type = u, Ld(
        e,
        a,
        u,
        l,
        n
      )) : (e = Ku(
        t.type,
        null,
        l,
        a,
        a.mode,
        n
      ), e.ref = a.ref, e.return = a, a.child = e);
    }
    if (u = e.child, !Gc(e, n)) {
      var c = u.memoizedProps;
      if (t = t.compare, t = t !== null ? t : Un, t(c, l) && e.ref === a.ref)
        return St(e, a, n);
    }
    return a.flags |= 1, e = mt(u, l), e.ref = a.ref, e.return = a, a.child = e;
  }
  function Ld(e, a, t, l, n) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (Un(u, l) && e.ref === a.ref)
        if (we = !1, a.pendingProps = l = u, Gc(e, n))
          (e.flags & 131072) !== 0 && (we = !0);
        else
          return a.lanes = e.lanes, St(e, a, n);
    }
    return Mc(
      e,
      a,
      t,
      l,
      n
    );
  }
  function Hd(e, a, t, l) {
    var n = l.children, u = e !== null ? e.memoizedState : null;
    if (e === null && a.stateNode === null && (a.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((a.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | t : t, e !== null) {
          for (l = a.child = e.child, n = 0; l !== null; )
            n = n | l.lanes | l.childLanes, l = l.sibling;
          l = n & ~u;
        } else l = 0, a.child = null;
        return Gd(
          e,
          a,
          u,
          t,
          l
        );
      }
      if ((t & 536870912) !== 0)
        a.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Wu(
          a,
          u !== null ? u.cachePool : null
        ), u !== null ? Vf(a, u) : ic(), Yf(a);
      else
        return l = a.lanes = 536870912, Gd(
          e,
          a,
          u !== null ? u.baseLanes | t : t,
          t,
          l
        );
    } else
      u !== null ? (Wu(a, u.cachePool), Vf(a, u), Vt(), a.memoizedState = null) : (e !== null && Wu(a, null), ic(), Vt());
    return Ze(e, a, n, t), a.child;
  }
  function Pn(e, a) {
    return e !== null && e.tag === 22 || a.stateNode !== null || (a.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.sibling;
  }
  function Gd(e, a, t, l, n) {
    var u = ec();
    return u = u === null ? null : { parent: Xe._currentValue, pool: u }, a.memoizedState = {
      baseLanes: t,
      cachePool: u
    }, e !== null && Wu(a, null), ic(), Yf(a), e !== null && sl(e, a, l, !0), a.childLanes = n, null;
  }
  function gi(e, a) {
    return a = Ei(
      { mode: a.mode, children: a.children },
      e.mode
    ), a.ref = e.ref, e.child = a, a.return = e, a;
  }
  function Bd(e, a, t) {
    return hl(a, e.child, null, t), e = gi(a, a.pendingProps), e.flags |= 2, Ta(a), a.memoizedState = null, e;
  }
  function tg(e, a, t) {
    var l = a.pendingProps, n = (a.flags & 128) !== 0;
    if (a.flags &= -129, e === null) {
      if (re) {
        if (l.mode === "hidden")
          return e = gi(a, l), a.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Pn(null, e);
        if (cc(a), (e = Me) ? (e = rv(
          e,
          Ua
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (a.memoizedState = {
          dehydrated: e,
          treeContext: Ct !== null ? { id: Pa, overflow: Fa } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, t = yf(e), t.return = a, a.child = t, Ie = a, Me = null)) : e = null, e === null) throw Dt(a);
        return a.lanes = 536870912, null;
      }
      return gi(a, l);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var c = u.dehydrated;
      if (cc(a), n)
        if (a.flags & 256)
          a.flags &= -257, a = Bd(
            e,
            a,
            t
          );
        else if (a.memoizedState !== null)
          a.child = e.child, a.flags |= 128, a = null;
        else throw Error(d(558));
      else if (we || sl(e, a, t, !1), n = (t & e.childLanes) !== 0, we || n) {
        if (Gt.current === null) {
          if (l = je, l !== null && (c = Tr(l, t), c !== 0 && c !== u.retryLane))
            throw u.retryLane = c, ul(e, c), Ea(l, e, c), Cc;
          Hi();
        }
        a = Bd(
          e,
          a,
          t
        );
      } else
        e = u.treeContext, Me = Ha(c.nextSibling), Ie = a, re = !0, Mt = null, Ua = !1, e !== null && bf(a, e), a = gi(a, l), a.flags |= 134221824;
      return a;
    }
    return e = mt(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = a.ref, a.child = e, e.return = a, e;
  }
  function Pl(e, a) {
    var t = a.ref;
    if (t === null)
      e !== null && e.ref !== null && (a.flags |= 4194816);
    else {
      if (typeof t != "function" && typeof t != "object")
        throw Error(d(284));
      (e === null || e.ref !== t) && (a.flags |= 4194816);
    }
  }
  function Mc(e, a, t, l, n) {
    return rl(a), t = fc(
      e,
      a,
      t,
      l,
      void 0,
      n
    ), l = dc(), e !== null && !we ? (mc(e, a, n), St(e, a, n)) : (re && l && Iu(a), a.flags |= 1, Ze(e, a, t, n), a.child);
  }
  function Vd(e, a, t, l, n, u) {
    return rl(a), a.updateQueue = null, t = qf(
      a,
      l,
      t,
      n
    ), Xf(e), l = dc(), e !== null && !we ? (mc(e, a, u), St(e, a, u)) : (re && l && Iu(a), a.flags |= 1, Ze(e, a, t, u), a.child);
  }
  function Yd(e, a, t, l, n) {
    if (rl(a), a.stateNode === null) {
      var u = Vl, c = t.contextType;
      typeof c == "object" && c !== null && (u = We(c)), u = new t(l, u), a.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Rc, a.stateNode = u, u._reactInternals = a, u = a.stateNode, u.props = l, u.state = a.memoizedState, u.refs = {}, tc(a), c = t.contextType, u.context = typeof c == "object" && c !== null ? We(c) : Vl, u.state = a.memoizedState, c = t.getDerivedStateFromProps, typeof c == "function" && (xc(
        a,
        t,
        c,
        l
      ), u.state = a.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (c = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), c !== u.state && Rc.enqueueReplaceState(u, u.state, null), Qn(a, l, u, n), wn(), u.state = a.memoizedState), typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !0;
    } else if (e === null) {
      u = a.stateNode;
      var s = a.memoizedProps, m = El(t, s);
      u.props = m;
      var A = u.context, O = t.contextType;
      c = Vl, typeof O == "object" && O !== null && (c = We(O));
      var x = t.getDerivedStateFromProps;
      O = typeof x == "function" || typeof u.getSnapshotBeforeUpdate == "function", s = a.pendingProps !== s, O || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s || A !== c) && xd(
        a,
        u,
        l,
        c
      ), Ut = !1;
      var g = a.memoizedState;
      u.state = g, Qn(a, l, u, n), wn(), A = a.memoizedState, s || g !== A || Ut ? (typeof x == "function" && (xc(
        a,
        t,
        x,
        l
      ), A = a.memoizedState), (m = Ut || Nd(
        a,
        t,
        m,
        l,
        g,
        A,
        c
      )) ? (O || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (a.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), a.memoizedProps = l, a.memoizedState = A), u.props = l, u.state = A, u.context = c, l = m) : (typeof u.componentDidMount == "function" && (a.flags |= 4194308), l = !1);
    } else {
      u = a.stateNode, lc(e, a), c = a.memoizedProps, O = El(t, c), u.props = O, x = a.pendingProps, g = u.context, A = t.contextType, m = Vl, typeof A == "object" && A !== null && (m = We(A)), s = t.getDerivedStateFromProps, (A = typeof s == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c !== x || g !== m) && xd(
        a,
        u,
        l,
        m
      ), Ut = !1, g = a.memoizedState, u.state = g, Qn(a, l, u, n), wn();
      var y = a.memoizedState;
      c !== x || g !== y || Ut || e !== null && e.dependencies !== null && ku(e.dependencies) ? (typeof s == "function" && (xc(
        a,
        t,
        s,
        l
      ), y = a.memoizedState), (O = Ut || Nd(
        a,
        t,
        O,
        l,
        g,
        y,
        m
      ) || e !== null && e.dependencies !== null && ku(e.dependencies)) ? (A || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, y, m), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        l,
        y,
        m
      )), typeof u.componentDidUpdate == "function" && (a.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (a.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || c === e.memoizedProps && g === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && g === e.memoizedState || (a.flags |= 1024), a.memoizedProps = l, a.memoizedState = y), u.props = l, u.state = y, u.context = m, l = O) : (typeof u.componentDidUpdate != "function" || c === e.memoizedProps && g === e.memoizedState || (a.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && g === e.memoizedState || (a.flags |= 1024), l = !1);
    }
    return u = l, Pl(e, a), l = (a.flags & 128) !== 0, u || l ? (u = a.stateNode, t = l && typeof t.getDerivedStateFromError != "function" ? null : u.render(), a.flags |= 1, e !== null && l ? (a.child = hl(
      a,
      e.child,
      null,
      n
    ), a.child = hl(
      a,
      null,
      t,
      n
    )) : Ze(e, a, t, n), a.memoizedState = u.state, e = a.child) : e = St(
      e,
      a,
      n
    ), e;
  }
  function Xd(e, a, t, l) {
    return ol(), a.flags |= 256, Ze(e, a, t, l), a.child;
  }
  var Dc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function _c(e) {
    return { baseLanes: e, cachePool: Mf() };
  }
  function zc(e, a, t) {
    return e = e !== null ? e.childLanes & ~t : 0, a && (e |= xa), e;
  }
  function qd(e, a, t) {
    var l = a.pendingProps, n = !1, u = (a.flags & 128) !== 0, c;
    if ((c = u) || (c = e !== null && e.memoizedState === null ? !1 : (aa.current & 2) !== 0), c && (n = !0, a.flags &= -129), c = (a.flags & 32) !== 0, a.flags &= -33, e === null) {
      if (re) {
        if (n ? Bt(a) : Vt(), (e = Me) ? (e = rv(
          e,
          Ua
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (a.memoizedState = {
          dehydrated: e,
          treeContext: Ct !== null ? { id: Pa, overflow: Fa } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, t = yf(e), t.return = a, a.child = t, Ie = a, Me = null)) : e = null, e === null) throw Dt(a);
        return _s(e) ? a.lanes = 32 : a.lanes = 536870912, null;
      }
      return u = l.children, l = l.fallback, n ? (Vt(), n = a.mode, u = Ei(
        { mode: "hidden", children: u },
        n
      ), l = il(
        l,
        n,
        t,
        null
      ), u.return = a, l.return = a, u.sibling = l, a.child = u, l = a.child, l.memoizedState = _c(t), l.childLanes = zc(
        e,
        c,
        t
      ), a.memoizedState = Dc, Pn(null, l)) : (Bt(a), Uc(a, u));
    }
    var s = e.memoizedState;
    if (s !== null) {
      var m = s.dehydrated;
      if (m !== null)
        return lg(
          e,
          a,
          u,
          c,
          l,
          m,
          s,
          t
        );
    }
    return n ? (Vt(), n = l.fallback, u = a.mode, s = e.child, m = s.sibling, l = mt(s, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = s.subtreeFlags & 1206910976, m !== null ? n = mt(m, n) : (n = il(
      n,
      u,
      t,
      null
    ), n.flags |= 2), n.return = a, l.return = a, l.sibling = n, a.child = l, Pn(null, l), l = a.child, n = e.child.memoizedState, n === null ? n = _c(t) : (u = n.cachePool, u !== null ? (s = Xe._currentValue, u = u.parent !== s ? { parent: s, pool: s } : u) : u = Mf(), n = {
      baseLanes: n.baseLanes | t,
      cachePool: u
    }), l.memoizedState = n, l.childLanes = zc(
      e,
      c,
      t
    ), a.memoizedState = Dc, Pn(e.child, l)) : (Bt(a), t = e.child, e = t.sibling, t = mt(t, {
      mode: "visible",
      children: l.children
    }), t.return = a, t.sibling = null, e !== null && (c = a.deletions, c === null ? (a.deletions = [e], a.flags |= 16) : c.push(e)), a.child = t, a.memoizedState = null, t);
  }
  function Uc(e, a) {
    return a = Ei(
      { mode: "visible", children: a },
      e.mode
    ), a.return = e, e.child = a;
  }
  function Ei(e, a) {
    return e = ma(22, e, null, a), e.lanes = 0, e;
  }
  function Ai(e, a, t) {
    return hl(a, e.child, null, t), e = Uc(
      a,
      a.pendingProps.children
    ), e.flags |= 2, a.memoizedState = null, e;
  }
  function lg(e, a, t, l, n, u, c, s) {
    if (t)
      return a.flags & 256 ? (Bt(a), a.flags &= -257, Ai(
        e,
        a,
        s
      )) : a.memoizedState !== null ? (Vt(), a.child = e.child, a.flags |= 128, null) : (Vt(), u = n.fallback, c = a.mode, n = Ei(
        { mode: "visible", children: n.children },
        c
      ), u = il(
        u,
        c,
        s,
        null
      ), u.flags |= 2, n.return = a, u.return = a, n.sibling = u, a.child = n, hl(a, e.child, null, s), n = a.child, n.memoizedState = _c(s), n.childLanes = zc(
        e,
        l,
        s
      ), a.memoizedState = Dc, Pn(null, n));
    if (Bt(a), _s(u)) {
      if (l = u.nextSibling && u.nextSibling.dataset, l) var m = l.dgst;
      return l = m, l !== "" && (n = Error(d(419)), n.stack = "", n.digest = l, Gn({ value: n, source: null, stack: null })), Ai(
        e,
        a,
        s
      );
    }
    if (we || sl(e, a, s, !1), l = (s & e.childLanes) !== 0, we || l) {
      if (Gt.current !== null)
        return Ai(
          e,
          a,
          s
        );
      if (l = je, l !== null && (n = Tr(
        l,
        s
      ), n !== 0 && n !== c.retryLane))
        throw c.retryLane = n, ul(e, n), Ea(l, e, n), Cc;
      return Ds(u) || Hi(), Ai(
        e,
        a,
        s
      );
    }
    return Ds(u) ? (a.flags |= 192, a.child = e.child, null) : (e = c.treeContext, Me = Ha(u.nextSibling), Ie = a, re = !0, Mt = null, Ua = !1, e !== null && bf(a, e), a = Uc(
      a,
      n.children
    ), a.flags |= 134221824, a);
  }
  function wd(e, a, t) {
    e.lanes |= a;
    var l = e.alternate;
    l !== null && (l.lanes |= a), Fu(e.return, a, t);
  }
  function Qd(e) {
    for (var a = null; e !== null; ) {
      var t = e.alternate;
      t !== null && ui(t) === null && (a = e), e = e.sibling;
    }
    return a;
  }
  function Si(e, a, t, l, n, u) {
    var c = e.memoizedState;
    c === null ? e.memoizedState = {
      isBackwards: a,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: t,
      tailMode: n,
      treeForkCount: u
    } : (c.isBackwards = a, c.rendering = null, c.renderingStartTime = 0, c.last = l, c.tail = t, c.tailMode = n, c.treeForkCount = u);
  }
  function Lc(e) {
    var a = e.child;
    for (e.child = null; a !== null; ) {
      var t = a.sibling;
      a.sibling = e.child, e.child = a, a = t;
    }
  }
  function Hc(e, a, t) {
    var l = a.pendingProps, n = l.revealOrder, u = l.tail;
    l = l.children;
    var c = aa.current;
    if (a.flags & 128)
      return Zn(a, c), null;
    var s = (c & 2) !== 0;
    if (s ? (c = c & 1 | 2, a.flags |= 128) : c &= 1, Zn(a, c), n === "backwards" && e !== null ? (Lc(e), Ze(e, a, l, t), Lc(e)) : Ze(e, a, l, t), l = re ? Hn : 0, !s && e !== null && (e.flags & 128) !== 0)
      e: for (e = a.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && wd(e, t, a);
        else if (e.tag === 19)
          wd(e, t, a);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === a) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === a)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (n) {
      case "backwards":
        t = Qd(a.child), t === null ? (n = a.child, a.child = null) : (n = t.sibling, t.sibling = null, Lc(a)), Si(
          a,
          !0,
          n,
          null,
          u,
          l
        );
        break;
      case "unstable_legacy-backwards":
        for (t = null, n = a.child, a.child = null; n !== null; ) {
          if (e = n.alternate, e !== null && ui(e) === null) {
            a.child = n;
            break;
          }
          e = n.sibling, n.sibling = t, t = n, n = e;
        }
        Si(
          a,
          !0,
          t,
          null,
          u,
          l
        );
        break;
      case "together":
        Si(
          a,
          !1,
          null,
          null,
          void 0,
          l
        );
        break;
      case "independent":
        a.memoizedState = null;
        break;
      default:
        t = Qd(a.child), t === null ? (n = a.child, a.child = null) : (n = t.sibling, t.sibling = null), Si(
          a,
          !1,
          n,
          t,
          u,
          l
        );
    }
    return a.child;
  }
  function Zd(e, a, t) {
    var l = a.pendingProps;
    return _t(a, a.type, l.value), Ze(e, a, l.children, t), a.child;
  }
  function St(e, a, t) {
    if (e !== null && (a.dependencies = e.dependencies), wt |= a.lanes, (t & a.childLanes) === 0)
      if (e !== null) {
        if (sl(
          e,
          a,
          t,
          !1
        ), (t & a.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && a.child !== e.child)
      throw Error(d(153));
    if (a.child !== null) {
      for (e = a.child, t = mt(e, e.pendingProps), a.child = t, t.return = a; e.sibling !== null; )
        e = e.sibling, t = t.sibling = mt(e, e.pendingProps), t.return = a;
      t.sibling = null;
    }
    return a.child;
  }
  function Gc(e, a) {
    return (e.lanes & a) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && ku(e)));
  }
  function ng(e, a, t) {
    switch (a.tag) {
      case 3:
        bu(a, a.stateNode.containerInfo), _t(a, Xe, e.memoizedState.cache), ol();
        break;
      case 27:
      case 5:
        so(a);
        break;
      case 4:
        bu(a, a.stateNode.containerInfo);
        break;
      case 10:
        _t(
          a,
          a.type,
          a.memoizedProps.value
        );
        break;
      case 31:
        if (a.memoizedState !== null)
          return a.flags |= 128, cc(a), null;
        break;
      case 13:
        var l = a.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return Bt(a), a.flags |= 128, null;
          l = sl(
            e,
            a,
            t,
            !1
          );
          var n = a.child.childLanes;
          return l || (t & n) !== 0 ? qd(e, a, t) : (Bt(a), e = St(
            e,
            a,
            t
          ), e !== null ? e.sibling : null);
        }
        Bt(a);
        break;
      case 19:
        if (a.flags & 128)
          return Hc(
            e,
            a,
            t
          );
        if (n = (e.flags & 128) !== 0, l = (t & a.childLanes) !== 0, l || (sl(
          e,
          a,
          t,
          !1
        ), l = (t & a.childLanes) !== 0), n) {
          if (l)
            return Hc(
              e,
              a,
              t
            );
          a.flags |= 128;
        }
        if (n = a.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Zn(a, aa.current), l) break;
        return null;
      case 22:
        return a.lanes = 0, Hd(
          e,
          a,
          t,
          a.pendingProps
        );
      case 24:
        _t(a, Xe, e.memoizedState.cache);
    }
    return St(e, a, t);
  }
  function Kd(e, a, t) {
    if (e !== null)
      if (e.memoizedProps !== a.pendingProps)
        we = !0;
      else {
        if (!Gc(e, t) && (a.flags & 128) === 0)
          return we = !1, ng(
            e,
            a,
            t
          );
        we = (e.flags & 131072) !== 0;
      }
    else
      we = !1, re && (a.flags & 1048576) !== 0 && Tf(a, Hn, a.index);
    switch (a.lanes = 0, a.tag) {
      case 16:
        e: {
          var l = a.pendingProps;
          if (e = ml(a.elementType), a.type = e, typeof e == "function")
            Qo(e) ? (l = El(e, l), a.tag = 1, a = Yd(
              null,
              a,
              e,
              l,
              t
            )) : (a.tag = 0, a = Mc(
              null,
              a,
              e,
              l,
              t
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === U) {
                a.tag = 11, a = zd(
                  null,
                  a,
                  e,
                  l,
                  t
                );
                break e;
              } else if (n === I) {
                a.tag = 14, a = Ud(
                  null,
                  a,
                  e,
                  l,
                  t
                );
                break e;
              } else if (n === Q) {
                a.tag = 10, a.type = e, a = Zd(
                  null,
                  a,
                  t
                );
                break e;
              }
            }
            throw a = Ae(e) || e, Error(d(306, a, ""));
          }
        }
        return a;
      case 0:
        return Mc(
          e,
          a,
          a.type,
          a.pendingProps,
          t
        );
      case 1:
        return l = a.type, n = El(
          l,
          a.pendingProps
        ), Yd(
          e,
          a,
          l,
          n,
          t
        );
      case 3:
        e: {
          if (bu(
            a,
            a.stateNode.containerInfo
          ), e === null) throw Error(d(387));
          l = a.pendingProps;
          var u = a.memoizedState;
          n = u.element, lc(e, a), Qn(a, l, null, t);
          var c = a.memoizedState;
          if (l = c.cache, _t(a, Xe, l), l !== u.cache && ko(
            a,
            [Xe],
            t,
            !0
          ), wn(), l = c.element, u.isDehydrated)
            if (u = {
              element: l,
              isDehydrated: !1,
              cache: c.cache
            }, a.updateQueue.baseState = u, a.memoizedState = u, a.flags & 256) {
              a = Xd(
                e,
                a,
                l,
                t
              );
              break e;
            } else if (l !== n) {
              n = Da(
                Error(d(424)),
                a
              ), Gn(n), a = Xd(
                e,
                a,
                l,
                t
              );
              break e;
            } else
              for (e = a.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, Me = Ha(e.firstChild), Ie = a, re = !0, Mt = null, Ua = !0, t = Hf(
                a,
                null,
                l,
                t
              ), a.child = t; t; )
                t.flags = t.flags & -3 | 134221824, t = t.sibling;
          else {
            if (ol(), l === n) {
              a = St(
                e,
                a,
                t
              );
              break e;
            }
            Ze(e, a, l, t);
          }
          a = a.child;
        }
        return a;
      case 26:
        return Pl(e, a), e === null ? (t = Ev(
          a.type,
          null,
          a.pendingProps,
          null
        )) ? a.memoizedState = t : re || (a.stateNode = Fm(
          a.type,
          a.pendingProps,
          bt.current,
          a
        )) : a.memoizedState = Ev(
          a.type,
          e.memoizedProps,
          a.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return so(a), e === null && re && (l = a.stateNode = mv(
          a.type,
          a.pendingProps,
          bt.current
        ), Ie = a, Ua = !0, n = Me, Jt(a.type) ? (zs = n, Me = Ha(l.firstChild)) : Me = n), Ze(
          e,
          a,
          a.pendingProps.children,
          t
        ), Pl(e, a), e === null && (a.flags |= 4194304), a.child;
      case 5:
        return e === null && re && ((n = l = Me) && (l = $g(
          l,
          a.type,
          a.pendingProps,
          Ua
        ), l !== null ? (a.stateNode = l, Ie = a, Me = Ha(l.firstChild), Ua = !1, n = !0) : n = !1), n || Dt(a)), so(a), n = a.type, u = a.pendingProps, c = e !== null ? e.memoizedProps : null, l = u.children, bs(n, u) ? l = null : c !== null && bs(n, c) && (a.flags |= 32), a.memoizedState !== null && (n = fc(
          e,
          a,
          J0,
          null,
          null,
          t
        ), vn._currentValue = n), Pl(e, a), Ze(e, a, l, t), a.child;
      case 6:
        return e === null && re && ((e = t = Me) && (t = Wg(
          t,
          a.pendingProps,
          Ua
        ), t !== null ? (a.stateNode = t, Ie = a, Me = null, e = !0) : e = !1), e || Dt(a)), null;
      case 13:
        return qd(e, a, t);
      case 4:
        return bu(
          a,
          a.stateNode.containerInfo
        ), l = a.pendingProps, e === null ? a.child = hl(
          a,
          null,
          l,
          t
        ) : Ze(e, a, l, t), a.child;
      case 11:
        return zd(
          e,
          a,
          a.type,
          a.pendingProps,
          t
        );
      case 7:
        return l = a.pendingProps, Pl(e, a), Ze(e, a, l, t), a.child;
      case 8:
        return Ze(
          e,
          a,
          a.pendingProps.children,
          t
        ), a.child;
      case 12:
        return Ze(
          e,
          a,
          a.pendingProps.children,
          t
        ), a.child;
      case 10:
        return Zd(e, a, t);
      case 9:
        return n = a.type._context, l = a.pendingProps.children, rl(a), n = We(n), l = l(n), a.flags |= 1, Ze(e, a, l, t), a.child;
      case 14:
        return Ud(
          e,
          a,
          a.type,
          a.pendingProps,
          t
        );
      case 15:
        return Ld(
          e,
          a,
          a.type,
          a.pendingProps,
          t
        );
      case 19:
        return Hc(e, a, t);
      case 31:
        return tg(e, a, t);
      case 22:
        return Hd(
          e,
          a,
          t,
          a.pendingProps
        );
      case 24:
        return rl(a), l = We(Xe), e === null ? (n = ec(), n === null && (n = je, u = $o(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= t), n = u), a.memoizedState = { parent: l, cache: n }, tc(a), _t(a, Xe, n)) : ((e.lanes & t) !== 0 && (lc(e, a), Qn(a, null, null, t), wn()), n = e.memoizedState, u = a.memoizedState, n.parent !== l ? (n = { parent: l, cache: l }, a.memoizedState = n, a.lanes === 0 && (a.memoizedState = a.updateQueue.baseState = n), _t(a, Xe, l)) : (l = u.cache, _t(a, Xe, l), l !== n.cache && ko(
          a,
          [Xe],
          t,
          !0
        ))), Ze(
          e,
          a,
          a.pendingProps.children,
          t
        ), a.child;
      case 30:
        return a.stateNode === null && (a.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), l = a.pendingProps, l.name != null && l.name !== "auto" ? a.flags |= e === null ? 18882560 : 18874368 : re && Iu(a), e !== null && e.memoizedProps.name !== l.name ? a.flags |= 4194816 : Pl(e, a), Ze(e, a, l.children, t), a.child;
      case 29:
        throw a.pendingProps;
    }
    throw Error(d(156, a.tag));
  }
  function pt(e) {
    e.flags |= 4;
  }
  function Bc(e, a, t, l, n) {
    var u;
    if ((u = (e.mode & 32) !== 0) && (u = t === null ? yv(a, l) : yv(a, l) && (l.src !== t.src || l.srcSet !== t.srcSet)), u) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Rm()) e.flags |= 8192;
        else
          throw vl = ai, ac;
    } else e.flags &= -16777217;
  }
  function Jd(e, a) {
    if (a.type !== "stylesheet" || (a.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Ov(a))
      if (Rm()) e.flags |= 8192;
      else
        throw vl = ai, ac;
  }
  function pi(e, a) {
    a !== null && (e.flags |= 4), e.flags & 16384 && (a = e.tag !== 22 ? pr() : 536870912, e.lanes |= a, en |= a);
  }
  function Fn(e, a) {
    if (!re)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var t = e.tail, l = null; t !== null; )
            t.alternate !== null && (l = t), t = t.sibling;
          l === null ? a || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null;
          break;
        default:
          for (a = e.tail, t = null; a !== null; )
            a.alternate !== null && (t = a), a = a.sibling;
          t === null ? e.tail = null : t.sibling = null;
      }
  }
  function De(e) {
    var a = e.alternate !== null && e.alternate.child === e.child, t = 0, l = 0;
    if (a)
      for (var n = e.child; n !== null; )
        t |= n.lanes | n.childLanes, l |= n.subtreeFlags & 1206910976, l |= n.flags & 1206910976, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        t |= n.lanes | n.childLanes, l |= n.subtreeFlags, l |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= l, e.childLanes = t, a;
  }
  function ug(e, a, t) {
    var l = a.pendingProps;
    switch (Jo(a), a.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return De(a), null;
      case 1:
        return De(a), null;
      case 3:
        return t = a.stateNode, l = null, e !== null && (l = e.memoizedState.cache), a.memoizedState.cache !== l && (a.flags |= 2048), gt(Xe), xl(), t.pendingContext && (t.context = t.pendingContext, t.pendingContext = null), (e === null || e.child === null) && (ql(a) ? pt(a) : e === null || e.memoizedState.isDehydrated && (a.flags & 256) === 0 || (a.flags |= 1024, Po())), De(a), null;
      case 26:
        var n = a.type, u = a.memoizedState;
        return e === null ? (pt(a), u !== null ? (De(a), Jd(a, u)) : (De(a), Bc(
          a,
          n,
          null,
          l,
          t
        ))) : u ? u !== e.memoizedState ? (pt(a), De(a), Jd(a, u)) : (De(a), a.flags &= -16777217) : (e = e.memoizedProps, e !== l && pt(a), De(a), Bc(
          a,
          n,
          e,
          l,
          t
        )), null;
      case 27:
        if (Nu(a), t = bt.current, n = a.type, e !== null && a.stateNode != null)
          e.memoizedProps !== l && pt(a);
        else {
          if (!l) {
            if (a.stateNode === null)
              throw Error(d(166));
            return De(a), a.subtreeFlags &= -33554433, null;
          }
          e = Ja.current, ql(a) ? Nf(a) : (e = mv(n, l, t), a.stateNode = e, pt(a));
        }
        return De(a), a.subtreeFlags &= -33554433, null;
      case 5:
        if (Nu(a), n = a.type, e !== null && a.stateNode != null)
          e.memoizedProps !== l && pt(a);
        else {
          if (!l) {
            if (a.stateNode === null)
              throw Error(d(166));
            return De(a), a.subtreeFlags &= -33554433, null;
          }
          if (u = Ja.current, ql(a))
            Nf(a);
          else {
            var c = ou(
              bt.current
            );
            switch (u) {
              case 1:
                u = c.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                u = c.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    u = c.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    u = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    u = c.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof l.is == "string" ? c.createElement("select", {
                      is: l.is
                    }) : c.createElement("select"), l.multiple ? u.multiple = !0 : l.size && (u.size = l.size);
                    break;
                  default:
                    u = typeof l.is == "string" ? c.createElement(n, { is: l.is }) : c.createElement(n);
                }
            }
            u[$e] = a, u[da] = l;
            e: for (c = a.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                u.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === a) break e;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === a)
                  break e;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            a.stateNode = u;
            e: switch (la(u, n, l), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break e;
              case "img":
                l = !0;
                break e;
              default:
                l = !1;
            }
            l && pt(a);
          }
        }
        return De(a), a.subtreeFlags &= -33554433, Bc(
          a,
          a.type,
          e === null ? null : e.memoizedProps,
          a.pendingProps,
          t
        ), null;
      case 6:
        if (e && a.stateNode != null)
          e.memoizedProps !== l && pt(a);
        else {
          if (typeof l != "string" && a.stateNode === null)
            throw Error(d(166));
          if (e = bt.current, ql(a)) {
            if (e = a.stateNode, t = a.memoizedProps, l = null, n = Ie, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  l = n.memoizedProps;
              }
            e[$e] = a, e = !!(e.nodeValue === t || l !== null && l.suppressHydrationWarning === !0 || Km(e.nodeValue, t)), e || Dt(a, !0);
          } else
            e = ou(e).createTextNode(
              l
            ), e[$e] = a, a.stateNode = e;
        }
        return De(a), null;
      case 31:
        if (t = a.memoizedState, e === null || e.memoizedState !== null) {
          if (l = ql(a), t !== null) {
            if (e === null) {
              if (!l) throw Error(d(318));
              if (e = a.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(d(557));
              e[$e] = a;
            } else
              ol(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
            De(a), e = !1;
          } else
            t = Po(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = t), e = !0;
          if (!e)
            return a.flags & 256 ? (Ta(a), a) : (Ta(a), null);
          if ((a.flags & 128) !== 0)
            throw Error(d(558));
        }
        return De(a), null;
      case 13:
        if (l = a.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = ql(a), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(d(318));
              if (n = a.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(d(317));
              n[$e] = a;
            } else
              ol(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
            De(a), n = !1;
          } else
            n = Po(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return a.flags & 256 ? (Ta(a), a) : (Ta(a), null);
        }
        return Ta(a), (a.flags & 128) !== 0 ? (a.lanes = t, a) : (t = l !== null, e = e !== null && e.memoizedState !== null, t && (l = a.child, n = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (n = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== n && (l.flags |= 2048)), t !== e && t && (a.child.flags |= 8192), pi(a, a.updateQueue), De(a), null);
      case 4:
        return xl(), e === null && Ss(a.stateNode.containerInfo), a.flags |= 67108864, De(a), null;
      case 10:
        return gt(a.type), De(a), null;
      case 19:
        if (sc(a), l = a.memoizedState, l === null) return De(a), null;
        if (n = (a.flags & 128) !== 0, u = l.rendering, u === null)
          if (n) Fn(l, !1);
          else {
            if (Be !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = a.child; e !== null; ) {
                if (u = ui(e), u !== null) {
                  for (a.flags |= 128, Fn(l, !1), e = u.updateQueue, a.updateQueue = e, pi(a, e), a.subtreeFlags = 0, e = t, t = a.child; t !== null; )
                    pf(t, e), t = t.sibling;
                  return Zn(
                    a,
                    aa.current & 1 | 2
                  ), re && vt(a, l.treeForkCount), a.child;
                }
                e = e.sibling;
              }
            l.tail !== null && Aa() > _i && (a.flags |= 128, n = !0, Fn(l, !1), a.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = ui(u), e !== null) {
              if (a.flags |= 128, n = !0, e = e.updateQueue, a.updateQueue = e, pi(a, e), Fn(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !u.alternate && !re)
                return De(a), null;
            } else
              2 * Aa() - l.renderingStartTime > _i && t !== 536870912 && (a.flags |= 128, n = !0, Fn(l, !1), a.lanes = 4194304);
          l.isBackwards ? (u.sibling = a.child, a.child = u) : (e = l.last, e !== null ? e.sibling = u : a.child = u, l.last = u);
        }
        if (l.tail !== null) {
          e = l.tail;
          e: {
            for (t = e; t !== null; ) {
              if (t.alternate !== null) {
                t = !1;
                break e;
              }
              t = t.sibling;
            }
            t = !0;
          }
          return l.rendering = e, l.tail = e.sibling, l.renderingStartTime = Aa(), e.sibling = null, u = aa.current, u = n ? u & 1 | 2 : u & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !t || re ? Zn(a, u) : (t = u, Ce(ea, a), Ce(aa, t), ia === null && (ia = a)), re && vt(a, l.treeForkCount), e;
        }
        return De(a), null;
      case 22:
      case 23:
        return Ta(a), oc(), l = a.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (a.flags |= 8192) : l && (a.flags |= 8192), l ? (t & 536870912) !== 0 && (a.flags & 128) === 0 && (De(a), a.subtreeFlags & 6 && (a.flags |= 8192)) : De(a), t = a.updateQueue, t !== null && pi(a, t.retryQueue), t = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), l = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (l = a.memoizedState.cachePool.pool), l !== t && (a.flags |= 2048), e !== null && ke(dl), null;
      case 24:
        return t = null, e !== null && (t = e.memoizedState.cache), a.memoizedState.cache !== t && (a.flags |= 2048), gt(Xe), De(a), null;
      case 25:
        return null;
      case 30:
        return a.flags |= 33554432, De(a), null;
    }
    throw Error(d(156, a.tag));
  }
  function ig(e, a) {
    switch (Jo(a), a.tag) {
      case 1:
        return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
      case 3:
        return gt(Xe), xl(), e = a.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (a.flags = e & -65537 | 128, a) : null;
      case 26:
      case 27:
      case 5:
        return Nu(a), null;
      case 31:
        if (a.memoizedState !== null) {
          if (Ta(a), a.alternate === null)
            throw Error(d(340));
          ol();
        }
        return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
      case 13:
        if (Ta(a), e = a.memoizedState, e !== null && e.dehydrated !== null) {
          if (a.alternate === null)
            throw Error(d(340));
          ol();
        }
        return e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
      case 19:
        return sc(a), e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, e = a.memoizedState, e !== null && (e.rendering = null, e.tail = null), a.flags |= 4, a) : null;
      case 4:
        return xl(), null;
      case 10:
        return gt(a.type), null;
      case 22:
      case 23:
        return Ta(a), oc(), e !== null && ke(dl), e = a.flags, e & 65536 ? (a.flags = e & -65537 | 128, a) : null;
      case 24:
        return gt(Xe), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Id(e, a) {
    switch (Jo(a), a.tag) {
      case 3:
        gt(Xe), xl();
        break;
      case 26:
      case 27:
      case 5:
        Nu(a);
        break;
      case 4:
        xl();
        break;
      case 31:
        a.memoizedState !== null && Ta(a);
        break;
      case 13:
        Ta(a);
        break;
      case 19:
        sc(a);
        break;
      case 10:
        gt(a.type);
        break;
      case 22:
      case 23:
        Ta(a), oc(), e !== null && ke(dl);
        break;
      case 24:
        gt(Xe);
    }
  }
  function kn(e, a) {
    try {
      var t = a.updateQueue, l = t !== null ? t.lastEffect : null;
      if (l !== null) {
        var n = l.next;
        t = n;
        do {
          if ((t.tag & e) === e) {
            l = void 0;
            var u = t.create, c = t.inst;
            l = u(), c.destroy = l;
          }
          t = t.next;
        } while (t !== n);
      }
    } catch (s) {
      Ne(a, a.return, s);
    }
  }
  function Yt(e, a, t) {
    try {
      var l = a.updateQueue, n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        l = u;
        do {
          if ((l.tag & e) === e) {
            var c = l.inst, s = c.destroy;
            if (s !== void 0) {
              c.destroy = void 0, n = a;
              var m = t, A = s;
              try {
                A();
              } catch (O) {
                Ne(
                  n,
                  m,
                  O
                );
              }
            }
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (O) {
      Ne(a, a.return, O);
    }
  }
  function Pd(e) {
    var a = e.updateQueue;
    if (a !== null) {
      var t = e.stateNode;
      try {
        Bf(a, t);
      } catch (l) {
        Ne(e, e.return, l);
      }
    }
  }
  function Fd(e, a, t) {
    t.props = El(
      e.type,
      e.memoizedProps
    ), t.state = e.memoizedState;
    try {
      t.componentWillUnmount();
    } catch (l) {
      Ne(e, a, l);
    }
  }
  function ka(e, a) {
    try {
      var t = e.ref;
      if (t !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var l = e.stateNode;
            break;
          case 30:
            var n = e.stateNode, u = ft(e.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = lv(u)), l = n.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var c = new ja(e);
              p(
                e.child,
                !1,
                Fg,
                c,
                void 0,
                void 0
              ), e.stateNode = c;
            }
            l = e.stateNode;
            break;
          default:
            l = e.stateNode;
        }
        typeof t == "function" ? e.refCleanup = t(l) : t.current = l;
      }
    } catch (s) {
      Ne(e, a, s);
    }
  }
  function ta(e, a) {
    var t = e.ref, l = e.refCleanup;
    if (t !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (n) {
          Ne(e, a, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof t == "function")
        try {
          t(null);
        } catch (n) {
          Ne(e, a, n);
        }
      else t.current = null;
  }
  function yi(e, a) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && a !== null)
      for (var t = 0; t < a.length; t++)
        sv(
          e.stateNode,
          a[t]
        );
  }
  function kd(e) {
    for (var a = e.return; a !== null && (Yc(a) && sv(e.stateNode, a.stateNode), !Vc(a)); )
      a = a.return;
  }
  function $n(e) {
    for (var a = e.return; a !== null && (Yc(a) && kg(e.stateNode, a.stateNode), !Vc(a)); )
      a = a.return;
  }
  function Vc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Yc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Xc(e) {
    var a = e.type, t = e.memoizedProps, l = e.stateNode;
    try {
      e: switch (a) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          t.autoFocus && l.focus();
          break e;
        case "img":
          t.src ? l.src = t.src : t.srcSet && (l.srcset = t.srcSet);
      }
    } catch (n) {
      Ne(e, e.return, n);
    }
  }
  function qc(e, a, t) {
    try {
      var l = e.stateNode;
      _g(l, e.type, t, a), l[da] = a;
    } catch (n) {
      Ne(e, e.return, n);
    }
  }
  function $d(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Jt(e.type) || e.tag === 4;
  }
  function wc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || $d(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Jt(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Qc(e, a, t, l) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, a ? (t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t).insertBefore(n, a) : (a = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.appendChild(n), t = t._reactRootContainer, t != null || a.onclick !== null || (a.onclick = Ia)), yi(e, l), Se = !0;
    else if (n !== 4 && (n === 27 && (yi(e, l), l = null, Jt(e.type) && (t = e.stateNode, a = null)), e = e.child, e !== null))
      for (Qc(
        e,
        a,
        t,
        l
      ), e = e.sibling; e !== null; )
        Qc(
          e,
          a,
          t,
          l
        ), e = e.sibling;
  }
  function Oi(e, a, t, l) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, a ? t.insertBefore(n, a) : t.appendChild(n), yi(e, l), Se = !0;
    else if (n !== 4 && (n === 27 && (yi(e, l), l = null, Jt(e.type) && (t = e.stateNode)), e = e.child, e !== null))
      for (Oi(
        e,
        a,
        t,
        l
      ), e = e.sibling; e !== null; )
        Oi(
          e,
          a,
          t,
          l
        ), e = e.sibling;
  }
  function Wd(e) {
    var a = e.stateNode, t = e.memoizedProps;
    try {
      for (var l = e.type, n = a.attributes; n.length; )
        a.removeAttributeNode(n[0]);
      la(a, l, t), a[$e] = e, a[da] = t;
    } catch (u) {
      Ne(e, e.return, u);
    }
  }
  var Ti = !1, ba = null;
  function em(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Ti = !0);
  }
  var $a = null;
  function am() {
    var e = $a;
    return $a = null, e;
  }
  var va = 0;
  function Fl(e, a, t, l, n) {
    return va = 0, tm(
      e.child,
      a,
      t,
      l,
      n
    );
  }
  function tm(e, a, t, l, n) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var c = e.stateNode;
        if (l !== null) {
          var s = Rs(c);
          l.push(s), s.view && (u = !0);
        } else
          u || Rs(c).view && (u = !0);
        Ti = !0, av(
          c,
          va === 0 ? a : a + "_" + va,
          t
        ), va++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || tm(
        e.child,
        a,
        t,
        l,
        n
      ) && (u = !0));
      e = e.sibling;
    }
    return u;
  }
  function Wa(e, a) {
    for (; e !== null; )
      e.tag === 5 ? tv(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && a || Wa(
        e.child,
        a
      )), e = e.sibling;
  }
  function bi(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (bi(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var a = e.memoizedProps;
          if (a.name == null || a.name === "auto")
            throw Error(d(544));
          var t = a.name;
          a = dt(a.default, a.share), a !== "none" && (Fl(
            e,
            t,
            a,
            null,
            !1
          ) || Wa(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Zc(e, a) {
    if (e.tag === 30) {
      var t = e.stateNode, l = e.memoizedProps, n = ft(l, t), u = dt(
        l.default,
        t.paired ? l.share : l.enter
      );
      u !== "none" ? Fl(e, n, u, null, !1) ? (bi(e), t.paired || a || nn(e, l.onEnter)) : Wa(e.child, !1) : bi(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Zc(e, a), e = e.sibling;
    else bi(e);
  }
  function Kc(e) {
    if (ba !== null && ba.size !== 0) {
      var a = ba;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var t = e.memoizedProps, l = t.name;
              if (l != null && l !== "auto") {
                var n = a.get(l);
                if (n !== void 0) {
                  var u = dt(
                    t.default,
                    t.share
                  );
                  if (u !== "none" && (Fl(
                    e,
                    l,
                    u,
                    null,
                    !1
                  ) ? (u = e.stateNode, n.paired = u, u.paired = n, nn(e, t.onShare)) : Wa(e.child, !1)), a.delete(l), a.size === 0) break;
                }
              }
            }
            Kc(e);
          }
          e = e.sibling;
        }
    }
  }
  function Jc(e) {
    if (e.tag === 30) {
      var a = e.memoizedProps, t = ft(a, e.stateNode), l = ba !== null ? ba.get(t) : void 0, n = dt(
        a.default,
        l !== void 0 ? a.share : a.exit
      );
      n !== "none" && (Fl(e, t, n, null, !1) ? l !== void 0 ? (n = e.stateNode, l.paired = n, n.paired = l, ba.delete(t), nn(e, a.onShare)) : nn(e, a.onExit) : Wa(e.child, !1)), ba !== null && Kc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Jc(e), e = e.sibling;
    else
      ba !== null && Kc(e);
  }
  function lm(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var a = e.memoizedProps, t = ft(a, e.stateNode);
        a = dt(a.default, a.update), e.flags &= -5, a !== "none" && Fl(
          e,
          t,
          a,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && lm(e);
      e = e.sibling;
    }
  }
  function Ic(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var a = e.stateNode;
            a.paired !== null && (a.paired = null, Wa(e.child, !1));
          }
          Ic(e);
        }
        e = e.sibling;
      }
  }
  function Ni(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Wa(e.child, !1), Ic(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Ni(e), e = e.sibling;
    else Ic(e);
  }
  function nm(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Wa(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && nm(e), e = e.sibling;
  }
  function Pc(e, a, t, l, n, u, c) {
    for (var s = !1; a !== null; ) {
      if (a.tag === 5) {
        var m = a.stateNode;
        if (u !== null && va < u.length) {
          var A = u[va], O = Rs(m);
          (A.view || O.view) && (s = !0);
          var x;
          if (x = (e.flags & 4) === 0)
            if (O.clip) x = !0;
            else {
              x = A.rect;
              var g = O.rect;
              x = x.y !== g.y || x.x !== g.x || x.height !== g.height || x.width !== g.width;
            }
          x && (e.flags |= 4), O.abs ? O = !A.abs : (A = A.rect, O = O.rect, O = A.height !== O.height || A.width !== O.width), O && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && av(
          m,
          va === 0 ? t : t + "_" + va,
          n
        ), s && (e.flags & 4) !== 0 || ($a === null && ($a = []), $a.push(
          m,
          va === 0 ? l : l + "_" + va,
          a.memoizedProps
        )), va++;
      } else (a.tag !== 22 || a.memoizedState === null) && (a.tag === 30 && c ? e.flags |= a.flags & 32 : Pc(
        e,
        a.child,
        t,
        l,
        n,
        u,
        c
      ) && (s = !0));
      a = a.sibling;
    }
    return s;
  }
  function um(e, a) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = e.stateNode, n = ft(t, l), u = dt(t.default, t.update), c;
        c = e.memoizedState, e.memoizedState = null, l = e;
        var s = e.child;
        va = 0, n = Pc(
          l,
          s,
          n,
          n,
          u,
          c,
          !1
        ), (e.flags & 4) !== 0 && n && nn(e, t.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && um(e);
      e = e.sibling;
    }
  }
  var Pe = !1, Te = !1, et = !1, Fc = !1, im = typeof WeakSet == "function" ? WeakSet : Set, Fe = null, at = !1, Wn = !1, xi = !1, kc = !1;
  function og(e, a, t) {
    if (e = e.containerInfo, Os = hn, e = rf(e), Go(e)) {
      if ("selectionStart" in e)
        var l = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          l = (l = e.ownerDocument) && l.defaultView || window;
          var n = l.getSelection && l.getSelection();
          if (n && n.rangeCount !== 0) {
            l = n.anchorNode;
            var u = n.anchorOffset, c = n.focusNode;
            n = n.focusOffset;
            try {
              l.nodeType, c.nodeType;
            } catch {
              l = null;
              break e;
            }
            var s = 0, m = -1, A = -1, O = 0, x = 0, g = e, y = null;
            a: for (; ; ) {
              for (var L; g !== l || u !== 0 && g.nodeType !== 3 || (m = s + u), g !== c || n !== 0 && g.nodeType !== 3 || (A = s + n), g.nodeType === 3 && (s += g.nodeValue.length), (L = g.firstChild) !== null; )
                y = g, g = L;
              for (; ; ) {
                if (g === e) break a;
                if (y === l && ++O === u && (m = s), y === c && ++x === n && (A = s), (L = g.nextSibling) !== null) break;
                g = y, y = g.parentNode;
              }
              g = L;
            }
            l = m === -1 || A === -1 ? null : { start: m, end: A };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (Ts = { focusedElem: e, selectionRange: l }, hn = !1, t = (t & 335544064) === t, Fe = a, a = t ? 9270 : 1024; Fe !== null; ) {
      if (e = Fe, t && (l = e.deletions, l !== null))
        for (u = 0; u < l.length; u++)
          t && Jc(l[u]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        t && em(e), Ri(t);
      else {
        if (e.tag === 22) {
          if (l = e.alternate, e.memoizedState !== null) {
            l !== null && l.memoizedState === null && t && Jc(l), Ri(t);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            t && em(e), Ri(t);
            continue;
          }
        }
        l = e.child, (e.subtreeFlags & a) !== 0 && l !== null ? (l.return = e, Fe = l) : (t && lm(e), Ri(t));
      }
    }
    ba = null;
  }
  function Ri(e) {
    for (; Fe !== null; ) {
      var a = Fe, t = e, l = a.alternate, n = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && l !== null) {
            t = void 0, n = l.memoizedProps, l = l.memoizedState;
            var u = a.stateNode;
            try {
              var c = El(
                a.type,
                n
              );
              t = u.getSnapshotBeforeUpdate(
                c,
                l
              ), u.__reactInternalSnapshotBeforeUpdate = t;
            } catch (s) {
              Ne(a, a.return, s);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (l = a.stateNode.containerInfo, t = l.nodeType, t === 9)
              Ms(l);
            else if (t === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Ms(l);
                  break;
                default:
                  l.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          t && l !== null && (t = ft(
            l.memoizedProps,
            l.stateNode
          ), n = a.memoizedProps, n = dt(n.default, n.update), n !== "none" && Fl(
            l,
            t,
            n,
            l.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(d(163));
      }
      if (l = a.sibling, l !== null) {
        l.return = a.return, Fe = l;
        break;
      }
      Fe = a.return;
    }
  }
  function om(e, a, t) {
    var l = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        tt(e, t), l & 4 && kn(5, t);
        break;
      case 1:
        if (tt(e, t), l & 4)
          if (e = t.stateNode, a === null)
            try {
              e.componentDidMount();
            } catch (c) {
              Ne(t, t.return, c);
            }
          else {
            var n = El(
              t.type,
              a.memoizedProps
            );
            a = a.memoizedState;
            try {
              e.componentDidUpdate(
                n,
                a,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (c) {
              Ne(
                t,
                t.return,
                c
              );
            }
          }
        l & 64 && Pd(t), l & 512 && ka(t, t.return);
        break;
      case 3:
        if (tt(e, t), l & 64 && (e = t.updateQueue, e !== null)) {
          if (a = null, t.child !== null)
            switch (t.child.tag) {
              case 27:
              case 5:
                a = t.child.stateNode;
                break;
              case 1:
                a = t.child.stateNode;
            }
          try {
            Bf(e, a);
          } catch (c) {
            Ne(t, t.return, c);
          }
        }
        break;
      case 27:
        a === null && l & 4 && Wd(t);
      case 26:
      case 5:
        tt(e, t), a === null && l & 4 && Xc(t), l & 512 && ka(t, t.return);
        break;
      case 12:
        tt(e, t);
        break;
      case 31:
        tt(e, t), l & 4 && fm(e, t);
        break;
      case 13:
        tt(e, t), l & 4 && dm(e, t), l & 64 && (e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null && (t = Sg.bind(
          null,
          t
        ), eE(e, t))));
        break;
      case 22:
        if (l = t.memoizedState !== null || Pe, !l) {
          var u = a !== null && a.memoizedState !== null || Te;
          a = Pe, n = Te, Pe = l, (Te = u) && !n ? (l = 2, (t.subtreeFlags & 8772) !== 0 && (l |= 1), Xa(
            e,
            t,
            l
          )) : tt(e, t), Pe = a, Te = n;
        }
        break;
      case 30:
        tt(e, t), l & 512 && ka(t, t.return);
        break;
      case 7:
        l & 512 && ka(t, t.return);
      default:
        tt(e, t);
    }
  }
  function $c(e, a) {
    for (e = e.child; e !== null; )
      cm(e, a), e = e.sibling;
  }
  function cm(e, a) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var t = e.stateNode;
          if (a) {
            var l = t.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var n = e.stateNode, u = e.memoizedProps.style, c = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (m) {
          Ne(e, e.return, m);
        }
        Wc(e, a);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = a ? "" : e.memoizedProps, Se = !0;
        } catch (m) {
          Ne(e, e.return, m);
        }
        break;
      case 18:
        try {
          var s = e.stateNode;
          a ? ev(s, !0) : ev(e.stateNode, !1);
        } catch (m) {
          Ne(e, e.return, m);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && $c(e, a);
        break;
      default:
        $c(e, a);
    }
  }
  function Wc(e, a) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var t = e, l = a;
          switch (t.tag) {
            case 4:
              cm(t, l);
              break e;
            case 22:
              t.memoizedState === null && Wc(t, l);
              break e;
            default:
              Wc(t, l);
          }
        }
        e = e.sibling;
      }
  }
  function sm(e) {
    var a = e.alternate;
    a !== null && (e.alternate = null, sm(a)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (a = e.stateNode, a !== null && _u(a)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var ze = null, ha = !1;
  function Va(e, a, t) {
    for (t = t.child; t !== null; )
      rm(e, a, t), t = t.sibling;
  }
  function rm(e, a, t) {
    if (Sa && typeof Sa.onCommitFiberUnmount == "function")
      try {
        Sa.onCommitFiberUnmount(On, t);
      } catch {
      }
    switch (t.tag) {
      case 26:
        Te || ta(t, a), Va(
          e,
          a,
          t
        ), t.memoizedState ? t.memoizedState.count-- : t.stateNode && !Te && (t = t.stateNode, t.parentNode.removeChild(t));
        break;
      case 27:
        Te || ta(t, a), $n(t);
        var l = ze, n = ha;
        Jt(t.type) && (ze = t.stateNode, ha = !1), Va(
          e,
          a,
          t
        ), vv(
          t.stateNode,
          t.type,
          t.memoizedProps
        ), ze = l, ha = n;
        break;
      case 5:
        Te || ta(t, a), $n(t);
      case 6:
        if (t.tag === 6 && $n(t), l = ze, n = ha, ze = null, Va(
          e,
          a,
          t
        ), ze = l, ha = n, ze !== null)
          if (ha)
            try {
              (ze.nodeType === 9 ? ze.body : ze.nodeName === "HTML" ? ze.ownerDocument.body : ze).removeChild(t.stateNode), Se = !0;
            } catch (u) {
              Ne(
                t,
                a,
                u
              );
            }
          else
            try {
              ze.removeChild(t.stateNode), Se = !0;
            } catch (u) {
              Ne(
                t,
                a,
                u
              );
            }
        break;
      case 18:
        ze !== null && (ha ? (e = ze, Wm(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          t.stateNode
        ), gn(e)) : Wm(ze, t.stateNode));
        break;
      case 4:
        l = ze, n = ha, ze = t.stateNode.containerInfo, ha = !0, Va(
          e,
          a,
          t
        ), ze = l, ha = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Yt(2, t, a), Te || Yt(4, t, a), Va(
          e,
          a,
          t
        );
        break;
      case 1:
        Te || (ta(t, a), l = t.stateNode, typeof l.componentWillUnmount == "function" && Fd(
          t,
          a,
          l
        )), Va(
          e,
          a,
          t
        );
        break;
      case 21:
        Va(
          e,
          a,
          t
        );
        break;
      case 22:
        Te = (l = Te) || t.memoizedState !== null, Va(
          e,
          a,
          t
        ), Te = l;
        break;
      case 30:
        ta(t, a), Va(
          e,
          a,
          t
        );
        break;
      case 7:
        Te || ta(t, a), Va(
          e,
          a,
          t
        );
        break;
      default:
        Va(
          e,
          a,
          t
        );
    }
  }
  function fm(e, a) {
    if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        gn(e);
      } catch (t) {
        Ne(a, a.return, t);
      }
    }
  }
  function dm(e, a) {
    if (a.memoizedState === null && (e = a.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        gn(e);
      } catch (t) {
        Ne(a, a.return, t);
      }
  }
  function cg(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var a = e.stateNode;
        return a === null && (a = e.stateNode = new im()), a;
      case 22:
        return e = e.stateNode, a = e._retryCache, a === null && (a = e._retryCache = new im()), a;
      default:
        throw Error(d(435, e.tag));
    }
  }
  function ji(e, a) {
    var t = cg(e);
    a.forEach(function(l) {
      if (!t.has(l)) {
        t.add(l);
        var n = pg.bind(null, e, l);
        l.then(n, n);
      }
    });
  }
  function ra(e, a, t) {
    var l = a.deletions;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var u = l[n], c = e, s = a, m = s;
        e: for (; m !== null; ) {
          switch (m.tag) {
            case 27:
              if (Jt(m.type)) {
                ze = m.stateNode, ha = !1;
                break e;
              }
              break;
            case 5:
              ze = m.stateNode, ha = !1;
              break e;
            case 3:
            case 4:
              ze = m.stateNode.containerInfo, ha = !0;
              break e;
          }
          m = m.return;
        }
        if (ze === null) throw Error(d(160));
        rm(c, s, u), ze = null, ha = !1, c = u.alternate, c !== null && (c.return = null), u.return = null;
      }
    if (a.subtreeFlags & 13886)
      for (a = a.child; a !== null; )
        mm(a, e, t), a = a.sibling;
  }
  var Ya = null;
  function mm(e, a, t) {
    var l = e.alternate, n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (l = e.updateQueue, l = l !== null ? l.events : null, l !== null))
          for (var u = 0; u < l.length; u++) {
            var c = l[u];
            c.ref.impl = c.nextImpl;
          }
        ra(a, e, t), fa(e), n & 4 && (Yt(3, e, e.return), kn(3, e), Yt(5, e, e.return));
        break;
      case 1:
        ra(a, e, t), fa(e), n & 512 && (Te || l === null || ta(l, l.return)), n & 64 && Pe && (e = e.updateQueue, e !== null && (a = e.callbacks, a !== null && (t = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = t === null ? a : t.concat(a))));
        break;
      case 26:
        if (u = Ya, ra(a, e, t), fa(e), n & 512 && (Te || l === null || ta(l, l.return)), n & 4)
          if (n = l !== null ? l.memoizedState : null, t = e.memoizedState, l === null)
            if (t === null)
              if (e.stateNode === null)
                if (Pe)
                  e.stateNode = Fm(
                    e.type,
                    e.memoizedProps,
                    a.containerInfo,
                    e
                  );
                else {
                  e: {
                    a = e.type, t = e.memoizedProps, n = u.ownerDocument || u;
                    a: switch (a) {
                      case "title":
                        l = n.getElementsByTagName("title")[0], (!l || l[Nn] || l[$e] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = n.createElement(a), n.head.insertBefore(
                          l,
                          n.querySelector("head > title")
                        )), la(l, a, t), l[$e] = e, Je(l), a = l;
                        break e;
                      case "link":
                        if (u = pv(
                          "link",
                          "href",
                          n
                        ).get(a + (t.href || ""))) {
                          for (c = 0; c < u.length; c++)
                            if (l = u[c], l.getAttribute("href") === (t.href == null || t.href === "" ? null : t.href) && l.getAttribute("rel") === (t.rel == null ? null : t.rel) && l.getAttribute("title") === (t.title == null ? null : t.title) && l.getAttribute("crossorigin") === (t.crossOrigin == null ? null : t.crossOrigin)) {
                              u.splice(c, 1);
                              break a;
                            }
                        }
                        l = n.createElement(a), la(l, a, t), n.head.appendChild(l);
                        break;
                      case "meta":
                        if (u = pv(
                          "meta",
                          "content",
                          n
                        ).get(a + (t.content || ""))) {
                          for (c = 0; c < u.length; c++)
                            if (l = u[c], l.getAttribute("content") === (t.content == null ? null : "" + t.content) && l.getAttribute("name") === (t.name == null ? null : t.name) && l.getAttribute("property") === (t.property == null ? null : t.property) && l.getAttribute("http-equiv") === (t.httpEquiv == null ? null : t.httpEquiv) && l.getAttribute("charset") === (t.charSet == null ? null : t.charSet)) {
                              u.splice(c, 1);
                              break a;
                            }
                        }
                        l = n.createElement(a), la(l, a, t), n.head.appendChild(l);
                        break;
                      default:
                        throw Error(d(468, a));
                    }
                    l[$e] = e, Je(l), a = l;
                  }
                  e.stateNode = a;
                }
              else
                Pe || Gs(u, e.type, e.stateNode);
            else
              e.stateNode = Sv(
                u,
                t,
                e.memoizedProps
              );
          else
            n !== t ? (n === null ? (a = l.stateNode, a === null || Te || a.parentNode.removeChild(a)) : n.count--, t === null ? Pe || Gs(u, e.type, e.stateNode) : Sv(u, t, e.memoizedProps)) : t === null && e.stateNode !== null && qc(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        ra(a, e, t), fa(e), n & 512 && (Te || l === null || ta(l, l.return)), l !== null && n & 4 && qc(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (u = et, et = !1, ra(a, e, t), et = u, fa(e), n & 512 && (Te || l === null || ta(l, l.return)), e.flags & 32) {
          a = e.stateNode;
          try {
            _l(a, ""), Se = !0;
          } catch (O) {
            Ne(e, e.return, O);
          }
        }
        n & 4 && e.stateNode != null && (a = e.memoizedProps, qc(
          e,
          a,
          l !== null ? l.memoizedProps : a
        )), n & 1024 && (Fc = !0);
        break;
      case 6:
        if (ra(a, e, t), fa(e), n & 4) {
          if (e.stateNode === null)
            throw Error(d(162));
          a = e.memoizedProps, t = e.stateNode;
          try {
            t.nodeValue = a, Se = !0;
          } catch (O) {
            Ne(e, e.return, O);
          }
        }
        break;
      case 3:
        if (Se = !1, wi = null, u = Ya, Ya = cu(a.containerInfo), ra(a, e, t), Ya = u, fa(e), n & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            gn(a.containerInfo);
          } catch (O) {
            Ne(e, e.return, O);
          }
        Fc && (Fc = !1, vm(e)), Se = !1;
        break;
      case 4:
        n = et, et = Pe, l = zr(), u = Ya, Ya = cu(
          e.stateNode.containerInfo
        ), ra(a, e, t), fa(e), Ya = u, Se && Wn && (xi = !0), Se = l, et = n;
        break;
      case 12:
        ra(a, e, t), fa(e);
        break;
      case 31:
        ra(a, e, t), fa(e), n & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, ji(e, a)));
        break;
      case 13:
        ra(a, e, t), fa(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Di = Aa()), n & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, ji(e, a)));
        break;
      case 22:
        u = e.memoizedState !== null, c = l !== null && l.memoizedState !== null;
        var s = Pe, m = Te, A = et;
        Pe = s || u, et = A || u, Te = m || c, ra(a, e, t), Te = m, et = A, Pe = s, fa(e), n & 8192 && (a = e.stateNode, a._visibility = u ? a._visibility & -2 : a._visibility | 1, !u || l === null || c || Pe || Te || (a = c || Te, t = Pe, l = Te, Pe = u || Pe, Te = a, Xt(e, 2), Pe = t, Te = l), !u && et || $c(e, u)), n & 4 && (a = e.updateQueue, a !== null && (t = a.retryQueue, t !== null && (a.retryQueue = null, ji(e, t))));
        break;
      case 19:
        ra(a, e, t), fa(e), n & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, ji(e, a)));
        break;
      case 30:
        n & 512 && (Te || l === null || ta(l, l.return)), n = zr(), u = Wn, c = (t & 335544064) === t, s = e.memoizedProps, Wn = c && dt(
          s.default,
          s.update
        ) !== "none", ra(a, e, t), fa(e), c && l !== null && Se && (e.flags |= 4), Wn = u, Se = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (Te || l === null || ta(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = e);
      default:
        ra(a, e, t), fa(e);
    }
  }
  function fa(e) {
    var a = e.flags;
    if (a & 2) {
      try {
        for (var t, l = e.return; l !== null; ) {
          if ($d(l)) {
            t = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var n = e.return; n !== null; ) {
          if (Yc(n)) {
            var u = n.stateNode;
            l === null ? l = [u] : l.push(u);
          }
          if (Vc(n)) break;
          n = n.return;
        }
        var c = l;
        if (t == null) throw Error(d(160));
        switch (t.tag) {
          case 27:
            var s = t.stateNode, m = wc(e);
            Oi(
              e,
              m,
              s,
              c
            );
            break;
          case 5:
            var A = t.stateNode;
            t.flags & 32 && (_l(A, ""), t.flags &= -33);
            var O = wc(e);
            Oi(
              e,
              O,
              A,
              c
            );
            break;
          case 3:
          case 4:
            var x = t.stateNode.containerInfo, g = wc(e);
            Qc(
              e,
              g,
              x,
              c
            );
            break;
          default:
            throw Error(d(161));
        }
      } catch (y) {
        Ne(e, e.return, y);
      }
      e.flags &= -3;
    }
    a & 4096 && (e.flags &= -4097);
  }
  function vm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var a = e;
        vm(a), a.tag === 5 && a.flags & 1024 && (a = a.stateNode, hn = !0, a.reset(), hn = !1), e = e.sibling;
      }
  }
  function kl(e, a) {
    if (a.subtreeFlags & 9270)
      for (a = a.child; a !== null; )
        hm(a, e), a = a.sibling;
    else um(a);
  }
  function hm(e, a) {
    var t = e.alternate;
    if (t === null) Zc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (kc = at = !1, am(), kl(a, e), !at && !xi) {
            if (e = $a, e !== null)
              for (var l = 0; l < e.length; l += 3) {
                t = e[l];
                var n = e[l + 1];
                tv(t, e[l + 2]), t = t.ownerDocument.documentElement, t !== null && t.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
                  }
                );
              }
            e = a.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), kc = !0;
          }
          $a = null;
          break;
        case 5:
          kl(a, e);
          break;
        case 4:
          l = at, at = !1, kl(a, e), at && (xi = !0), at = l;
          break;
        case 22:
          e.memoizedState === null && (t.memoizedState !== null ? Zc(e, !1) : kl(a, e));
          break;
        case 30:
          l = at, n = am(), at = !1, kl(a, e), at && (e.flags |= 4);
          var u = e.memoizedProps, c = e.stateNode;
          a = ft(u, c), c = ft(t.memoizedProps, c);
          var s = dt(u.default, u.update);
          s === "none" ? a = !1 : (u = t.memoizedState, t.memoizedState = null, t = e.child, va = 0, a = Pc(
            e,
            t,
            a,
            c,
            s,
            u,
            !0
          ), va !== (u === null ? 0 : u.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && a ? (nn(
            e,
            e.memoizedProps.onUpdate
          ), $a = n) : n !== null && (n.push.apply(n, $a), $a = n), at = (e.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          kl(a, e);
      }
  }
  function tt(e, a) {
    if (a.subtreeFlags & 8772)
      for (a = a.child; a !== null; )
        om(e, a.alternate, a), a = a.sibling;
  }
  function Xt(e, a) {
    for (e = e.child; e !== null; ) {
      var t = e, l = a;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Yt(4, t, t.return), Xt(
            t,
            l
          );
          break;
        case 1:
          ta(t, t.return);
          var n = t.stateNode;
          typeof n.componentWillUnmount == "function" && Fd(
            t,
            t.return,
            n
          ), Xt(
            t,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && vv(
            t.stateNode,
            t.type,
            t.memoizedProps
          );
        case 5:
          ta(t, t.return), t.tag !== 5 && t.tag !== 27 || $n(t), Xt(
            t,
            l
          );
          break;
        case 6:
          $n(t);
          break;
        case 26:
          ta(t, t.return), n = t.stateNode, t.memoizedState !== null || n === null || Te || n.parentNode.removeChild(n), Xt(
            t,
            l
          );
          break;
        case 22:
          t.memoizedState === null && Xt(
            t,
            l
          );
          break;
        case 30:
          ta(t, t.return), Xt(
            t,
            l
          );
          break;
        case 7:
          ta(t, t.return);
        default:
          Xt(
            t,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Xa(e, a, t) {
    for (t = (a.subtreeFlags & 8772) !== 0 ? t : t & -2, a = a.child; a !== null; ) {
      var l = a.alternate, n = e, u = a, c = u.flags, s = (t & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Xa(
            n,
            u,
            t
          ), kn(4, u);
          break;
        case 1:
          if (Xa(
            n,
            u,
            t
          ), l = u, n = l.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (O) {
              Ne(l, l.return, O);
            }
          if (l = u, n = l.updateQueue, n !== null) {
            var m = l.stateNode;
            try {
              var A = n.shared.hiddenCallbacks;
              if (A !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < A.length; n++)
                  Gf(A[n], m);
            } catch (O) {
              Ne(l, l.return, O);
            }
          }
          s && c & 64 && Pd(u), ka(u, u.return);
          break;
        case 27:
          (t & 2) !== 0 && Wd(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || kd(u), Xa(
            n,
            u,
            t
          ), s && l === null && c & 4 && Xc(u), ka(u, u.return);
          break;
        case 6:
          kd(u);
          break;
        case 26:
          m = u.stateNode, u.memoizedState !== null || m === null || Pe || Gs(
            cu(m.ownerDocument),
            u.type,
            m
          ), Xa(
            n,
            u,
            t
          ), s && l === null && c & 4 && Xc(u), ka(u, u.return);
          break;
        case 12:
          Xa(
            n,
            u,
            t
          );
          break;
        case 31:
          Xa(
            n,
            u,
            t
          ), s && c & 4 && fm(n, u);
          break;
        case 13:
          Xa(
            n,
            u,
            t
          ), s && c & 4 && dm(n, u);
          break;
        case 22:
          u.memoizedState === null && Xa(
            n,
            u,
            t
          ), ka(u, u.return);
          break;
        case 30:
          Xa(
            n,
            u,
            t
          ), ka(u, u.return);
          break;
        case 7:
          ka(u, u.return);
        default:
          Xa(
            n,
            u,
            t
          );
      }
      a = a.sibling;
    }
  }
  function es(e, a) {
    var t = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), e = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (e = a.memoizedState.cachePool.pool), e !== t && (e != null && e.refCount++, t != null && Bn(t));
  }
  function as(e, a) {
    e = null, a.alternate !== null && (e = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== e && (a.refCount++, e != null && Bn(e));
  }
  function La(e, a, t, l) {
    var n = (t & 335544064) === t;
    if (a.subtreeFlags & (n ? 10262 : 10256))
      for (a = a.child; a !== null; )
        gm(
          e,
          a,
          t,
          l
        ), a = a.sibling;
    else n && nm(a);
  }
  function gm(e, a, t, l) {
    var n = (t & 335544064) === t;
    n && a.alternate === null && a.return !== null && a.return.alternate !== null && Ni(a);
    var u = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        La(
          e,
          a,
          t,
          l
        ), u & 2048 && kn(9, a);
        break;
      case 1:
        La(
          e,
          a,
          t,
          l
        );
        break;
      case 3:
        La(
          e,
          a,
          t,
          l
        ), n && kc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), u & 2048 && (u = null, a.alternate !== null && (u = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== u && (a.refCount++, u != null && Bn(u)));
        break;
      case 12:
        if (u & 2048) {
          La(
            e,
            a,
            t,
            l
          ), u = a.stateNode;
          try {
            var c = a.memoizedProps, s = c.id, m = c.onPostCommit;
            typeof m == "function" && m(
              s,
              a.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (A) {
            Ne(a, a.return, A);
          }
        } else
          La(
            e,
            a,
            t,
            l
          );
        break;
      case 31:
        La(
          e,
          a,
          t,
          l
        );
        break;
      case 13:
        La(
          e,
          a,
          t,
          l
        );
        break;
      case 23:
        break;
      case 22:
        c = a.stateNode, s = a.alternate, a.memoizedState !== null ? (n && s !== null && s.memoizedState === null && Ni(s), c._visibility & 2 ? La(
          e,
          a,
          t,
          l
        ) : eu(
          e,
          a
        )) : (n && s !== null && s.memoizedState !== null && Ni(a), c._visibility & 2 ? La(
          e,
          a,
          t,
          l
        ) : (c._visibility |= 2, $l(
          e,
          a,
          t,
          l,
          (a.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && es(s, a);
        break;
      case 24:
        La(
          e,
          a,
          t,
          l
        ), u & 2048 && as(a.alternate, a);
        break;
      case 30:
        n && (u = a.alternate, u !== null && (Wa(u.child, !0), Wa(a.child, !0))), La(
          e,
          a,
          t,
          l
        );
        break;
      default:
        La(
          e,
          a,
          t,
          l
        );
    }
  }
  function $l(e, a, t, l, n) {
    for (n = n && ((a.subtreeFlags & 10256) !== 0 || !1), a = a.child; a !== null; ) {
      var u = e, c = a, s = t, m = l, A = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          $l(
            u,
            c,
            s,
            m,
            n
          ), kn(8, c);
          break;
        case 23:
          break;
        case 22:
          var O = c.stateNode;
          c.memoizedState !== null ? O._visibility & 2 ? $l(
            u,
            c,
            s,
            m,
            n
          ) : eu(
            u,
            c
          ) : (O._visibility |= 2, $l(
            u,
            c,
            s,
            m,
            n
          )), n && A & 2048 && es(
            c.alternate,
            c
          );
          break;
        case 24:
          $l(
            u,
            c,
            s,
            m,
            n
          ), n && A & 2048 && as(c.alternate, c);
          break;
        default:
          $l(
            u,
            c,
            s,
            m,
            n
          );
      }
      a = a.sibling;
    }
  }
  function eu(e, a) {
    if (a.subtreeFlags & 10256)
      for (a = a.child; a !== null; ) {
        var t = e, l = a, n = l.flags;
        switch (l.tag) {
          case 22:
            eu(t, l), n & 2048 && es(
              l.alternate,
              l
            );
            break;
          case 24:
            eu(t, l), n & 2048 && as(l.alternate, l);
            break;
          default:
            eu(t, l);
        }
        a = a.sibling;
      }
  }
  var Al = 8192;
  function Sl(e, a, t) {
    if (e.subtreeFlags & Al)
      for (e = e.child; e !== null; )
        Em(
          e,
          a,
          t
        ), e = e.sibling;
  }
  function Em(e, a, t) {
    switch (e.tag) {
      case 26:
        Sl(
          e,
          a,
          t
        ), e.flags & Al && (e.memoizedState !== null ? vE(
          t,
          Ya,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (a & 335544128) === a && bv(t, e)));
        break;
      case 5:
        Sl(
          e,
          a,
          t
        ), e.flags & Al && (e = e.stateNode, (a & 335544128) === a && bv(t, e));
        break;
      case 3:
      case 4:
        var l = Ya;
        Ya = cu(e.stateNode.containerInfo), Sl(
          e,
          a,
          t
        ), Ya = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = Al, Al = 16777216, Sl(
          e,
          a,
          t
        ), Al = l) : Sl(
          e,
          a,
          t
        ));
        break;
      case 30:
        if ((e.flags & Al) !== 0 && (l = e.memoizedProps.name, l != null && l !== "auto")) {
          var n = e.stateNode;
          n.paired = null, ba === null && (ba = /* @__PURE__ */ new Map()), ba.set(l, n);
        }
        Sl(
          e,
          a,
          t
        );
        break;
      default:
        Sl(
          e,
          a,
          t
        );
    }
  }
  function Am(e) {
    var a = e.alternate;
    if (a !== null && (e = a.child, e !== null)) {
      a.child = null;
      do
        a = e.sibling, e.sibling = null, e = a;
      while (e !== null);
    }
  }
  function au(e) {
    var a = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (a !== null)
        for (var t = 0; t < a.length; t++) {
          var l = a[t];
          Fe = l, pm(
            l,
            e
          );
        }
      Am(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Sm(e), e = e.sibling;
  }
  function Sm(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        au(e), e.flags & 2048 && Yt(9, e, e.return);
        break;
      case 3:
        au(e);
        break;
      case 12:
        au(e);
        break;
      case 22:
        var a = e.stateNode;
        e.memoizedState !== null && a._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (a._visibility &= -3, Ci(e)) : au(e);
        break;
      default:
        au(e);
    }
  }
  function Ci(e) {
    var a = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (a !== null)
        for (var t = 0; t < a.length; t++) {
          var l = a[t];
          Fe = l, pm(
            l,
            e
          );
        }
      Am(e);
    }
    for (e = e.child; e !== null; ) {
      switch (a = e, a.tag) {
        case 0:
        case 11:
        case 15:
          Yt(8, a, a.return), Ci(a);
          break;
        case 22:
          t = a.stateNode, t._visibility & 2 && (t._visibility &= -3, Ci(a));
          break;
        default:
          Ci(a);
      }
      e = e.sibling;
    }
  }
  function pm(e, a) {
    for (; Fe !== null; ) {
      var t = Fe;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          Yt(8, t, a);
          break;
        case 23:
        case 22:
          if (t.memoizedState !== null && t.memoizedState.cachePool !== null) {
            var l = t.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Bn(t.memoizedState.cache);
      }
      if (l = t.child, l !== null) l.return = t, Fe = l;
      else
        e: for (t = e; Fe !== null; ) {
          l = Fe;
          var n = l.sibling, u = l.return;
          if (sm(l), l === t) {
            Fe = null;
            break e;
          }
          if (n !== null) {
            n.return = u, Fe = n;
            break e;
          }
          Fe = u;
        }
    }
  }
  var sg = {
    getCacheForType: function(e) {
      var a = We(Xe), t = a.data.get(e);
      return t === void 0 && (t = e(), a.data.set(e, t)), t;
    },
    cacheSignal: function() {
      return We(Xe).controller.signal;
    }
  }, rg = typeof WeakMap == "function" ? WeakMap : Map, Oe = 0, je = null, fe = null, me = 0, be = 0, Na = null, qt = !1, Wl = !1, ts = !1, yt = 0, Be = 0, wt = 0, pl = 0, Mi = 0, xa = 0, en = 0, tu = null, ga = null, ls = !1, Di = 0, ym = 0, _i = 1 / 0, zi = null, Qt = null, Le = 0, qa = null, yl = null, lt = 0, ns = 0, us = null, Om = null, an = null, tn = null, ln = null, lu = 0, Ui = null;
  function Ra() {
    return (Oe & 2) !== 0 && me !== 0 ? me & -me : Z.T !== null ? hs() : br();
  }
  function Tm() {
    if (xa === 0)
      if ((me & 536870912) === 0 || re) {
        var e = ju;
        ju <<= 1, (ju & 3932160) === 0 && (ju = 262144), xa = e;
      } else xa = 536870912;
    return e = ea.current, e !== null && (e.flags |= 32), xa;
  }
  function nn(e, a) {
    if (a != null) {
      var t = e.stateNode, l = t.ref;
      l === null && (l = t.ref = lv(
        ft(e.memoizedProps, t)
      )), tn === null && (tn = []), tn.push(a.bind(null, l));
    }
  }
  function Ea(e, a, t) {
    (e === je && (be === 2 || be === 9) || e.cancelPendingCommit !== null) && (un(e, 0), Zt(
      e,
      me,
      xa,
      !1
    )), bn(e, t), ((Oe & 2) === 0 || e !== je) && (e === je && ((Oe & 2) === 0 && (pl |= t), Be === 4 && Zt(
      e,
      me,
      xa,
      !1
    )), nt(e));
  }
  function bm(e, a, t) {
    if ((Oe & 6) !== 0) throw Error(d(327));
    var l = !t && (a & 127) === 0 && (a & e.expiredLanes) === 0 || Tn(e, a), n = l ? mg(e, a) : os(e, a, !0), u = l;
    do {
      if (n === 0) {
        Wl && !l && Zt(e, a, 0, !1);
        break;
      } else {
        if (t = e.current.alternate, u && !fg(t)) {
          n = os(e, a, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = a, e.errorRecoveryDisabledLanes & u)
            var c = 0;
          else
            c = e.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            a = c;
            e: {
              var s = e;
              n = tu;
              var m = s.current.memoizedState.isDehydrated;
              if (m && (un(s, c).flags |= 256), c = os(
                s,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (ts && !m) {
                  s.errorRecoveryDisabledLanes |= u, pl |= u, n = 4;
                  break e;
                }
                u = ga, ga = n, u !== null && (ga === null ? ga = u : ga.push.apply(
                  ga,
                  u
                ));
              }
              n = c;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          un(e, 0), Zt(e, a, 0, !0);
          break;
        }
        e: {
          switch (l = e, u = n, u) {
            case 0:
            case 1:
              throw Error(d(345));
            case 4:
              if ((a & 4194048) !== a && (a & 62914560) !== a)
                break;
            case 6:
              Zt(
                l,
                a,
                xa,
                !qt
              );
              break e;
            case 2:
              ga = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(d(329));
          }
          if ((a & 62914560) === a && (n = Di + 300 - Aa(), 10 < n)) {
            if (Zt(
              l,
              a,
              xa,
              !qt
            ), Mu(l, 0, !0) !== 0) break e;
            lt = a, l.timeoutHandle = xs(
              Nm.bind(
                null,
                l,
                t,
                ga,
                zi,
                ls,
                a,
                xa,
                pl,
                en,
                qt,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          Nm(
            l,
            t,
            ga,
            zi,
            ls,
            a,
            xa,
            pl,
            en,
            qt,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    nt(e);
  }
  function Nm(e, a, t, l, n, u, c, s, m, A, O, x, g, y) {
    e.timeoutHandle = -1;
    var L = a.subtreeFlags, X = (u & 335544064) === u;
    if (x = null, (X || L & 8192 || (L & 16785408) === 16785408) && (x = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Ia
    }, ba = null, Em(
      a,
      u,
      x
    ), X && (L = x, X = e.containerInfo, X = (X.nodeType === 9 ? X : X.ownerDocument).__reactViewTransition, X != null && (L.count++, L.waitingForViewTransition = !0, L = fu.bind(L), X.finished.then(L, L))), L = (u & 62914560) === u ? Di - Aa() : (u & 4194048) === u ? ym - Aa() : 0, L = hE(
      x,
      L
    ), L !== null)) {
      lt = u, e.cancelPendingCommit = L(
        zm.bind(
          null,
          e,
          a,
          u,
          t,
          l,
          n,
          c,
          s,
          m,
          A,
          O,
          x,
          null,
          g,
          y
        )
      ), Zt(e, u, c, !A);
      return;
    }
    zm(
      e,
      a,
      u,
      t,
      l,
      n,
      c,
      s,
      m,
      A,
      O,
      x
    );
  }
  function fg(e) {
    for (var a = e; ; ) {
      var t = a.tag;
      if ((t === 0 || t === 11 || t === 15) && a.flags & 16384 && (t = a.updateQueue, t !== null && (t = t.stores, t !== null)))
        for (var l = 0; l < t.length; l++) {
          var n = t[l], u = n.getSnapshot;
          n = n.value;
          try {
            if (!Oa(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (t = a.child, a.subtreeFlags & 16384 && t !== null)
        t.return = a, a = t;
      else {
        if (a === e) break;
        for (; a.sibling === null; ) {
          if (a.return === null || a.return === e) return !0;
          a = a.return;
        }
        a.sibling.return = a.return, a = a.sibling;
      }
    }
    return !0;
  }
  function Zt(e, a, t, l) {
    a = Sr(e, a), a &= ~Mi, a &= ~pl, e.suspendedLanes |= a, e.pingedLanes &= ~a, l && (e.warmLanes |= a), l = e.expirationTimes;
    for (var n = a; 0 < n; ) {
      var u = 31 - pa(n), c = 1 << u;
      l[u] = -1, n &= ~c;
    }
    t !== 0 && yr(e, t, a);
  }
  function Li() {
    return (Oe & 6) === 0 ? (nu(0), !1) : !0;
  }
  function is() {
    if (fe !== null) {
      if (be === 0)
        var e = fe.return;
      else
        e = fe, ht = cl = null, vc(e), Zl = null, Xn = 0, e = fe;
      for (; e !== null; )
        Id(e.alternate, e), e = e.return;
      fe = null;
    }
  }
  function un(e, a) {
    var t = e.timeoutHandle;
    return t !== -1 && (e.timeoutHandle = -1, Lg(t)), t = e.cancelPendingCommit, t !== null && (e.cancelPendingCommit = null, t()), lt = 0, is(), je = e, fe = t = mt(e.current, null), me = a, be = 0, Na = null, qt = !1, Wl = Tn(e, a), ts = !1, en = xa = Mi = pl = wt = Be = 0, ga = tu = null, ls = !1, yt = Sr(e, a), wu(), t;
  }
  function xm(e, a) {
    ie = null, Z.H = vi, a === Ql || a === ei ? (a = zf(), be = 3) : a === ac ? (a = zf(), be = 4) : be = a === Cc ? 8 : a !== null && typeof a == "object" && typeof a.then == "function" ? 6 : 1, Na = a, fe === null && (Be = 1, hi(
      e,
      Da(a, e.current)
    ));
  }
  function Rm() {
    var e = ea.current;
    return e === null ? !0 : (me & 4194048) === me ? ia === null : (me & 62914560) === me || (me & 536870912) !== 0 ? e === ia : !1;
  }
  function jm() {
    var e = Z.H;
    return Z.H = vi, e === null ? vi : e;
  }
  function Cm() {
    var e = Z.A;
    return Z.A = sg, e;
  }
  function Hi() {
    Be = 4, qt || (me & 4194048) !== me && ea.current !== null || (Wl = !0), (wt & 134217727) === 0 && (pl & 134217727) === 0 || je === null || Zt(
      je,
      me,
      xa,
      !1
    );
  }
  function os(e, a, t) {
    var l = Oe;
    Oe |= 2;
    var n = jm(), u = Cm();
    (je !== e || me !== a) && (zi = null, un(e, a)), a = !1;
    var c = Be;
    e: do
      try {
        if (be !== 0 && fe !== null) {
          var s = fe, m = Na;
          switch (be) {
            case 8:
              is(), c = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              ea.current === null && (a = !0);
              var A = be;
              if (be = 0, Na = null, on(e, s, m, A), t && Wl) {
                c = 0;
                break e;
              }
              break;
            default:
              A = be, be = 0, Na = null, on(e, s, m, A);
          }
        }
        dg(), c = Be;
        break;
      } catch (O) {
        xm(e, O);
      }
    while (!0);
    return a && e.shellSuspendCounter++, ht = cl = null, Oe = l, Z.H = n, Z.A = u, fe === null && (je = null, me = 0, wu()), c;
  }
  function dg() {
    for (; fe !== null; ) Mm(fe);
  }
  function mg(e, a) {
    var t = Oe;
    Oe |= 2;
    var l = jm(), n = Cm();
    je !== e || me !== a ? (zi = null, _i = Aa() + 500, un(e, a)) : Wl = Tn(
      e,
      a
    );
    e: do
      try {
        if (be !== 0 && fe !== null) {
          a = fe;
          var u = Na;
          a: switch (be) {
            case 1:
              be = 0, Na = null, on(e, a, u, 1);
              break;
            case 2:
            case 9:
              if (Df(u)) {
                be = 0, Na = null, Dm(a);
                break;
              }
              a = function() {
                be !== 2 && be !== 9 || je !== e || (be = 7), nt(e);
              }, u.then(a, a);
              break e;
            case 3:
              be = 7;
              break e;
            case 4:
              be = 5;
              break e;
            case 7:
              Df(u) ? (be = 0, Na = null, Dm(a)) : (be = 0, Na = null, on(e, a, u, 7));
              break;
            case 5:
              var c = null;
              switch (fe.tag) {
                case 26:
                  c = fe.memoizedState;
                case 5:
                case 27:
                  var s = fe;
                  if (c ? Ov(c) : s.stateNode.complete) {
                    be = 0, Na = null;
                    var m = s.sibling;
                    if (m !== null) fe = m;
                    else {
                      var A = s.return;
                      A !== null ? (fe = A, Gi(A)) : fe = null;
                    }
                    break a;
                  }
              }
              be = 0, Na = null, on(e, a, u, 5);
              break;
            case 6:
              be = 0, Na = null, on(e, a, u, 6);
              break;
            case 8:
              is(), Be = 6;
              break e;
            default:
              throw Error(d(462));
          }
        }
        vg();
        break;
      } catch (O) {
        xm(e, O);
      }
    while (!0);
    return ht = cl = null, Z.H = l, Z.A = n, Oe = t, fe !== null ? 0 : (je = null, me = 0, wu(), Be);
  }
  function vg() {
    for (; fe !== null && !Dh(); )
      Mm(fe);
  }
  function Mm(e) {
    var a = Kd(e.alternate, e, yt);
    e.memoizedProps = e.pendingProps, a === null ? Gi(e) : fe = a;
  }
  function Dm(e) {
    var a = e, t = a.alternate;
    switch (a.tag) {
      case 15:
      case 0:
        a = Vd(
          t,
          a,
          a.pendingProps,
          a.type,
          void 0,
          me
        );
        break;
      case 11:
        a = Vd(
          t,
          a,
          a.pendingProps,
          a.type.render,
          a.ref,
          me
        );
        break;
      case 5:
        vc(a);
        var l = a;
        l === Ie && (re ? (Pu(l), l.tag === 5 && l.stateNode != null && (Me = l.stateNode)) : (Pu(l), re = !0));
      default:
        Id(t, a), a = fe = pf(a, yt), a = Kd(t, a, yt);
    }
    e.memoizedProps = e.pendingProps, a === null ? Gi(e) : fe = a;
  }
  function on(e, a, t, l) {
    ht = cl = null, vc(a), Zl = null, Xn = 0;
    var n = a.return;
    try {
      if (ag(
        e,
        n,
        a,
        t,
        me
      )) {
        Be = 1, hi(
          e,
          Da(t, e.current)
        ), fe = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw fe = n, u;
      Be = 1, hi(
        e,
        Da(t, e.current)
      ), fe = null;
      return;
    }
    a.flags & 32768 ? (re || l === 1 ? e = !0 : Wl || (me & 536870912) !== 0 ? e = !1 : (qt = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = ea.current, l !== null && l.tag === 13 && (l.flags |= 16384))), _m(a, e)) : Gi(a);
  }
  function Gi(e) {
    var a = e;
    do {
      if ((a.flags & 32768) !== 0) {
        _m(
          a,
          qt
        );
        return;
      }
      e = a.return;
      var t = ug(
        a.alternate,
        a,
        yt
      );
      if (t !== null) {
        fe = t;
        return;
      }
      if (a = a.sibling, a !== null) {
        fe = a;
        return;
      }
      fe = a = e;
    } while (a !== null);
    Be === 0 && (Be = 5);
  }
  function _m(e, a) {
    do {
      var t = ig(e.alternate, e);
      if (t !== null) {
        t.flags &= 32767, fe = t;
        return;
      }
      if (t = e.return, t !== null && (t.flags |= 32768, t.subtreeFlags = 0, t.deletions = null), !a && (e = e.sibling, e !== null)) {
        fe = e;
        return;
      }
      fe = e = t;
    } while (e !== null);
    Be = 6, fe = null;
  }
  function zm(e, a, t, l, n, u, c, s, m, A, O, x) {
    e.cancelPendingCommit = null;
    do
      Bi();
    while (Le !== 0);
    if ((Oe & 6) !== 0) throw Error(d(327));
    if (a !== null) {
      if (a === e.current) throw Error(d(177));
      e === je && (fe = je = null, me = 0), yl = a, qa = e, lt = t, us = n, Om = l, hg(
        e,
        a,
        t,
        c,
        s,
        m,
        x
      );
    }
  }
  function hg(e, a, t, l, n, u, c) {
    var s = a.lanes | a.childLanes;
    if (ns = s, s |= qo, Xh(
      e,
      t,
      s,
      l,
      n,
      u
    ), tn = null, (t & 335544064) === t ? (ln = w0(e), l = 10262) : (ln = null, l = 10256), (a.subtreeFlags & l) !== 0 || (a.flags & l) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, yg(xu, function() {
      return fs(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Ti = !1, l = (a.flags & 13878) !== 0, (a.subtreeFlags & 13878) !== 0 || l) {
      l = Z.T, Z.T = null, n = ee.p, ee.p = 2, u = Oe, Oe |= 4;
      try {
        og(e, a, t);
      } finally {
        Oe = u, ee.p = n, Z.T = l;
      }
    }
    Le = 1, Ti ? an = Xg(
      c,
      e.containerInfo,
      ln,
      cs,
      ss,
      Eg,
      rs,
      fs,
      gg
    ) : (cs(), ss(), rs());
  }
  function gg(e) {
    if (Le !== 0) {
      var a = qa.onRecoverableError;
      a(e, { componentStack: null });
    }
  }
  function Eg() {
    Le === 3 && (Le = 0, hm(yl, qa), Le = 4);
  }
  function cs() {
    if (Le === 1) {
      Le = 0;
      var e = qa, a = yl, t = lt, l = (a.flags & 13878) !== 0;
      if ((a.subtreeFlags & 13878) !== 0 || l) {
        l = Z.T, Z.T = null;
        var n = ee.p;
        ee.p = 2;
        var u = Oe;
        Oe |= 4;
        try {
          Wn = xi = !1, mm(a, e, t), t = Ts;
          var c = rf(e.containerInfo), s = t.focusedElem, m = t.selectionRange;
          if (c !== s && s && s.ownerDocument && sf(
            s.ownerDocument.documentElement,
            s
          )) {
            if (m !== null && Go(s)) {
              var A = m.start, O = m.end;
              if (O === void 0 && (O = A), "selectionStart" in s)
                s.selectionStart = A, s.selectionEnd = Math.min(
                  O,
                  s.value.length
                );
              else {
                var x = s.ownerDocument || document, g = x && x.defaultView || window;
                if (g.getSelection) {
                  var y = g.getSelection(), L = s.textContent.length, X = Math.min(m.start, L), oe = m.end === void 0 ? X : Math.min(m.end, L);
                  !y.extend && X > oe && (c = oe, oe = X, X = c);
                  var E = cf(
                    s,
                    X
                  ), v = cf(
                    s,
                    oe
                  );
                  if (E && v && (y.rangeCount !== 1 || y.anchorNode !== E.node || y.anchorOffset !== E.offset || y.focusNode !== v.node || y.focusOffset !== v.offset)) {
                    var S = x.createRange();
                    S.setStart(E.node, E.offset), y.removeAllRanges(), X > oe ? (y.addRange(S), y.extend(v.node, v.offset)) : (S.setEnd(v.node, v.offset), y.addRange(S));
                  }
                }
              }
            }
            for (x = [], y = s; y = y.parentNode; )
              y.nodeType === 1 && x.push({
                element: y,
                left: y.scrollLeft,
                top: y.scrollTop
              });
            for (typeof s.focus == "function" && s.focus(), s = 0; s < x.length; s++) {
              var N = x[s];
              N.element.scrollLeft = N.left, N.element.scrollTop = N.top;
            }
          }
          hn = !!Os, Ts = Os = null;
        } finally {
          Oe = u, ee.p = n, Z.T = l;
        }
      }
      e.current = a, Le = 2;
    }
  }
  function ss() {
    if (Le === 2) {
      Le = 0;
      var e = qa, a = yl, t = (a.flags & 8772) !== 0;
      if ((a.subtreeFlags & 8772) !== 0 || t) {
        t = Z.T, Z.T = null;
        var l = ee.p;
        ee.p = 2;
        var n = Oe;
        Oe |= 4;
        try {
          om(e, a.alternate, a);
        } finally {
          Oe = n, ee.p = l, Z.T = t;
        }
      }
      Le = 3;
    }
  }
  function rs() {
    if (Le === 4 || Le === 3) {
      Le = 0;
      var e = an;
      an = null, _h();
      var a = qa, t = yl, l = lt, n = Om, u = (l & 335544064) === l ? 10262 : 10256;
      if ((t.subtreeFlags & u) !== 0 || (t.flags & u) !== 0 ? Le = 5 : (Le = 0, yl = qa = null, Um(a, a.pendingLanes)), u = a.pendingLanes, u === 0 && (Qt = null), So(l), t = t.stateNode, Sa && typeof Sa.onCommitFiberRoot == "function")
        try {
          Sa.onCommitFiberRoot(
            On,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        t = Z.T, u = ee.p, ee.p = 2, Z.T = null;
        try {
          for (var c = a.onRecoverableError, s = 0; s < n.length; s++) {
            var m = n[s];
            c(m.value, {
              componentStack: m.stack
            });
          }
        } finally {
          Z.T = t, ee.p = u;
        }
      }
      if (n = tn, c = ln, ln = null, n !== null && (tn = null, c === null && (c = []), e !== null))
        for (m = 0; m < n.length; m++)
          t = (0, n[m])(
            c
          ), t !== void 0 && e.finished.finally(t);
      (lt & 3) !== 0 && Bi(), nt(a), u = a.pendingLanes, (l & 261930) !== 0 && (u & 42) !== 0 ? a === Ui ? lu++ : (lu = 0, Ui = a) : (lu = 0, Ui = null), nu(0);
    }
  }
  function Um(e, a) {
    (e.pooledCacheLanes &= a) === 0 && (a = e.pooledCache, a != null && (e.pooledCache = null, Bn(a)));
  }
  function Bi() {
    return an !== null && (an.skipTransition(), an = null), cs(), ss(), rs(), fs();
  }
  function fs() {
    if (Le !== 5) return !1;
    var e = qa, a = ns;
    ns = 0;
    var t = So(lt), l = Z.T, n = ee.p;
    try {
      ee.p = 32 > t ? 32 : t, Z.T = null, t = us, us = null;
      var u = qa, c = lt;
      if (Le = 0, yl = qa = null, lt = 0, (Oe & 6) !== 0) throw Error(d(331));
      var s = Oe;
      if (Oe |= 4, Sm(u.current), gm(
        u,
        u.current,
        c,
        t
      ), Oe = s, nu(0, !1), Sa && typeof Sa.onPostCommitFiberRoot == "function")
        try {
          Sa.onPostCommitFiberRoot(On, u);
        } catch {
        }
      return !0;
    } finally {
      ee.p = n, Z.T = l, Um(e, a);
    }
  }
  function Lm(e, a, t) {
    a = Da(t, a), a = jc(e.stateNode, a, 2), e = Ht(e, a, 2), e !== null && (bn(e, 2), nt(e));
  }
  function Ne(e, a, t) {
    if (e.tag === 3)
      Lm(e, e, t);
    else
      for (; a !== null; ) {
        if (a.tag === 3) {
          Lm(
            a,
            e,
            t
          );
          break;
        } else if (a.tag === 1) {
          var l = a.stateNode;
          if (typeof a.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Qt === null || !Qt.has(l))) {
            e = Da(t, e), t = Dd(2), l = Ht(a, t, 2), l !== null && (_d(
              t,
              l,
              a,
              e
            ), bn(l, 2), nt(l));
            break;
          }
        }
        a = a.return;
      }
  }
  function ds(e, a, t) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new rg();
      var n = /* @__PURE__ */ new Set();
      l.set(a, n);
    } else
      n = l.get(a), n === void 0 && (n = /* @__PURE__ */ new Set(), l.set(a, n));
    n.has(t) || (ts = !0, n.add(t), e = Ag.bind(null, e, a, t), a.then(e, e));
  }
  function Ag(e, a, t) {
    var l = e.pingCache;
    l !== null && l.delete(a), e.pingedLanes |= e.suspendedLanes & t, e.warmLanes &= ~t, je === e && (me & t) === t && ((Be === 4 || Be === 3 && (me & 62914560) === me && 300 > Aa() - Di) && (Oe & 2) === 0 ? un(e, 0) : Mi |= t, en === me && (en = 0)), nt(e);
  }
  function Hm(e, a) {
    a === 0 && (a = pr()), e = ul(e, a), e !== null && (bn(e, a), nt(e));
  }
  function Sg(e) {
    var a = e.memoizedState, t = 0;
    a !== null && (t = a.retryLane), Hm(e, t);
  }
  function pg(e, a) {
    var t = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode, n = e.memoizedState;
        n !== null && (t = n.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      case 22:
        l = e.stateNode._retryCache;
        break;
      default:
        throw Error(d(314));
    }
    l !== null && l.delete(a), Hm(e, t);
  }
  function yg(e, a) {
    return ho(e, a);
  }
  var cn = null, sn = null, ms = !1, Vi = !1, vs = !1, Kt = 0;
  function nt(e) {
    e !== sn && e.next === null && (sn === null ? cn = sn = e : sn = sn.next = e), Vi = !0, ms || (ms = !0, Tg());
  }
  function nu(e, a) {
    if (!vs && Vi) {
      vs = !0;
      do
        for (var t = !1, l = cn; l !== null; ) {
          if (e !== 0) {
            var n = l.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var c = l.suspendedLanes, s = l.pingedLanes;
              u = (1 << 31 - pa(42 | e) + 1) - 1, u &= n & ~(c & ~s), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (t = !0, Ym(l, u));
          } else
            u = me, u = Mu(
              l,
              l === je ? u : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (u & 3) === 0 || Tn(l, u) || (t = !0, Ym(l, u));
          l = l.next;
        }
      while (t);
      vs = !1;
    }
  }
  function Og() {
    Gm();
  }
  function Gm() {
    Vi = ms = !1;
    var e = 0;
    Kt !== 0 && Ug() && (e = Kt);
    for (var a = Aa(), t = null, l = cn; l !== null; ) {
      var n = l.next, u = Bm(l, a);
      u === 0 ? (l.next = null, t === null ? cn = n : t.next = n, n === null && (sn = t)) : (t = l, (e !== 0 || (u & 3) !== 0) && (Vi = !0)), l = n;
    }
    Le !== 0 && Le !== 5 || nu(e), Kt !== 0 && (Kt = 0);
  }
  function Bm(e, a) {
    for (var t = e.suspendedLanes, l = e.pingedLanes, n = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var c = 31 - pa(u), s = 1 << c, m = n[c];
      m === -1 ? ((s & t) === 0 || (s & l) !== 0) && (n[c] = Yh(s, a)) : m <= a && (e.expiredLanes |= s), u &= ~s;
    }
    if (a = je, t = me, t = Mu(
      e,
      e === a ? t : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, t === 0 || e === a && (be === 2 || be === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && go(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((t & 3) === 0 || Tn(e, t)) {
      if (a = t & -t, a === e.callbackPriority) return a;
      switch (l !== null && go(l), So(t)) {
        case 2:
        case 8:
          t = Er;
          break;
        case 32:
          t = xu;
          break;
        case 268435456:
          t = Ar;
          break;
        default:
          t = xu;
      }
      return l = Vm.bind(null, e), t = ho(t, l), e.callbackPriority = a, e.callbackNode = t, a;
    }
    return l !== null && l !== null && go(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Vm(e, a) {
    if (Le !== 0 && Le !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var t = e.callbackNode;
    if (Bi() && e.callbackNode !== t)
      return null;
    var l = me;
    return l = Mu(
      e,
      e === je ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (bm(e, l, a), Bm(e, Aa()), e.callbackNode != null && e.callbackNode === t ? Vm.bind(null, e) : null);
  }
  function Ym(e, a) {
    if (Bi()) return null;
    bm(e, a, !0);
  }
  function Tg() {
    Hg(function() {
      (Oe & 6) !== 0 ? ho(
        gr,
        Og
      ) : Gm();
    });
  }
  function hs() {
    if (Kt === 0) {
      var e = fl;
      e === 0 && (e = Ru, Ru <<= 1, (Ru & 261888) === 0 && (Ru = 256)), Kt = e;
    }
    return Kt;
  }
  function Xm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Lu(e);
  }
  function bg(e, a, t, l, n) {
    if (a === "submit" && t && t.stateNode === n) {
      var u = Xm(
        (n[da] || null).action
      ), c = l.submitter;
      c && (a = (a = c[da] || null) ? Xm(a.formAction) : c.getAttribute("formAction"), a !== null && (u = a, c = null));
      var s = new Vu(
        "action",
        "action",
        null,
        l,
        n
      );
      e.push({
        event: s,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (Kt !== 0) {
                  var m = new FormData(n, c);
                  Tc(
                    t,
                    {
                      pending: !0,
                      data: m,
                      method: n.method,
                      action: u
                    },
                    null,
                    m
                  );
                }
              } else
                typeof u == "function" && (s.preventDefault(), m = new FormData(n, c), Tc(
                  t,
                  {
                    pending: !0,
                    data: m,
                    method: n.method,
                    action: u
                  },
                  u,
                  m
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var gs = 0; gs < Xo.length; gs++) {
    var Es = Xo[gs], Ng = Es.toLowerCase(), xg = Es[0].toUpperCase() + Es.slice(1);
    Ba(
      Ng,
      "on" + xg
    );
  }
  Ba(mf, "onAnimationEnd"), Ba(vf, "onAnimationIteration"), Ba(hf, "onAnimationStart"), Ba("dblclick", "onDoubleClick"), Ba("focusin", "onFocus"), Ba("focusout", "onBlur"), Ba(L0, "onTransitionRun"), Ba(H0, "onTransitionStart"), Ba(G0, "onTransitionCancel"), Ba(gf, "onTransitionEnd"), Ml("onMouseEnter", ["mouseout", "mouseover"]), Ml("onMouseLeave", ["mouseout", "mouseover"]), Ml("onPointerEnter", ["pointerout", "pointerover"]), Ml("onPointerLeave", ["pointerout", "pointerover"]), tl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), tl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), tl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), tl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), tl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), tl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var uu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Rg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(uu)
  );
  function qm(e, a) {
    a = (a & 4) !== 0;
    for (var t = 0; t < e.length; t++) {
      var l = e[t], n = l.event;
      l = l.listeners;
      e: {
        var u = void 0;
        if (a)
          for (var c = l.length - 1; 0 <= c; c--) {
            var s = l[c], m = s.instance, A = s.currentTarget;
            if (s = s.listener, m !== u && n.isPropagationStopped())
              break e;
            u = s, n.currentTarget = A;
            try {
              u(n);
            } catch (O) {
              qu(O);
            }
            n.currentTarget = null, u = m;
          }
        else
          for (c = 0; c < l.length; c++) {
            if (s = l[c], m = s.instance, A = s.currentTarget, s = s.listener, m !== u && n.isPropagationStopped())
              break e;
            u = s, n.currentTarget = A;
            try {
              u(n);
            } catch (O) {
              qu(O);
            }
            n.currentTarget = null, u = m;
          }
      }
    }
  }
  function de(e, a) {
    var t = a[xr];
    t === void 0 && (t = a[xr] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    t.has(l) || (wm(a, e, 2, !1), t.add(l));
  }
  function As(e, a, t) {
    var l = 0;
    a && (l |= 4), wm(
      t,
      e,
      l,
      a
    );
  }
  var Yi = "_reactListening" + Math.random().toString(36).slice(2);
  function Ss(e) {
    if (!e[Yi]) {
      e[Yi] = !0, Cr.forEach(function(t) {
        t !== "selectionchange" && (Rg.has(t) || As(t, !1, e), As(t, !0, e));
      });
      var a = e.nodeType === 9 ? e : e.ownerDocument;
      a === null || a[Yi] || (a[Yi] = !0, As("selectionchange", !1, a));
    }
  }
  function wm(e, a, t, l) {
    switch (_v(a)) {
      case 2:
        var n = SE;
        break;
      case 8:
        n = pE;
        break;
      default:
        n = Vs;
    }
    t = n.bind(
      null,
      a,
      t,
      e
    ), n = void 0, !Ro || a !== "touchstart" && a !== "touchmove" && a !== "wheel" || (n = !0), l ? n !== void 0 ? e.addEventListener(a, t, {
      capture: !0,
      passive: n
    }) : e.addEventListener(a, t, !0) : n !== void 0 ? e.addEventListener(a, t, {
      passive: n
    }) : e.addEventListener(a, t, !1);
  }
  function ps(e, a, t, l, n) {
    var u = l;
    if ((a & 1) === 0 && (a & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var c = l.tag;
        if (c === 3 || c === 4) {
          var s = l.stateNode.containerInfo;
          if (s === n) break;
          if (c === 4)
            for (c = l.return; c !== null; ) {
              var m = c.tag;
              if ((m === 3 || m === 4) && c.stateNode.containerInfo === n)
                return;
              c = c.return;
            }
          for (; s !== null; ) {
            if (c = al(s), c === null) return;
            if (m = c.tag, m === 5 || m === 6 || m === 26 || m === 27) {
              l = u = c;
              continue e;
            }
            s = s.parentNode;
          }
        }
        l = l.return;
      }
    qr(function() {
      var A = u, O = No(t), x = [];
      e: {
        var g = Ef.get(e);
        if (g !== void 0) {
          var y = Vu, L = e;
          switch (e) {
            case "keypress":
              if (Gu(t) === 0) break e;
            case "keydown":
            case "keyup":
              y = f0;
              break;
            case "focusin":
              L = "focus", y = Do;
              break;
            case "focusout":
              L = "blur", y = Do;
              break;
            case "beforeblur":
            case "afterblur":
              y = Do;
              break;
            case "click":
              if (t.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              y = Zr;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              y = Wh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              y = g0;
              break;
            case mf:
            case vf:
            case hf:
              y = t0;
              break;
            case gf:
              y = A0;
              break;
            case "scroll":
            case "scrollend":
              y = kh;
              break;
            case "wheel":
              y = p0;
              break;
            case "copy":
            case "cut":
            case "paste":
              y = n0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              y = Jr;
              break;
            case "submit":
              y = v0;
              break;
            case "toggle":
            case "beforetoggle":
              y = O0;
          }
          var X = (a & 4) !== 0, oe = !X && (e === "scroll" || e === "scrollend"), E = X ? g !== null ? g + "Capture" : null : g;
          X = [];
          for (var v = A, S; v !== null; ) {
            var N = v;
            if (S = N.stateNode, N = N.tag, N !== 5 && N !== 26 && N !== 27 || S === null || E === null || (N = Rn(v, E), N != null && X.push(
              iu(v, N, S)
            )), oe) break;
            v = v.return;
          }
          0 < X.length && (g = new y(
            g,
            L,
            null,
            t,
            O
          ), x.push({ event: g, listeners: X }));
        }
      }
      if ((a & 7) === 0) {
        e: {
          if (y = e === "mouseover" || e === "pointerover", g = e === "mouseout" || e === "pointerout", y && t !== bo && (L = t.relatedTarget || t.fromElement) && (al(L) || L[Rl]))
            break e;
          (g || y) && (L = O.window === O ? O : (y = O.ownerDocument) ? y.defaultView || y.parentWindow : window, g ? (y = t.relatedTarget || t.toElement, g = A, y = y ? al(y) : null, y !== null && (oe = b(y), X = y.tag, y !== oe || X !== 5 && X !== 27 && X !== 6) && (y = null)) : (g = null, y = A), g !== y && (X = Zr, N = "onMouseLeave", E = "onMouseEnter", v = "mouse", (e === "pointerout" || e === "pointerover") && (X = Jr, N = "onPointerLeave", E = "onPointerEnter", v = "pointer"), oe = g == null ? L : xn(g), S = y == null ? L : xn(y), L = new X(
            N,
            v + "leave",
            g,
            t,
            O
          ), L.target = oe, L.relatedTarget = S, N = null, al(O) === A && (X = new X(
            E,
            v + "enter",
            y,
            t,
            O
          ), X.target = S, X.relatedTarget = oe, N = X), oe = N, X = g && y ? pe(
            g,
            y,
            jg
          ) : null, g !== null && Qm(
            x,
            L,
            g,
            X,
            !1
          ), y !== null && oe !== null && Qm(
            x,
            oe,
            y,
            X,
            !0
          )));
        }
        e: {
          if (g = A ? xn(A) : window, y = g.nodeName && g.nodeName.toLowerCase(), y === "select" || y === "input" && g.type === "file")
            var Y = af;
          else if (Wr(g))
            if (tf)
              Y = _0;
            else {
              Y = M0;
              var ve = C0;
            }
          else
            y = g.nodeName, !y || y.toLowerCase() !== "input" || g.type !== "checkbox" && g.type !== "radio" ? A && To(A.elementType) && (Y = af) : Y = D0;
          if (Y && (Y = Y(e, A))) {
            ef(
              x,
              Y,
              t,
              O
            );
            break e;
          }
          ve && ve(e, g, A);
        }
        switch (ve = A ? xn(A) : window, e) {
          case "focusin":
            (Wr(ve) || ve.contentEditable === "true") && (Hl = ve, Bo = A, Ln = null);
            break;
          case "focusout":
            Ln = Bo = Hl = null;
            break;
          case "mousedown":
            Vo = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Vo = !1, ff(x, t, O);
            break;
          case "selectionchange":
            if (U0) break;
          case "keydown":
          case "keyup":
            ff(x, t, O);
        }
        var J;
        if (zo)
          e: {
            switch (e) {
              case "compositionstart":
                var k = "onCompositionStart";
                break e;
              case "compositionend":
                k = "onCompositionEnd";
                break e;
              case "compositionupdate":
                k = "onCompositionUpdate";
                break e;
            }
            k = void 0;
          }
        else
          Ll ? kr(e, t) && (k = "onCompositionEnd") : e === "keydown" && t.keyCode === 229 && (k = "onCompositionStart");
        k && (Ir && t.locale !== "ko" && (Ll || k !== "onCompositionStart" ? k === "onCompositionEnd" && Ll && (J = wr()) : (Rt = O, jo = "value" in Rt ? Rt.value : Rt.textContent, Ll = !0)), ve = Xi(A, k), 0 < ve.length && (k = new Kr(
          k,
          e,
          null,
          t,
          O
        ), x.push({ event: k, listeners: ve }), J ? k.data = J : (J = $r(t), J !== null && (k.data = J)))), (J = b0 ? N0(e, t) : x0(e, t)) && (k = Xi(A, "onBeforeInput"), 0 < k.length && (ve = new Kr(
          "onBeforeInput",
          "beforeinput",
          null,
          t,
          O
        ), x.push({
          event: ve,
          listeners: k
        }), ve.data = J)), bg(
          x,
          e,
          A,
          t,
          O
        );
      }
      qm(x, a);
    });
  }
  function iu(e, a, t) {
    return {
      instance: e,
      listener: a,
      currentTarget: t
    };
  }
  function Xi(e, a) {
    for (var t = a + "Capture", l = []; e !== null; ) {
      var n = e, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = Rn(e, t), n != null && l.unshift(
        iu(e, n, u)
      ), n = Rn(e, a), n != null && l.push(
        iu(e, n, u)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function jg(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Qm(e, a, t, l, n) {
    for (var u = a._reactName, c = []; t !== null && t !== l; ) {
      var s = t, m = s.alternate, A = s.stateNode;
      if (s = s.tag, m !== null && m === l) break;
      s !== 5 && s !== 26 && s !== 27 || A === null || (m = A, n ? (A = Rn(t, u), A != null && c.unshift(
        iu(t, A, m)
      )) : n || (A = Rn(t, u), A != null && c.push(
        iu(t, A, m)
      ))), t = t.return;
    }
    c.length !== 0 && e.push({ event: a, listeners: c });
  }
  var Cg = /\r\n?/g, Mg = /\u0000|\uFFFD/g;
  function Zm(e) {
    return (typeof e == "string" ? e : "" + e).replace(Cg, `
`).replace(Mg, "");
  }
  function Km(e, a) {
    return a = Zm(a), Zm(e) === a;
  }
  function xe(e, a, t, l, n, u) {
    switch (t) {
      case "children":
        if (typeof l == "string")
          a === "body" || a === "textarea" && l === "" || _l(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          a !== "body" && _l(e, "" + l);
        else return;
        break;
      case "className":
        Uu(e, "class", l);
        break;
      case "tabIndex":
        Uu(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Uu(e, t, l);
        break;
      case "style":
        Yr(e, l, u);
        return;
      case "data":
        if (a !== "object") {
          Uu(e, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (a !== "a" || t !== "href")) {
          e.removeAttribute(t);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(t);
          break;
        }
        l = Lu(l), e.setAttribute(t, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          e.setAttribute(
            t,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (t === "formAction" ? (a !== "input" && xe(e, a, "name", n.name, n, null), xe(
            e,
            a,
            "formEncType",
            n.formEncType,
            n,
            null
          ), xe(
            e,
            a,
            "formMethod",
            n.formMethod,
            n,
            null
          ), xe(
            e,
            a,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (xe(e, a, "encType", n.encType, n, null), xe(e, a, "method", n.method, n, null), xe(e, a, "target", n.target, n, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(t);
          break;
        }
        l = Lu(l), e.setAttribute(t, l);
        break;
      case "onClick":
        l != null && (e.onclick = Ia);
        return;
      case "onScroll":
        l != null && de("scroll", e);
        return;
      case "onScrollEnd":
        l != null && de("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(d(61));
          if (t = l.__html, t != null) {
            if (n.children != null) throw Error(d(60));
            u?.__html !== t && (e.innerHTML = t);
          }
        }
        break;
      case "multiple":
        e.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        e.muted = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        t = Lu(l), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          t
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(t, l) : e.removeAttribute(t);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(t, "") : e.removeAttribute(t);
        break;
      case "capture":
      case "download":
        l === !0 ? e.setAttribute(t, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(t, l) : e.removeAttribute(t);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(t, l) : e.removeAttribute(t);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(t) : e.setAttribute(t, l);
        break;
      case "popover":
        de("beforetoggle", e), de("toggle", e), zu(e, "popover", l);
        break;
      case "xlinkActuate":
        st(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        st(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        st(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        st(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        st(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        st(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        st(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        st(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        st(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        zu(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N")
          t = Ph.get(t) || t, zu(e, t, l);
        else return;
    }
    Se = !0;
  }
  function ys(e, a, t, l, n, u) {
    switch (t) {
      case "style":
        Yr(e, l, u);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(d(61));
          if (t = l.__html, t != null) {
            if (n.children != null) throw Error(d(60));
            u?.__html !== t && (e.innerHTML = t);
          }
        }
        break;
      case "children":
        if (typeof l == "string") _l(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          _l(e, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && de("scroll", e);
        return;
      case "onScrollEnd":
        l != null && de("scrollend", e);
        return;
      case "onClick":
        l != null && (e.onclick = Ia);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Mr.hasOwnProperty(t))
          e: {
            if (t[0] === "o" && t[1] === "n" && (n = t.endsWith("Capture"), u = t.slice(2, n ? t.length - 7 : void 0), a = e[da] || null, a = a != null ? a[t] : null, typeof a == "function" && e.removeEventListener(u, a, n), typeof l == "function")) {
              typeof a != "function" && a !== null && (t in e ? e[t] = null : e.hasAttribute(t) && e.removeAttribute(t)), e.addEventListener(u, l, n);
              break e;
            }
            Se = !0, t in e ? e[t] = l : l === !0 ? e.setAttribute(t, "") : zu(e, t, l);
          }
        return;
    }
    Se = !0;
  }
  function la(e, a, t) {
    switch (a) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        de("error", e), de("load", e);
        var l = !1, n = !1, u;
        for (u in t)
          if (t.hasOwnProperty(u)) {
            var c = t[u];
            if (c != null)
              switch (u) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(d(137, a));
                default:
                  xe(e, a, u, c, t, null);
              }
          }
        n && xe(e, a, "srcSet", t.srcSet, t, null), l && xe(e, a, "src", t.src, t, null);
        return;
      case "input":
        de("invalid", e);
        var s = u = c = n = null, m = null, A = null;
        for (l in t)
          if (t.hasOwnProperty(l)) {
            var O = t[l];
            if (O != null)
              switch (l) {
                case "name":
                  n = O;
                  break;
                case "type":
                  c = O;
                  break;
                case "checked":
                  m = O;
                  break;
                case "defaultChecked":
                  A = O;
                  break;
                case "value":
                  u = O;
                  break;
                case "defaultValue":
                  s = O;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (O != null)
                    throw Error(d(137, a));
                  break;
                default:
                  xe(e, a, l, O, t, null);
              }
          }
        Hr(
          e,
          u,
          s,
          m,
          A,
          c,
          n,
          !1
        );
        return;
      case "select":
        de("invalid", e), l = c = u = null;
        for (n in t)
          if (t.hasOwnProperty(n) && (s = t[n], s != null))
            switch (n) {
              case "value":
                u = s;
                break;
              case "defaultValue":
                c = s;
                break;
              case "multiple":
                l = s;
              default:
                xe(e, a, n, s, t, null);
            }
        a = u, t = c, e.multiple = !!l, a != null ? Dl(e, !!l, a, !1) : t != null && Dl(e, !!l, t, !0);
        return;
      case "textarea":
        de("invalid", e), u = n = l = null;
        for (c in t)
          if (t.hasOwnProperty(c) && (s = t[c], s != null))
            switch (c) {
              case "value":
                l = s;
                break;
              case "defaultValue":
                n = s;
                break;
              case "children":
                u = s;
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(d(91));
                break;
              default:
                xe(e, a, c, s, t, null);
            }
        Br(e, l, n, u);
        return;
      case "option":
        for (m in t)
          t.hasOwnProperty(m) && (l = t[m], l != null) && (m === "selected" ? e.selected = l && typeof l != "function" && typeof l != "symbol" : xe(e, a, m, l, t, null));
        return;
      case "dialog":
        de("beforetoggle", e), de("toggle", e), de("cancel", e), de("close", e);
        break;
      case "iframe":
      case "object":
        de("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < uu.length; l++)
          de(uu[l], e);
        break;
      case "image":
        de("error", e), de("load", e);
        break;
      case "details":
        de("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        de("error", e), de("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (A in t)
          if (t.hasOwnProperty(A) && (l = t[A], l != null))
            switch (A) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(d(137, a));
              default:
                xe(e, a, A, l, t, null);
            }
        return;
      default:
        if (To(a)) {
          for (O in t)
            t.hasOwnProperty(O) && (l = t[O], l !== void 0 && ys(
              e,
              a,
              O,
              l,
              t,
              void 0
            ));
          return;
        }
    }
    for (s in t)
      t.hasOwnProperty(s) && (l = t[s], l != null && xe(e, a, s, l, t, null));
  }
  var Dg = {};
  function _g(e, a, t, l) {
    switch (a) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null, u = null, c = null, s = null, m = null, A = null, O = null;
        for (y in t) {
          var x = t[y];
          if (t.hasOwnProperty(y) && x != null)
            switch (y) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                m = x;
              default:
                l.hasOwnProperty(y) || xe(e, a, y, null, l, x);
            }
        }
        for (var g in l) {
          var y = l[g];
          if (x = t[g], l.hasOwnProperty(g) && (y != null || x != null))
            switch (g) {
              case "type":
                y !== x && (Se = !0), u = y;
                break;
              case "name":
                y !== x && (Se = !0), n = y;
                break;
              case "checked":
                y !== x && (Se = !0), A = y;
                break;
              case "defaultChecked":
                y !== x && (Se = !0), O = y;
                break;
              case "value":
                y !== x && (Se = !0), c = y;
                break;
              case "defaultValue":
                y !== x && (Se = !0), s = y;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (y != null)
                  throw Error(d(137, a));
                break;
              default:
                y !== x && xe(
                  e,
                  a,
                  g,
                  y,
                  l,
                  x
                );
            }
        }
        yo(
          e,
          c,
          s,
          m,
          A,
          O,
          u,
          n
        );
        return;
      case "select":
        y = c = s = g = null;
        for (u in t)
          if (m = t[u], t.hasOwnProperty(u) && m != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                y = m;
              default:
                l.hasOwnProperty(u) || xe(
                  e,
                  a,
                  u,
                  null,
                  l,
                  m
                );
            }
        for (n in l)
          if (u = l[n], m = t[n], l.hasOwnProperty(n) && (u != null || m != null))
            switch (n) {
              case "value":
                u !== m && (Se = !0), g = u;
                break;
              case "defaultValue":
                u !== m && (Se = !0), s = u;
                break;
              case "multiple":
                u !== m && (Se = !0), c = u;
              default:
                u !== m && xe(
                  e,
                  a,
                  n,
                  u,
                  l,
                  m
                );
            }
        a = s, t = c, l = y, g != null ? Dl(e, !!t, g, !1) : !!l != !!t && (a != null ? Dl(e, !!t, a, !0) : Dl(e, !!t, t ? [] : "", !1));
        return;
      case "textarea":
        y = g = null;
        for (s in t)
          if (n = t[s], t.hasOwnProperty(s) && n != null && !l.hasOwnProperty(s))
            switch (s) {
              case "value":
                break;
              case "children":
                break;
              default:
                xe(e, a, s, null, l, n);
            }
        for (c in l)
          if (n = l[c], u = t[c], l.hasOwnProperty(c) && (n != null || u != null))
            switch (c) {
              case "value":
                n !== u && (Se = !0), g = n;
                break;
              case "defaultValue":
                n !== u && (Se = !0), y = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(d(91));
                break;
              default:
                n !== u && xe(e, a, c, n, l, u);
            }
        Gr(e, g, y);
        return;
      case "option":
        for (var L in t)
          g = t[L], t.hasOwnProperty(L) && g != null && !l.hasOwnProperty(L) && (L === "selected" ? e.selected = !1 : xe(
            e,
            a,
            L,
            null,
            l,
            g
          ));
        for (m in l)
          g = l[m], y = t[m], l.hasOwnProperty(m) && g !== y && (g != null || y != null) && (m === "selected" ? (g !== y && (Se = !0), e.selected = g && typeof g != "function" && typeof g != "symbol") : xe(
            e,
            a,
            m,
            g,
            l,
            y
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var X in t)
          g = t[X], t.hasOwnProperty(X) && g != null && !l.hasOwnProperty(X) && xe(e, a, X, null, l, g);
        for (A in l)
          if (g = l[A], y = t[A], l.hasOwnProperty(A) && g !== y && (g != null || y != null))
            switch (A) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(d(137, a));
                break;
              default:
                xe(
                  e,
                  a,
                  A,
                  g,
                  l,
                  y
                );
            }
        return;
      default:
        if (To(a)) {
          for (var oe in t)
            g = t[oe], t.hasOwnProperty(oe) && g !== void 0 && !l.hasOwnProperty(oe) && ys(
              e,
              a,
              oe,
              void 0,
              l,
              g
            );
          for (O in l)
            g = l[O], y = t[O], !l.hasOwnProperty(O) || g === y || g === void 0 && y === void 0 || ys(
              e,
              a,
              O,
              g,
              l,
              y
            );
          return;
        }
    }
    for (var E in t)
      g = t[E], t.hasOwnProperty(E) && g != null && !l.hasOwnProperty(E) && xe(e, a, E, null, l, g);
    for (x in l)
      g = l[x], y = t[x], !l.hasOwnProperty(x) || g === y || g == null && y == null || xe(e, a, x, g, l, y);
  }
  function Jm(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function zg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, a = 0, t = performance.getEntriesByType("resource"), l = 0; l < t.length; l++) {
        var n = t[l], u = n.transferSize, c = n.initiatorType, s = n.duration;
        if (u && s && Jm(c)) {
          for (c = 0, s = n.responseEnd, l += 1; l < t.length; l++) {
            var m = t[l], A = m.startTime;
            if (A > s) break;
            var O = m.transferSize, x = m.initiatorType;
            O && Jm(x) && (m = m.responseEnd, c += O * (m < s ? 1 : (s - A) / (m - A)));
          }
          if (--l, a += 8 * (u + c) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return a / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Os = null, Ts = null;
  function ou(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Im(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Pm(e, a) {
    if (e === 0)
      switch (a) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && a === "foreignObject" ? 0 : e;
  }
  function Fm(e, a, t, l) {
    return t = ou(
      t
    ).createElement(e), t[$e] = l, t[da] = a, la(t, e, a), Je(t), t;
  }
  function bs(e, a) {
    return e === "textarea" || e === "noscript" || typeof a.children == "string" || typeof a.children == "number" || typeof a.children == "bigint" || typeof a.dangerouslySetInnerHTML == "object" && a.dangerouslySetInnerHTML !== null && a.dangerouslySetInnerHTML.__html != null;
  }
  var Ns = null;
  function Ug() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Ns ? !1 : (Ns = e, !0) : (Ns = null, !1);
  }
  var xs = typeof setTimeout == "function" ? setTimeout : void 0, Lg = typeof clearTimeout == "function" ? clearTimeout : void 0, km = typeof Promise == "function" ? Promise : void 0, $m = typeof requestAnimationFrame == "function" ? requestAnimationFrame : xs, Hg = typeof queueMicrotask == "function" ? queueMicrotask : typeof km < "u" ? function(e) {
    return km.resolve(null).then(e).catch(Gg);
  } : xs;
  function Gg(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Jt(e) {
    return e === "head";
  }
  function Wm(e, a) {
    var t = a, l = 0;
    do {
      var n = t.nextSibling;
      if (e.removeChild(t), n && n.nodeType === 8)
        if (t = n.data, t === "/$" || t === "/&") {
          if (l === 0) {
            e.removeChild(n), gn(a);
            return;
          }
          l--;
        } else if (t === "$" || t === "$?" || t === "$~" || t === "$!" || t === "&")
          l++;
        else if (t === "html")
          Us(
            e.ownerDocument.documentElement
          );
        else if (t === "head") {
          t = e.ownerDocument.head, Us(t);
          for (var u = t.firstChild; u; ) {
            var c = u.nextSibling, s = u.nodeName;
            u[Nn] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && u.rel.toLowerCase() === "stylesheet" || t.removeChild(u), u = c;
          }
        } else
          t === "body" && Us(e.ownerDocument.body);
      t = n;
    } while (t);
    gn(a);
  }
  function ev(e, a) {
    var t = e;
    e = 0;
    do {
      var l = t.nextSibling;
      if (t.nodeType === 1 ? a ? (t._stashedDisplay = t.style.display, t.style.display = "none") : (t.style.display = t._stashedDisplay || "", t.getAttribute("style") === "" && t.removeAttribute("style")) : t.nodeType === 3 && (a ? (t._stashedText = t.nodeValue, t.nodeValue = "") : t.nodeValue = t._stashedText || ""), l && l.nodeType === 8)
        if (t = l.data, t === "/$") {
          if (e === 0) break;
          e--;
        } else
          t !== "$" && t !== "$?" && t !== "$~" && t !== "$!" || e++;
      t = l;
    } while (t);
  }
  function av(e, a, t) {
    if (a = CSS.escape(a) !== a ? "r-" + btoa(a).replace(/=/g, "") : a, e.style.viewTransitionName = a, t != null && (e.style.viewTransitionClass = t), t = getComputedStyle(e), t.display === "inline") {
      if (a = e.getClientRects(), a.length === 1) var l = 1;
      else
        for (var n = l = 0; n < a.length; n++) {
          var u = a[n];
          0 < u.width && 0 < u.height && l++;
        }
      l === 1 && (e = e.style, e.display = a.length === 1 ? "inline-block" : "block", e.marginTop = "-" + t.paddingTop, e.marginBottom = "-" + t.paddingBottom);
    }
  }
  function tv(e, a) {
    e = e.style, a = a.style;
    var t = a != null ? a.hasOwnProperty("viewTransitionName") ? a.viewTransitionName : a.hasOwnProperty("view-transition-name") ? a["view-transition-name"] : null : null;
    e.viewTransitionName = t == null || typeof t == "boolean" ? "" : ("" + t).trim(), t = a != null ? a.hasOwnProperty("viewTransitionClass") ? a.viewTransitionClass : a.hasOwnProperty("view-transition-class") ? a["view-transition-class"] : null : null, e.viewTransitionClass = t == null || typeof t == "boolean" ? "" : ("" + t).trim(), e.display === "inline-block" && (a == null ? e.display = e.margin = "" : (t = a.display, e.display = t == null || typeof t == "boolean" ? "" : t, t = a.margin, t != null ? e.margin = t : (t = a.hasOwnProperty("marginTop") ? a.marginTop : a["margin-top"], e.marginTop = t == null || typeof t == "boolean" ? "" : t, a = a.hasOwnProperty("marginBottom") ? a.marginBottom : a["margin-bottom"], e.marginBottom = a == null || typeof a == "boolean" ? "" : a)));
  }
  function Bg(e, a, t) {
    return t = t.ownerDocument.defaultView, {
      rect: e,
      abs: a.position === "absolute" || a.position === "fixed",
      clip: a.clipPath !== "none" || a.overflow !== "visible" || a.filter !== "none" || a.mask !== "none" || a.mask !== "none" || a.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= t.innerHeight && e.left <= t.innerWidth
    };
  }
  function Rs(e) {
    var a = e.getBoundingClientRect(), t = getComputedStyle(e);
    return Bg(a, t, e);
  }
  function Vg(e) {
    return e.documentElement.clientHeight;
  }
  function Yg(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Xg(e, a, t, l, n, u, c, s, m) {
    var A = a.nodeType === 9 ? a : a.ownerDocument;
    try {
      var O = A.startViewTransition({
        update: function() {
          var g = A.defaultView, y = g.navigation && g.navigation.transition, L = A.fonts.status;
          l();
          var X = [];
          if (L === "loaded" && (Vg(A), A.fonts.status === "loading" && X.push(A.fonts.ready)), L = X.length, e !== null)
            for (var oe = e.suspenseyImages, E = 0, v = 0; v < oe.length; v++) {
              var S = oe[v];
              if (!S.complete) {
                var N = S.getBoundingClientRect();
                if (0 < N.bottom && 0 < N.right && N.top < g.innerHeight && N.left < g.innerWidth) {
                  if (E += Tv(S), E > Qi) {
                    X.length = L;
                    break;
                  }
                  S = new Promise(
                    Yg.bind(S)
                  ), X.push(S);
                }
              }
            }
          if (0 < X.length)
            return g = Promise.race([
              Promise.all(X),
              new Promise(function(Y) {
                return setTimeout(Y, 500);
              })
            ]).then(n, n), (y ? Promise.allSettled([y.finished, g]) : g).then(u, u);
          if (n(), y)
            return y.finished.then(
              u,
              u
            );
          u();
        },
        types: t
      });
      A.__reactViewTransition = O;
      var x = [];
      return O.ready.then(
        function() {
          for (var g = A.documentElement.getAnimations({
            subtree: !0
          }), y = 0; y < g.length; y++) {
            var L = g[y], X = L.effect, oe = X.pseudoElement;
            if (oe != null && oe.startsWith("::view-transition")) {
              x.push(L), L = X.getKeyframes();
              for (var E = oe = void 0, v = !0, S = 0; S < L.length; S++) {
                var N = L[S], Y = N.width;
                if (oe === void 0) oe = Y;
                else if (oe !== Y) {
                  v = !1;
                  break;
                }
                if (Y = N.height, E === void 0) E = Y;
                else if (E !== Y) {
                  v = !1;
                  break;
                }
                delete N.width, delete N.height, N.transform === "none" && delete N.transform;
              }
              v && oe !== void 0 && E !== void 0 && (X.setKeyframes(L), v = getComputedStyle(
                X.target,
                X.pseudoElement
              ), v.width !== oe || v.height !== E) && (v = L[0], v.width = oe, v.height = E, v = L[L.length - 1], v.width = oe, v.height = E, X.setKeyframes(L));
            }
          }
          c();
        },
        function(g) {
          A.__reactViewTransition === O && (A.__reactViewTransition = null);
          try {
            typeof g == "object" && g !== null && g.name === "InvalidStateError" && (g.message === "View transition was skipped because document visibility state is hidden." || g.message === "Skipping view transition because document visibility state has become hidden." || g.message === "Skipping view transition because viewport size changed." || g.message === "Transition was aborted because of invalid state") && (g = null), g !== null && m(g);
          } finally {
            l(), n(), c();
          }
        }
      ), O.finished.finally(function() {
        for (var g = 0; g < x.length; g++)
          x[g].cancel();
        A.__reactViewTransition === O && (A.__reactViewTransition = null), s();
      }), O;
    } catch {
      return l(), n(), c(), null;
    }
  }
  function Ol(e, a) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + a + ")";
  }
  Ol.prototype.animate = function(e, a) {
    return a = typeof a == "number" ? { duration: a } : w({}, a), a.pseudoElement = this._selector, this._scope.animate(e, a);
  }, Ol.prototype.getAnimations = function() {
    for (var e = this._scope, a = this._selector, t = e.getAnimations({ subtree: !0 }), l = [], n = 0; n < t.length; n++) {
      var u = t[n].effect;
      u !== null && u.target === e && u.pseudoElement === a && l.push(t[n]);
    }
    return l;
  }, Ol.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function lv(e) {
    return {
      name: e,
      group: new Ol("group", e),
      imagePair: new Ol("image-pair", e),
      old: new Ol("old", e),
      new: new Ol("new", e)
    };
  }
  function ja(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  ja.prototype.addEventListener = function(e, a, t) {
    var l = null, n = null;
    if (!(t != null && typeof t != "boolean" && (l = t.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (uv(u, e, a, t) === -1) {
        var c = this, s = a;
        t != null && typeof t != "boolean" && t.once === !0 && (s = function(m) {
          c.removeEventListener(
            e,
            a,
            t
          ), typeof a == "function" ? a.call(this, m) : a.handleEvent(m);
        }), l !== null && (n = c.removeEventListener.bind(
          c,
          e,
          a,
          t
        ), l.addEventListener("abort", n, { once: !0 }), n = l.removeEventListener.bind(l, "abort", n)), l = rn(t), u.push({
          type: e,
          listener: a,
          optionsOrUseCapture: t,
          attachedListener: s,
          cleanup: n
        }), p(
          this._fragmentFiber.child,
          !1,
          qg,
          e,
          s,
          l
        );
      }
      this._eventListeners = u;
    }
  };
  function qg(e, a, t, l) {
    return ne(e).addEventListener(
      a,
      t,
      l
    ), !1;
  }
  ja.prototype.removeEventListener = function(e, a, t) {
    var l = this._eventListeners;
    if (l !== null && (a = uv(
      l,
      e,
      a,
      t
    ), a !== -1)) {
      var n = l[a];
      t = n.attachedListener;
      var u = n.cleanup;
      n = rn(n.optionsOrUseCapture), p(
        this._fragmentFiber.child,
        !1,
        wg,
        e,
        t,
        n
      ), l.splice(a, 1), u !== null && u();
    }
  };
  function wg(e, a, t, l) {
    return ne(e).removeEventListener(
      a,
      t,
      l
    ), !1;
  }
  function rn(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function nv(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function uv(e, a, t, l) {
    if (e.length === 0) return -1;
    l = nv(l);
    for (var n = 0; n < e.length; n++) {
      var u = e[n];
      if (u.type === a && u.listener === t && nv(u.optionsOrUseCapture) === l)
        return n;
    }
    return -1;
  }
  ja.prototype.dispatchEvent = function(e) {
    var a = j(
      this._fragmentFiber
    );
    if (a === null) return !0;
    a = ne(a);
    var t = this._eventListeners;
    if (t !== null && 0 < t.length || !e.bubbles) {
      var l = a.nodeType === 9 ? a.createComment("") : document.createTextNode("");
      if (t)
        for (var n = 0; n < t.length; n++) {
          var u = t[n];
          l.addEventListener(
            u.type,
            u.attachedListener,
            rn(u.optionsOrUseCapture)
          );
        }
      if (a.appendChild(l), e = l.dispatchEvent(e), t)
        for (n = 0; n < t.length; n++)
          u = t[n], l.removeEventListener(
            u.type,
            u.attachedListener,
            rn(u.optionsOrUseCapture)
          );
      return a.removeChild(l), e;
    }
    return a.dispatchEvent(e);
  }, ja.prototype.focus = function(e) {
    p(
      this._fragmentFiber.child,
      !0,
      iv,
      e,
      void 0,
      void 0
    );
  };
  function iv(e, a) {
    return e.tag === 6 ? !1 : (e = ne(e), aE(e, a));
  }
  ja.prototype.focusLast = function(e) {
    var a = [];
    p(
      this._fragmentFiber.child,
      !0,
      js,
      a,
      void 0,
      void 0
    );
    for (var t = a.length - 1; 0 <= t && !iv(a[t], e); t--) ;
  };
  function js(e, a) {
    return a.push(e), !1;
  }
  ja.prototype.blur = function() {
    var e = j(
      this._fragmentFiber
    );
    e !== null && (e = ne(e), e = ou(e).activeElement, e !== null && p(
      this._fragmentFiber.child,
      !1,
      Qg,
      e,
      void 0,
      void 0
    ));
  };
  function Qg(e, a) {
    return e.tag === 6 ? !1 : (e = ne(e), e === a || e.contains(a) ? (a.blur(), !0) : !1);
  }
  ja.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), p(
      this._fragmentFiber.child,
      !1,
      Zg,
      e,
      void 0,
      void 0
    );
  };
  function Zg(e, a) {
    return e.tag === 6 || (e = ne(e), a.observe(e)), !1;
  }
  ja.prototype.unobserveUsing = function(e) {
    var a = this._observers;
    if (a !== null && a.has(e)) {
      a.delete(e), p(
        this._fragmentFiber.child,
        !1,
        Kg,
        e,
        void 0,
        void 0
      );
      for (var t = a = 0; t < wa.length; t++) {
        var l = wa[t];
        l.fragmentInstance === this && l.observer === e ? e.unobserve(l.instance) : wa[a++] = l;
      }
      wa.length = a;
    }
  };
  function Kg(e, a) {
    return e.tag === 6 || (e = ne(e), a.unobserve(e)), !1;
  }
  var wa = [], Cs = !1;
  function Jg(e, a, t) {
    wa.push({
      fragmentInstance: e,
      observer: a,
      instance: t
    }), Cs || (Cs = !0, tE(function() {
      Cs = !1;
      var l = wa;
      wa = [];
      for (var n = 0; n < l.length; n++) {
        var u = l[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  ja.prototype.getClientRects = function() {
    var e = [];
    return p(
      this._fragmentFiber.child,
      !1,
      Ig,
      e,
      void 0,
      void 0
    ), e;
  };
  function Ig(e, a) {
    if (e.tag === 6) {
      e = e.stateNode;
      var t = e.ownerDocument.createRange();
      t.selectNodeContents(e), a.push.apply(a, t.getClientRects());
    } else
      e = ne(e), a.push.apply(a, e.getClientRects());
    return !1;
  }
  ja.prototype.getRootNode = function(e) {
    var a = j(
      this._fragmentFiber
    );
    return a === null ? this : ne(a).getRootNode(e);
  }, ja.prototype.compareDocumentPosition = function(e) {
    var a = j(
      this._fragmentFiber
    );
    if (a === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var t = [];
    p(
      this._fragmentFiber.child,
      !1,
      js,
      t,
      void 0,
      void 0
    );
    var l = ne(a);
    if (t.length === 0) {
      if (t = l, H(this._fragmentFiber)) {
        e: {
          for (a = this._fragmentFiber.return; a !== null; ) {
            if (a.tag === 4) {
              a = a.stateNode.containerInfo;
              break e;
            }
            if (a.tag === 3 || a.tag === 5 || a.tag === 27)
              break;
            a = a.return;
          }
          a = null;
        }
        a != null && (t = a);
      }
      a = this._fragmentFiber;
      var n = l = t.compareDocumentPosition(e);
      return t === e ? n = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (t = $(a)[1], t === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (e = ne(t).compareDocumentPosition(
        e
      ), n = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    a = ne(t[0]), n = ne(t[t.length - 1]);
    var u = H(this._fragmentFiber) ? a.parentElement : l;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = u.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = a.compareDocumentPosition(e), s = n.compareDocumentPosition(e), m = c & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return s = l && u && c & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, a = l && a === e || u && n === e || m || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && a === e || !u && n === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, a & Node.DOCUMENT_POSITION_DISCONNECTED || a & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Pg(
      a,
      this._fragmentFiber,
      t[0],
      t[t.length - 1],
      e
    ) ? a : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Pg(e, a, t, l, n) {
    var u = al(n);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (t = !!u)
        e: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === a || u.alternate === a)) {
              t = !0;
              break e;
            }
            u = u.return;
          }
          t = !1;
        }
      return t;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = n.ownerDocument, n === u || n === u.documentElement || n === u.body;
      e: {
        for (u = a, a = j(a); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== a && u.alternate !== a)) {
            u = !0;
            break e;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((a = !!u) && !(a = u === t) && (a = pe(
      t,
      u,
      ce
    ), a === null ? a = !1 : (p(
      a,
      !0,
      le,
      u,
      t
    ), u = he, he = null, a = u !== null)), a) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((a = !!u) && !(a = u === l) && (a = pe(
      l,
      u,
      ce
    ), a === null ? a = !1 : (p(
      a,
      !0,
      V,
      u,
      l
    ), u = he, K = he = null, a = u !== null)), a) : !1;
  }
  function ov(e, a) {
    var t = e.ownerDocument.createRange();
    t.selectNodeContents(e), e = t.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      a ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  ja.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(d(566));
    var a = [];
    p(
      this._fragmentFiber.child,
      !1,
      js,
      a,
      void 0,
      void 0
    );
    var t = e !== !1;
    if (a.length === 0) {
      var l = $(
        this._fragmentFiber
      );
      if (l = t ? l[1] || l[0] || j(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        e = ne(l), ov(e, t);
        return;
      }
      if (l = ne(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          t = "host" in l ? l.host : null, t !== null && t.scrollIntoView(e);
          return;
        }
        l.scrollIntoView(e);
      }
    }
    for (l = t ? a.length - 1 : 0; l !== (t ? -1 : a.length); ) {
      var n = a[l];
      n.tag === 6 ? (n = ne(n), ov(n, t)) : ne(n).scrollIntoView(e), l += t ? -1 : 1;
    }
  };
  function Fg(e, a) {
    return e = ne(e), cv(e, a), !1;
  }
  function cv(e, a) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(a);
  }
  function sv(e, a) {
    var t = a._eventListeners;
    if (t !== null)
      for (var l = 0; l < t.length; l++) {
        var n = t[l];
        e.addEventListener(
          n.type,
          n.attachedListener,
          rn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (t = a._observers, t !== null && t.forEach(function(u) {
      for (var c = 0, s = 0; s < wa.length; s++) {
        var m = wa[s];
        (m.fragmentInstance !== a || m.observer !== u || m.instance !== e) && (wa[c++] = m);
      }
      wa.length = c, u.observe(e);
    }), cv(e, a));
  }
  function kg(e, a) {
    var t = a._eventListeners;
    if (t !== null)
      for (var l = 0; l < t.length; l++) {
        var n = t[l];
        e.removeEventListener(
          n.type,
          n.attachedListener,
          rn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (t = a._observers, t !== null && t.forEach(function(u) {
      typeof u.rootMargin == "string" ? Jg(
        a,
        u,
        e
      ) : u.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(a));
  }
  function Ms(e) {
    var a = e.firstChild;
    for (a && a.nodeType === 10 && (a = a.nextSibling); a; ) {
      var t = a;
      switch (a = a.nextSibling, t.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Ms(t), _u(t);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (t.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(t);
    }
  }
  function $g(e, a, t, l) {
    for (; e.nodeType === 1; ) {
      var n = t;
      if (e.nodeName.toLowerCase() !== a.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[Nn])
          switch (a) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (u = e.getAttribute("rel"), u === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (u !== n.rel || e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || e.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (u = e.getAttribute("src"), (u !== (n.src == null ? null : n.src) || e.getAttribute("type") !== (n.type == null ? null : n.type) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (a === "input" && e.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === u)
          return e;
      } else return e;
      if (e = Ha(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Wg(e, a, t) {
    if (a === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Ha(e.nextSibling), e === null)) return null;
    return e;
  }
  function rv(e, a) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = Ha(e.nextSibling), e === null)) return null;
    return e;
  }
  function Ds(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function _s(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function eE(e, a) {
    var t = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = a;
    else if (e.data !== "$?" || t.readyState !== "loading")
      a();
    else {
      var l = function() {
        a(), t.removeEventListener("DOMContentLoaded", l);
      };
      t.addEventListener("DOMContentLoaded", l), e._reactRetry = l;
    }
  }
  function Ha(e) {
    for (; e != null; e = e.nextSibling) {
      var a = e.nodeType;
      if (a === 1 || a === 3) break;
      if (a === 8) {
        if (a = e.data, a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&" || a === "F!" || a === "F")
          break;
        if (a === "/$" || a === "/&") return null;
      }
    }
    return e;
  }
  var zs = null;
  function fv(e) {
    e = e.nextSibling;
    for (var a = 0; e; ) {
      if (e.nodeType === 8) {
        var t = e.data;
        if (t === "/$" || t === "/&") {
          if (a === 0)
            return Ha(e.nextSibling);
          a--;
        } else
          t !== "$" && t !== "$!" && t !== "$?" && t !== "$~" && t !== "&" || a++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function dv(e) {
    e = e.previousSibling;
    for (var a = 0; e; ) {
      if (e.nodeType === 8) {
        var t = e.data;
        if (t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&") {
          if (a === 0) return e;
          a--;
        } else t !== "/$" && t !== "/&" || a++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function aE(e, a) {
    function t() {
      l = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var l = !1;
    try {
      e.ownerDocument.addEventListener("focus", t, !0), (e.focus || HTMLElement.prototype.focus).call(e, a);
    } finally {
      e.ownerDocument.removeEventListener("focus", t, !0);
    }
    return l;
  }
  function tE(e) {
    $m(function() {
      $m(function(a) {
        return e(a);
      });
    });
  }
  function mv(e, a, t) {
    switch (a = ou(t), e) {
      case "html":
        if (e = a.documentElement, !e) throw Error(d(452));
        return e;
      case "head":
        if (e = a.head, !e) throw Error(d(453));
        return e;
      case "body":
        if (e = a.body, !e) throw Error(d(454));
        return e;
      default:
        throw Error(d(451));
    }
  }
  function vv(e, a, t) {
    for (var l in t) {
      var n = t[l];
      t.hasOwnProperty(l) && n != null && xe(e, a, l, null, Dg, n);
    }
    t.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Ia && (e.onclick = null), _u(e);
  }
  function Us(e) {
    for (var a = e.attributes; a.length; )
      e.removeAttributeNode(a[0]);
    _u(e);
  }
  var Ga = /* @__PURE__ */ new Map(), hv = /* @__PURE__ */ new Set();
  function cu(e) {
    if (typeof e.getRootNode == "function") {
      var a = e.getRootNode();
      if (a.nodeType === 9 || a.nodeType === 11) return a;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Ot = ee.d;
  ee.d = {
    f: lE,
    r: nE,
    D: uE,
    C: iE,
    L: oE,
    m: cE,
    X: rE,
    S: sE,
    M: fE
  };
  function lE() {
    var e = Ot.f(), a = Li();
    return e || a;
  }
  function nE(e) {
    var a = jl(e);
    a !== null && a.tag === 5 && a.type === "form" ? Ed(a) : Ot.r(e);
  }
  var fn = typeof document > "u" ? null : document;
  function gv(e, a, t) {
    var l = fn;
    if (l && typeof a == "string" && a) {
      var n = Ca(a);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof t == "string" && (n += '[crossorigin="' + t + '"]'), hv.has(n) || (hv.add(n), e = { rel: e, crossOrigin: t, href: a }, l.querySelector(n) === null && (a = l.createElement("link"), la(a, "link", e), Je(a), l.head.appendChild(a)));
    }
  }
  function uE(e) {
    Ot.D(e), gv("dns-prefetch", e, null);
  }
  function iE(e, a) {
    Ot.C(e, a), gv("preconnect", e, a);
  }
  function oE(e, a, t) {
    Ot.L(e, a, t);
    var l = fn;
    if (l && e && a) {
      var n = 'link[rel="preload"][as="' + Ca(a) + '"]';
      a === "image" && t && t.imageSrcSet ? (n += '[imagesrcset="' + Ca(
        t.imageSrcSet
      ) + '"]', typeof t.imageSizes == "string" && (n += '[imagesizes="' + Ca(
        t.imageSizes
      ) + '"]')) : n += '[href="' + Ca(e) + '"]';
      var u = n;
      switch (a) {
        case "style":
          u = dn(e);
          break;
        case "script":
          u = mn(e);
      }
      if (!(Ga.has(u) || (e = w(
        {
          rel: "preload",
          href: a === "image" && t && t.imageSrcSet ? void 0 : e,
          as: a
        },
        t
      ), Ga.set(u, e), l.querySelector(n) !== null || a === "style" && l.querySelector(su(u)) || a === "script" && l.querySelector(ru(u))))) {
        var c = l.createElement("link");
        la(c, "link", e), a === "style" && (c[Du] = !0, c.onload = c.onerror = function() {
          jr(c);
        }), Je(c), l.head.appendChild(c);
      }
    }
  }
  function cE(e, a) {
    Ot.m(e, a);
    var t = fn;
    if (t && e) {
      var l = a && typeof a.as == "string" ? a.as : "script", n = 'link[rel="modulepreload"][as="' + Ca(l) + '"][href="' + Ca(e) + '"]', u = n;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = mn(e);
      }
      if (!Ga.has(u) && (e = w({ rel: "modulepreload", href: e }, a), Ga.set(u, e), t.querySelector(n) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (t.querySelector(ru(u)))
              return;
        }
        l = t.createElement("link"), la(l, "link", e), Je(l), t.head.appendChild(l);
      }
    }
  }
  function sE(e, a, t) {
    Ot.S(e, a, t);
    var l = fn;
    if (l && e) {
      var n = Cl(l).hoistableStyles, u = dn(e);
      a = a || "default";
      var c = n.get(u);
      if (!c) {
        var s = { loading: 0, preload: null };
        if (c = l.querySelector(
          su(u)
        ))
          s.loading = 5;
        else {
          e = w(
            { rel: "stylesheet", href: e, "data-precedence": a },
            t
          ), (t = Ga.get(u)) && Ls(e, t);
          var m = c = l.createElement("link");
          Je(m), la(m, "link", e), m._p = new Promise(function(A, O) {
            m.onload = A, m.onerror = O;
          }), m.addEventListener("load", function() {
            s.loading |= 1;
          }), m.addEventListener("error", function() {
            s.loading |= 2;
          }), s.loading |= 4, qi(c, a, l);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: s
        }, n.set(u, c);
      }
    }
  }
  function rE(e, a) {
    Ot.X(e, a);
    var t = fn;
    if (t && e) {
      var l = Cl(t).hoistableScripts, n = mn(e), u = l.get(n);
      u || (u = t.querySelector(ru(n)), u || (e = w({ src: e, async: !0 }, a), (a = Ga.get(n)) && Hs(e, a), u = t.createElement("script"), Je(u), la(u, "link", e), t.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(n, u));
    }
  }
  function fE(e, a) {
    Ot.M(e, a);
    var t = fn;
    if (t && e) {
      var l = Cl(t).hoistableScripts, n = mn(e), u = l.get(n);
      u || (u = t.querySelector(ru(n)), u || (e = w({ src: e, async: !0, type: "module" }, a), (a = Ga.get(n)) && Hs(e, a), u = t.createElement("script"), Je(u), la(u, "link", e), t.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(n, u));
    }
  }
  function Ev(e, a, t, l) {
    var n = (n = bt.current) ? cu(n) : null;
    if (!n) throw Error(d(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof t.precedence == "string" && typeof t.href == "string" ? (t = dn(t.href), a = Cl(
          n
        ).hoistableStyles, l = a.get(t), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (t.rel === "stylesheet" && typeof t.href == "string" && typeof t.precedence == "string") {
          e = dn(t.href);
          var u = Cl(
            n
          ).hoistableStyles, c = u.get(e);
          if (c || (n = n.ownerDocument || n, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, c), (u = n.querySelector(
            su(e)
          )) ? u._p || (c.instance = u, c.state.loading = 5) : (u = Ga.get(e), u || (u = {
            rel: "preload",
            as: "style",
            href: t.href,
            crossOrigin: t.crossOrigin,
            integrity: t.integrity,
            media: t.media,
            hrefLang: t.hrefLang,
            referrerPolicy: t.referrerPolicy
          }, Ga.set(e, u)), dE(
            n,
            e,
            u,
            c.state
          ))), a && l === null)
            throw Error(d(528, ""));
          return c;
        }
        if (a && l !== null)
          throw Error(d(529, ""));
        return null;
      case "script":
        return a = t.async, t = t.src, typeof t == "string" && a && typeof a != "function" && typeof a != "symbol" ? (t = mn(t), a = Cl(
          n
        ).hoistableScripts, l = a.get(t), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(d(444, e));
    }
  }
  function dn(e) {
    return 'href="' + Ca(e) + '"';
  }
  function su(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Av(e) {
    return w({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function dE(e, a, t, l) {
    if (a = e.querySelector(
      'link[rel="preload"][as="style"][' + a + "]"
    )) {
      if (a[Du] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      a = e.createElement("link"), a[Du] = !0, a.onload = a.onerror = jr.bind(null, a), la(a, "link", t), Je(a), e.head.appendChild(a);
    l.preload = a, a.addEventListener("load", function() {
      return l.loading |= 1;
    }), a.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function mn(e) {
    return '[src="' + Ca(e) + '"]';
  }
  function ru(e) {
    return "script[async]" + e;
  }
  function Sv(e, a, t) {
    if (a.count++, a.instance === null)
      switch (a.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + Ca(t.href) + '"]'
          );
          if (l)
            return a.instance = l, Je(l), l;
          var n = w({}, t, {
            "data-href": t.href,
            "data-precedence": t.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), Je(l), la(l, "style", n), qi(l, t.precedence, e), a.instance = l;
        case "stylesheet":
          n = dn(t.href);
          var u = e.querySelector(
            su(n)
          );
          if (u)
            return a.state.loading |= 4, a.instance = u, Je(u), u;
          l = Av(t), (n = Ga.get(n)) && Ls(l, n), u = (e.ownerDocument || e).createElement("link"), Je(u);
          var c = u;
          return c._p = new Promise(function(s, m) {
            c.onload = s, c.onerror = m;
          }), la(u, "link", l), a.state.loading |= 4, qi(u, t.precedence, e), a.instance = u;
        case "script":
          return u = mn(t.src), (n = e.querySelector(
            ru(u)
          )) ? (a.instance = n, Je(n), n) : (l = t, (n = Ga.get(u)) && (l = w({}, t), Hs(l, n)), e = e.ownerDocument || e, n = e.createElement("script"), Je(n), la(n, "link", l), e.head.appendChild(n), a.instance = n);
        case "void":
          return null;
        default:
          throw Error(d(443, a.type));
      }
    else
      a.type === "stylesheet" && (a.state.loading & 4) === 0 && (l = a.instance, a.state.loading |= 4, qi(l, t.precedence, e));
    return a.instance;
  }
  function qi(e, a, t) {
    for (var l = t.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = l.length ? l[l.length - 1] : null, u = n, c = 0; c < l.length; c++) {
      var s = l[c];
      if (s.dataset.precedence === a) u = s;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (a = t.nodeType === 9 ? t.head : t, a.insertBefore(e, a.firstChild));
  }
  function Ls(e, a) {
    e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.title == null && (e.title = a.title);
  }
  function Hs(e, a) {
    e.crossOrigin == null && (e.crossOrigin = a.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy), e.integrity == null && (e.integrity = a.integrity);
  }
  var wi = null;
  function pv(e, a, t) {
    if (wi === null) {
      var l = /* @__PURE__ */ new Map(), n = wi = /* @__PURE__ */ new Map();
      n.set(t, l);
    } else
      n = wi, l = n.get(t), l || (l = /* @__PURE__ */ new Map(), n.set(t, l));
    if (l.has(e)) return l;
    for (l.set(e, null), t = t.getElementsByTagName(e), n = 0; n < t.length; n++) {
      var u = t[n];
      if (!(u[Nn] || u[$e] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = u.getAttribute(a) || "";
        c = e + c;
        var s = l.get(c);
        s ? s.push(u) : l.set(c, [u]);
      }
    }
    return l;
  }
  function Gs(e, a, t) {
    e = e.ownerDocument || e, e.head.insertBefore(
      t,
      a === "title" ? e.querySelector("head > title") : null
    );
  }
  function mE(e, a, t) {
    if (t === 1 || a.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof a.precedence != "string" || typeof a.href != "string" || a.href === "")
          break;
        return !0;
      case "link":
        if (typeof a.rel != "string" || typeof a.href != "string" || a.href === "" || a.onLoad || a.onError)
          break;
        return a.rel === "stylesheet" ? (e = a.disabled, typeof a.precedence == "string" && e == null) : !0;
      case "script":
        if (a.async && typeof a.async != "function" && typeof a.async != "symbol" && !a.onLoad && !a.onError && a.src && typeof a.src == "string")
          return !0;
    }
    return !1;
  }
  function yv(e, a) {
    return e === "img" && a.src != null && a.src !== "" && a.onLoad == null && a.loading !== "lazy";
  }
  function Ov(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Tv(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function bv(e, a) {
    typeof a.decode == "function" && (e.imgCount++, a.complete || (e.imgBytes += Tv(a), e.suspenseyImages.push(a)), e = gE.bind(e), a.decode().then(e, e));
  }
  function vE(e, a, t, l) {
    if (t.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (t.state.loading & 4) === 0) {
      if (t.instance === null) {
        var n = dn(l.href), u = a.querySelector(
          su(n)
        );
        if (u) {
          a = u._p, a !== null && typeof a == "object" && typeof a.then == "function" && (e.count++, e = fu.bind(e), a.then(e, e)), t.state.loading |= 4, t.instance = u, Je(u);
          return;
        }
        u = a.ownerDocument || a, l = Av(l), (n = Ga.get(n)) && Ls(l, n), u = u.createElement("link"), Je(u);
        var c = u;
        c._p = new Promise(function(s, m) {
          c.onload = s, c.onerror = m;
        }), la(u, "link", l), t.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(t, a), (a = t.state.preload) && (t.state.loading & 3) === 0 && (e.count++, t = fu.bind(e), a.addEventListener("load", t), a.addEventListener("error", t));
    }
  }
  var Qi = 0;
  function hE(e, a) {
    return e.stylesheets && e.count === 0 && Ki(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(t) {
      var l = setTimeout(function() {
        if (e.stylesheets && Ki(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + a);
      0 < e.imgBytes && Qi === 0 && (Qi = 62500 * zg());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Ki(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > Qi ? 50 : 800) + a
      );
      return e.unsuspend = t, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(n);
      };
    } : null;
  }
  function Nv(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Ki(e, e.stylesheets);
      else if (e.unsuspend) {
        var a = e.unsuspend;
        e.unsuspend = null, a();
      }
    }
  }
  function fu() {
    this.count--, Nv(this);
  }
  function gE() {
    this.imgCount--, Nv(this);
  }
  var Zi = null;
  function Ki(e, a) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Zi = /* @__PURE__ */ new Map(), a.forEach(EE, e), Zi = null, fu.call(e));
  }
  function EE(e, a) {
    if (!(a.state.loading & 4)) {
      var t = Zi.get(e);
      if (t) var l = t.get(null);
      else {
        t = /* @__PURE__ */ new Map(), Zi.set(e, t);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var c = n[u];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (t.set(c.dataset.precedence, c), l = c);
        }
        l && t.set(null, l);
      }
      n = a.instance, c = n.getAttribute("data-precedence"), u = t.get(c) || l, u === l && t.set(null, n), t.set(c, n), this.count++, l = fu.bind(this), n.addEventListener("load", l), n.addEventListener("error", l), u ? u.parentNode.insertBefore(n, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), a.state.loading |= 4;
    }
  }
  var vn = {
    $$typeof: Q,
    Provider: null,
    Consumer: null,
    _currentValue: ot,
    _currentValue2: ot,
    _threadCount: 0
  };
  function AE(e, a, t, l, n, u, c, s, m) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Eo(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Eo(0), this.hiddenUpdates = Eo(null), this.identifierPrefix = l, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = m, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function xv(e, a, t, l, n, u, c, s, m, A, O, x) {
    return e = new AE(
      e,
      a,
      t,
      c,
      m,
      A,
      O,
      x,
      s
    ), a = 1, u === !0 && (a |= 24), u = ma(3, null, null, a), e.current = u, u.stateNode = e, a = $o(), a.refCount++, e.pooledCache = a, a.refCount++, u.memoizedState = {
      element: l,
      isDehydrated: t,
      cache: a
    }, tc(u), e;
  }
  function Rv(e) {
    return e ? (e = Vl, e) : Vl;
  }
  function jv(e, a, t, l, n, u) {
    n = Rv(n), l.context === null ? l.context = n : l.pendingContext = n, l = Lt(a), l.payload = { element: t }, u = u === void 0 ? null : u, u !== null && (l.callback = u), t = Ht(e, l, a), t !== null && (Ea(t, e, a), qn(t, e, a));
  }
  function Cv(e, a) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var t = e.retryLane;
      e.retryLane = t !== 0 && t < a ? t : a;
    }
  }
  function Bs(e, a) {
    Cv(e, a), (e = e.alternate) && Cv(e, a);
  }
  function Mv(e) {
    if (e.tag === 13 || e.tag === 31) {
      var a = ul(e, 67108864);
      a !== null && Ea(a, e, 67108864), Bs(e, 67108864);
    }
  }
  function Dv(e) {
    if (e.tag === 13 || e.tag === 31) {
      var a = Ra();
      a = Ao(a);
      var t = ul(e, a);
      t !== null && Ea(t, e, a), Bs(e, a);
    }
  }
  var hn = !0;
  function SE(e, a, t, l) {
    var n = Z.T;
    Z.T = null;
    var u = ee.p;
    try {
      ee.p = 2, Vs(e, a, t, l);
    } finally {
      ee.p = u, Z.T = n;
    }
  }
  function pE(e, a, t, l) {
    var n = Z.T;
    Z.T = null;
    var u = ee.p;
    try {
      ee.p = 8, Vs(e, a, t, l);
    } finally {
      ee.p = u, Z.T = n;
    }
  }
  function Vs(e, a, t, l) {
    if (hn) {
      var n = Ys(l);
      if (n === null)
        ps(
          e,
          a,
          l,
          Ji,
          t
        ), zv(e, l);
      else if (OE(
        n,
        e,
        a,
        t,
        l
      ))
        l.stopPropagation();
      else if (zv(e, l), a & 4 && -1 < yE.indexOf(e)) {
        for (; n !== null; ) {
          var u = jl(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var c = el(u.pendingLanes);
                  if (c !== 0) {
                    var s = u;
                    for (s.pendingLanes |= 2, s.entangledLanes |= 2; c; ) {
                      var m = 1 << 31 - pa(c);
                      s.entanglements[1] |= m, c &= ~m;
                    }
                    nt(u), (Oe & 6) === 0 && (_i = Aa() + 500, nu(0));
                  }
                }
                break;
              case 31:
              case 13:
                s = ul(u, 2), s !== null && Ea(s, u, 2), Li(), Bs(u, 2);
            }
          if (u = Ys(l), u === null && ps(
            e,
            a,
            l,
            Ji,
            t
          ), u === n) break;
          n = u;
        }
        n !== null && l.stopPropagation();
      } else
        ps(
          e,
          a,
          l,
          null,
          t
        );
    }
  }
  function Ys(e) {
    return e = No(e), Xs(e);
  }
  var Ji = null;
  function Xs(e) {
    if (Ji = null, e = al(e), e !== null) {
      var a = b(e);
      if (a === null) e = null;
      else {
        var t = a.tag;
        if (t === 13) {
          if (e = M(a), e !== null) return e;
          e = null;
        } else if (t === 31) {
          if (e = G(a), e !== null) return e;
          e = null;
        } else if (t === 3) {
          if (a.stateNode.current.memoizedState.isDehydrated)
            return a.tag === 3 ? a.stateNode.containerInfo : null;
          e = null;
        } else a !== e && (e = null);
      }
    }
    return Ji = e, null;
  }
  function _v(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (zh()) {
          case gr:
            return 2;
          case Er:
            return 8;
          case xu:
          case Uh:
            return 32;
          case Ar:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var qs = !1, It = null, Pt = null, Ft = null, du = /* @__PURE__ */ new Map(), mu = /* @__PURE__ */ new Map(), kt = [], yE = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function zv(e, a) {
    switch (e) {
      case "focusin":
      case "focusout":
        It = null;
        break;
      case "dragenter":
      case "dragleave":
        Pt = null;
        break;
      case "mouseover":
      case "mouseout":
        Ft = null;
        break;
      case "pointerover":
      case "pointerout":
        du.delete(a.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        mu.delete(a.pointerId);
    }
  }
  function vu(e, a, t, l, n, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: a,
      domEventName: t,
      eventSystemFlags: l,
      nativeEvent: u,
      targetContainers: [n]
    }, a !== null && (a = jl(a), a !== null && Mv(a)), e) : (e.eventSystemFlags |= l, a = e.targetContainers, n !== null && a.indexOf(n) === -1 && a.push(n), e);
  }
  function OE(e, a, t, l, n) {
    switch (a) {
      case "focusin":
        return It = vu(
          It,
          e,
          a,
          t,
          l,
          n
        ), !0;
      case "dragenter":
        return Pt = vu(
          Pt,
          e,
          a,
          t,
          l,
          n
        ), !0;
      case "mouseover":
        return Ft = vu(
          Ft,
          e,
          a,
          t,
          l,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return du.set(
          u,
          vu(
            du.get(u) || null,
            e,
            a,
            t,
            l,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, mu.set(
          u,
          vu(
            mu.get(u) || null,
            e,
            a,
            t,
            l,
            n
          )
        ), !0;
    }
    return !1;
  }
  function Uv(e) {
    var a = al(e.target);
    if (a !== null) {
      var t = b(a);
      if (t !== null) {
        if (a = t.tag, a === 13) {
          if (a = M(t), a !== null) {
            e.blockedOn = a, Nr(e.priority, function() {
              Dv(t);
            });
            return;
          }
        } else if (a === 31) {
          if (a = G(t), a !== null) {
            e.blockedOn = a, Nr(e.priority, function() {
              Dv(t);
            });
            return;
          }
        } else if (a === 3 && t.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = t.tag === 3 ? t.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Ii(e) {
    if (e.blockedOn !== null) return !1;
    for (var a = e.targetContainers; 0 < a.length; ) {
      var t = Ys(e.nativeEvent);
      if (t === null) {
        t = e.nativeEvent;
        var l = new t.constructor(
          t.type,
          t
        );
        bo = l, t.target.dispatchEvent(l), bo = null;
      } else
        return a = jl(t), a !== null && Mv(a), e.blockedOn = t, !1;
      a.shift();
    }
    return !0;
  }
  function Lv(e, a, t) {
    Ii(e) && t.delete(a);
  }
  function TE() {
    qs = !1, It !== null && Ii(It) && (It = null), Pt !== null && Ii(Pt) && (Pt = null), Ft !== null && Ii(Ft) && (Ft = null), du.forEach(Lv), mu.forEach(Lv);
  }
  function Pi(e, a) {
    e.blockedOn === a && (e.blockedOn = null, qs || (qs = !0, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      TE
    )));
  }
  var Fi = null;
  function Hv(e) {
    Fi !== e && (Fi = e, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      function() {
        Fi === e && (Fi = null);
        for (var a = 0; a < e.length; a += 3) {
          var t = e[a], l = e[a + 1], n = e[a + 2];
          if (typeof l != "function") {
            if (Xs(l || t) === null)
              continue;
            break;
          }
          var u = jl(t);
          u !== null && (e.splice(a, 3), a -= 3, Tc(
            u,
            {
              pending: !0,
              data: n,
              method: t.method,
              action: l
            },
            l,
            n
          ));
        }
      }
    ));
  }
  function gn(e) {
    function a(m) {
      return Pi(m, e);
    }
    It !== null && Pi(It, e), Pt !== null && Pi(Pt, e), Ft !== null && Pi(Ft, e), du.forEach(a), mu.forEach(a);
    for (var t = 0; t < kt.length; t++) {
      var l = kt[t];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < kt.length && (t = kt[0], t.blockedOn === null); )
      Uv(t), t.blockedOn === null && kt.shift();
    if (t = (e.ownerDocument || e).$$reactFormReplay, t != null)
      for (l = 0; l < t.length; l += 3) {
        var n = t[l], u = t[l + 1], c = n[da] || null;
        if (typeof u == "function")
          c || Hv(t);
        else if (c) {
          var s = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, c = u[da] || null)
              s = c.formAction;
            else if (Xs(n) !== null) continue;
          } else s = c.action;
          typeof s == "function" ? t[l + 1] = s : (t.splice(l, 3), l -= 3), Hv(t);
        }
      }
  }
  function Gv() {
    function e(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(c) {
            return n = c;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function a() {
      n !== null && (n(), n = null), l || setTimeout(t, 20);
    }
    function t() {
      if (!l && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var l = !1, n = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", a), navigation.addEventListener("navigateerror", a), setTimeout(t, 100), function() {
        l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", a), navigation.removeEventListener("navigateerror", a), n !== null && (n(), n = null);
      };
    }
  }
  function ws(e) {
    this._internalRoot = e;
  }
  ki.prototype.render = ws.prototype.render = function(e) {
    var a = this._internalRoot;
    if (a === null) throw Error(d(409));
    var t = a.current, l = Ra();
    jv(t, l, e, a, null, null);
  }, ki.prototype.unmount = ws.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var a = e.containerInfo;
      jv(e.current, 2, null, e, null, null), Li(), a[Rl] = null;
    }
  };
  function ki(e) {
    this._internalRoot = e;
  }
  ki.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var a = br();
      e = { blockedOn: null, target: e, priority: a };
      for (var t = 0; t < kt.length && a !== 0 && a < kt[t].priority; t++) ;
      kt.splice(t, 0, e), t === 0 && Uv(e);
    }
  };
  var Bv = r.version;
  if (Bv !== "19.3.0")
    throw Error(
      d(
        527,
        Bv,
        "19.3.0"
      )
    );
  ee.findDOMNode = function(e) {
    var a = e._reactInternals;
    if (a === void 0)
      throw typeof e.render == "function" ? Error(d(188)) : (e = Object.keys(e).join(","), Error(d(268, e)));
    return e = R(a), e = e !== null ? z(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var bE = {
    bundleType: 0,
    version: "19.3.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Z,
    reconcilerVersion: "19.3.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var $i = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!$i.isDisabled && $i.supportsFiber)
      try {
        On = $i.inject(
          bE
        ), Sa = $i;
      } catch {
      }
  }
  return gu.createRoot = function(e, a) {
    if (!T(e)) throw Error(d(299));
    var t = !1, l = "", n = Rd, u = jd, c = Cd;
    return a != null && (a.unstable_strictMode === !0 && (t = !0), a.identifierPrefix !== void 0 && (l = a.identifierPrefix), a.onUncaughtError !== void 0 && (n = a.onUncaughtError), a.onCaughtError !== void 0 && (u = a.onCaughtError), a.onRecoverableError !== void 0 && (c = a.onRecoverableError)), a = xv(
      e,
      1,
      !1,
      null,
      null,
      t,
      l,
      null,
      n,
      u,
      c,
      Gv
    ), e[Rl] = a.current, Ss(e), new ws(a);
  }, gu.hydrateRoot = function(e, a, t) {
    if (!T(e)) throw Error(d(299));
    var l = !1, n = "", u = Rd, c = jd, s = Cd, m = null;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (n = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (c = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError), t.formState !== void 0 && (m = t.formState)), a = xv(
      e,
      1,
      !0,
      a,
      t ?? null,
      l,
      n,
      m,
      u,
      c,
      s,
      Gv
    ), a.context = Rv(null), t = a.current, l = Ra(), l = Ao(l), n = Lt(l), n.callback = null, Ht(t, n, l), t = l, a.current.lanes = t, bn(a, t), nt(a), e[Rl] = a.current, Ss(e), new ki(a);
  }, gu.version = "19.3.0", gu;
}
var Iv;
function UE() {
  if (Iv) return Zs.exports;
  Iv = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (r) {
        console.error(r);
      }
  }
  return o(), Zs.exports = zE(), Zs.exports;
}
var LE = UE(), _ = sr();
const tr = {
  estado: "PARADA",
  modo: "AUTOMATICO",
  direcao: "PARADO",
  emergenciaTravada: !1,
  segurancaRestabelecida: !0,
  pressao: 6.2,
  posicao: 50,
  produzidas: 0,
  progressoCiclo: 0,
  parametros: { velocidade: 65, quantidade: 20 },
  avisoSonoroSilenciado: !1,
  falhaReconhecida: !1,
  mensagem: "Sistema pronto. Pressione INICIAR para operar."
}, lo = (o) => o.segurancaRestabelecida && o.pressao >= 4.5, ut = (o) => o.emergenciaTravada || !lo(o) || o.estado === "EMERGENCIA" || o.estado === "FALHA_SEGURANCA";
function HE(o, r) {
  const f = { direcao: "PARADO", progressoCiclo: 0 };
  switch (r.tipo) {
    case "EMERGENCIA":
      return { ...o, ...f, estado: "EMERGENCIA", emergenciaTravada: !0, avisoSonoroSilenciado: !1, falhaReconhecida: !1, mensagem: "Emergência acionada. Destrave o botão e pressione REARMAR." };
    case "DESTRAVAR_EMERGENCIA":
      return { ...o, emergenciaTravada: !1, mensagem: "Botão destravado. Pressione REARMAR para liberar o sistema." };
    case "REARMAR":
      return o.emergenciaTravada ? { ...o, mensagem: "Rearme bloqueado: destrave o botão de emergência primeiro." } : lo(o) ? { ...o, ...f, estado: "PARADA", avisoSonoroSilenciado: !1, falhaReconhecida: !1, mensagem: "Sistema rearmado. Aguardando uma nova partida." } : { ...o, mensagem: "Rearme bloqueado: restabeleça a segurança e a pressão (mínimo 4,5 bar)." };
    case "PARAR":
      return { ...o, ...f, estado: ut(o) ? o.estado : "PARADA", mensagem: ut(o) ? "Movimentos parados. O bloqueio permanece ativo." : "Parada solicitada. Todos os movimentos interrompidos." };
    case "INICIAR":
      return ut(o) ? { ...o, mensagem: "Partida bloqueada. Verifique a segurança e rearme o sistema." } : o.modo === "MANUAL" ? { ...o, mensagem: "Modo manual: mantenha uma seta pressionada para movimentar." } : { ...o, estado: "OPERANDO", direcao: "DIREITA", produzidas: o.produzidas >= o.parametros.quantidade ? 0 : o.produzidas, mensagem: "Ciclo automático iniciado. Máquina em operação." };
    case "ALTERAR_MODO":
      return o.estado !== "PARADA" ? { ...o, mensagem: "Pare e libere a máquina antes de alterar o modo." } : { ...o, ...f, modo: r.modo, mensagem: r.modo === "MANUAL" ? "Modo manual selecionado. Mantenha as setas pressionadas." : "Modo automático selecionado. Pressione INICIAR." };
    case "MOVER":
      return o.modo !== "MANUAL" || ut(o) ? o : { ...o, estado: "OPERANDO", direcao: r.direcao, mensagem: `Movimentação manual para a ${r.direcao === "ESQUERDA" ? "esquerda" : "direita"}. Solte para parar.` };
    case "PARAR_MOVIMENTO":
      return o.modo !== "MANUAL" || o.estado !== "OPERANDO" ? o : { ...o, ...f, estado: "PARADA", mensagem: "Movimento manual interrompido. Máquina parada." };
    case "ALTERAR_SEGURANCA": {
      const d = { ...o, segurancaRestabelecida: r.restabelecida };
      return r.restabelecida ? { ...d, mensagem: "Circuito de segurança restabelecido. Pressione REARMAR." } : { ...d, ...f, estado: o.estado === "EMERGENCIA" ? "EMERGENCIA" : "FALHA_SEGURANCA", falhaReconhecida: !1, avisoSonoroSilenciado: !1, mensagem: "Falha de segurança simulada. Movimentos bloqueados." };
    }
    case "ALTERAR_PRESSAO": {
      const d = { ...o, pressao: Math.max(0, Math.min(8, r.pressao)) };
      return d.pressao < 4.5 ? { ...d, ...f, estado: o.estado === "EMERGENCIA" ? "EMERGENCIA" : "FALHA_SEGURANCA", falhaReconhecida: !1, avisoSonoroSilenciado: !1, mensagem: "Pressão insuficiente. Restabeleça pelo menos 4,5 bar e rearme." } : { ...d, mensagem: ut(o) ? "Pressão restabelecida. Verifique a segurança e pressione REARMAR." : "Pressão pneumática atualizada na simulação." };
    }
    case "APLICAR_PARAMETROS":
      return o.estado !== "PARADA" ? { ...o, mensagem: "Pare e libere a máquina antes de aplicar parâmetros." } : !Number.isInteger(r.parametros.quantidade) || r.parametros.quantidade < 1 || r.parametros.quantidade > 999 || !Number.isFinite(r.parametros.velocidade) || r.parametros.velocidade < 10 || r.parametros.velocidade > 100 ? { ...o, mensagem: "Parâmetros inválidos. Velocidade: 10 a 100%. Lote: 1 a 999 peças." } : { ...o, parametros: r.parametros, produzidas: 0, progressoCiclo: 0, mensagem: "Parâmetros aplicados. Novo lote pronto para iniciar." };
    case "SILENCIAR":
      return { ...o, avisoSonoroSilenciado: !o.avisoSonoroSilenciado, mensagem: o.avisoSonoroSilenciado ? "Sinalização visual do alarme reativada." : "Alarme reconhecido visualmente. O bloqueio permanece ativo." };
    case "RECONHECER_FALHA":
      return { ...o, falhaReconhecida: !0, mensagem: "Falha reconhecida. Restabeleça a condição e pressione REARMAR." };
    case "PASSO": {
      if (o.estado !== "OPERANDO" || ut(o)) return o;
      const d = o.parametros.velocidade / 100 * 2, T = o.modo === "MANUAL" ? Math.max(0, Math.min(100, o.posicao + (o.direcao === "DIREITA" ? d : -d))) : (o.posicao + d) % 100;
      if (o.modo === "MANUAL") return { ...o, posicao: T };
      const b = o.progressoCiclo + o.parametros.velocidade / 100, M = o.produzidas + (b >= 30 ? 1 : 0);
      return M >= o.parametros.quantidade ? { ...o, ...f, posicao: T, produzidas: M, estado: "PARADA", mensagem: "Lote concluído. Máquina parada, aguardando nova partida." } : { ...o, posicao: T, produzidas: M, progressoCiclo: b >= 30 ? 0 : b };
    }
  }
}
const Wi = { INICIAR: "START", PARAR: "STOP", REARMAR: "RESET", EMERGENCIA: "EMERGENCY_STOP" };
function GE(o) {
  return Object.hasOwn(Wi, o.tipo);
}
function Fs(o) {
  return typeof o == "object" && o !== null && !Array.isArray(o);
}
function BE(o) {
  const r = JSON.parse(o);
  if (!Fs(r) || typeof r.timestamp != "string" || !Number.isFinite(Date.parse(r.timestamp))) throw new Error("Data da telemetria inválida.");
  if (typeof r.estadoGlobal != "string" || !["PRONTA", "EM_EXECUCAO", "PARADA_EMERGENCIA"].includes(r.estadoGlobal)) throw new Error("Estado da máquina não reconhecido.");
  if (typeof r.modoOperacao != "string" || !["MANUAL", "AUTOMATICO", "MANUTENCAO"].includes(r.modoOperacao)) throw new Error("Modo da máquina não reconhecido.");
  if (typeof r.velocidadeEsteiraAtual != "number" || !Number.isFinite(r.velocidadeEsteiraAtual) || r.velocidadeEsteiraAtual < 0 || r.velocidadeEsteiraAtual > 100) throw new Error("Velocidade inválida.");
  const f = r.estacaoIhm;
  if (!Fs(f) || typeof f.travaSegurancaAtiva != "boolean" || typeof f.pressaoPneumaticaBar != "number" || !Number.isFinite(f.pressaoPneumaticaBar) || f.pressaoPneumaticaBar < 0 || f.pressaoPneumaticaBar > 100) throw new Error("Dados de segurança inválidos.");
  let d = null;
  if (Fs(r.metricasExpedicao)) {
    const T = r.metricasExpedicao.pecasProcessadasTotal;
    typeof T == "number" && Number.isSafeInteger(T) && T >= 0 && (d = T);
  }
  return { timestamp: r.timestamp, estadoGlobal: r.estadoGlobal, modoOperacao: r.modoOperacao, velocidadeEsteiraAtual: r.velocidadeEsteiraAtual, estacaoIhm: { travaSegurancaAtiva: f.travaSegurancaAtiva, pressaoPneumaticaBar: f.pressaoPneumaticaBar }, totalPecas: d };
}
function VE(o, r) {
  switch (o) {
    case "INICIAR":
      return r.estadoGlobal === "EM_EXECUCAO" && !r.estacaoIhm.travaSegurancaAtiva;
    case "PARAR":
      return r.velocidadeEsteiraAtual === 0;
    case "REARMAR":
      return r.estadoGlobal === "PRONTA" && !r.estacaoIhm.travaSegurancaAtiva;
    case "EMERGENCIA":
      return r.estadoGlobal === "PARADA_EMERGENCIA" && r.estacaoIhm.travaSegurancaAtiva && r.velocidadeEsteiraAtual === 0;
  }
}
function YE(o, r) {
  const f = new URL(o.trim());
  if (!["ws:", "wss:"].includes(f.protocol)) throw new Error("Use uma URL iniciada por ws:// ou wss://.");
  if (!r.trim()) throw new Error("Informe o token do grupo.");
  if (f.username || f.password) throw new Error("Informe a autenticação no campo Token.");
  return f.searchParams.set("token", r.trim()), f.toString();
}
function XE(o) {
  return o.estadoGlobal === "PARADA_EMERGENCIA" || o.estacaoIhm.travaSegurancaAtiva ? "EMERGENCIA" : o.estacaoIhm.pressaoPneumaticaBar < 4.5 ? "FALHA_SEGURANCA" : o.estadoGlobal === "EM_EXECUCAO" ? "OPERANDO" : "PARADA";
}
function Pv(o, r) {
  return {
    ...tr,
    estado: XE(o),
    modo: o.modoOperacao,
    emergenciaTravada: o.estacaoIhm.travaSegurancaAtiva,
    segurancaRestabelecida: !o.estacaoIhm.travaSegurancaAtiva,
    pressao: o.estacaoIhm.pressaoPneumaticaBar,
    produzidas: o.totalPecas ?? 0,
    mensagem: r
  };
}
function qE() {
  const [o, r] = _.useReducer(HE, tr), [f, d] = _.useState(!1), [T, b] = _.useState("LOCAL"), [M, G] = _.useState(null), [C, R] = _.useState("Aguardando conexão ao simulador."), [z, p] = _.useState(null), j = _.useRef(null), H = _.useRef(!1), $ = _.useRef("LOCAL"), te = _.useRef(null), ne = _.useRef(0), he = _.useRef(null), K = _.useRef(null), le = _.useCallback((se) => {
    $.current = se, b(se);
  }, []), V = _.useCallback(() => {
    K.current && window.clearTimeout(K.current.temporizador), K.current = null, p(null);
  }, []), ce = _.useCallback(() => {
    he.current !== null && window.clearTimeout(he.current), he.current = null;
    const se = j.current;
    j.current = null, se && (se.onopen = null, se.onmessage = null, se.onerror = null, se.onclose = null, se.close()), V();
  }, [V]), pe = _.useCallback((se, Ye) => {
    let Ue;
    try {
      Ue = YE(se, Ye);
    } catch (B) {
      return B instanceof Error ? B.message : "Endereço inválido.";
    }
    if (window.location.protocol === "https:" && Ue.startsWith("ws:")) return "Esta página HTTPS exige wss://. Para o mock local, use http://localhost:8081.";
    ce(), r({ tipo: "PARAR" }), H.current = !0, d(!0), G(null), te.current = null, ne.current = 0, le("CONECTANDO"), R("Conectando ao simulador e aguardando a primeira telemetria...");
    let Q;
    try {
      Q = new WebSocket(Ue);
    } catch {
      return le("ERRO"), R("Não foi possível abrir a conexão. Verifique a URL."), null;
    }
    j.current = Q;
    const U = () => j.current === Q;
    return he.current = window.setTimeout(() => {
      !U() || ne.current !== 0 || (ce(), le("ERRO"), R("Sem telemetria inicial. Verifique servidor, endereço, token e origem. Tente reconectar."));
    }, 5e3), Q.onopen = () => {
      U() && R("Conexão aberta. Aguardando dados válidos do simulador...");
    }, Q.onmessage = (B) => {
      if (!U()) return;
      let q;
      try {
        if (typeof B.data != "string") throw new Error("Formato inválido.");
        q = BE(B.data);
      } catch {
        V(), le("SEM_TELEMETRIA"), R("Telemetria inválida recebida. Comandos bloqueados até receber dados válidos.");
        return;
      }
      const I = $.current !== "CONECTADO";
      if (ne.current = Date.now(), te.current = q, G(q), le("CONECTADO"), he.current !== null && (window.clearTimeout(he.current), he.current = null), K.current && VE(K.current.acao, q)) {
        const ue = Wi[K.current.acao];
        V(), R(`Telemetria após ${ue} recebida. ${q.estacaoIhm.travaSegurancaAtiva ? "Trava de emergência ativa." : q.estadoGlobal === "EM_EXECUCAO" ? "Máquina em operação." : "Sistema parado, pronto para partida."}`);
      } else I && R("Simulador conectado. Indicadores atualizados pela telemetria do servidor.");
    }, Q.onerror = () => {
      U() && (le("ERRO"), V(), R("Falha na conexão. Verifique se o simulador está aberto, a URL, o token e a origem."));
    }, Q.onclose = () => {
      if (!U()) return;
      j.current = null, he.current !== null && window.clearTimeout(he.current), he.current = null, V();
      const B = $.current === "ERRO";
      le(B ? "ERRO" : "DESCONECTADO"), B || R("Conexão encerrada. Comandos bloqueados. Reconecte para receber o estado atual.");
    }, null;
  }, [ce, le, V]), w = _.useCallback(() => {
    ce(), le("DESCONECTADO"), R("Simulador desconectado. Nenhum comando de parada foi enviado.");
  }, [ce, le]), W = _.useCallback(() => {
    ce(), H.current = !1, d(!1), le("LOCAL");
  }, [ce, le]), _e = _.useCallback((se) => {
    if (!H.current) {
      r(se);
      return;
    }
    if (se.tipo === "PASSO" || se.tipo === "PARAR_MOVIMENTO") return;
    if (!GE(se)) {
      R("Este controle não é suportado pelo mock. Use a simulação local para testá-lo.");
      return;
    }
    const Ye = j.current, Ue = te.current;
    if (!Ye || Ye.readyState !== WebSocket.OPEN || $.current !== "CONECTADO" || !Ue || Date.now() - ne.current > 3e3) {
      R("Comando não enviado: conexão ou telemetria indisponível. Reconecte o simulador.");
      return;
    }
    if (se.tipo === "INICIAR" && ut(Pv(Ue, ""))) {
      R("Partida bloqueada pela segurança. Pressione REARMAR no mock.");
      return;
    }
    if (se.tipo === "REARMAR" && Ue.estadoGlobal === "EM_EXECUCAO") {
      R("Pare a máquina antes de rearmar o simulador.");
      return;
    }
    if (K.current && se.tipo !== "EMERGENCIA" && se.tipo !== "PARAR") {
      R("Aguarde a telemetria do comando anterior.");
      return;
    }
    V();
    try {
      Ye.send(JSON.stringify({ origem: "IHM", acao: Wi[se.tipo] }));
    } catch {
      le("ERRO"), R("Comando não enviado. A conexão não está disponível.");
      return;
    }
    const Q = Wi[se.tipo];
    p(Q), R(`${Q} enviado. Aguardando a próxima telemetria, sem alterar o estado localmente.`), K.current = { acao: se.tipo, temporizador: window.setTimeout(() => {
      K.current = null, p(null), R(`${Q} enviado, mas a condição esperada não apareceu na telemetria. Verifique o simulador.`);
    }, 2500) };
  }, [le, V]);
  _.useEffect(() => {
    const se = window.setInterval(() => {
      H.current ? $.current === "CONECTADO" && Date.now() - ne.current > 3e3 && (V(), le("SEM_TELEMETRIA"), R("Sem telemetria há mais de 3 segundos. Comandos bloqueados; últimos dados não representam o estado atual.")) : r({ tipo: "PASSO" });
    }, 100), Ye = () => {
      H.current || r({ tipo: "PARAR_MOVIMENTO" });
    }, Ue = () => {
      document.hidden && Ye();
    };
    return window.addEventListener("blur", Ye), document.addEventListener("visibilitychange", Ue), () => {
      window.clearInterval(se), window.removeEventListener("blur", Ye), document.removeEventListener("visibilitychange", Ue), ce();
    };
  }, [ce, le, V]);
  const ua = { remota: f, disponivel: !f || T === "CONECTADO", estadoConexao: T, telemetria: M, comandoPendente: z };
  return { maquina: f ? M ? Pv(M, C) : { ...tr, mensagem: C } : o, enviar: _e, fonte: ua, conectar: pe, desconectar: w, usarLocal: W };
}
const lr = { PARADA: "Parada", OPERANDO: "Operando", FALHA_SEGURANCA: "Falha de segurança", EMERGENCIA: "Emergência" }, hh = { PARADA: "neutro", OPERANDO: "verde", FALHA_SEGURANCA: "amarelo", EMERGENCIA: "vermelho" };
function wE({ estado: o }) {
  return /* @__PURE__ */ i.jsxs("span", { className: `ihm-etiqueta ${hh[o]}`, children: [
    /* @__PURE__ */ i.jsx("i", { className: "ihm-led" }),
    lr[o]
  ] });
}
const QE = {
  painel: "M3 4h18v13H3z M8 21h8 M12 17v4 M6 8h4 M6 12h4 M14 8h4 M14 12h4",
  escudo: "M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6z M8 12l3 3 5-6",
  ajustes: "M4 6h16 M4 12h16 M4 18h16 M8 3v6 M16 9v6 M10 15v6",
  iniciar: "M8 5l11 7-11 7z",
  parar: "M6 6h12v12H6z",
  rearmar: "M3 10a9 9 0 1 1 2 8 M3 4v6h6",
  alarme: "M12 3L2 21h20z M12 9v5 M12 17v1",
  confirmar: "M4 12l5 5L20 6",
  esquerda: "M11 6l-6 6 6 6 M19 6l-6 6 6 6",
  direita: "M5 6l6 6-6 6 M13 6l6 6-6 6",
  expandir: "M3 9V3h6 M15 3h6v6 M21 15v6h-6 M9 21H3v-6",
  informacao: "M12 8v1 M12 12v5 M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18"
};
function He({ nome: o, tamanho: r = 20, estilo: f }) {
  return /* @__PURE__ */ i.jsx("svg", { width: r, height: r, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", style: f, children: /* @__PURE__ */ i.jsx("path", { d: QE[o] }) });
}
function gh({ tamanho: o = 34 }) {
  return /* @__PURE__ */ i.jsxs("svg", { width: o, height: o, viewBox: "0 0 40 44", "aria-hidden": "true", children: [
    /* @__PURE__ */ i.jsx("path", { d: "M20 2 37 12 20 22 3 12Z", fill: "#0284c7" }),
    /* @__PURE__ */ i.jsx("path", { d: "M3 14 18 23v18L3 32Z", fill: "#ef4444" }),
    /* @__PURE__ */ i.jsx("path", { d: "M22 23 37 14v18l-15 9Z", fill: "#22c55e" }),
    /* @__PURE__ */ i.jsx("path", { d: "m3 28 15 9v4L3 32Zm19 9 15-9v4l-15 9Z", fill: "#facc15" })
  ] });
}
function ZE({ maquina: o, enviar: r, fonte: f }) {
  const d = f.remota || o.modo !== "MANUAL" || ut(o), T = () => r({ tipo: "PARAR_MOVIMENTO" });
  return /* @__PURE__ */ i.jsxs("section", { className: "ihm-movimentacao", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-titulo-secao", children: [
      /* @__PURE__ */ i.jsx("span", { children: "Movimentação" }),
      /* @__PURE__ */ i.jsx("span", { className: "ihm-microtexto", children: "EIXO VIRTUAL" })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: `ihm-esteira ${f.disponivel && o.estado === "OPERANDO" ? "movendo" : ""}`, children: [
      /* @__PURE__ */ i.jsx("div", { className: "ihm-trilho" }),
      !f.remota && /* @__PURE__ */ i.jsx("span", { className: "ihm-peca", style: { left: `${8 + o.posicao * 0.84}%` }, children: /* @__PURE__ */ i.jsx("span", {}) }),
      /* @__PURE__ */ i.jsx("div", { className: "ihm-rolos", children: Array.from({ length: 9 }, (b, M) => /* @__PURE__ */ i.jsx("i", {}, M)) })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-escala", children: [
      /* @__PURE__ */ i.jsx("span", { children: "0%" }),
      /* @__PURE__ */ i.jsx("span", { children: f.remota ? "Posição não informada" : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
        "Posição ",
        /* @__PURE__ */ i.jsxs("b", { children: [
          o.posicao.toFixed(0),
          "%"
        ] })
      ] }) }),
      /* @__PURE__ */ i.jsx("span", { children: "100%" })
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "ihm-setas", children: ["ESQUERDA", "DIREITA"].map((b) => /* @__PURE__ */ i.jsxs(
      "button",
      {
        type: "button",
        className: `ihm-botao-seta ${o.direcao === b && o.modo === "MANUAL" ? "pressionado" : ""}`,
        "aria-label": `Mover para a ${b.toLowerCase()}`,
        disabled: d,
        onPointerDown: (M) => {
          M.button === 0 && (M.currentTarget.setPointerCapture(M.pointerId), r({ tipo: "MOVER", direcao: b }));
        },
        onPointerUp: T,
        onPointerCancel: T,
        onLostPointerCapture: T,
        onBlur: T,
        onKeyDown: (M) => {
          (M.key === " " || M.key === "Enter") && (M.preventDefault(), M.repeat || r({ tipo: "MOVER", direcao: b }));
        },
        onKeyUp: (M) => {
          (M.key === " " || M.key === "Enter") && (M.preventDefault(), T());
        },
        children: [
          /* @__PURE__ */ i.jsx(He, { nome: b === "ESQUERDA" ? "esquerda" : "direita", tamanho: 27 }),
          /* @__PURE__ */ i.jsx("span", { children: b === "ESQUERDA" ? "Recuar" : "Avançar" })
        ]
      },
      b
    )) }),
    /* @__PURE__ */ i.jsx("p", { className: "ihm-ajuda", children: f.remota ? "Setas não disponíveis no simulador do professor." : ut(o) ? "Movimentação bloqueada pela segurança." : o.modo === "MANUAL" ? "Mantenha pressionado. Solte para parar." : "Selecione o modo manual para movimentar." })
  ] });
}
function KE({ maquina: o, enviar: r, fonte: f }) {
  const [d, T] = _.useState(String(o.parametros.velocidade)), [b, M] = _.useState(String(o.parametros.quantidade)), [G, C] = _.useState(""), R = o.estado !== "PARADA";
  return f.remota ? /* @__PURE__ */ i.jsxs("section", { className: "ihm-parametros", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-titulo-secao", children: [
      /* @__PURE__ */ i.jsx("span", { children: "Parâmetros do simulador" }),
      /* @__PURE__ */ i.jsx(He, { nome: "ajustes" })
    ] }),
    /* @__PURE__ */ i.jsx("p", { className: "ihm-descricao", children: "O mock não recebe velocidade nem quantidade do lote. A configuração permanece disponível na simulação local." }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-linha-diagnostico", children: [
      /* @__PURE__ */ i.jsx("span", { children: "Velocidade recebida" }),
      /* @__PURE__ */ i.jsxs("b", { children: [
        f.disponivel ? f.telemetria?.velocidadeEsteiraAtual : "—",
        "%"
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-linha-diagnostico", children: [
      /* @__PURE__ */ i.jsx("span", { children: "Total processado · Expedição" }),
      /* @__PURE__ */ i.jsx("b", { children: f.disponivel ? f.telemetria?.totalPecas ?? "—" : "—" })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-nota", children: [
      /* @__PURE__ */ i.jsx(He, { nome: "informacao" }),
      /* @__PURE__ */ i.jsx("span", { children: "Nenhum parâmetro local é aplicado ao servidor." })
    ] })
  ] }) : /* @__PURE__ */ i.jsxs("form", { className: "ihm-parametros", onSubmit: (z) => {
    z.preventDefault();
    const p = Number(d), j = Number(b);
    if (!d.trim() || !b.trim() || !Number.isFinite(p) || p < 10 || p > 100 || !Number.isInteger(j) || j < 1 || j > 999) {
      C("Informe velocidade de 10 a 100% e lote de 1 a 999 peças.");
      return;
    }
    C(""), r({ tipo: "APLICAR_PARAMETROS", parametros: { velocidade: p, quantidade: j } });
  }, children: [
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-titulo-secao", children: [
      /* @__PURE__ */ i.jsx("span", { children: "Parâmetros de produção" }),
      /* @__PURE__ */ i.jsx(He, { nome: "ajustes" })
    ] }),
    /* @__PURE__ */ i.jsx("p", { className: "ihm-descricao", children: "Configure o ciclo automático com a máquina parada." }),
    /* @__PURE__ */ i.jsxs("label", { className: "ihm-campo", children: [
      /* @__PURE__ */ i.jsxs("span", { children: [
        "Velocidade da esteira ",
        /* @__PURE__ */ i.jsx("small", { children: "10–100%" })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx("input", { "aria-label": "Velocidade da esteira", type: "number", min: "10", max: "100", required: !0, disabled: R, value: d, onChange: (z) => T(z.target.value) }),
        /* @__PURE__ */ i.jsx("span", { children: "%" })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("label", { className: "ihm-campo", children: [
      /* @__PURE__ */ i.jsxs("span", { children: [
        "Quantidade do lote ",
        /* @__PURE__ */ i.jsx("small", { children: "1–999 peças" })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx("input", { "aria-label": "Quantidade do lote", type: "number", min: "1", max: "999", step: "1", required: !0, disabled: R, value: b, onChange: (z) => M(z.target.value) }),
        /* @__PURE__ */ i.jsx("span", { children: "peças" })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-resumo-lote", children: [
      /* @__PURE__ */ i.jsx("span", { children: "Lote atual" }),
      /* @__PURE__ */ i.jsxs("b", { children: [
        o.produzidas,
        " / ",
        o.parametros.quantidade,
        " peças"
      ] })
    ] }),
    G && /* @__PURE__ */ i.jsx("p", { className: "ihm-erro", role: "alert", children: G }),
    /* @__PURE__ */ i.jsxs("button", { className: "ihm-botao-primario", type: "submit", disabled: R, children: [
      /* @__PURE__ */ i.jsx(He, { nome: "confirmar", tamanho: 17 }),
      "Aplicar parâmetros"
    ] }),
    /* @__PURE__ */ i.jsx("p", { className: "ihm-ajuda", children: R ? "Pare e rearme o sistema para editar." : "Aplicar inicia um novo lote com o contador zerado." })
  ] });
}
function JE({ maquina: o, enviar: r, fonte: f }) {
  return f.remota ? /* @__PURE__ */ i.jsxs("section", { className: "ihm-diagnostico", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-titulo-secao", children: [
      /* @__PURE__ */ i.jsx("span", { children: "Diagnóstico do simulador" }),
      /* @__PURE__ */ i.jsx(He, { nome: "escudo" })
    ] }),
    /* @__PURE__ */ i.jsx("p", { className: "ihm-descricao", children: "Leitura da telemetria recebida. Testes de falha e pressão são exclusivos da simulação local." }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-linha-diagnostico", children: [
      /* @__PURE__ */ i.jsx("span", { children: "Estado informado" }),
      /* @__PURE__ */ i.jsx("b", { children: f.disponivel ? f.telemetria?.estadoGlobal : "Indisponível" })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-linha-diagnostico", children: [
      /* @__PURE__ */ i.jsx("span", { children: "Modo informado" }),
      /* @__PURE__ */ i.jsx("b", { children: f.disponivel ? f.telemetria?.modoOperacao : "Indisponível" })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-linha-diagnostico", children: [
      /* @__PURE__ */ i.jsx("span", { children: "Trava de segurança" }),
      /* @__PURE__ */ i.jsx("b", { children: f.disponivel ? f.telemetria?.estacaoIhm.travaSegurancaAtiva ? "Ativa" : "Inativa" : "Indisponível" })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-linha-diagnostico", children: [
      /* @__PURE__ */ i.jsx("span", { children: "Pressão pneumática" }),
      /* @__PURE__ */ i.jsxs("b", { children: [
        f.disponivel ? o.pressao.toFixed(1).replace(".", ",") : "—",
        " bar"
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-nota", children: [
      /* @__PURE__ */ i.jsx(He, { nome: "informacao", tamanho: 18 }),
      /* @__PURE__ */ i.jsx("span", { children: "O comando REARMAR envia RESET e remove a trava no mock. Não há comando separado de destravamento." })
    ] })
  ] }) : /* @__PURE__ */ i.jsxs("section", { className: "ihm-diagnostico", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-titulo-secao", children: [
      /* @__PURE__ */ i.jsx("span", { children: "Diagnóstico e segurança" }),
      /* @__PURE__ */ i.jsx(He, { nome: "escudo" })
    ] }),
    /* @__PURE__ */ i.jsx("p", { className: "ihm-descricao", children: "Condições virtuais para testar a resposta do painel." }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-linha-diagnostico", children: [
      /* @__PURE__ */ i.jsx("span", { children: "Circuito de segurança" }),
      /* @__PURE__ */ i.jsx("b", { className: o.segurancaRestabelecida ? "texto-verde" : "texto-vermelho", children: o.segurancaRestabelecida ? "Fechado" : "Aberto" })
    ] }),
    /* @__PURE__ */ i.jsx("button", { className: "ihm-botao-secundario", onClick: () => r({ tipo: "ALTERAR_SEGURANCA", restabelecida: !o.segurancaRestabelecida }), children: o.segurancaRestabelecida ? "Simular falha de segurança" : "Restabelecer segurança" }),
    /* @__PURE__ */ i.jsxs("label", { className: "ihm-campo-pressao", htmlFor: "pressao-simulada", children: [
      /* @__PURE__ */ i.jsxs("span", { children: [
        "Pressão pneumática ",
        /* @__PURE__ */ i.jsxs("b", { children: [
          o.pressao.toFixed(1).replace(".", ","),
          " bar"
        ] })
      ] }),
      /* @__PURE__ */ i.jsx("input", { id: "pressao-simulada", type: "range", min: "0", max: "8", step: "0.1", value: o.pressao, onChange: (d) => r({ tipo: "ALTERAR_PRESSAO", pressao: Number(d.target.value) }) })
    ] }),
    /* @__PURE__ */ i.jsx("p", { className: "ihm-ajuda", children: "Pressão mínima para operação: 4,5 bar." }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-linha-diagnostico", children: [
      /* @__PURE__ */ i.jsx("span", { children: "Botão de emergência" }),
      /* @__PURE__ */ i.jsx("b", { children: o.emergenciaTravada ? "Travado" : "Destravado" })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-linha-diagnostico", children: [
      /* @__PURE__ */ i.jsx("span", { children: "Reconhecimento da falha" }),
      /* @__PURE__ */ i.jsx("b", { children: o.falhaReconhecida ? "Confirmado" : "Pendente" })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-nota", children: [
      /* @__PURE__ */ i.jsx(He, { nome: "informacao", tamanho: 18 }),
      /* @__PURE__ */ i.jsx("span", { children: "Dados simulados localmente. Comunicação com a planta ainda não conectada." })
    ] })
  ] });
}
const Fv = [{ id: "CONTROLE", nome: "Controle", icone: "painel" }, { id: "PARAMETROS", nome: "Parâmetros", icone: "ajustes" }, { id: "DIAGNOSTICO", nome: "Diagnóstico", icone: "escudo" }];
function IE({ maquina: o, enviar: r, fonte: f }) {
  const [d, T] = _.useState("CONTROLE");
  return /* @__PURE__ */ i.jsxs("section", { className: "ihm-dispositivo", "aria-label": "IHM Siemens SIMATIC", children: [
    /* @__PURE__ */ i.jsx("div", { className: "ihm-parafuso superior-esquerdo" }),
    /* @__PURE__ */ i.jsx("div", { className: "ihm-parafuso superior-direito" }),
    /* @__PURE__ */ i.jsx("div", { className: "ihm-parafuso inferior-esquerdo" }),
    /* @__PURE__ */ i.jsx("div", { className: "ihm-parafuso inferior-direito" }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-marca", children: [
      /* @__PURE__ */ i.jsx("span", { className: "ihm-siemens", children: "SIEMENS" }),
      /* @__PURE__ */ i.jsxs("span", { children: [
        "SIMATIC ",
        /* @__PURE__ */ i.jsx("b", { children: "HMI" })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-tela", children: [
      /* @__PURE__ */ i.jsxs("header", { className: "ihm-cabecalho-tela", children: [
        /* @__PURE__ */ i.jsxs("div", { children: [
          /* @__PURE__ */ i.jsx("span", { className: "ihm-microtexto", children: "ESTAÇÃO SMART 4.0" }),
          /* @__PURE__ */ i.jsx("h2", { children: "Controle da máquina" })
        ] }),
        /* @__PURE__ */ i.jsxs("span", { className: "ihm-modo-atual", children: [
          /* @__PURE__ */ i.jsx("i", {}),
          f.disponivel ? o.modo === "AUTOMATICO" ? "Automático" : o.modo === "MANUAL" ? "Manual" : "Manutenção" : "Sem telemetria"
        ] })
      ] }),
      /* @__PURE__ */ i.jsx("nav", { className: "ihm-abas", "aria-label": "Telas da IHM", children: Fv.map((b) => /* @__PURE__ */ i.jsxs("button", { "aria-current": d === b.id ? "page" : void 0, className: d === b.id ? "ativa" : "", onClick: () => T(b.id), children: [
        /* @__PURE__ */ i.jsx(He, { nome: b.icone, tamanho: 16 }),
        b.nome
      ] }, b.id)) }),
      /* @__PURE__ */ i.jsxs("div", { className: "ihm-conteudo-tela", children: [
        d === "CONTROLE" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsxs("div", { className: "ihm-visao-controle", children: [
            /* @__PURE__ */ i.jsxs("section", { className: "ihm-estados", children: [
              /* @__PURE__ */ i.jsx("div", { className: "ihm-titulo-secao", children: /* @__PURE__ */ i.jsx("span", { children: "Estado do sistema" }) }),
              Object.keys(lr).map((b) => /* @__PURE__ */ i.jsxs("div", { className: `ihm-linha-estado ${f.disponivel && o.estado === b ? `selecionada ${hh[b]}` : ""}`, children: [
                /* @__PURE__ */ i.jsx("i", { className: "ihm-led" }),
                /* @__PURE__ */ i.jsx("span", { children: lr[b] }),
                f.disponivel && o.estado === b && /* @__PURE__ */ i.jsx(He, { nome: "confirmar", tamanho: 15 })
              ] }, b)),
              /* @__PURE__ */ i.jsxs("div", { className: `ihm-circuito ${f.disponivel ? lo(o) && o.estado !== "EMERGENCIA" && o.estado !== "FALHA_SEGURANCA" ? "texto-verde" : "texto-vermelho" : "texto-neutro"}`, children: [
                /* @__PURE__ */ i.jsx(He, { nome: "escudo", tamanho: 17 }),
                /* @__PURE__ */ i.jsx("span", { children: f.disponivel ? lo(o) && o.estado !== "EMERGENCIA" && o.estado !== "FALHA_SEGURANCA" ? "Segurança normal" : "Segurança bloqueada" : "Segurança indisponível" })
              ] })
            ] }),
            /* @__PURE__ */ i.jsx(ZE, { maquina: o, enviar: r, fonte: f })
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: "ihm-telemetria", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("span", { children: "Pressão pneumática" }),
              /* @__PURE__ */ i.jsxs("strong", { children: [
                f.disponivel ? o.pressao.toFixed(1).replace(".", ",") : "—",
                /* @__PURE__ */ i.jsx("small", { children: "bar" })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("span", { children: "Velocidade atual" }),
              /* @__PURE__ */ i.jsxs("strong", { children: [
                f.disponivel ? f.remota ? f.telemetria?.velocidadeEsteiraAtual ?? "—" : o.estado === "OPERANDO" ? o.parametros.velocidade : 0 : "—",
                /* @__PURE__ */ i.jsx("small", { children: "%" })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("span", { children: f.remota ? "Total peças · Expedição" : "Produção do lote" }),
              /* @__PURE__ */ i.jsxs("strong", { children: [
                f.disponivel ? f.remota ? f.telemetria?.totalPecas ?? "—" : String(o.produzidas).padStart(2, "0") : "—",
                !f.remota && /* @__PURE__ */ i.jsxs("small", { children: [
                  "/ ",
                  o.parametros.quantidade
                ] })
              ] })
            ] })
          ] })
        ] }),
        d === "PARAMETROS" && /* @__PURE__ */ i.jsx(KE, { maquina: o, enviar: r, fonte: f }),
        d === "DIAGNOSTICO" && /* @__PURE__ */ i.jsx(JE, { maquina: o, enviar: r, fonte: f })
      ] }),
      /* @__PURE__ */ i.jsxs("footer", { className: "ihm-rodape-tela", children: [
        /* @__PURE__ */ i.jsxs("span", { children: [
          /* @__PURE__ */ i.jsx("i", {}),
          f.remota ? f.disponivel ? "Telemetria do simulador" : "Telemetria indisponível" : "Simulação local"
        ] }),
        /* @__PURE__ */ i.jsx("span", { children: "IHM · GRUPO 02" })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-teclas-fisicas", children: [
      Fv.map((b, M) => /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsxs("span", { children: [
          "F",
          M + 1
        ] }),
        /* @__PURE__ */ i.jsx("button", { "aria-label": `Abrir ${b.nome} pela tecla F${M + 1}`, "aria-pressed": d === b.id, onClick: () => T(b.id), children: /* @__PURE__ */ i.jsx(He, { nome: b.icone, tamanho: 19 }) })
      ] }, b.id)),
      /* @__PURE__ */ i.jsxs("div", { className: "ihm-identificacao-modelo", children: [
        /* @__PURE__ */ i.jsx("span", { children: "PAINEL DE OPERAÇÃO" }),
        /* @__PURE__ */ i.jsx("b", { children: "SMART HMI" })
      ] })
    ] })
  ] });
}
function PE({ maquina: o, enviar: r, fonte: f }) {
  const d = o.estado === "EMERGENCIA" || o.estado === "FALHA_SEGURANCA";
  return /* @__PURE__ */ i.jsxs("section", { className: "ihm-botoeira", "aria-label": "Botoeira de segurança", children: [
    /* @__PURE__ */ i.jsxs("header", { className: "ihm-marca-estacao", children: [
      /* @__PURE__ */ i.jsx(gh, { tamanho: 45 }),
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsxs("strong", { children: [
          "SMART ",
          /* @__PURE__ */ i.jsx("b", { children: "4.0" })
        ] }),
        /* @__PURE__ */ i.jsx("span", { children: "AUTOMAÇÃO INDUSTRIAL" })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-seletor", children: [
      /* @__PURE__ */ i.jsx("div", { className: "ihm-rotulo-metal", children: "MODO DE OPERAÇÃO" }),
      /* @__PURE__ */ i.jsxs("div", { className: "ihm-modos", role: "group", "aria-label": "Modo de operação", children: [
        /* @__PURE__ */ i.jsx("button", { className: o.modo === "MANUAL" ? "selecionado" : "", "aria-pressed": o.modo === "MANUAL", disabled: f.remota || o.estado !== "PARADA", onClick: () => r({ tipo: "ALTERAR_MODO", modo: "MANUAL" }), children: "Manual" }),
        /* @__PURE__ */ i.jsx("button", { className: o.modo === "AUTOMATICO" ? "selecionado" : "", "aria-pressed": o.modo === "AUTOMATICO", disabled: f.remota || o.estado !== "PARADA", onClick: () => r({ tipo: "ALTERAR_MODO", modo: "AUTOMATICO" }), children: "Automático" })
      ] })
    ] }),
    f.remota && /* @__PURE__ */ i.jsx("p", { className: "ihm-ajuda-mock", children: "Modo definido pelo servidor. Seleção indisponível no mock." }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-comandos", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "ihm-comando", children: [
        /* @__PURE__ */ i.jsx("button", { className: `ihm-botao-industrial verde ${f.disponivel && o.estado === "OPERANDO" ? "aceso" : ""}`, "aria-label": "Iniciar máquina", disabled: !f.disponivel || ut(o) || !!f.comandoPendente, onClick: () => r({ tipo: "INICIAR" }), children: /* @__PURE__ */ i.jsx(He, { nome: "iniciar", tamanho: 25 }) }),
        /* @__PURE__ */ i.jsx("strong", { children: "INICIAR" }),
        /* @__PURE__ */ i.jsx("span", { children: "Partida do ciclo" })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "ihm-comando", children: [
        /* @__PURE__ */ i.jsx("button", { className: "ihm-botao-industrial vermelho", "aria-label": "Parar máquina", disabled: !f.disponivel, onClick: () => r({ tipo: "PARAR" }), children: /* @__PURE__ */ i.jsx(He, { nome: "parar", tamanho: 22 }) }),
        /* @__PURE__ */ i.jsx("strong", { children: "PARAR" }),
        /* @__PURE__ */ i.jsx("span", { children: "Parada normal" })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "ihm-comando", children: [
        /* @__PURE__ */ i.jsx("button", { className: "ihm-botao-industrial azul", "aria-label": "Rearmar sistema", disabled: !f.disponivel || f.remota && (o.estado === "OPERANDO" || !!f.comandoPendente), onClick: () => r({ tipo: "REARMAR" }), children: /* @__PURE__ */ i.jsx(He, { nome: "rearmar", tamanho: 25 }) }),
        /* @__PURE__ */ i.jsx("strong", { children: "REARMAR" }),
        /* @__PURE__ */ i.jsx("span", { children: "Reset do sistema" })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: `ihm-area-emergencia ${o.emergenciaTravada ? "travada" : ""}`, children: [
      /* @__PURE__ */ i.jsxs("div", { className: "ihm-base-emergencia", children: [
        /* @__PURE__ */ i.jsx("span", { children: "PARADA DE" }),
        /* @__PURE__ */ i.jsx("button", { className: "ihm-botao-emergencia", "aria-label": "Acionar emergência", "aria-pressed": o.emergenciaTravada, disabled: !f.disponivel, onClick: () => r({ tipo: "EMERGENCIA" }), children: /* @__PURE__ */ i.jsx(He, { nome: "parar", tamanho: 32 }) }),
        /* @__PURE__ */ i.jsx("strong", { children: "EMERGÊNCIA" })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "ihm-descricao-emergencia", children: [
        /* @__PURE__ */ i.jsx("strong", { children: o.emergenciaTravada ? "EMERGÊNCIA ATIVA" : "PARADA IMEDIATA" }),
        /* @__PURE__ */ i.jsx("p", { children: o.emergenciaTravada ? f.remota ? "No mock, pressione REARMAR para remover a trava." : "Destrave o botão. Depois, rearme o sistema." : "Interrompe todos os movimentos e bloqueia a máquina." }),
        o.emergenciaTravada && !f.remota && /* @__PURE__ */ i.jsxs("button", { className: "ihm-destravar", onClick: () => r({ tipo: "DESTRAVAR_EMERGENCIA" }), children: [
          /* @__PURE__ */ i.jsx(He, { nome: "rearmar", tamanho: 14 }),
          "Destravar botão"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-comandos-auxiliares", children: [
      /* @__PURE__ */ i.jsxs("button", { disabled: f.remota || !d, "aria-pressed": o.avisoSonoroSilenciado, onClick: () => r({ tipo: "SILENCIAR" }), children: [
        /* @__PURE__ */ i.jsx("span", { className: `ihm-mini-botao amarelo ${d && !o.avisoSonoroSilenciado ? "aceso" : ""}`, children: /* @__PURE__ */ i.jsx(He, { nome: "alarme", tamanho: 17 }) }),
        /* @__PURE__ */ i.jsx("span", { children: o.avisoSonoroSilenciado ? "Alarme silenciado" : "Silenciar alarme" })
      ] }),
      /* @__PURE__ */ i.jsxs("button", { disabled: f.remota || !d, "aria-pressed": o.falhaReconhecida, onClick: () => r({ tipo: "RECONHECER_FALHA" }), children: [
        /* @__PURE__ */ i.jsx("span", { className: "ihm-mini-botao vermelho", children: /* @__PURE__ */ i.jsx(He, { nome: "confirmar", tamanho: 17 }) }),
        /* @__PURE__ */ i.jsx("span", { children: o.falhaReconhecida ? "Falha reconhecida" : "Reconhecer falha" })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-sinaleiros", "aria-label": "Iluminação de segurança", children: [
      /* @__PURE__ */ i.jsxs("span", { className: f.disponivel && o.estado === "OPERANDO" ? "verde ativo" : "verde", children: [
        /* @__PURE__ */ i.jsx("i", { className: "ihm-led" }),
        "Operação"
      ] }),
      /* @__PURE__ */ i.jsxs("span", { className: f.disponivel && (o.estado === "PARADA" || o.estado === "FALHA_SEGURANCA") ? "amarelo ativo" : "amarelo", children: [
        /* @__PURE__ */ i.jsx("i", { className: "ihm-led" }),
        "Atenção"
      ] }),
      /* @__PURE__ */ i.jsxs("span", { className: f.disponivel && o.estado === "EMERGENCIA" ? "vermelho ativo" : "vermelho", children: [
        /* @__PURE__ */ i.jsx("i", { className: "ihm-led" }),
        "Emergência"
      ] })
    ] })
  ] });
}
const Eh = { LOCAL: "Simulação local", CONECTANDO: "Conectando...", CONECTADO: "Simulador conectado", DESCONECTADO: "Simulador desconectado", SEM_TELEMETRIA: "Sem telemetria", ERRO: "Falha de conexão" };
function FE({ fonte: o, conectar: r, desconectar: f, usarLocal: d }) {
  const [T, b] = _.useState("ws://localhost:8080"), [M, G] = _.useState("aluno-token-grupo2"), [C, R] = _.useState(""), z = ["CONECTANDO", "CONECTADO", "SEM_TELEMETRIA"].includes(o.estadoConexao);
  return /* @__PURE__ */ i.jsxs("section", { className: "ihm-conexao", "aria-label": "Conexão ao simulador", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-conexao-resumo", children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx("strong", { children: Eh[o.estadoConexao] }),
        /* @__PURE__ */ i.jsx("p", { children: o.remota ? o.disponivel ? "Dados recebidos do servidor do professor." : "Estado atual indisponível. Comandos bloqueados." : "Conecte ao servidor para controlar o mock do professor." })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "ihm-conexao-acoes", children: [
        z ? /* @__PURE__ */ i.jsx("button", { onClick: f, children: "Desconectar" }) : /* @__PURE__ */ i.jsx("button", { className: "principal", onClick: () => R(r(T, M) || ""), children: o.remota ? "Reconectar simulador" : "Conectar simulador" }),
        o.remota && /* @__PURE__ */ i.jsx("button", { onClick: () => {
          d(), R("");
        }, children: "Usar simulação local" })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("details", { children: [
      /* @__PURE__ */ i.jsx("summary", { children: "Configurar conexão" }),
      /* @__PURE__ */ i.jsxs("div", { className: "ihm-configuracao-conexao", children: [
        /* @__PURE__ */ i.jsxs("label", { children: [
          "Endereço WebSocket",
          /* @__PURE__ */ i.jsx("input", { type: "url", "aria-label": "Endereço WebSocket", value: T, disabled: z, onChange: (p) => b(p.target.value), spellCheck: !1 })
        ] }),
        /* @__PURE__ */ i.jsxs("label", { children: [
          "Token do grupo",
          /* @__PURE__ */ i.jsx("input", { type: "password", "aria-label": "Token do grupo", value: M, disabled: z, onChange: (p) => G(p.target.value), autoComplete: "off" })
        ] })
      ] })
    ] }),
    C && /* @__PURE__ */ i.jsx("p", { className: "ihm-erro", role: "alert", children: C }),
    o.remota && /* @__PURE__ */ i.jsxs("div", { className: "ihm-conexao-detalhes", children: [
      /* @__PURE__ */ i.jsx("span", { children: o.telemetria ? `Última telemetria: ${new Date(o.telemetria.timestamp).toLocaleTimeString("pt-BR")}` : "Aguardando primeira telemetria válida." }),
      /* @__PURE__ */ i.jsx("span", { children: o.comandoPendente ? `Aguardando ${o.comandoPendente}` : "Desconectar ou trocar de fonte não envia STOP." })
    ] })
  ] });
}
const Su = [
  {
    id: "emergencia",
    nome: "Botão de Emergência OK",
    enderecoPlc: "%I0.1",
    enderecoDb: null,
    tagPonte: null,
    observacao: "O manual nomeia esta entrada Emergência; processo_segurancaOK é condição agregada, NÃO equivalência comprovada."
  },
  { id: "zAvancado", nome: "Eixo Z Avançado", enderecoPlc: "%I0.2", enderecoDb: "DB101,X0.2", tagPonte: "processo_eixoZAvancado" },
  { id: "zRecuado", nome: "Eixo Z Recuado", enderecoPlc: "%I0.3", enderecoDb: "DB101,X0.3", tagPonte: "processo_eixoZRecuado" },
  { id: "vacuoManipulador", nome: "Sensor Vácuo Manipulador", enderecoPlc: "%I0.4", enderecoDb: "DB101,X0.4", tagPonte: "processo_sensorVacuoManipulador" },
  {
    id: "vacuoMesa",
    nome: "Sensor Vácuo Mesa",
    enderecoPlc: "%I0.5",
    enderecoDb: "DB101,X0.5",
    tagPonte: "processo_sensorVacuo",
    observacao: "Manual: vacuostato da base de gravação. Equivalência à etiqueta Mesa necessita validação."
  },
  { id: "automatico", nome: "Comutador Painel (AUT)", enderecoPlc: "%I0.6", enderecoDb: "DB101,X0.6", tagPonte: "processo_chaveAutomatico" },
  { id: "botaoVerde", nome: "Botão Verde Painel", enderecoPlc: "%I0.7", enderecoDb: "DB101,X0.7", tagPonte: "processo_botaoVerde" },
  { id: "botaoVermelho", nome: "Botão Vermelho Painel", enderecoPlc: "%I1.0", enderecoDb: "DB101,X1.0", tagPonte: "processo_botaoVermelho" }
], pu = [
  { id: "avancaZ", nome: "Avança Eixo Z", enderecoPlc: "%Q0.0", enderecoDb: "DB101,X20.0", tagPonte: "processo_avancaEixoZ" },
  { id: "vacuoManipulador", nome: "Liga Vácuo Manipulador", enderecoPlc: "%Q0.1", enderecoDb: "DB101,X20.1", tagPonte: "processo_acionaVacuoManipulador" },
  { id: "vacuoMesa", nome: "Liga Vácuo Mesa", enderecoPlc: "%Q0.2", enderecoDb: "DB101,X20.2", tagPonte: "processo_acionaVacuoMesa" },
  {
    id: "esteira1",
    nome: "Motor da Esteira 1",
    enderecoPlc: "%Q0.3",
    enderecoDb: "DB101,X20.3",
    tagPonte: "processo_esteira1",
    observacao: "Manual inclui movimento de giro na mesma saída."
  },
  { id: "esteira2", nome: "Motor da Esteira 2", enderecoPlc: "%Q0.4", enderecoDb: "DB101,X20.4", tagPonte: "processo_esteira2" },
  {
    id: "statusProcesso",
    nome: "Status Processo",
    enderecoPlc: "%Q1.1",
    enderecoDb: null,
    tagPonte: null,
    observacao: "Manual: Status Processo ao Smart Sense. Não há correspondente confirmado no DB101 fornecido."
  }
], kE = [
  "processo_segurancaOK",
  ...Su.flatMap((o) => o.tagPonte ? [o.tagPonte] : []),
  ...pu.flatMap((o) => o.tagPonte ? [o.tagPonte] : [])
];
function Ah(o) {
  const r = o?.estacao === "PROCESSO" ? o.sinais : {}, f = (d) => d && typeof r[d] == "boolean" ? r[d] : null;
  return {
    entradas: Object.fromEntries(Su.map((d) => [d.id, f(d.tagPonte)])),
    saidas: Object.fromEntries(pu.map((d) => [d.id, f(d.tagPonte)])),
    segurancaOk: f("processo_segurancaOK")
  };
}
const Sh = [
  { origem: "aguardando", tag: "processo_n2_aguardando", rotulo: "Aguardando processo" },
  { origem: "emergencia", tag: "processo_n2_emergencia", rotulo: "Emergência — sinal informado" },
  { origem: "manual", tag: "processo_n2_manual", rotulo: "Modo manual — sinal informado" },
  { origem: "ocupado", tag: "processo_n2_ocupado", rotulo: "Processo ocupado" },
  { origem: "cancelOP", tag: "processo_n2_cancelOP", rotulo: "Cancelamento de ordem (CancelOP)" },
  { origem: "finishOP", tag: "processo_n2_finishOP", rotulo: "Finalização de ordem (FinishOP)" },
  { origem: "startOP", tag: "processo_n2_startOP", rotulo: "Início de ordem (StartOP)" },
  { origem: "comutadorAutomatico", tag: "processo_n2_comutadorAutomatico", rotulo: "Seletor automático" },
  { origem: "condicaoIniciar", tag: "processo_n2_condicaoIniciar", rotulo: "Condição de início — informativa" },
  { origem: "emergenciaAtivada", tag: "processo_n2_emergenciaAtivada", rotulo: "Emergência ativada — sinal informado" },
  { origem: "homeGiro", tag: "processo_n2_homeGiro", rotulo: "Home giro" },
  { origem: "homeVertical", tag: "processo_n2_homeVertical", rotulo: "Home vertical" },
  { origem: "servoGiro", tag: "processo_n2_servoGiro", rotulo: "Servo giro" },
  { origem: "servoVertical", tag: "processo_n2_servoVertical", rotulo: "Servo vertical" }
], $E = Sh.map((o) => o.tag);
function WE(o) {
  const r = o?.estacao === "PROCESSO" ? o.sinais : {};
  return Sh.map(({ origem: f, tag: d, rotulo: T }) => ({
    origem: f,
    tag: d,
    rotulo: T,
    valor: typeof r[d] == "boolean" ? r[d] : null
  }));
}
const kv = (o) => o !== null && typeof o == "object" && !Array.isArray(o), ph = {
  ESTOQUE: {
    emergencia: "emergencia",
    emergenciaAtivada: "emergenciaAtivada",
    comutadorAutomatico: "comutadorAutomatico",
    ocupado: "ocupado",
    aguardando: "aguardando",
    condicaoIniciar: "condicaoIniciar"
    // O flows.json do Estoque não publica botões físicos Start/Stop nessa tabela.
  },
  PROCESSO: {
    segurancaOk: "processo_segurancaOK",
    comutadorAutomatico: "processo_chaveAutomatico",
    botaoStart: "processo_botaoVerde",
    botaoStop: "processo_botaoVermelho",
    atuadoresPosicaoOk: "processo_atuadoresPosicaoOK",
    atuadoresOcupados: "processo_atuadoresOcupado"
  },
  MONTAGEM: {
    segurancaOk: "montagem_segurancaOK",
    comutadorAutomatico: "montagem_chaveAutomatico",
    botaoStart: "montagem_botaoVerde",
    botaoStop: "montagem_botaoVermelho"
  },
  EXPEDICAO: {
    segurancaOk: "expedicao_segurancaOK",
    comutadorAutomatico: "expedicao_chaveAutomatico",
    botaoStart: "expedicao_botaoVerde",
    botaoStop: "expedicao_botaoVermelho",
    atuadoresPosicaoOk: "expedicao_atuadorPosicaoOK",
    atuadoresOcupados: "expedicao_atuadorOcupado"
  }
};
function yh(o) {
  const r = JSON.parse(o);
  if (!kv(r)) throw new Error("Formato de leitura inválido.");
  const f = ["ESTOQUE", "PROCESSO", "MONTAGEM", "EXPEDICAO"];
  if (typeof r.estacao != "string" || !f.includes(r.estacao))
    throw new Error("Estação não reconhecida.");
  if (typeof r.timestamp != "string" || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?Z$/.test(r.timestamp) || !Number.isFinite(Date.parse(r.timestamp)))
    throw new Error("Horário de leitura inválido.");
  if (!kv(r.sinais)) throw new Error("Pacote sem sinais.");
  const d = r.estacao, T = {}, b = new Set(Object.values(ph[d]).filter(
    (M) => typeof M == "string"
  ));
  if (d === "PROCESSO") {
    for (const M of kE) b.add(M);
    for (const M of $E) b.add(M);
  }
  for (const M of b) {
    if (M === void 0) continue;
    const G = r.sinais[M];
    if (G != null && typeof G != "boolean")
      throw new Error(`Sinal inválido: ${M}.`);
    T[M] = G === void 0 ? null : G;
  }
  return { timestamp: r.timestamp, estacao: d, sinais: T };
}
function Oh(o) {
  const r = ph[o.estacao], f = {
    segurancaOk: null,
    emergencia: null,
    emergenciaAtivada: null,
    comutadorAutomatico: null,
    botaoStart: null,
    botaoStop: null,
    ocupado: null,
    aguardando: null,
    condicaoIniciar: null,
    atuadoresPosicaoOk: null,
    atuadoresOcupados: null
  };
  for (const d of Object.keys(f)) {
    const T = r[d];
    T !== void 0 && (f[d] = o.sinais[T] ?? null);
  }
  return f;
}
function Th(o) {
  return o.emergencia === !0 || o.emergenciaAtivada === !0 ? "Sinal de emergência ativo" : o.segurancaOk === !1 ? "Segurança não OK" : o.ocupado === !0 ? "Estação ocupada" : o.aguardando === !0 ? "Estação aguardando" : "Estado global não identificado";
}
function rr(o, r = Date.now()) {
  const f = Date.parse(o);
  return Number.isFinite(f) && f <= r + 1e3 && r - f <= 3e3;
}
const eo = {
  ESTOQUE: "Estoque",
  PROCESSO: "Processo",
  MONTAGEM: "Montagem",
  EXPEDICAO: "Expedição"
}, $v = {
  normal: "Condição normal",
  start: "Botão START pressionado (teste)",
  stop: "Botão STOP pressionado (teste)",
  falha: "Falha de segurança (teste)",
  emergencia: "Emergência (teste)"
}, eA = {
  AGUARDANDO: "Aguardando conexão",
  CONECTANDO: "Conectando à fonte de teste...",
  ATUALIZADO: "Recebendo sinais",
  SEM_DADOS: "Dados indisponíveis ou antigos",
  DESCONECTADO: "Fonte desconectada",
  ERRO: "Falha na leitura"
};
function Qa({ rotulo: o, valor: r, ligado: f = "Ativo", desligado: d = "Inativo" }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "ihm-leitura-linha", children: [
    /* @__PURE__ */ i.jsx("span", { children: o }),
    /* @__PURE__ */ i.jsxs("strong", { className: r === null ? "indefinido" : r ? "ligado" : "desligado", children: [
      /* @__PURE__ */ i.jsx("i", { "aria-hidden": "true" }),
      r === null ? "Não informado" : r ? f : d
    ] })
  ] });
}
function aA() {
  const [o, r] = _.useState("PROCESSO"), [f, d] = _.useState("normal"), [T, b] = _.useState("AGUARDANDO"), [M, G] = _.useState(null), [C, R] = _.useState("Esta tela recebe dados de teste com os nomes das tags encontradas no Node-RED."), z = _.useRef(null), p = _.useRef(0), j = _.useRef(null), H = _.useCallback(() => {
    j.current !== null && window.clearTimeout(j.current), j.current = null;
    const V = z.current;
    z.current = null, V && (V.onopen = null, V.onmessage = null, V.onerror = null, V.onclose = null, V.close());
  }, []), $ = _.useCallback(() => {
    H(), p.current = 0, b("DESCONECTADO"), R("Leitura encerrada. Nenhum comando foi enviado.");
  }, [H]), te = _.useCallback(() => {
    if (window.location.protocol === "https:") {
      b("ERRO"), R("A fonte de teste usa ws://localhost. Execute esta tela em http://localhost:8081.");
      return;
    }
    H(), p.current = 0, G(null), b("CONECTANDO"), R("Conectando à fonte de leitura local...");
    const V = new URL("ws://localhost:8082");
    V.searchParams.set("estacao", o), V.searchParams.set("cenario", f);
    let ce;
    try {
      ce = new WebSocket(V.toString());
    } catch {
      b("ERRO"), R("Não foi possível abrir a conexão de leitura.");
      return;
    }
    z.current = ce;
    const pe = () => z.current === ce;
    j.current = window.setTimeout(() => {
      !pe() || p.current !== 0 || (H(), b("SEM_DADOS"), R("Sem resposta da fonte após 5 segundos. Execute npm run leitura-g2 e reconecte."));
    }, 5e3), ce.onmessage = (w) => {
      if (pe())
        try {
          if (typeof w.data != "string") throw new Error("Mensagem não textual.");
          const W = yh(w.data);
          if (W.estacao !== o || !rr(W.timestamp))
            throw new Error("Estação ou horário de leitura incompatível.");
          p.current = Date.now(), G(W), b("ATUALIZADO"), R("Sinais recebidos da fonte de teste. A máquina real NÃO está conectada."), j.current !== null && (window.clearTimeout(j.current), j.current = null);
        } catch {
          p.current = 0, b("SEM_DADOS"), R("Pacote de leitura inválido ou antigo. Dados ocultados até chegar leitura válida.");
        }
    }, ce.onerror = () => {
      pe() && (b("ERRO"), R("Falha no WebSocket. Verifique se npm run leitura-g2 está executando."));
    }, ce.onclose = () => {
      pe() && (z.current = null, j.current !== null && window.clearTimeout(j.current), j.current = null, b((w) => w === "ERRO" ? w : "DESCONECTADO"), R("A fonte parou de enviar sinais. Nenhum comando foi enviado."));
    };
  }, [f, H, o]);
  _.useEffect(() => {
    const V = window.setInterval(() => {
      z.current && p.current !== 0 && Date.now() - p.current > 3e3 && (p.current = 0, b("SEM_DADOS"), R("Sinais sem atualização há mais de 3 segundos. Não representam o estado atual."));
    }, 250);
    return () => {
      window.clearInterval(V), H();
    };
  }, [H]);
  const ne = T === "ATUALIZADO", he = ["CONECTANDO", "ATUALIZADO", "SEM_DADOS"].includes(T) && z.current !== null, K = ne && M ? Oh(M) : null, le = K ? Th(K) : "Estado da máquina indisponível";
  return /* @__PURE__ */ i.jsxs("section", { className: "ihm-leitura", "aria-label": "Leitura de sinais do Grupo 2", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-leitura-alerta", children: [
      /* @__PURE__ */ i.jsx("strong", { children: "SPRINT 2 · SOMENTE LEITURA · DADOS DE TESTE" }),
      /* @__PURE__ */ i.jsx("p", { children: "Esta fonte imita os sinais do Node-RED. Não está conectada à Planta N2 e não envia START, STOP, RESET ou emergência." })
    ] }),
    /* @__PURE__ */ i.jsxs("section", { className: "ihm-leitura-config", "aria-label": "Configuração da fonte de leitura", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "ihm-leitura-controles", children: [
        /* @__PURE__ */ i.jsxs("label", { children: [
          "Estação",
          /* @__PURE__ */ i.jsx("select", { value: o, disabled: he, onChange: (V) => r(V.target.value), children: Object.keys(eo).map((V) => /* @__PURE__ */ i.jsx("option", { value: V, children: eo[V] }, V)) })
        ] }),
        /* @__PURE__ */ i.jsxs("label", { children: [
          "Situação de teste",
          /* @__PURE__ */ i.jsx("select", { value: f, disabled: he, onChange: (V) => d(V.target.value), children: Object.keys($v).map((V) => /* @__PURE__ */ i.jsx("option", { value: V, children: $v[V] }, V)) })
        ] }),
        /* @__PURE__ */ i.jsx("div", { className: "ihm-leitura-acoes", children: he ? /* @__PURE__ */ i.jsx("button", { onClick: $, children: "Desconectar" }) : /* @__PURE__ */ i.jsx("button", { className: "principal", onClick: te, children: "Conectar leitura G2" }) })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "ihm-leitura-feedback", role: "status", children: [
        /* @__PURE__ */ i.jsx("span", { className: ne ? "ligado" : "indefinido", children: eA[T] }),
        /* @__PURE__ */ i.jsx("p", { children: C }),
        /* @__PURE__ */ i.jsxs("small", { children: [
          "Servidor de teste: ws://localhost:8082 · Última amostra: ",
          M ? new Date(M.timestamp).toLocaleTimeString("pt-BR") : "—"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-leitura-resumo", children: [
      /* @__PURE__ */ i.jsxs("span", { children: [
        "ESTADO OBSERVADO · ",
        eo[o]
      ] }),
      /* @__PURE__ */ i.jsx("strong", { children: le }),
      /* @__PURE__ */ i.jsx("p", { children: "O estado global completo ainda não está disponível nos sinais publicados. Não deduzimos operação normal de dados ausentes." })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-leitura-grade", children: [
      /* @__PURE__ */ i.jsxs("section", { className: "ihm-leitura-cartao", children: [
        /* @__PURE__ */ i.jsx("h2", { children: "Segurança" }),
        /* @__PURE__ */ i.jsx(Qa, { rotulo: "Segurança OK", valor: K?.segurancaOk ?? null, ligado: "OK", desligado: "Não OK" }),
        /* @__PURE__ */ i.jsx(Qa, { rotulo: "Emergência (DB9)", valor: K?.emergencia ?? null }),
        /* @__PURE__ */ i.jsx(Qa, { rotulo: "Emergência ativada (DB9)", valor: K?.emergenciaAtivada ?? null }),
        /* @__PURE__ */ i.jsx("p", { className: "ihm-leitura-nota", children: "Estado de segurança monitorado. O E-STOP físico nunca é substituído por esta tela." })
      ] }),
      /* @__PURE__ */ i.jsxs("section", { className: "ihm-leitura-cartao", children: [
        /* @__PURE__ */ i.jsx("h2", { children: "Botoeira física" }),
        /* @__PURE__ */ i.jsx(Qa, { rotulo: "Botão verde · START", valor: K?.botaoStart ?? null, ligado: "Pressionado", desligado: "Solto" }),
        /* @__PURE__ */ i.jsx(Qa, { rotulo: "Botão vermelho · STOP", valor: K?.botaoStop ?? null, ligado: "Pressionado", desligado: "Solto" }),
        /* @__PURE__ */ i.jsx(Qa, { rotulo: "Comutador automático", valor: K?.comutadorAutomatico ?? null, ligado: "Ativado", desligado: "Desativado" }),
        /* @__PURE__ */ i.jsx("p", { className: "ihm-leitura-nota", children: "Estes indicadores mostram leitura de sinais, não botões clicáveis de comando." })
      ] }),
      /* @__PURE__ */ i.jsxs("section", { className: "ihm-leitura-cartao", children: [
        /* @__PURE__ */ i.jsx("h2", { children: "Condições da estação" }),
        /* @__PURE__ */ i.jsx(Qa, { rotulo: "Ocupado", valor: K?.ocupado ?? null }),
        /* @__PURE__ */ i.jsx(Qa, { rotulo: "Aguardando", valor: K?.aguardando ?? null }),
        /* @__PURE__ */ i.jsx(Qa, { rotulo: "Condição para iniciar", valor: K?.condicaoIniciar ?? null }),
        /* @__PURE__ */ i.jsx(Qa, { rotulo: "Atuadores em posição", valor: K?.atuadoresPosicaoOk ?? null }),
        /* @__PURE__ */ i.jsx(Qa, { rotulo: "Atuadores ocupados", valor: K?.atuadoresOcupados ?? null })
      ] })
    ] }),
    /* @__PURE__ */ i.jsx("p", { className: "ihm-leitura-rodape", children: "Sinais ausentes aparecem como “Não informado”, não como desligados. Para testar outra situação, desconecte, selecione o cenário e conecte novamente." })
  ] });
}
function tA(o, r = !1) {
  let f;
  try {
    f = new URL(o.trim());
  } catch {
    throw new Error("Informe uma URL WebSocket válida.");
  }
  if (!["ws:", "wss:"].includes(f.protocol))
    throw new Error("O endereço deve começar com ws:// ou wss://.");
  if (f.pathname !== "/telemetria" || f.search || f.hash || f.username || f.password)
    throw new Error("Use apenas o endereço da ponte terminando em /telemetria, sem parâmetros ou senhas.");
  const d = ["localhost", "127.0.0.1"].includes(f.hostname);
  if (f.protocol === "ws:" && !d)
    throw new Error("Fora deste computador, utilize wss:// com proxy seguro aprovado.");
  if (r && f.protocol !== "wss:")
    throw new Error("Uma página HTTPS requer uma conexão wss://.");
  return f.toString();
}
const Wv = [1e3, 2e3, 4e3, 8e3, 16e3, 32e3], lA = 5e3, nA = 3e3, uA = 1;
function iA(o) {
  const r = Math.min(Math.max(o, 1), Wv.length) - 1;
  return Wv[r];
}
function oA(o, r, f) {
  const d = o.registros[r];
  return o.conexao === "ABERTA" && d !== void 0 && f - d.recebidaEm <= nA && rr(d.amostra.timestamp, f);
}
function cA(o) {
  let r = {
    conexao: "DESLIGADA",
    endereco: o.enderecoInicial,
    mensagem: "Ponte não conectada.",
    registros: {},
    tentativa: 0,
    proximaTentativaEm: 0
  };
  const f = /* @__PURE__ */ new Set();
  let d = null, T = null, b = null, M = !1;
  function G(j) {
    r = { ...r, ...j };
    for (const H of f) H();
  }
  function C() {
    T !== null && o.cancelar(T), b !== null && o.cancelar(b), T = null, b = null;
  }
  function R() {
    const j = d;
    if (d = null, !!j) {
      j.onopen = null, j.onmessage = null, j.onerror = null, j.onclose = null;
      try {
        j.close();
      } catch {
      }
    }
  }
  function z(j) {
    if (R(), C(), !M) return;
    const H = r.tentativa + 1, $ = iA(H);
    b = o.agendar(() => {
      b = null, p();
    }, $), G({
      conexao: "RECONECTANDO",
      tentativa: H,
      proximaTentativaEm: o.agora() + $,
      mensagem: `${j} Nova tentativa em ${Math.round($ / 1e3)} s. Leituras deixam de ser atuais.`
    });
  }
  function p() {
    let j;
    try {
      j = tA(r.endereco, o.paginaHttps());
    } catch (te) {
      M = !1, G({
        conexao: "ERRO",
        tentativa: 0,
        proximaTentativaEm: 0,
        mensagem: te instanceof Error ? te.message : "Endereço de ponte inválido."
      });
      return;
    }
    R(), C();
    let H;
    try {
      H = o.criarSocket(j);
    } catch {
      z("Não foi possível criar o WebSocket.");
      return;
    }
    d = H;
    const $ = () => d === H;
    G({
      conexao: r.tentativa > 0 ? "RECONECTANDO" : "CONECTANDO",
      proximaTentativaEm: 0,
      mensagem: r.tentativa > 0 ? `Reconectando à ponte (tentativa ${r.tentativa})...` : "Conectando à ponte G2..."
    }), T = o.agendar(() => {
      T = null, $() && H.readyState !== uA && z("A ponte não respondeu em 5 s.");
    }, lA), H.onopen = () => {
      $() && (C(), G({
        conexao: "ABERTA",
        tentativa: 0,
        proximaTentativaEm: 0,
        mensagem: "Ponte conectada. Aguardando telemetria."
      }));
    }, H.onmessage = (te) => {
      if ($())
        try {
          if (typeof te.data != "string") throw new Error("Formato não textual.");
          const ne = yh(te.data), he = o.agora();
          if (!rr(ne.timestamp, he)) throw new Error("Pacote vencido.");
          G({
            registros: { ...r.registros, [ne.estacao]: { amostra: ne, recebidaEm: he } },
            mensagem: "Recebendo telemetria da ponte."
          });
        } catch {
          G({ mensagem: "Um pacote inválido ou vencido foi descartado." });
        }
    }, H.onerror = () => {
      $() && z("Falha de comunicação com a ponte.");
    }, H.onclose = () => {
      $() && z("A ponte desconectou.");
    };
  }
  return {
    obter: () => r,
    assinar(j) {
      return f.add(j), () => {
        f.delete(j);
      };
    },
    definirEndereco(j) {
      M || G({ endereco: j });
    },
    conectar() {
      M = !0, G({ registros: {}, tentativa: 0 }), p();
    },
    desconectar() {
      M = !1, R(), C(), G({
        conexao: "DESLIGADA",
        registros: {},
        tentativa: 0,
        proximaTentativaEm: 0,
        mensagem: "Ponte desconectada. Nenhum comando foi enviado."
      });
    }
  };
}
let ks = null;
function sA() {
  return ks || (ks = cA({
    // O WebSocket do navegador cumpre o contrato mínimo de SocketLeitura.
    criarSocket: (o) => new WebSocket(o),
    agendar: (o, r) => window.setTimeout(o, r),
    cancelar: (o) => window.clearTimeout(o),
    agora: () => Date.now(),
    paginaHttps: () => window.location.protocol === "https:",
    enderecoInicial: "ws://localhost:8092/telemetria"
  })), ks;
}
function bh() {
  const o = sA(), r = _.useSyncExternalStore(o.assinar, o.obter), [f, d] = _.useState(() => Date.now());
  _.useEffect(() => {
    const b = window.setInterval(() => d(Date.now()), 250);
    return () => window.clearInterval(b);
  }, []);
  const T = r.conexao === "CONECTANDO" || r.conexao === "ABERTA" || r.conexao === "RECONECTANDO";
  return {
    ...r,
    agora: f,
    ativa: T,
    atual: (b) => oA(r, b, f),
    conectar: o.conectar,
    desconectar: o.desconectar,
    definirEndereco: o.definirEndereco
  };
}
const rA = ["ESTOQUE", "PROCESSO", "MONTAGEM", "EXPEDICAO"], fA = [
  { nome: "Segurança", campo: "segurancaOk", sim: "OK", nao: "Não OK" },
  { nome: "Emergência (DB9)", campo: "emergencia" },
  { nome: "Emergência ativada (DB9)", campo: "emergenciaAtivada" },
  { nome: "Comutador automático", campo: "comutadorAutomatico" },
  { nome: "Botão START físico", campo: "botaoStart", sim: "Pressionado", nao: "Solto" },
  { nome: "Botão STOP físico", campo: "botaoStop", sim: "Pressionado", nao: "Solto" },
  { nome: "Ocupado", campo: "ocupado" },
  { nome: "Aguardando", campo: "aguardando" },
  { nome: "Permissão de iniciar", campo: "condicaoIniciar" },
  { nome: "Atuadores em posição", campo: "atuadoresPosicaoOk" },
  { nome: "Atuadores ocupados", campo: "atuadoresOcupados" }
], dA = (o, r = "Ativo", f = "Inativo") => o === null ? "Não informado" : o ? r : f;
function mA() {
  const o = bh(), { conexao: r, endereco: f, registros: d, mensagem: T, conectar: b, desconectar: M, definirEndereco: G } = o, C = r === "ABERTA";
  return /* @__PURE__ */ i.jsxs("section", { className: "ihm-leitura", "aria-label": "Ponte de leitura das quatro estações", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-leitura-alerta", children: [
      /* @__PURE__ */ i.jsx("strong", { children: "SPRINT 2 · PONTE NODE-RED · SOMENTE LEITURA" }),
      /* @__PURE__ */ i.jsx("p", { children: "Esta tela acompanha Estoque, Processo, Montagem e Expedição. Até a liberação do professor, os dados da ponte são de demonstração, não da Planta N2." })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "ihm-leitura-config", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "ihm-leitura-controles", children: [
        /* @__PURE__ */ i.jsxs("label", { className: "ihm-leitura-ponte-info", children: [
          "Endereço da ponte",
          /* @__PURE__ */ i.jsx(
            "input",
            {
              type: "url",
              "aria-label": "Endereço WebSocket da ponte G2",
              spellCheck: !1,
              value: f,
              disabled: o.ativa,
              onChange: (R) => G(R.target.value)
            }
          ),
          /* @__PURE__ */ i.jsx("small", { children: "Teste local: ws://localhost:8092/telemetria. Fora do computador: somente wss:// em gateway aprovado." })
        ] }),
        /* @__PURE__ */ i.jsx("div", { className: "ihm-leitura-acoes", children: o.ativa ? /* @__PURE__ */ i.jsx("button", { onClick: M, children: "Desconectar" }) : /* @__PURE__ */ i.jsx("button", { className: "principal", onClick: b, children: "Conectar ponte G2" }) })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "ihm-leitura-feedback", role: "status", children: [
        /* @__PURE__ */ i.jsx("span", { className: C ? "ligado" : "indefinido", children: C ? "Conectado à ponte" : r === "CONECTANDO" ? "Conectando..." : r === "RECONECTANDO" ? `Reconectando (tentativa ${o.tentativa})...` : "Sem conexão" }),
        /* @__PURE__ */ i.jsx("p", { children: T })
      ] })
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "ihm-ponte-grade", children: rA.map((R) => {
      const z = d[R], p = o.atual(R), j = p && z ? Oh(z.amostra) : null;
      return /* @__PURE__ */ i.jsxs("article", { className: "ihm-leitura-cartao ihm-ponte-estacao", children: [
        /* @__PURE__ */ i.jsxs("header", { className: "ihm-ponte-cabecalho", children: [
          /* @__PURE__ */ i.jsxs("div", { children: [
            /* @__PURE__ */ i.jsx("span", { children: "ESTAÇÃO" }),
            /* @__PURE__ */ i.jsx("h2", { children: eo[R] })
          ] }),
          /* @__PURE__ */ i.jsx("strong", { className: p ? "ihm-ponte-online" : "ihm-ponte-offline", children: p ? "Dados atuais" : "Sem dados atuais" })
        ] }),
        /* @__PURE__ */ i.jsx("p", { className: "ihm-ponte-situacao", children: j ? Th(j) : "Estado indisponível" }),
        fA.map((H) => {
          const $ = j?.[H.campo] ?? null;
          return /* @__PURE__ */ i.jsxs("div", { className: "ihm-leitura-linha", children: [
            /* @__PURE__ */ i.jsx("span", { children: H.nome }),
            /* @__PURE__ */ i.jsxs("strong", { className: $ === null ? "indefinido" : $ ? "ligado" : "desligado", children: [
              /* @__PURE__ */ i.jsx("i", { "aria-hidden": "true" }),
              dA($, H.sim, H.nao)
            ] })
          ] }, H.campo);
        }),
        /* @__PURE__ */ i.jsxs("p", { className: "ihm-leitura-nota", children: [
          "Último pacote: ",
          z ? new Date(z.amostra.timestamp).toLocaleTimeString("pt-BR") : "—",
          ".",
          p ? " Leitura recebida pela ponte." : " Informação antiga ou ausente."
        ] })
      ] }, R);
    }) }),
    /* @__PURE__ */ i.jsx("p", { className: "ihm-leitura-rodape", children: "Quando não há sinal ou a leitura vence, exibimos “Não informado”. Os indicadores START e STOP refletem o estado dos botões físicos; esta tela não envia comandos de operação nem substitui circuitos de segurança." })
  ] });
}
const Au = {
  vacuoManipulador: !1,
  vacuoMesa: !1,
  avancaZ: !1,
  esteira1: !1,
  esteira2: !1
}, vA = {
  status: "PARADA",
  modo: "AUTOMATICO",
  emergencia: "LIBERADA",
  posicao: { X: 1.4, Y: 0 },
  servo: { X: !1, Y: !1 },
  saidas: { ...Au },
  mensagem: "Demonstração parada. Comandos virtuais não chegam à planta."
}, Tt = (o, r) => ({ ...o, mensagem: r }), hA = (o) => o.modo === "MANUAL" && o.status === "PARADA" && o.emergencia === "LIBERADA";
function gA(o, r) {
  if (r === "EMERGENCIA")
    return {
      ...o,
      status: "PARADA",
      emergencia: "PRESSIONADA",
      servo: { X: !1, Y: !1 },
      saidas: { ...Au },
      mensagem: "EMERGÊNCIA SIMULADA: controles locais bloqueados. Não é parada física."
    };
  if (r === "LIBERAR_EMERGENCIA")
    return o.emergencia === "PRESSIONADA" ? { ...o, emergencia: "AGUARDANDO_RESET", mensagem: "Cogumelo virtual liberado. Acione RESET para rearmar a demonstração." } : Tt(o, "Emergência simulada não está pressionada.");
  if (r === "RESET")
    return o.emergencia === "PRESSIONADA" ? Tt(o, "Libere o botão de emergência virtual antes do RESET.") : {
      ...o,
      status: "PARADA",
      emergencia: "LIBERADA",
      servo: { X: !1, Y: !1 },
      saidas: { ...Au },
      mensagem: "RESET local: estado demonstrativo reiniciado, parado e rearmado."
    };
  if (r === "STOP")
    return { ...o, status: "PARADA", saidas: { ...Au }, mensagem: "STOP local: ciclo demonstrativo interrompido." };
  if (r === "SETUP") {
    if (o.status === "OPERANDO" || o.emergencia !== "LIBERADA")
      return Tt(o, "Pare a demonstração e libere a emergência antes de trocar o modo.");
    const T = o.modo === "MANUAL" ? "AUTOMATICO" : "MANUAL";
    return {
      ...o,
      modo: T,
      servo: { X: !1, Y: !1 },
      saidas: { ...Au },
      mensagem: `SETUP local: modo ${T === "MANUAL" ? "Manual" : "Automático"}.`
    };
  }
  if (r === "START")
    return o.emergencia !== "LIBERADA" ? Tt(o, "START bloqueado: emergência demonstrativa exige RESET.") : o.modo !== "AUTOMATICO" ? Tt(o, "START bloqueado: selecione Automático no SETUP virtual.") : o.status === "OPERANDO" ? Tt(o, "Simulação já está em execução.") : { ...o, status: "OPERANDO", mensagem: "START local: ciclo demonstrativo iniciado." };
  if (!hA(o)) return Tt(o, "Comando manual bloqueado: necessário modo Manual, parada e emergência liberada.");
  if (r === "SERVO_X" || r === "SERVO_Y") {
    const T = r.slice(-1);
    return {
      ...o,
      servo: { ...o.servo, [T]: !o.servo[T] },
      mensagem: `Servo ${T} demonstrativo ${o.servo[T] ? "desligado" : "ligado"}.`
    };
  }
  if (r === "RESET_X" || r === "RESET_Y") {
    const T = r.slice(-1);
    return { ...o, servo: { ...o.servo, [T]: !1 }, mensagem: `Reset local do eixo ${T}.` };
  }
  if (r === "HOME_X" || r === "HOME_Y") {
    const T = r.slice(-1);
    return o.servo[T] ? { ...o, posicao: { ...o.posicao, [T]: 0 }, mensagem: `Eixo ${T} voltou à origem SIMULADA.` } : Tt(o, `HOME ${T} exige servo demonstrativo habilitado.`);
  }
  if (r.startsWith("JOG_")) {
    const T = r[4];
    if (!o.servo[T]) return Tt(o, `JOG ${T} exige servo demonstrativo habilitado.`);
    const b = r.endsWith("MAIS") ? 0.5 : -0.5, M = Math.round(Math.max(-5, Math.min(5, o.posicao[T] + b)) * 100) / 100;
    return {
      ...o,
      posicao: { ...o.posicao, [T]: M },
      mensagem: `JOG ${T} virtual: ${M.toFixed(2)} mm (não é posição do CLP).`
    };
  }
  const d = {
    VACUO_MANIPULADOR: "vacuoManipulador",
    VACUO_MESA: "vacuoMesa",
    AVANCAR_Z: "avancaZ",
    ESTEIRA_1: "esteira1",
    ESTEIRA_2: "esteira2"
  }[r];
  return d ? {
    ...o,
    saidas: { ...o.saidas, [d]: !o.saidas[d] },
    mensagem: `Saída virtual ${d} ${o.saidas[d] ? "desligada" : "ligada"}.`
  } : o;
}
const EA = [
  { nome: "Botão de Emergência OK", ativo: !0 },
  { nome: "Eixo Z Avançado", ativo: !0 },
  { nome: "Eixo Z Recuado", ativo: !1 },
  { nome: "Sensor Vácuo Manipulador", ativo: !1 },
  { nome: "Sensor Vácuo Mesa", ativo: !1 },
  { nome: "Comutador Painel (AUT)", ativo: !1 },
  { nome: "Botão Verde Painel", ativo: !1 },
  { nome: "Botão Vermelho Painel", ativo: !0 }
], AA = [
  "Avança Eixo Z",
  "Liga Vácuo Manipulador",
  "Liga Vácuo Mesa",
  "Motor da Esteira 1",
  "Motor da Esteira 2",
  "Status Processo"
], SA = [
  { nome: "Lâmina 1", x: 315.7, y: 144.78 },
  { nome: "Lâmina 2", x: 270.7, y: 144.78 },
  { nome: "Lâmina 3", x: 225.7, y: 144.78 },
  { nome: "Lâmina 4", x: 180.7, y: 144.78 },
  { nome: "Lâmina 5", x: 135.7, y: 144.78 },
  { nome: "Lâmina 6", x: 90.7, y: 144.78 },
  { nome: "Mesa", x: 168.98, y: 5.46 }
], pA = [
  { nome: "Caneta Meio da Mesa", x: 248.98, y: 61.46 },
  { nome: "Depósito 1", x: 400.21, y: 111.64 },
  { nome: "Depósito 2", x: 378.79, y: 111.64 },
  { nome: "Depósito 3", x: 354.79, y: 111.64 }
], Nh = { x: 1.4, y: 0 }, no = (o) => o.toFixed(2) + " mm";
function yA() {
  const o = bh(), r = o.registros.PROCESSO, f = o.atual("PROCESSO");
  return {
    conexao: o.conexao,
    ativa: o.ativa,
    endereco: o.endereco,
    definirEndereco: o.definirEndereco,
    amostra: r?.amostra ?? null,
    atualizada: f,
    mensagem: o.mensagem,
    conectar: o.conectar,
    desconectar: o.desconectar
  };
}
const nr = "G2_MOCK_COMANDOS_V1", OA = "ws://127.0.0.1:8093/demo-comandos", TA = (o) => typeof o == "object" && o !== null && !Array.isArray(o), eh = (o) => o === "PARADA" || o === "EM_EXECUCAO", ah = (o) => o === "OK" || o === "BLOQUEADA", th = (o) => typeof o == "string" && /^[0-9a-f-]{8,64}$/i.test(o), bA = (o, r) => typeof o == "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?Z$/.test(o) && Number.isFinite(Date.parse(o)) && Math.abs(Date.parse(o) - r) <= 5e3;
function NA(o, r = Date.now()) {
  const f = JSON.parse(o);
  if (!TA(f) || f.protocolo !== nr || f.origem !== "SIMULADOR_LOCAL" || !bA(f.timestamp, r)) throw new Error("Resposta não pertence ao mock autorizado ou está vencida.");
  if (f.tipo === "MOCK_HELLO" && eh(f.estado) && ah(f.seguranca) && Number.isSafeInteger(f.sequencia) && f.sequencia >= 0)
    return { tipo: f.tipo, estado: f.estado, seguranca: f.seguranca, sequencia: f.sequencia, timestamp: f.timestamp };
  if (f.tipo === "STATE_TELEMETRY" && eh(f.estado) && ah(f.seguranca) && Number.isSafeInteger(f.sequencia) && f.sequencia > 0 && (f.id === null || th(f.id)))
    return { tipo: f.tipo, estado: f.estado, seguranca: f.seguranca, sequencia: f.sequencia, id: f.id, timestamp: f.timestamp };
  if (f.tipo === "COMMAND_ACK" && th(f.id) && (f.comando === "START" || f.comando === "STOP") && typeof f.aceito == "boolean" && typeof f.motivo == "string" && f.motivo.length <= 200)
    return { tipo: f.tipo, id: f.id, comando: f.comando, aceito: f.aceito, motivo: f.motivo, timestamp: f.timestamp };
  throw new Error("Mensagem de confirmação do simulador inválida.");
}
const $s = 3e3, xA = 4500;
function RA() {
  const [o, r] = _.useState("DESLIGADA"), [f, d] = _.useState(null), [T, b] = _.useState(null), [M, G] = _.useState(0), [C, R] = _.useState(Date.now()), [z, p] = _.useState(null), [j, H] = _.useState(null), [$, te] = _.useState("Desconectado do simulador local de comandos."), [ne, he] = _.useState([]), K = _.useRef(null), le = _.useRef(!1), V = _.useRef(null), ce = _.useRef(0), pe = _.useRef(0), w = _.useCallback((Q, U) => {
    he((B) => [{
      id: crypto.randomUUID(),
      horario: (/* @__PURE__ */ new Date()).toLocaleTimeString("pt-BR"),
      etapa: Q,
      texto: U
    }, ...B].slice(0, 14));
  }, []), W = _.useCallback(() => {
    V.current && window.clearTimeout(V.current.timer), V.current = null, p(null), H(null);
  }, []), _e = _.useCallback(() => {
    const Q = K.current;
    K.current = null, le.current = !1, ce.current = 0, pe.current = 0, W(), Q && (Q.onopen = null, Q.onmessage = null, Q.onerror = null, Q.onclose = null, Q.close());
  }, [W]), ua = _.useCallback(() => {
    _e(), r("DESLIGADA"), d(null), b(null), G(0), te("Simulador desconectado. Nenhuma confirmação antiga será reutilizada.");
  }, [_e]), oa = _.useCallback(() => {
    if (window.location.protocol !== "http:" || !["localhost", "127.0.0.1"].includes(window.location.hostname)) {
      te("Teste disponível apenas em http://localhost:8081 no computador local."), r("ERRO");
      return;
    }
    _e(), d(null), b(null), G(0), r("CONECTANDO"), te("Conectando ao mock local; aguardando identificação do servidor...");
    let Q;
    try {
      Q = new WebSocket(OA);
    } catch {
      r("ERRO"), te("Não foi possível criar WebSocket do mock.");
      return;
    }
    K.current = Q;
    const U = () => K.current === Q, B = (q) => {
      U() && (_e(), d(null), b(null), G(0), r("ERRO"), te(q), w("ERRO", q));
    };
    Q.onopen = () => {
      U() && te("WebSocket aberto; conferindo o protocolo do simulador.");
    }, Q.onmessage = (q) => {
      if (!U()) return;
      let I;
      try {
        if (typeof q.data != "string") throw Error("Payload não textual.");
        I = NA(q.data);
      } catch {
        B("Resposta inválida ou vencida: sessão de teste encerrada.");
        return;
      }
      if (I.tipo === "MOCK_HELLO") {
        if (le.current) {
          B("Handshake duplicado.");
          return;
        }
        le.current = !0, ce.current = I.sequencia, r("CONECTADA"), te("Mock local confirmado. Aguardando telemetria inicial."), w("INFO", "Handshake com simulador local confirmado; nenhum dispositivo industrial foi contatado.");
        return;
      }
      if (!le.current) {
        B("Resposta recebida antes do handshake.");
        return;
      }
      if (I.tipo === "COMMAND_ACK") {
        const Ke = V.current;
        if (!Ke || Ke.id !== I.id || Ke.comando !== I.comando || Ke.ack) return;
        I.aceito ? (Ke.ack = !0, p("ACK"), te(I.comando + ": ACK recebido, aguardando confirmação na telemetria."), w("ACK", I.comando + ": recebido pelo mock, aguardando estado " + Ke.esperado + ".")) : (W(), te(I.motivo), w("RECUSADO", I.comando + ": " + I.motivo));
        return;
      }
      if (I.sequencia <= ce.current) return;
      ce.current = I.sequencia, pe.current = Date.now(), G(pe.current), d(I.estado), b(I.seguranca);
      const ue = V.current;
      if (ue && I.id === ue.id && ue.ack) {
        if (I.estado !== ue.esperado || ue.comando === "START" && I.seguranca !== "OK") {
          B("Telemetria divergente da solicitação " + ue.comando + "; confirmação negada.");
          return;
        }
        W(), te(ue.comando + ": estado " + I.estado + " confirmado pela telemetria do mock."), w("CONFIRMACAO", ue.comando + ": " + I.estado + " confirmado (seq " + I.sequencia + ").");
      } else ue || te("Telemetria demonstrativa atualizada pelo servidor local.");
    }, Q.onerror = () => B("Falha no WebSocket local de comandos."), Q.onclose = () => B("Simulador de comandos desconectado; estados invalidados.");
  }, [_e, w, W]), se = _.useCallback((Q) => {
    const U = K.current;
    if (!U || U.readyState !== WebSocket.OPEN || !le.current || pe.current === 0 || Date.now() - pe.current > $s || V.current) return;
    const B = crypto.randomUUID(), q = window.setTimeout(() => {
      if (V.current?.id !== B) return;
      const I = "Sem ACK ou confirmação de " + Q + " em 4,5 s. Reconecte para testar novamente.";
      _e(), r("ERRO"), d(null), b(null), G(0), te(I), w("ERRO", I);
    }, xA);
    V.current = {
      id: B,
      comando: Q,
      esperado: Q === "START" ? "EM_EXECUCAO" : "PARADA",
      ack: !1,
      timer: q
    }, p("ENVIADA"), H(Q), te(Q + ": solicitação enviada ao simulador; aguardando ACK."), w("SOLICITACAO", Q + ": id " + B.slice(0, 8) + " enviado ao mock local.");
    try {
      U.send(JSON.stringify({ tipo: "COMMAND_REQUEST", protocolo: nr, id: B, comando: Q }));
    } catch {
      _e(), r("ERRO"), te("Não foi possível enviar ao simulador."), w("ERRO", "Falha de envio da solicitação " + Q + ".");
    }
  }, [_e, w]), Ye = _.useCallback((Q) => {
    const U = K.current;
    if (!U || U.readyState !== WebSocket.OPEN || !le.current || pe.current === 0 || Date.now() - pe.current > $s || V.current) return;
    const B = Q ? "SEGURANCA_BLOQUEADA" : "NORMAL";
    try {
      U.send(JSON.stringify({ tipo: "SCENARIO_SET", protocolo: nr, cenario: B })), w("INFO", Q ? "Falha virtual solicitada. O mock deve impedir START." : "Restabelecimento virtual solicitado.");
    } catch {
      _e(), r("ERRO"), te("Falha ao atualizar cenário virtual.");
    }
  }, [_e, w]);
  _.useEffect(() => {
    const Q = window.setInterval(() => R(Date.now()), 250);
    return () => {
      window.clearInterval(Q), _e();
    };
  }, [_e]);
  const Ue = o === "CONECTADA" && M > 0 && C - M <= $s;
  return {
    conexao: o,
    estado: Ue ? f : null,
    seguranca: Ue ? T : null,
    atualizada: Ue,
    mensagem: $,
    fase: z,
    comandoPendente: j,
    historico: ne,
    conectar: oa,
    desconectar: ua,
    enviar: se,
    simularSeguranca: Ye,
    podeEnviar: Ue && !j
  };
}
function jA({ teste: o }) {
  return /* @__PURE__ */ i.jsxs("section", { className: "real-teste-comandos", "aria-label": "Laboratório de START e STOP simulados", children: [
    /* @__PURE__ */ i.jsxs("header", { className: "real-teste-topo", children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx("strong", { children: "LABORATÓRIO START / STOP — MOCK LOCAL" }),
        /* @__PURE__ */ i.jsxs("p", { children: [
          "A botoeira envia solicitações exclusivamente ao simulador ",
          /* @__PURE__ */ i.jsx("code", { children: "127.0.0.1:8093" }),
          ". A ponte Node-RED e o CLP não recebem comandos."
        ] })
      ] }),
      o.conexao === "CONECTADA" || o.conexao === "CONECTANDO" ? /* @__PURE__ */ i.jsx("button", { type: "button", onClick: o.desconectar, children: "Desconectar mock" }) : /* @__PURE__ */ i.jsx("button", { type: "button", onClick: o.conectar, children: "Conectar mock START/STOP" })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "real-teste-resumo", role: "status", "aria-live": "polite", children: [
      /* @__PURE__ */ i.jsxs("span", { children: [
        /* @__PURE__ */ i.jsx("small", { children: "SESSÃO" }),
        /* @__PURE__ */ i.jsx("strong", { children: o.conexao })
      ] }),
      /* @__PURE__ */ i.jsxs("span", { children: [
        /* @__PURE__ */ i.jsx("small", { children: "ESTADO DO SIMULADOR" }),
        /* @__PURE__ */ i.jsx("strong", { children: o.estado === "EM_EXECUCAO" ? "Em execução" : o.estado === "PARADA" ? "Parada" : "Não informado" })
      ] }),
      /* @__PURE__ */ i.jsxs("span", { children: [
        /* @__PURE__ */ i.jsx("small", { children: "SEGURANÇA SIMULADA" }),
        /* @__PURE__ */ i.jsx("strong", { children: o.seguranca === "OK" ? "OK" : o.seguranca === "BLOQUEADA" ? "Bloqueada" : "Não informado" })
      ] }),
      /* @__PURE__ */ i.jsxs("span", { children: [
        /* @__PURE__ */ i.jsx("small", { children: "SOLICITAÇÃO ATUAL" }),
        /* @__PURE__ */ i.jsx("strong", { children: o.comandoPendente ? o.comandoPendente + " — " + (o.fase === "ACK" ? "ACK recebido" : "Enviada") : "Nenhuma pendente" })
      ] })
    ] }),
    /* @__PURE__ */ i.jsx("p", { className: "real-teste-feedback", children: o.mensagem }),
    /* @__PURE__ */ i.jsxs("div", { className: "real-teste-cenario", children: [
      /* @__PURE__ */ i.jsx("span", { children: "Teste de recusa:" }),
      /* @__PURE__ */ i.jsx(
        "button",
        {
          type: "button",
          disabled: !o.podeEnviar || o.seguranca === "BLOQUEADA",
          onClick: () => o.simularSeguranca(!0),
          children: "Simular falha de segurança"
        }
      ),
      /* @__PURE__ */ i.jsx(
        "button",
        {
          type: "button",
          disabled: !o.podeEnviar || o.seguranca === "OK",
          onClick: () => o.simularSeguranca(!1),
          children: "Restabelecer condição simulada"
        }
      )
    ] }),
    /* @__PURE__ */ i.jsxs("details", { children: [
      /* @__PURE__ */ i.jsxs("summary", { children: [
        "Histórico de solicitações, ACKs e confirmações (",
        o.historico.length,
        ")"
      ] }),
      /* @__PURE__ */ i.jsx("ol", { className: "real-teste-historico", children: o.historico.length === 0 ? /* @__PURE__ */ i.jsx("li", { children: "Ainda não foram enviados comandos nesta sessão." }) : o.historico.map((r) => /* @__PURE__ */ i.jsxs("li", { children: [
        /* @__PURE__ */ i.jsx("time", { children: r.horario }),
        " ",
        /* @__PURE__ */ i.jsx("strong", { children: r.etapa }),
        " ",
        r.texto
      ] }, r.id)) })
    ] }),
    /* @__PURE__ */ i.jsx("small", { children: "Somente START/STOP são enviados ao mock local. RESET, JOG e emergência permanecem desabilitados neste modo. ACK não equivale a execução; só a telemetria com o identificador da solicitação confirma o estado demonstrativo." })
  ] });
}
function CA({ amostra: o, conectada: r, atualizada: f }) {
  const d = WE(f ? o : null), T = d.filter((b) => b.valor !== null).length;
  return /* @__PURE__ */ i.jsxs("section", { className: "n2-painel", "aria-label": "Leituras informativas da estação de Processo N2", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "n2-cabecalho", children: [
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx("strong", { children: "PROCESSO N2 · ESTADOS DO NODE-RED" }),
        /* @__PURE__ */ i.jsxs("p", { children: [
          "Tags observadas em ",
          /* @__PURE__ */ i.jsx("code", { children: "global.set" }),
          ". Somente leitura, sem autorização para comandos."
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("span", { className: "n2-conexao " + (f ? "n2-atual" : ""), children: [
        f ? "Pacote recente" : r ? "Sem leitura recente" : "Sem conexão",
        " · ",
        T,
        "/14 informados"
      ] })
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "n2-grade", children: d.map((b) => /* @__PURE__ */ i.jsxs("div", { className: "n2-linha", title: "Origem S7: " + b.origem + " · " + b.tag, children: [
      /* @__PURE__ */ i.jsx("span", { children: b.rotulo }),
      /* @__PURE__ */ i.jsx("b", { className: b.valor === null ? "n2-desconhecido" : b.valor ? "n2-ligado" : "n2-desligado", children: b.valor === null ? "Não informado" : b.valor ? "TRUE" : "FALSE" })
    ] }, b.tag)) }),
    /* @__PURE__ */ i.jsx("p", { className: "n2-nota", children: "O estado mostrado é o valor publicado pela ponte, não uma confirmação independente de estado físico ou segurança. O nó S7 in tem diff ativado: sinais sem atualização podem expirar mesmo que o CLP mantenha o valor. StartOP/FinishOP são indicadores de ordem de produção, não os botões da máquina." })
  ] });
}
function ur() {
  return /* @__PURE__ */ i.jsxs("span", { className: "real-cubo", "aria-hidden": "true", children: [
    /* @__PURE__ */ i.jsx("i", {}),
    /* @__PURE__ */ i.jsx("i", {}),
    /* @__PURE__ */ i.jsx("i", {}),
    /* @__PURE__ */ i.jsx("i", {})
  ] });
}
function MA({ tipo: o }) {
  return o === "DIAGNOSTICO" ? /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 120 120", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ i.jsx("circle", { cx: "60", cy: "60", r: "41", fill: "#f5f8ef", stroke: "#b6f600", strokeWidth: "5" }),
    /* @__PURE__ */ i.jsx("path", { d: "M28 63h19l7-21 13 42 8-26 5 5h13", stroke: "#9fdb19", strokeWidth: "5", strokeLinejoin: "round", strokeLinecap: "round" }),
    /* @__PURE__ */ i.jsx("path", { d: "M35 24c16-12 33-15 48-8M88 96c-19 12-40 12-57-1", stroke: "#baff19", strokeWidth: "6", strokeLinecap: "round" }),
    /* @__PURE__ */ i.jsx("path", { d: "m78 7 12 10-13 6M42 110l-15-12 15-3", fill: "#baff19" }),
    /* @__PURE__ */ i.jsx("path", { d: "m18 41-8 16 14-3M105 74l7-15-15 5", stroke: "#baff19", strokeWidth: "6", strokeLinejoin: "round" })
  ] }) : o === "CONFIGURACOES" ? /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 120 120", "aria-hidden": "true", children: [
    /* @__PURE__ */ i.jsx("path", { d: "m52 3 17 0 5 13 13 4 12-6 12 14-7 11 5 13 13 5v18l-13 4-5 13 6 12-13 12-12-6-13 5-4 13H51l-4-13-13-5-12 6-12-13 7-12-5-13L0 74V56l13-5 5-12-6-12 13-13 12 7 12-5Z", fill: "#b9ef0b" }),
    /* @__PURE__ */ i.jsx("circle", { cx: "60", cy: "60", r: "34", fill: "#f8fbf1" }),
    /* @__PURE__ */ i.jsx("path", { d: "m42 40 38 39m-7-42 10 11-24 24-9-9 23-26ZM39 45l7-7 15 15-7 7-15-15Z", stroke: "#b0e407", strokeWidth: "8", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
  ] }) : /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 120 120", "aria-hidden": "true", fill: "none", stroke: "#b9f514", strokeWidth: "5", strokeLinejoin: "round", children: [
    /* @__PURE__ */ i.jsx("path", { d: "M15 62V47l11-9 8 8 8-8 8 8 9-8 9 9v15M15 64h54v12H15zM15 82h54M26 82v21M46 82v21M65 82v21" }),
    /* @__PURE__ */ i.jsx("path", { d: "M79 63V49h13v14M71 46a29 29 0 1 1 39 0M83 20h17v13H83z" }),
    /* @__PURE__ */ i.jsx("path", { d: "M9 90h96v15H9z", strokeWidth: "4" })
  ] });
}
const lh = {
  FOTOGRAFIA: "Foto de referência",
  SIMULACAO: "Simulação local",
  PONTE: "Ponte G2 · leitura",
  TESTE: "Teste START/STOP"
};
function DA({ ativo: o }) {
  const r = o === null ? "Não informado" : o ? "Ligado" : "Desligado";
  return /* @__PURE__ */ i.jsx(
    "span",
    {
      className: "real-led " + (o === null ? "desconhecido" : o ? "aceso" : ""),
      role: "img",
      "aria-label": r,
      title: r
    }
  );
}
function ir({ children: o, className: r = "" }) {
  return /* @__PURE__ */ i.jsx("button", { type: "button", className: "real-botao-plc " + r, disabled: !0, title: "Exibição informativa: sem comando industrial", children: o });
}
function Za({ children: o, className: r = "", comando: f, ativo: d = !1, habilitado: T, executar: b }) {
  return /* @__PURE__ */ i.jsx(
    "button",
    {
      type: "button",
      className: "real-botao-plc real-controle-simulado " + (d ? "real-ativo-manual " : "") + r,
      disabled: !T,
      onClick: () => b(f),
      title: T ? "Comando somente local da simulação; não aciona a máquina" : "Selecione simulação e modo manual, com segurança demonstrativa liberada",
      children: o
    }
  );
}
function _A({ agora: o }) {
  return /* @__PURE__ */ i.jsxs("header", { className: "real-cabecalho", children: [
    /* @__PURE__ */ i.jsx("strong", { children: "ESTAÇÃO DE PROCESSO" }),
    /* @__PURE__ */ i.jsxs("span", { className: "real-marca-central", children: [
      /* @__PURE__ */ i.jsx(ur, {}),
      " Smart4.0 ",
      /* @__PURE__ */ i.jsx(ur, {})
    ] }),
    /* @__PURE__ */ i.jsxs("time", { dateTime: o.toISOString(), children: [
      o.toLocaleTimeString("pt-BR", { hour12: !1 }),
      "　",
      o.toLocaleDateString("pt-BR")
    ] })
  ] });
}
function zA(o) {
  return {
    emergencia: o.emergencia === "LIBERADA",
    zAvancado: o.saidas.avancaZ,
    zRecuado: !o.saidas.avancaZ,
    vacuoManipulador: o.saidas.vacuoManipulador,
    vacuoMesa: o.saidas.vacuoMesa,
    automatico: o.modo === "AUTOMATICO",
    botaoVerde: null,
    // não afirmar que um botão momentâneo permanece pressionado
    botaoVermelho: null
  };
}
function UA(o) {
  return { ...o.saidas, statusProcesso: o.status === "OPERANDO" };
}
function LA({ origem: o, demo: r, amostra: f }) {
  const d = Ah(o === "PONTE" ? f : null), T = o === "PONTE" ? d.entradas : o === "SIMULACAO" ? zA(r) : Object.fromEntries(o === "TESTE" ? Su.map((G) => [G.id, null]) : Su.map((G, C) => [G.id, EA[C].ativo])), b = o === "PONTE" ? d.saidas : o === "SIMULACAO" ? UA(r) : Object.fromEntries(o === "TESTE" ? pu.map((G) => [G.id, null]) : pu.map((G) => [G.id, !1])), M = [{ titulo: "Entradas", itens: Su, valores: T }, { titulo: "Saídas", itens: pu, valores: b }];
  return /* @__PURE__ */ i.jsx("div", { className: "real-grid-diagnostico", children: M.map((G) => /* @__PURE__ */ i.jsxs("div", { children: [
    /* @__PURE__ */ i.jsx("h3", { children: G.titulo }),
    G.itens.map((C) => /* @__PURE__ */ i.jsxs(
      "div",
      {
        className: "real-sinal-linha",
        title: C.nome + " | PLC " + C.enderecoPlc + (C.enderecoDb ? " | " + C.enderecoDb : " | sem tag confirmada"),
        children: [
          /* @__PURE__ */ i.jsx("span", { children: C.nome }),
          /* @__PURE__ */ i.jsx(DA, { ativo: G.valores[C.id] ?? null })
        ]
      },
      C.id
    ))
  ] }, G.titulo)) });
}
function nh({ itens: o, origem: r }) {
  return /* @__PURE__ */ i.jsx("div", { className: "real-tabela-posicoes", children: o.map((f) => /* @__PURE__ */ i.jsxs("div", { className: "real-posicao-linha", children: [
    /* @__PURE__ */ i.jsx("span", { children: f.nome }),
    /* @__PURE__ */ i.jsx("span", { children: r === "PONTE" || r === "TESTE" ? "—" : no(f.x) }),
    /* @__PURE__ */ i.jsx("span", { children: r === "PONTE" || r === "TESTE" ? "—" : no(f.y) })
  ] }, f.nome)) });
}
function oo(o, r) {
  return r === "SIMULACAO" && o.status === "PARADA" && o.modo === "MANUAL" && o.emergencia === "LIBERADA";
}
function uh({ eixo: o, demo: r, origem: f, executar: d }) {
  const T = oo(r, f) && r.servo[o], b = f === "SIMULACAO" ? r.posicao[o] : f === "FOTOGRAFIA" ? Nh[o === "X" ? "x" : "y"] : null;
  return /* @__PURE__ */ i.jsxs("div", { className: "real-eixo-jog", children: [
    /* @__PURE__ */ i.jsxs("h3", { children: [
      "Eixo ",
      o
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "real-valor-eixo", children: b === null ? "—" : no(b) }),
    /* @__PURE__ */ i.jsxs("div", { className: "real-par-jog", children: [
      /* @__PURE__ */ i.jsx(Za, { comando: o === "X" ? "JOG_X_MENOS" : "JOG_Y_MENOS", habilitado: T, executar: d, children: "JOG -" }),
      /* @__PURE__ */ i.jsx(Za, { comando: o === "X" ? "JOG_X_MAIS" : "JOG_Y_MAIS", habilitado: T, executar: d, children: "JOG +" })
    ] })
  ] });
}
function HA({ origem: o, demo: r, executar: f }) {
  const d = oo(r, o);
  return /* @__PURE__ */ i.jsxs("div", { className: "real-configuracoes", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "real-info-config", children: [
      /* @__PURE__ */ i.jsx(ir, { children: "Calcular Posições" }),
      /* @__PURE__ */ i.jsxs("small", { children: [
        "A partir das Posições",
        /* @__PURE__ */ i.jsx("br", {}),
        "Lâmina 6 e Mesa"
      ] }),
      /* @__PURE__ */ i.jsxs("p", { children: [
        "Funções permitidas se",
        /* @__PURE__ */ i.jsx("br", {}),
        "Comutador estiver",
        /* @__PURE__ */ i.jsx("br", {}),
        "na Posição Manual"
      ] }),
      /* @__PURE__ */ i.jsx(ir, { children: "Salvar" })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "real-laminas", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "real-tabela-titulos", children: [
        /* @__PURE__ */ i.jsx("span", {}),
        /* @__PURE__ */ i.jsx("span", { children: "Eixo X" }),
        /* @__PURE__ */ i.jsx("span", { children: "Eixo Y" })
      ] }),
      /* @__PURE__ */ i.jsx(nh, { itens: SA, origem: o }),
      /* @__PURE__ */ i.jsx(
        Za,
        {
          comando: "VACUO_MANIPULADOR",
          habilitado: d,
          executar: f,
          ativo: r.saidas.vacuoManipulador,
          className: "real-botao-largo",
          children: "Vácuo Manipulador"
        }
      )
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "real-destinos", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "real-tabela-titulos", children: [
        /* @__PURE__ */ i.jsx("span", {}),
        /* @__PURE__ */ i.jsx("span", { children: "Eixo X" }),
        /* @__PURE__ */ i.jsx("span", { children: "Eixo Y" })
      ] }),
      /* @__PURE__ */ i.jsx(nh, { itens: pA, origem: o }),
      /* @__PURE__ */ i.jsxs("div", { className: "real-duplo-jog", children: [
        /* @__PURE__ */ i.jsx(uh, { eixo: "X", origem: o, demo: r, executar: f }),
        /* @__PURE__ */ i.jsx(uh, { eixo: "Y", origem: o, demo: r, executar: f })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "real-botoes-base", children: [
        /* @__PURE__ */ i.jsx(Za, { comando: "VACUO_MESA", habilitado: d, executar: f, ativo: r.saidas.vacuoMesa, children: "Vácuo Mesa" }),
        /* @__PURE__ */ i.jsx(Za, { comando: "AVANCAR_Z", habilitado: d, executar: f, ativo: r.saidas.avancaZ, children: "Avança Eixo Z" })
      ] })
    ] })
  ] });
}
const GA = {
  "Avança Eixo Z": "AVANCAR_Z",
  "Liga Vácuo Manipulador": "VACUO_MANIPULADOR",
  "Liga Vácuo Mesa": "VACUO_MESA",
  "Motor da Esteira 1": "ESTEIRA_1",
  "Motor da Esteira 2": "ESTEIRA_2",
  "Status Processo": null
}, BA = {
  "Avança Eixo Z": "avancaZ",
  "Liga Vácuo Manipulador": "vacuoManipulador",
  "Liga Vácuo Mesa": "vacuoMesa",
  "Motor da Esteira 1": "esteira1",
  "Motor da Esteira 2": "esteira2",
  "Status Processo": null
};
function ih({ eixo: o, origem: r, demo: f, executar: d }) {
  const T = oo(f, r), b = r === "SIMULACAO" ? f.posicao[o] : r === "FOTOGRAFIA" ? Nh[o === "X" ? "x" : "y"] : null;
  return /* @__PURE__ */ i.jsxs("section", { className: "real-controle-eixo", children: [
    /* @__PURE__ */ i.jsxs("h2", { children: [
      "Elétrico ",
      o === "X" ? "Horizontal" : "Transversal",
      " (Eixo ",
      o,
      ")"
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "real-controle-eixo-corpo", children: [
      /* @__PURE__ */ i.jsx("div", { className: "real-valor-eixo", children: b === null ? "—" : no(b) }),
      /* @__PURE__ */ i.jsxs("div", { className: "real-estados-eixo", children: [
        /* @__PURE__ */ i.jsx(Za, { className: "real-verde", comando: o === "X" ? "HOME_X" : "HOME_Y", habilitado: T && f.servo[o], executar: d, children: "Home" }),
        /* @__PURE__ */ i.jsx(Za, { comando: o === "X" ? "RESET_X" : "RESET_Y", habilitado: T, executar: d, children: "Reset" }),
        /* @__PURE__ */ i.jsx(Za, { className: "real-verde", comando: o === "X" ? "SERVO_X" : "SERVO_Y", habilitado: T, ativo: f.servo[o], executar: d, children: "Servo" })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "real-par-jog", children: [
        /* @__PURE__ */ i.jsx(Za, { comando: o === "X" ? "JOG_X_MENOS" : "JOG_Y_MENOS", habilitado: T && f.servo[o], executar: d, children: "JOG -" }),
        /* @__PURE__ */ i.jsx(Za, { comando: o === "X" ? "JOG_X_MAIS" : "JOG_Y_MAIS", habilitado: T && f.servo[o], executar: d, children: "JOG +" })
      ] })
    ] })
  ] });
}
function VA({ origem: o, demo: r, executar: f }) {
  const d = oo(r, o);
  return /* @__PURE__ */ i.jsxs("div", { className: "real-manual", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "real-manual-saidas", children: [
      /* @__PURE__ */ i.jsx("h2", { children: "Saídas Digitais" }),
      AA.map((T) => {
        const b = GA[T] ?? null, M = BA[T] ?? null;
        return b ? /* @__PURE__ */ i.jsx(
          Za,
          {
            comando: b,
            ativo: M ? r.saidas[M] : !1,
            habilitado: d,
            executar: f,
            className: "real-saida-manual",
            children: T
          },
          T
        ) : /* @__PURE__ */ i.jsx(ir, { className: "real-saida-manual", children: T }, T);
      }),
      /* @__PURE__ */ i.jsxs("p", { children: [
        "Funções permitidas se",
        /* @__PURE__ */ i.jsx("br", {}),
        "Comutador estiver",
        /* @__PURE__ */ i.jsx("br", {}),
        "na Posição Manual"
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "real-manual-eixos", children: [
      /* @__PURE__ */ i.jsx(ih, { eixo: "X", origem: o, demo: r, executar: f }),
      /* @__PURE__ */ i.jsx(ih, { eixo: "Y", origem: o, demo: r, executar: f })
    ] })
  ] });
}
function YA({ estado: o, origem: r, executar: f, segurancaPonte: d, teste: T }) {
  const b = r === "SIMULACAO", M = b || r === "TESTE" && T.podeEnviar, G = o.emergencia === "PRESSIONADA", C = r === "TESTE" ? T.seguranca === "OK" ? !0 : T.seguranca === "BLOQUEADA" ? !1 : null : r === "PONTE" ? d : r === "SIMULACAO" ? o.emergencia === "LIBERADA" : !0, R = r === "TESTE" ? T.seguranca === "BLOQUEADA" ? !0 : T.seguranca === "OK" ? !1 : null : r === "SIMULACAO" ? o.emergencia !== "LIBERADA" : r === "FOTOGRAFIA" ? !0 : null;
  return /* @__PURE__ */ i.jsxs("aside", { className: "real-botoeira", "aria-label": "Reprodução da botoeira física", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "real-botoeira-topo", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "real-qr", "aria-hidden": "true", children: [
        /* @__PURE__ */ i.jsx("i", {}),
        /* @__PURE__ */ i.jsx("i", {}),
        /* @__PURE__ */ i.jsx("i", {}),
        /* @__PURE__ */ i.jsx("i", {})
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "real-logo-grande", children: [
        /* @__PURE__ */ i.jsx(ur, {}),
        /* @__PURE__ */ i.jsx("b", { children: "SMART 4.0" })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "real-comandos-externos", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "real-botao-externo", children: [
        /* @__PURE__ */ i.jsx("span", { children: "SETUP" }),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            disabled: !b,
            "aria-label": "SETUP virtual: " + o.modo,
            title: "Alternar Manual/Automático somente na demonstração",
            onClick: () => f("SETUP"),
            className: "real-comando-aro real-setup real-interativo",
            children: /* @__PURE__ */ i.jsx("i", {})
          }
        )
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "real-botao-externo", children: [
        /* @__PURE__ */ i.jsx("span", { children: "START" }),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            disabled: !M,
            "aria-label": "START — solicitar ao simulador local",
            title: "Somente mock local; não movimenta a planta",
            onClick: () => r === "TESTE" ? T.enviar("START") : f("START"),
            className: "real-comando-aro real-interativo real-start " + (b && o.status === "OPERANDO" || r === "TESTE" && T.estado === "EM_EXECUCAO" ? "real-selecionado" : "")
          }
        )
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "real-botao-externo", children: [
        /* @__PURE__ */ i.jsx("span", { children: "STOP" }),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            disabled: !M,
            "aria-label": "STOP — solicitar ao simulador local",
            title: "Somente mock local; não é parada de emergência",
            onClick: () => r === "TESTE" ? T.enviar("STOP") : f("STOP"),
            className: "real-comando-aro real-interativo real-stop " + (b && o.status === "PARADA" || r === "TESTE" && T.estado === "PARADA" ? "real-selecionado" : "")
          }
        )
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "real-botao-externo", children: [
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            disabled: !b,
            "aria-label": "RESET — reiniciar simulação local",
            title: "Apenas demonstração local",
            onClick: () => f("RESET"),
            className: "real-comando-aro real-interativo real-reset"
          }
        ),
        /* @__PURE__ */ i.jsx("span", { children: "RESET" })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "real-botao-externo", children: [
        /* @__PURE__ */ i.jsxs("span", { className: "real-rotulo-inferior", children: [
          "SEGURANÇA",
          /* @__PURE__ */ i.jsx("br", {}),
          "OK"
        ] }),
        /* @__PURE__ */ i.jsx(
          "span",
          {
            className: "real-comando-aro " + (C === null ? "real-luz-apagada" : C ? "real-luz-verde" : "real-luz-apagada"),
            role: "img",
            "aria-label": C === null ? "Segurança não informada" : C ? "Condição OK na fonte escolhida" : "Condição não OK"
          }
        )
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "real-botao-externo", children: [
        /* @__PURE__ */ i.jsxs("span", { className: "real-rotulo-inferior", children: [
          "SEGURANÇA",
          /* @__PURE__ */ i.jsx("br", {}),
          "ACIONADA"
        ] }),
        /* @__PURE__ */ i.jsx(
          "span",
          {
            className: "real-comando-aro " + (R === !0 ? "real-luz-vermelha" : "real-luz-apagada"),
            role: "img",
            "aria-label": R === !0 ? "Luz vermelha na demonstração/foto" : "Sinal não demonstrado"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "real-emergencia " + (G && b ? "real-emergencia-acionada" : ""), children: [
      /* @__PURE__ */ i.jsx("span", { className: "real-emergencia-legenda cima", children: "DESLIGA" }),
      /* @__PURE__ */ i.jsx(
        "button",
        {
          type: "button",
          disabled: !b,
          "aria-label": G ? "Liberar emergência SIMULADA" : "Acionar emergência SIMULADA",
          title: "Somente trava da simulação. NÃO substitui o botão físico de emergência.",
          onClick: () => f(G ? "LIBERAR_EMERGENCIA" : "EMERGENCIA")
        }
      ),
      /* @__PURE__ */ i.jsx("span", { className: "real-emergencia-legenda baixo", children: "EMERGÊNCIA" })
    ] })
  ] });
}
function XA() {
  const [o, r] = _.useState("INICIO"), [f, d] = _.useReducer(gA, vA), [T, b] = _.useState("SIMULACAO"), [M, G] = _.useState(() => /* @__PURE__ */ new Date()), C = yA(), R = RA(), z = T === "PONTE" && C.atualizada ? C.amostra : null, p = Ah(z).segurancaOk;
  _.useEffect(() => {
    const H = window.setInterval(() => G(/* @__PURE__ */ new Date()), 1e3);
    return () => window.clearInterval(H);
  }, []);
  function j(H) {
    H !== "TESTE" && R.desconectar(), b(H);
  }
  return /* @__PURE__ */ i.jsxs("section", { className: "real-area", "aria-label": "Réplica da estação de processo Smart 4.0", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "real-aviso", children: [
      /* @__PURE__ */ i.jsx("strong", { children: "SPRINT 2 · IHM DE PROCESSO" }),
      /* @__PURE__ */ i.jsx("span", { children: "Referência: fotografias, manual N2 e sinais DB101 do Node-RED. Escrita no CLP sempre desabilitada." })
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "real-seletor-fonte", role: "group", "aria-label": "Fonte dos indicadores da IHM", children: Object.keys(lh).map((H) => /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        "aria-pressed": T === H,
        onClick: () => j(H),
        children: lh[H]
      },
      H
    )) }),
    T === "PONTE" && /* @__PURE__ */ i.jsxs("div", { className: "real-ponte-config", children: [
      /* @__PURE__ */ i.jsxs("label", { children: [
        "WebSocket da ponte de leitura (não do CLP)",
        /* @__PURE__ */ i.jsx(
          "input",
          {
            "aria-label": "Endereço da ponte de leitura do Processo",
            type: "url",
            spellCheck: !1,
            value: C.endereco,
            onChange: (H) => C.definirEndereco(H.target.value),
            disabled: C.ativa
          }
        )
      ] }),
      C.ativa ? /* @__PURE__ */ i.jsx("button", { type: "button", onClick: C.desconectar, children: "Desconectar" }) : /* @__PURE__ */ i.jsx("button", { type: "button", onClick: C.conectar, children: "Conectar ponte G2" }),
      /* @__PURE__ */ i.jsxs("p", { role: "status", children: [
        C.mensagem,
        " ",
        C.atualizada ? "Pacote atual da estação de Processo." : "Valores indisponíveis até receber pacote atual (até 3 s)."
      ] }),
      /* @__PURE__ */ i.jsx("small", { children: "Conectar à ponte não comprova que a fonte seja a máquina real. Não existe envio de comandos." })
    ] }),
    T === "TESTE" && /* @__PURE__ */ i.jsx(jA, { teste: R }),
    T === "PONTE" && /* @__PURE__ */ i.jsx(
      CA,
      {
        amostra: z,
        conectada: C.conexao === "ABERTA",
        atualizada: C.atualizada
      }
    ),
    T === "SIMULACAO" && /* @__PURE__ */ i.jsxs("div", { className: "real-status-demonstracao " + (f.status === "OPERANDO" ? "operando" : "parada"), role: "status", "aria-live": "polite", children: [
      /* @__PURE__ */ i.jsx("span", { className: "real-status-ponto", "aria-hidden": "true" }),
      /* @__PURE__ */ i.jsxs("strong", { children: [
        "DEMO: ",
        f.status === "OPERANDO" ? "EM EXECUÇÃO" : "PARADA",
        " · ",
        f.modo,
        f.emergencia !== "LIBERADA" ? " · EMERGÊNCIA VIRTUAL" : ""
      ] }),
      /* @__PURE__ */ i.jsx("span", { children: f.mensagem })
    ] }),
    T === "FOTOGRAFIA" && /* @__PURE__ */ i.jsx("p", { className: "real-descricao-fonte", children: "Indicadores e posições são cópias visuais das fotografias, não leituras atuais. Controles desabilitados." }),
    /* @__PURE__ */ i.jsx("div", { className: "real-rolagem", children: /* @__PURE__ */ i.jsxs("div", { className: "real-maquina", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "real-painel-hmi", children: [
        /* @__PURE__ */ i.jsxs("div", { className: "real-siemens-borda", children: [
          /* @__PURE__ */ i.jsx("strong", { children: "SIEMENS" }),
          /* @__PURE__ */ i.jsx("span", { children: "SIMATIC HMI" }),
          /* @__PURE__ */ i.jsx("em", { children: "TOUCH" })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "real-display", children: [
          /* @__PURE__ */ i.jsx(_A, { agora: M }),
          o === "INICIO" ? /* @__PURE__ */ i.jsx("nav", { className: "real-menu", "aria-label": "Menu original da IHM", children: ["DIAGNOSTICO", "CONFIGURACOES", "MANUAL"].map((H) => /* @__PURE__ */ i.jsxs("button", { type: "button", onClick: () => r(H), children: [
            /* @__PURE__ */ i.jsx(MA, { tipo: H }),
            /* @__PURE__ */ i.jsx("strong", { children: H === "DIAGNOSTICO" ? "DIAGNÓSTICO" : H === "CONFIGURACOES" ? "CONFIGURAÇÕES" : "MANUAL" })
          ] }, H)) }) : /* @__PURE__ */ i.jsxs("div", { className: "real-tela-interna", children: [
            /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                className: "real-voltar",
                "aria-label": "Voltar ao menu inicial",
                title: "Voltar ao menu inicial",
                onClick: () => r("INICIO"),
                children: /* @__PURE__ */ i.jsx("svg", { viewBox: "0 0 100 80", fill: "none", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ i.jsx(
                  "path",
                  {
                    d: "M46 8L14 40L46 72M84 8L52 40L84 72",
                    stroke: "currentColor",
                    strokeWidth: "10",
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                  }
                ) })
              }
            ),
            o === "DIAGNOSTICO" ? /* @__PURE__ */ i.jsx(LA, { origem: T, demo: f, amostra: z }) : o === "CONFIGURACOES" ? /* @__PURE__ */ i.jsx(HA, { origem: T, demo: f, executar: d }) : /* @__PURE__ */ i.jsx(VA, { origem: T, demo: f, executar: d })
          ] })
        ] }),
        /* @__PURE__ */ i.jsx("div", { className: "real-teclas", children: Array.from({ length: 8 }, (H, $) => /* @__PURE__ */ i.jsxs("div", { children: [
          /* @__PURE__ */ i.jsxs("small", { children: [
            "F",
            $ + 1
          ] }),
          /* @__PURE__ */ i.jsx("span", {})
        ] }, $)) })
      ] }),
      /* @__PURE__ */ i.jsx(
        YA,
        {
          origem: T,
          estado: f,
          executar: d,
          segurancaPonte: p,
          teste: { podeEnviar: R.podeEnviar, estado: R.estado, seguranca: R.seguranca, enviar: R.enviar }
        }
      )
    ] }) }),
    /* @__PURE__ */ i.jsx("p", { className: "real-rodape", children: "Modo Manual: pare a demonstração, gire SETUP e habilite Servo antes de JOG ou Home. JOG altera apenas posições fictícias, 0,5 mm por clique. Calcular/Salvar permanecem bloqueados sem algoritmo validado. Em Ponte G2, ausência de telemetria torna os sinais desconhecidos. No Teste START/STOP, só o mock local recebe comandos e confirma o estado." })
  ] });
}
const qA = ["start", "stop", "reset", "emergencia"], En = "unidade1-grupo2", wA = 1;
let ao = null;
function fr(o) {
  ao = o;
}
function oh(o, r = () => /* @__PURE__ */ new Date()) {
  if (!qA.includes(o)) return { ok: !1, motivo: "ação desconhecida" };
  if (!ao) return { ok: !1, motivo: "sem conexão registrada" };
  if (ao.readyState !== wA) return { ok: !1, motivo: "conexão não está aberta" };
  const f = { origem: En, acao: o, timestamp: r().toISOString() };
  try {
    ao.send(JSON.stringify({ tipo: "comando", comando: f }));
  } catch (d) {
    return { ok: !1, motivo: "falha ao enviar: " + (d instanceof Error ? d.message : "erro desconhecido") };
  }
  return console.log("[comando]", f), { ok: !0, comando: f };
}
const QA = {
  pendente: null,
  auditoria: [],
  emergenciaTravada: !1,
  aviso: null
}, ch = 500;
function Ws(o, r) {
  return o.map((f) => f.id === r.id ? r : f);
}
function er(o, r, f, d) {
  return {
    ...o,
    estado: r,
    motivo: d,
    finalizadoEm: new Date(f).toISOString(),
    latenciaMs: f - Date.parse(o.instante)
  };
}
function ZA(o, r) {
  switch (r.tipo) {
    case "SOLICITADO": {
      let f = o.auditoria;
      if (o.pendente) {
        if (r.acao !== "emergencia") return o;
        f = Ws(f, er(o.pendente, "REJEITADO", r.agora, "interrompido pela emergência"));
      }
      const d = {
        id: r.id,
        origem: r.origem,
        acao: r.acao,
        instante: new Date(r.agora).toISOString(),
        estado: "PENDENTE"
      };
      return {
        ...o,
        pendente: d,
        auditoria: [d, ...f].slice(0, ch),
        emergenciaTravada: o.emergenciaTravada || r.acao === "emergencia",
        aviso: null
      };
    }
    case "BLOQUEADO": {
      const f = new Date(r.agora).toISOString(), d = {
        id: r.id,
        origem: r.origem,
        acao: r.acao,
        instante: f,
        estado: "REJEITADO",
        finalizadoEm: f,
        latenciaMs: 0,
        motivo: r.motivo
      };
      return {
        ...o,
        auditoria: [d, ...o.auditoria].slice(0, ch),
        emergenciaTravada: o.emergenciaTravada || r.acao === "emergencia",
        aviso: r.acao === "emergencia" ? "A emergência NÃO foi transmitida (" + r.motivo + "). Use o botão físico de emergência." : "Comando não enviado: " + r.motivo + "."
      };
    }
    case "CONFIRMADO": {
      if (!o.pendente || o.pendente.id !== r.id) return o;
      const f = er(o.pendente, "CONFIRMADO", r.agora);
      return { ...o, pendente: null, auditoria: Ws(o.auditoria, f), aviso: null };
    }
    case "REJEITADO": {
      if (!o.pendente || o.pendente.id !== r.id) return o;
      const f = er(o.pendente, "REJEITADO", r.agora, r.motivo), d = f.acao === "emergencia" ? "A emergência não foi confirmada pela telemetria. Use o botão físico de emergência." : "Sem confirmação da máquina: " + r.motivo + ". O botão foi reabilitado.";
      return { ...o, pendente: null, auditoria: Ws(o.auditoria, f), aviso: d };
    }
    case "TRAVAR_EMERGENCIA":
      return { ...o, emergenciaTravada: !0 };
    case "DESTRAVAR_EMERGENCIA":
      return { ...o, emergenciaTravada: !1 };
    case "AVISO":
      return { ...o, aviso: r.texto };
  }
}
function KA(o, r = /* @__PURE__ */ new Date()) {
  return JSON.stringify({
    modulo: "G2 - IHM Siemens e botoeira",
    exportadoEm: r.toISOString(),
    total: o.length,
    registros: [...o].reverse()
    // ordem cronológica
  }, null, 2);
}
const dr = ["estoque", "processo", "montagem", "expedicao"], An = "processo", JA = 5e3, IA = 3e3, ar = (o) => o !== null && typeof o == "object" && !Array.isArray(o);
function xh(o) {
  if (!ar(o) || typeof o.timestamp != "string" || !ar(o.estacoes) || !Number.isFinite(Date.parse(o.timestamp))) return null;
  const r = {};
  for (const f of dr) {
    const d = o.estacoes[f];
    ar(d) && (r[f] = { status: typeof d.status == "string" ? d.status : void 0 });
  }
  return { timestamp: o.timestamp, estacoes: r };
}
function bl(o, r) {
  return o?.estacoes[r]?.status;
}
function Sn(o) {
  return dr.some((r) => bl(o, r) === "EMERGENCIA");
}
function PA(o, r) {
  if (!r) return !1;
  switch (o) {
    case "start":
      return bl(r, An) === "OPERANDO";
    case "stop":
      return bl(r, An) === "AGUARDANDO";
    case "reset":
      return !Sn(r) && bl(r, An) !== void 0;
    case "emergencia":
      return Sn(r);
  }
}
function FA(o, r, f) {
  if (!r || f) return { start: !1, stop: !1, reset: !1 };
  if (Sn(o)) return { start: !1, stop: !1, reset: !0 };
  const d = bl(o, An);
  return { start: d === "AGUARDANDO", stop: d === "OPERANDO", reset: !0 };
}
const or = "smart40:telemetria", sh = [1e3, 2e3, 4e3, 8e3];
let uo = { estado: "DESLIGADO", endereco: "ws://localhost:8094/smart40", mensagem: "Shell local desligado." };
const cr = /* @__PURE__ */ new Set();
let Tl = null, to = null, Ou = 0, yu = !1;
function pn(o) {
  uo = { ...uo, ...o }, cr.forEach((r) => r());
}
function kA(o, r = !1) {
  let f;
  try {
    f = new URL(o.trim());
  } catch {
    throw new Error("Endereço WebSocket inválido.");
  }
  if (!["ws:", "wss:"].includes(f.protocol)) throw new Error("Use ws:// ou wss://.");
  if (f.username || f.password || f.search) throw new Error("Não coloque usuário, senha ou token na URL.");
  const d = ["localhost", "127.0.0.1"].includes(f.hostname);
  if (f.protocol === "ws:" && !d) throw new Error("ws:// só no próprio computador; fora dele use wss://.");
  if (r && f.protocol !== "wss:") throw new Error("Página HTTPS exige wss://.");
  return f.toString();
}
function mr() {
  fr(null);
  const o = Tl;
  if (Tl = null, o) {
    o.onopen = o.onmessage = o.onerror = o.onclose = null;
    try {
      o.close();
    } catch {
    }
  }
  to !== null && window.clearTimeout(to), to = null;
}
function rh(o) {
  if (mr(), !yu) return;
  const r = sh[Math.min(Ou, sh.length - 1)];
  Ou++, pn({ estado: "RECONECTANDO", mensagem: `${o} Nova tentativa em ${r / 1e3} s.` }), to = window.setTimeout(Rh, r);
}
function Rh() {
  let o;
  try {
    o = kA(uo.endereco, window.location.protocol === "https:");
  } catch (f) {
    yu = !1, pn({ estado: "ERRO", mensagem: f.message });
    return;
  }
  mr(), pn({ estado: Ou > 0 ? "RECONECTANDO" : "CONECTANDO", mensagem: "Conectando ao simulador..." });
  const r = new WebSocket(o);
  Tl = r, r.onopen = () => {
    Tl === r && (Ou = 0, fr(r), pn({ estado: "CONECTADO", mensagem: "Conectado. Socket registrado no barramento de comandos." }));
  }, r.onmessage = (f) => {
    if (Tl !== r || typeof f.data != "string") return;
    let d;
    try {
      d = JSON.parse(f.data);
    } catch {
      return;
    }
    xh(d) && window.dispatchEvent(new CustomEvent(or, { detail: d }));
  }, r.onerror = () => {
    Tl === r && rh("Falha de comunicação.");
  }, r.onclose = () => {
    Tl === r && rh("Conexão perdida.");
  };
}
const Eu = {
  obter: () => uo,
  assinar(o) {
    return cr.add(o), () => {
      cr.delete(o);
    };
  },
  definirEndereco(o) {
    yu || pn({ endereco: o });
  },
  conectar() {
    yu = !0, Ou = 0, Rh();
  },
  desconectar() {
    yu = !1, mr(), pn({ estado: "DESLIGADO", mensagem: "Shell local desligado." });
  }
}, jh = _.createContext(null);
let $A = 0;
const fh = () => `cmd-${Date.now().toString(36)}-${(++$A).toString(36)}`;
function WA({ children: o }) {
  const [r, f] = _.useReducer(ZA, QA), [d, T] = _.useState(null), [b, M] = _.useState(0), [G, C] = _.useState(() => Date.now()), R = _.useRef(r);
  R.current = r, _.useEffect(() => {
    const K = window.setInterval(() => C(Date.now()), 250), le = (V) => {
      const ce = xh(V.detail);
      if (!ce) return;
      const pe = Date.now();
      T(ce), M(pe);
      const w = R.current;
      Sn(ce) && !w.emergenciaTravada && f({ tipo: "TRAVAR_EMERGENCIA" });
      const W = w.pendente;
      W && PA(W.acao, ce) && (f({ tipo: "CONFIRMADO", id: W.id, agora: pe }), W.acao === "reset" && !Sn(ce) && f({ tipo: "DESTRAVAR_EMERGENCIA" }));
    };
    return window.addEventListener(or, le), () => {
      window.clearInterval(K), window.removeEventListener(or, le);
    };
  }, []), _.useEffect(() => {
    const K = r.pendente;
    if (!K) return;
    const le = Math.max(0, Date.parse(K.instante) + JA - Date.now()), V = window.setTimeout(() => f({
      tipo: "REJEITADO",
      id: K.id,
      motivo: "tempo esgotado (5 s)",
      agora: Date.now()
    }), le);
    return () => window.clearTimeout(V);
  }, [r.pendente]);
  const z = d !== null && G - b <= IA, p = Sn(d), j = r.emergenciaTravada || z && p, H = FA(d, z, r.pendente !== null), $ = j ? { start: !1, stop: !1, reset: H.reset } : H, te = _.useCallback((K) => {
    const le = fh(), V = Date.now();
    if (R.current.pendente) {
      f({ tipo: "BLOQUEADO", id: le, origem: En, acao: K, motivo: "há um comando PENDENTE", agora: V });
      return;
    }
    const ce = oh(K);
    ce.ok ? f({ tipo: "SOLICITADO", id: le, origem: En, acao: K, agora: V }) : f({ tipo: "BLOQUEADO", id: le, origem: En, acao: K, motivo: ce.motivo, agora: V });
  }, []), ne = _.useCallback(() => {
    f({ tipo: "TRAVAR_EMERGENCIA" });
    const K = fh(), le = Date.now(), V = oh("emergencia");
    V.ok ? f({ tipo: "SOLICITADO", id: K, origem: En, acao: "emergencia", agora: le }) : f({ tipo: "BLOQUEADO", id: K, origem: En, acao: "emergencia", motivo: V.motivo, agora: le });
  }, []), he = _.useMemo(() => ({
    estado: r,
    telemetria: d,
    telemetriaAtual: z,
    emEmergencia: p,
    travado: j,
    permitidos: $,
    solicitar: te,
    acionarEmergencia: ne
  }), [r, d, z, p, j, $.start, $.stop, $.reset, te, ne]);
  return /* @__PURE__ */ i.jsx(jh.Provider, { value: he, children: o });
}
function Ch() {
  const o = _.useContext(jh);
  if (!o) throw new Error("usarComandos precisa estar dentro de <ProvedorComandos>.");
  return o;
}
function dh(o, r) {
  const [f, d] = _.useState(!1), T = _.useRef(null), b = _.useRef(r);
  b.current = r;
  const M = _.useCallback(() => {
    T.current !== null && window.clearTimeout(T.current), T.current = null, d(!1);
  }, []), G = _.useCallback(() => {
    if (T.current === null) {
      d(!0), T.current = window.setTimeout(() => {
        T.current = null, d(!1);
      }, o);
      return;
    }
    M(), b.current();
  }, [o, M]);
  return _.useEffect(() => M, [M]), { armado: f, clicar: G, desarmar: M };
}
const mh = { start: "START", stop: "STOP", reset: "RESET", emergencia: "EMERGÊNCIA" }, eS = { estoque: "Estoque", processo: "Processo", montagem: "Montagem", expedicao: "Expedição" }, aS = [
  { botao: "Start", acao: "Iniciar ciclo", variavel: "DB1.DBX0.0 (exemplo)", seguranca: "Confirmação em dois passos" },
  { botao: "Stop", acao: "Parar ciclo", variavel: "DB1.DBX0.1 (exemplo)", seguranca: "Disponível com a estação operando" },
  { botao: "Reset", acao: "Reiniciar falha", variavel: "DB1.DBX0.2 (exemplo)", seguranca: "Dois passos; único comando em emergência" },
  { botao: "Emergência", acao: "Parada de emergência", variavel: "DB1.DBX0.3 (exemplo)", seguranca: "Fail-safe; prevalece sobre tudo" }
];
function tS(o) {
  const r = new Blob([KA(o)], { type: "application/json" }), f = URL.createObjectURL(r), d = document.createElement("a");
  d.href = f, d.download = `auditoria-g2-${(/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-")}.json`, d.click(), setTimeout(() => URL.revokeObjectURL(f), 1e3);
}
function vh(o) {
  return o ? new Date(o).toLocaleTimeString("pt-BR", { hour12: !1 }) + "." + String(new Date(o).getMilliseconds()).padStart(3, "0") : "—";
}
function lS() {
  const o = Ch(), r = _.useSyncExternalStore(Eu.assinar, Eu.obter), f = dh(3e3, () => o.solicitar("start")), d = dh(5e3, () => o.solicitar("reset")), { desarmar: T } = f, { desarmar: b } = d;
  _.useEffect(() => {
    o.permitidos.start || T();
  }, [o.permitidos.start, T]), _.useEffect(() => {
    o.permitidos.reset || b();
  }, [o.permitidos.reset, b]);
  const M = r.estado === "CONECTADO" || r.estado === "CONECTANDO" || r.estado === "RECONECTANDO", G = o.estado.pendente, C = bl(o.telemetria, An);
  return /* @__PURE__ */ i.jsxs("section", { className: "s3-comandos", "aria-label": "Comandos da botoeira — Sprint 3", children: [
    o.travado && /* @__PURE__ */ i.jsxs("div", { className: "s3-faixa", role: "alert", children: [
      "BANCADA EM EMERGÊNCIA - comandos bloqueados",
      /* @__PURE__ */ i.jsx("small", { children: "Só o RESET (dois passos) pode ser enviado. A interface só destrava com reset confirmado pela telemetria." })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "s3-aviso-topo", children: [
      /* @__PURE__ */ i.jsx("strong", { children: "SPRINT 3 · COMANDOS · SIMULADOR" }),
      /* @__PURE__ */ i.jsx("span", { children: "O controle remoto envia a intenção; quem executa é o CLP. Os endereços reais dos bits ainda precisam ser confirmados no programa carregado." })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "s3-cartao s3-shell", children: [
      /* @__PURE__ */ i.jsxs("label", { children: [
        "Conexão (papel do App Shell em modo isolado)",
        /* @__PURE__ */ i.jsx(
          "input",
          {
            type: "url",
            spellCheck: !1,
            value: r.endereco,
            disabled: M,
            onChange: (R) => Eu.definirEndereco(R.target.value),
            "aria-label": "Endereço WebSocket do simulador de comandos"
          }
        )
      ] }),
      M ? /* @__PURE__ */ i.jsx("button", { type: "button", onClick: Eu.desconectar, children: "Desconectar" }) : /* @__PURE__ */ i.jsx("button", { type: "button", className: "principal", onClick: Eu.conectar, children: "Conectar" }),
      /* @__PURE__ */ i.jsxs("p", { role: "status", children: [
        /* @__PURE__ */ i.jsx("b", { className: r.estado === "CONECTADO" ? "ok" : "nao", children: r.estado }),
        " ",
        r.mensagem
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "s3-grade", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "s3-cartao", children: [
        /* @__PURE__ */ i.jsx("h2", { children: "Estações (telemetria)" }),
        /* @__PURE__ */ i.jsx("p", { className: o.telemetriaAtual ? "s3-tel ok" : "s3-tel nao", children: o.telemetriaAtual ? "Telemetria atual" : "Sem telemetria atual — comandos bloqueados" }),
        /* @__PURE__ */ i.jsx("ul", { className: "s3-estacoes", children: dr.map((R) => {
          const z = o.telemetriaAtual ? bl(o.telemetria, R) : void 0;
          return /* @__PURE__ */ i.jsxs("li", { className: "st-" + (z ?? "NA").toLowerCase(), children: [
            /* @__PURE__ */ i.jsxs("span", { children: [
              eS[R],
              R === An ? " · alvo" : ""
            ] }),
            /* @__PURE__ */ i.jsx("strong", { children: z ?? "Não informado" })
          ] }, R);
        }) })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "s3-cartao", children: [
        /* @__PURE__ */ i.jsx("h2", { children: "Botoeira" }),
        /* @__PURE__ */ i.jsxs("div", { className: "s3-botoes", children: [
          /* @__PURE__ */ i.jsx("button", { type: "button", className: "s3-bt verde" + (f.armado ? " armado" : ""), disabled: !o.permitidos.start, onClick: f.clicar, children: f.armado ? "CONFIRMAR START?" : "START" }),
          /* @__PURE__ */ i.jsx("button", { type: "button", className: "s3-bt vermelho", disabled: !o.permitidos.stop, onClick: () => o.solicitar("stop"), children: "STOP" }),
          /* @__PURE__ */ i.jsx("button", { type: "button", className: "s3-bt azul" + (d.armado ? " armado" : ""), disabled: !o.permitidos.reset, onClick: d.clicar, children: d.armado ? "CONFIRMAR RESET?" : "RESET" })
        ] }),
        /* @__PURE__ */ i.jsx("p", { className: "s3-estado-cmd", role: "status", "aria-live": "polite", children: G ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          "⏳ ",
          mh[G.acao],
          " ",
          /* @__PURE__ */ i.jsx("b", { children: "PENDENTE" }),
          " — aguardando a máquina confirmar (pode levar até 2 s; limite 5 s)."
        ] }) : C ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          "Processo: ",
          /* @__PURE__ */ i.jsx("b", { children: C }),
          ". ",
          f.armado ? "Clique de novo em até 3 s para confirmar." : d.armado ? "Clique de novo em até 5 s para confirmar." : ""
        ] }) : "Sem estado da estação." }),
        o.estado.aviso && /* @__PURE__ */ i.jsx("p", { className: "s3-aviso", role: "alert", children: o.estado.aviso })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "s3-cartao", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "s3-titulo-linha", children: [
        /* @__PURE__ */ i.jsx("h2", { children: "Trilha de auditoria (últimos 10)" }),
        /* @__PURE__ */ i.jsxs("button", { type: "button", disabled: o.estado.auditoria.length === 0, onClick: () => tS(o.estado.auditoria), children: [
          "Exportar JSON (",
          o.estado.auditoria.length,
          ")"
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("table", { className: "s3-tabela", children: [
        /* @__PURE__ */ i.jsx("thead", { children: /* @__PURE__ */ i.jsxs("tr", { children: [
          /* @__PURE__ */ i.jsx("th", { children: "Clique" }),
          /* @__PURE__ */ i.jsx("th", { children: "Comando" }),
          /* @__PURE__ */ i.jsx("th", { children: "Estado" }),
          /* @__PURE__ */ i.jsx("th", { children: "Confirmação" }),
          /* @__PURE__ */ i.jsx("th", { children: "Δ ms" }),
          /* @__PURE__ */ i.jsx("th", { children: "Motivo" })
        ] }) }),
        /* @__PURE__ */ i.jsxs("tbody", { children: [
          o.estado.auditoria.slice(0, 10).map((R) => /* @__PURE__ */ i.jsxs("tr", { className: "est-" + R.estado.toLowerCase(), children: [
            /* @__PURE__ */ i.jsx("td", { children: vh(R.instante) }),
            /* @__PURE__ */ i.jsx("td", { children: mh[R.acao] }),
            /* @__PURE__ */ i.jsx("td", { children: R.estado }),
            /* @__PURE__ */ i.jsx("td", { children: vh(R.finalizadoEm) }),
            /* @__PURE__ */ i.jsx("td", { children: R.latenciaMs ?? "—" }),
            /* @__PURE__ */ i.jsx("td", { children: R.motivo ?? "" })
          ] }, R.id)),
          o.estado.auditoria.length === 0 && /* @__PURE__ */ i.jsx("tr", { children: /* @__PURE__ */ i.jsx("td", { colSpan: 6, children: "Nenhum comando ainda." }) })
        ] })
      ] }),
      /* @__PURE__ */ i.jsx("small", { children: "Sem registro não dá para investigar por que a máquina parou: cada comando fica com origem, ação, instante e estado final." })
    ] }),
    /* @__PURE__ */ i.jsxs("details", { className: "s3-cartao", children: [
      /* @__PURE__ */ i.jsx("summary", { children: "Mapeamento botão → bit (6.1) — pendente de validação" }),
      /* @__PURE__ */ i.jsxs("table", { className: "s3-tabela", children: [
        /* @__PURE__ */ i.jsx("thead", { children: /* @__PURE__ */ i.jsxs("tr", { children: [
          /* @__PURE__ */ i.jsx("th", { children: "Botão" }),
          /* @__PURE__ */ i.jsx("th", { children: "Ação" }),
          /* @__PURE__ */ i.jsx("th", { children: "Variável no CLP" }),
          /* @__PURE__ */ i.jsx("th", { children: "Segurança" })
        ] }) }),
        /* @__PURE__ */ i.jsx("tbody", { children: aS.map((R) => /* @__PURE__ */ i.jsxs("tr", { children: [
          /* @__PURE__ */ i.jsx("td", { children: R.botao }),
          /* @__PURE__ */ i.jsx("td", { children: R.acao }),
          /* @__PURE__ */ i.jsx("td", { children: R.variavel }),
          /* @__PURE__ */ i.jsx("td", { children: R.seguranca })
        ] }, R.botao)) })
      ] }),
      /* @__PURE__ */ i.jsx("small", { children: "Em 18/11 a escrita em DB101,X1.0 (tabela antiga do Node-RED) foi aceita pelo CLP mas não parou a esteira: o DB101 da tabela não corresponde ao programa atual. Os bits reais saem do projeto TIA e precisam da assinatura do instrutor." })
    ] })
  ] });
}
function nS() {
  const { acionarEmergencia: o, travado: r } = Ch();
  return /* @__PURE__ */ i.jsxs(
    "button",
    {
      type: "button",
      className: "s3-emergencia" + (r ? " travado" : ""),
      "aria-label": r ? "Emergência acionada. Interface travada até reset em dois passos." : "Acionar parada de emergência",
      onClick: o,
      children: [
        /* @__PURE__ */ i.jsx("span", { "aria-hidden": "true", children: "STOP" }),
        /* @__PURE__ */ i.jsx("small", { "aria-hidden": "true", children: r ? "TRAVADO" : "EMERGÊNCIA" })
      ]
    }
  );
}
function uS() {
  const { maquina: o, enviar: r, fonte: f, conectar: d, desconectar: T, usarLocal: b } = qE(), [M, G] = _.useState(/* @__PURE__ */ new Date()), [C, R] = _.useState("REAL"), [z, p] = _.useState(!1), j = _.useRef(null);
  return _.useEffect(() => {
    const H = window.setInterval(() => G(/* @__PURE__ */ new Date()), 1e3), $ = () => p(!!document.fullscreenElement);
    return document.addEventListener("fullscreenchange", $), () => {
      window.clearInterval(H), document.removeEventListener("fullscreenchange", $);
    };
  }, []), /* @__PURE__ */ i.jsx(WA, { children: /* @__PURE__ */ i.jsxs("div", { className: "ihm-smart40", ref: j, children: [
    /* @__PURE__ */ i.jsxs("header", { className: "ihm-barra-superior", children: [
      /* @__PURE__ */ i.jsxs("a", { className: "ihm-identidade", href: "#painel", "aria-label": "Ir para o painel de controle", children: [
        /* @__PURE__ */ i.jsx(gh, {}),
        /* @__PURE__ */ i.jsxs("div", { children: [
          /* @__PURE__ */ i.jsxs("strong", { children: [
            "SMART ",
            /* @__PURE__ */ i.jsx("b", { children: "4.0" })
          ] }),
          /* @__PURE__ */ i.jsx("span", { children: "Estação de controle" })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "ihm-contexto", children: [
        /* @__PURE__ */ i.jsx("span", { children: "GRUPO 02" }),
        /* @__PURE__ */ i.jsx("i", {}),
        /* @__PURE__ */ i.jsx("span", { children: "IHM SIEMENS" })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "ihm-ferramentas", children: [
        /* @__PURE__ */ i.jsxs("span", { className: `ihm-simulacao ${f.estadoConexao === "CONECTADO" ? "conectado" : ""}`, children: [
          /* @__PURE__ */ i.jsx("i", {}),
          C === "REAL" ? "Réplica visual · sem comandos reais" : C === "PONTE" ? "Ponte G2 · 4 estações" : C === "LEITURA" ? "Leitura de teste G2" : C === "COMANDOS" ? "Comandos · simulador" : Eh[f.estadoConexao]
        ] }),
        document.fullscreenEnabled && /* @__PURE__ */ i.jsx("button", { "aria-label": z ? "Sair da tela cheia" : "Abrir tela cheia", onClick: async () => {
          try {
            document.fullscreenElement ? await document.exitFullscreen() : await j.current?.requestFullscreen();
          } catch {
          }
        }, children: /* @__PURE__ */ i.jsx(He, { nome: "expandir", tamanho: 19 }) })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("main", { className: "ihm-principal", id: "painel", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "ihm-titulo-pagina", children: [
        /* @__PURE__ */ i.jsxs("div", { children: [
          /* @__PURE__ */ i.jsx("span", { className: "ihm-sobretitulo", children: "PAINEL DO OPERADOR" }),
          /* @__PURE__ */ i.jsx("h1", { children: C === "REAL" ? "IHM física Siemens · Smart 4.0" : C === "PONTE" ? "Monitoramento das quatro estações" : C === "LEITURA" ? "Leitura dos sinais do G2" : C === "COMANDOS" ? "Botoeira de comando · Sprint 3" : "Controle da estação" }),
          /* @__PURE__ */ i.jsx("p", { children: C === "REAL" ? "Reprodução das telas fotografadas da máquina e de sua botoeira, sem comandos reais." : C === "PONTE" ? "Leitura de Estoque, Processo, Montagem e Expedição por uma única ponte." : C === "LEITURA" ? "Acompanhe sinais de teste com os nomes das variáveis do Node-RED." : C === "COMANDOS" ? "Start, Stop, Reset e emergência com confirmação pela telemetria, testados no simulador." : "Interface digital da IHM e da botoeira de segurança." })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "ihm-estado-global", children: [
          /* @__PURE__ */ i.jsx("span", { children: "ESTADO GLOBAL" }),
          C !== "SIMULADOR" ? /* @__PURE__ */ i.jsx("span", { className: "ihm-etiqueta neutro", children: C === "REAL" ? "Demonstração visual" : C === "COMANDOS" ? "Comandos · simulador" : "Somente leitura" }) : f.disponivel ? /* @__PURE__ */ i.jsx(wE, { estado: o.estado }) : /* @__PURE__ */ i.jsx("span", { className: "ihm-etiqueta neutro", children: "Estado indisponível" })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("nav", { className: "ihm-escolha-fonte", "aria-label": "Ambientes do Grupo 2", children: [
        /* @__PURE__ */ i.jsx("button", { "aria-pressed": C === "REAL", onClick: () => {
          b(), R("REAL");
        }, children: "Sprint 2 · IHM real (réplica)" }),
        /* @__PURE__ */ i.jsx("button", { "aria-pressed": C === "SIMULADOR", onClick: () => R("SIMULADOR"), children: "Sprint 1 · Simulador" }),
        /* @__PURE__ */ i.jsx("button", { "aria-pressed": C === "LEITURA", onClick: () => {
          b(), R("LEITURA");
        }, children: "Sprint 2 · Leitura de sinais" }),
        /* @__PURE__ */ i.jsx("button", { "aria-pressed": C === "PONTE", onClick: () => {
          b(), R("PONTE");
        }, children: "Sprint 2 · Ponte Node-RED" }),
        /* @__PURE__ */ i.jsx("button", { "aria-pressed": C === "COMANDOS", onClick: () => {
          b(), R("COMANDOS");
        }, children: "Sprint 3 · Comandos" })
      ] }),
      C === "REAL" ? /* @__PURE__ */ i.jsx(XA, {}) : C === "SIMULADOR" ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
        /* @__PURE__ */ i.jsx(FE, { fonte: f, conectar: d, desconectar: T, usarLocal: b }),
        /* @__PURE__ */ i.jsxs("div", { className: "ihm-gabinete", children: [
          /* @__PURE__ */ i.jsxs("div", { className: "ihm-legendas-gabinete", children: [
            /* @__PURE__ */ i.jsxs("span", { children: [
              /* @__PURE__ */ i.jsx("b", { children: "01" }),
              " INTERFACE IHM · SIMATIC"
            ] }),
            /* @__PURE__ */ i.jsxs("span", { children: [
              /* @__PURE__ */ i.jsx("b", { children: "02" }),
              " BOTOEIRA DE CONTROLE"
            ] })
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: "ihm-equipamento", children: [
            /* @__PURE__ */ i.jsx(IE, { maquina: o, enviar: r, fonte: f }),
            /* @__PURE__ */ i.jsx(PE, { maquina: o, enviar: r, fonte: f })
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: `ihm-feedback ${o.estado === "EMERGENCIA" ? "emergencia" : o.estado === "FALHA_SEGURANCA" ? "falha" : ""}`, children: [
            /* @__PURE__ */ i.jsx("div", { className: "ihm-feedback-icone", children: /* @__PURE__ */ i.jsx(He, { nome: o.estado === "EMERGENCIA" || o.estado === "FALHA_SEGURANCA" ? "alarme" : "informacao", tamanho: 18 }) }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("span", { children: "MENSAGEM DO SISTEMA" }),
              /* @__PURE__ */ i.jsx("p", { role: "status", "aria-live": "polite", children: o.mensagem })
            ] }),
            /* @__PURE__ */ i.jsx("time", { dateTime: M.toISOString(), children: M.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" }) })
          ] })
        ] })
      ] }) : C === "LEITURA" ? /* @__PURE__ */ i.jsx(aA, {}) : C === "COMANDOS" ? /* @__PURE__ */ i.jsx(lS, {}) : /* @__PURE__ */ i.jsx(mA, {}),
      /* @__PURE__ */ i.jsxs("footer", { className: "ihm-rodape-pagina", children: [
        /* @__PURE__ */ i.jsxs("span", { children: [
          /* @__PURE__ */ i.jsx(He, { nome: "escudo", tamanho: 14 }),
          C === "REAL" ? "Réplica visual sem comunicação com a planta · Comandos desabilitados" : C === "PONTE" ? "Ponte G2 · Somente leitura · Conexão à planta ainda não homologada" : C === "LEITURA" ? "Aquisição G2 · Fonte local de teste · Sem conexão com a planta" : C === "COMANDOS" ? "Comandos G2 · Simulador local · A emergência física prevalece sobre qualquer comando da tela" : f.remota ? "Simulador WebSocket · Sem conexão com a planta física" : "Ambiente de simulação local · Sem conexão com a planta"
        ] }),
        /* @__PURE__ */ i.jsxs("span", { children: [
          "SMART 4.0 ",
          /* @__PURE__ */ i.jsx("i", {}),
          "Grupo 2 — IHM / Botões"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ i.jsx(nS, {})
  ] }) });
}
const io = /* @__PURE__ */ new Map();
async function iS() {
}
async function oS({ domElement: o, socket: r }) {
  if (r && fr(r), !o) throw new Error("Informe domElement para montar a IHM.");
  if (io.has(o)) return;
  const f = LE.createRoot(o);
  io.set(o, f), f.render(/* @__PURE__ */ i.jsx(uS, {}));
}
async function cS({ domElement: o }) {
  io.get(o)?.unmount(), io.delete(o);
}
export {
  iS as bootstrap,
  oS as mount,
  fr as registrarSocket,
  cS as unmount
};
//# sourceMappingURL=painel-ihm.js.map
