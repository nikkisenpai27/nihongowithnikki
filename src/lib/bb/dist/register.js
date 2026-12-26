var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a3, b3) => {
  for (var prop in b3 || (b3 = {}))
    if (__hasOwnProp.call(b3, prop))
      __defNormalProp(a3, prop, b3[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b3)) {
      if (__propIsEnum.call(b3, prop))
        __defNormalProp(a3, prop, b3[prop]);
    }
  return a3;
};
var __spreadProps = (a3, b3) => __defProps(a3, __getOwnPropDescs(b3));
var __publicField = (obj, key, value) => (obj[typeof key !== "symbol" ? key + "" : key] = value, value);
var _a, _b, _c, _d, _e, _f;
var __defProp2 = Object.defineProperty;
var __returnValue = (v2) => v2;
function __exportSetter(name, newValue) {
  this[name] = __returnValue.bind(null, newValue);
}
var __export = (target, all) => {
  for (var name in all)
    __defProp2(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true,
      set: __exportSetter.bind(all, name)
    });
};
var __legacyDecorateClassTS = function(decorators, target, key, desc) {
  var c4 = arguments.length, r5 = c4 < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d3;
  if (typeof Reflect === "object" && typeof Reflect.decorate === "function")
    r5 = Reflect.decorate(decorators, target, key, desc);
  else
    for (var i5 = decorators.length - 1; i5 >= 0; i5--)
      if (d3 = decorators[i5])
        r5 = (c4 < 3 ? d3(r5) : c4 > 3 ? d3(target, key, r5) : d3(target, key)) || r5;
  return c4 > 3 && r5 && Object.defineProperty(target, key, r5), r5;
};
var __esm = (fn, res) => () => (fn && (res = fn(fn = 0)), res);
var exports_lucide_stub = {};
__export(exports_lucide_stub, {
  default: () => lucide_stub_default
});
var lucideStub, lucide_stub_default;
var init_lucide_stub = __esm(() => {
  lucideStub = {};
  lucide_stub_default = lucideStub;
});
var t = (t22) => (e3, o6) => {
  o6 !== void 0 ? o6.addInitializer(() => {
    customElements.define(t22, e3);
  }) : customElements.define(t22, e3);
};
var t2 = globalThis;
var e = t2.ShadowRoot && (t2.ShadyCSS === void 0 || t2.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
var s = /* @__PURE__ */ Symbol();
var o = /* @__PURE__ */ new WeakMap();
class n {
  constructor(t32, e22, o22) {
    if (this._$cssResult$ = true, o22 !== s)
      throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t32, this.t = e22;
  }
  get styleSheet() {
    let t32 = this.o;
    const s22 = this.t;
    if (e && t32 === void 0) {
      const e22 = s22 !== void 0 && s22.length === 1;
      e22 && (t32 = o.get(s22)), t32 === void 0 && ((this.o = t32 = new CSSStyleSheet()).replaceSync(this.cssText), e22 && o.set(s22, t32));
    }
    return t32;
  }
  toString() {
    return this.cssText;
  }
}
var r = (t32) => new n(typeof t32 == "string" ? t32 : t32 + "", void 0, s);
var i = (t32, ...e22) => {
  const o22 = t32.length === 1 ? t32[0] : e22.reduce((e3, s22, o32) => e3 + ((t4) => {
    if (t4._$cssResult$ === true)
      return t4.cssText;
    if (typeof t4 == "number")
      return t4;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t4 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s22) + t32[o32 + 1], t32[0]);
  return new n(o22, t32, s);
};
var S = (s22, o22) => {
  if (e)
    s22.adoptedStyleSheets = o22.map((t32) => t32 instanceof CSSStyleSheet ? t32 : t32.styleSheet);
  else
    for (const e22 of o22) {
      const o32 = document.createElement("style"), n22 = t2.litNonce;
      n22 !== void 0 && o32.setAttribute("nonce", n22), o32.textContent = e22.cssText, s22.appendChild(o32);
    }
};
var c = e ? (t32) => t32 : (t32) => t32 instanceof CSSStyleSheet ? ((t4) => {
  let e22 = "";
  for (const s22 of t4.cssRules)
    e22 += s22.cssText;
  return r(e22);
})(t32) : t32;
var { is: i2, defineProperty: e2, getOwnPropertyDescriptor: h, getOwnPropertyNames: r2, getOwnPropertySymbols: o2, getPrototypeOf: n2 } = Object;
var a = globalThis;
var c2 = a.trustedTypes;
var l = c2 ? c2.emptyScript : "";
var p = a.reactiveElementPolyfillSupport;
var d = (t32, s22) => t32;
var u = { toAttribute(t32, s22) {
  switch (s22) {
    case Boolean:
      t32 = t32 ? l : null;
      break;
    case Object:
    case Array:
      t32 = t32 == null ? t32 : JSON.stringify(t32);
  }
  return t32;
}, fromAttribute(t32, s22) {
  let i32 = t32;
  switch (s22) {
    case Boolean:
      i32 = t32 !== null;
      break;
    case Number:
      i32 = t32 === null ? null : Number(t32);
      break;
    case Object:
    case Array:
      try {
        i32 = JSON.parse(t32);
      } catch (t4) {
        i32 = null;
      }
  }
  return i32;
} };
var f = (t32, s22) => !i2(t32, s22);
var b = { attribute: true, type: String, converter: u, reflect: false, useDefault: false, hasChanged: f };
(_a = Symbol.metadata) != null ? _a : Symbol.metadata = /* @__PURE__ */ Symbol("metadata"), (_b = a.litPropertyMetadata) != null ? _b : a.litPropertyMetadata = /* @__PURE__ */ new WeakMap();
class y extends HTMLElement {
  static addInitializer(t32) {
    var _a2;
    this._$Ei(), ((_a2 = this.l) != null ? _a2 : this.l = []).push(t32);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t32, s22 = b) {
    if (s22.state && (s22.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t32) && ((s22 = Object.create(s22)).wrapped = true), this.elementProperties.set(t32, s22), !s22.noAccessor) {
      const i32 = /* @__PURE__ */ Symbol(), h22 = this.getPropertyDescriptor(t32, i32, s22);
      h22 !== void 0 && e2(this.prototype, t32, h22);
    }
  }
  static getPropertyDescriptor(t32, s22, i32) {
    var _a2;
    const { get: e3, set: r32 } = (_a2 = h(this.prototype, t32)) != null ? _a2 : { get() {
      return this[s22];
    }, set(t4) {
      this[s22] = t4;
    } };
    return { get: e3, set(s32) {
      const h22 = e3 == null ? void 0 : e3.call(this);
      r32 == null ? void 0 : r32.call(this, s32), this.requestUpdate(t32, h22, i32);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t32) {
    var _a2;
    return (_a2 = this.elementProperties.get(t32)) != null ? _a2 : b;
  }
  static _$Ei() {
    if (this.hasOwnProperty(d("elementProperties")))
      return;
    const t32 = n2(this);
    t32.finalize(), t32.l !== void 0 && (this.l = [...t32.l]), this.elementProperties = new Map(t32.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(d("finalized")))
      return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d("properties"))) {
      const t4 = this.properties, s22 = [...r2(t4), ...o2(t4)];
      for (const i32 of s22)
        this.createProperty(i32, t4[i32]);
    }
    const t32 = this[Symbol.metadata];
    if (t32 !== null) {
      const s22 = litPropertyMetadata.get(t32);
      if (s22 !== void 0)
        for (const [t4, i32] of s22)
          this.elementProperties.set(t4, i32);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t4, s22] of this.elementProperties) {
      const i32 = this._$Eu(t4, s22);
      i32 !== void 0 && this._$Eh.set(i32, t4);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(s22) {
    const i32 = [];
    if (Array.isArray(s22)) {
      const e3 = new Set(s22.flat(1 / 0).reverse());
      for (const s32 of e3)
        i32.unshift(c(s32));
    } else
      s22 !== void 0 && i32.push(c(s22));
    return i32;
  }
  static _$Eu(t32, s22) {
    const i32 = s22.attribute;
    return i32 === false ? void 0 : typeof i32 == "string" ? i32 : typeof t32 == "string" ? t32.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var _a2;
    this._$ES = new Promise((t32) => this.enableUpdating = t32), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (_a2 = this.constructor.l) == null ? void 0 : _a2.forEach((t32) => t32(this));
  }
  addController(t32) {
    var _a2, _b2;
    ((_a2 = this._$EO) != null ? _a2 : this._$EO = /* @__PURE__ */ new Set()).add(t32), this.renderRoot !== void 0 && this.isConnected && ((_b2 = t32.hostConnected) == null ? void 0 : _b2.call(t32));
  }
  removeController(t32) {
    var _a2;
    (_a2 = this._$EO) == null ? void 0 : _a2.delete(t32);
  }
  _$E_() {
    const t32 = /* @__PURE__ */ new Map(), s22 = this.constructor.elementProperties;
    for (const i32 of s22.keys())
      this.hasOwnProperty(i32) && (t32.set(i32, this[i32]), delete this[i32]);
    t32.size > 0 && (this._$Ep = t32);
  }
  createRenderRoot() {
    var _a2;
    const t32 = (_a2 = this.shadowRoot) != null ? _a2 : this.attachShadow(this.constructor.shadowRootOptions);
    return S(t32, this.constructor.elementStyles), t32;
  }
  connectedCallback() {
    var _a2, _b2;
    (_a2 = this.renderRoot) != null ? _a2 : this.renderRoot = this.createRenderRoot(), this.enableUpdating(true), (_b2 = this._$EO) == null ? void 0 : _b2.forEach((t32) => {
      var _a3;
      return (_a3 = t32.hostConnected) == null ? void 0 : _a3.call(t32);
    });
  }
  enableUpdating(t32) {
  }
  disconnectedCallback() {
    var _a2;
    (_a2 = this._$EO) == null ? void 0 : _a2.forEach((t32) => {
      var _a3;
      return (_a3 = t32.hostDisconnected) == null ? void 0 : _a3.call(t32);
    });
  }
  attributeChangedCallback(t32, s22, i32) {
    this._$AK(t32, i32);
  }
  _$ET(t32, s22) {
    var _a2;
    const i32 = this.constructor.elementProperties.get(t32), e3 = this.constructor._$Eu(t32, i32);
    if (e3 !== void 0 && i32.reflect === true) {
      const h22 = (((_a2 = i32.converter) == null ? void 0 : _a2.toAttribute) !== void 0 ? i32.converter : u).toAttribute(s22, i32.type);
      this._$Em = t32, h22 == null ? this.removeAttribute(e3) : this.setAttribute(e3, h22), this._$Em = null;
    }
  }
  _$AK(t32, s22) {
    var _a2, _b2, _c2;
    const i32 = this.constructor, e3 = i32._$Eh.get(t32);
    if (e3 !== void 0 && this._$Em !== e3) {
      const t4 = i32.getPropertyOptions(e3), h22 = typeof t4.converter == "function" ? { fromAttribute: t4.converter } : ((_a2 = t4.converter) == null ? void 0 : _a2.fromAttribute) !== void 0 ? t4.converter : u;
      this._$Em = e3;
      const r32 = h22.fromAttribute(s22, t4.type);
      this[e3] = (_c2 = r32 != null ? r32 : (_b2 = this._$Ej) == null ? void 0 : _b2.get(e3)) != null ? _c2 : r32, this._$Em = null;
    }
  }
  requestUpdate(t32, s22, i32, e3 = false, h22) {
    var _a2, _b2;
    if (t32 !== void 0) {
      const r32 = this.constructor;
      if (e3 === false && (h22 = this[t32]), i32 != null ? i32 : i32 = r32.getPropertyOptions(t32), !(((_a2 = i32.hasChanged) != null ? _a2 : f)(h22, s22) || i32.useDefault && i32.reflect && h22 === ((_b2 = this._$Ej) == null ? void 0 : _b2.get(t32)) && !this.hasAttribute(r32._$Eu(t32, i32))))
        return;
      this.C(t32, s22, i32);
    }
    this.isUpdatePending === false && (this._$ES = this._$EP());
  }
  C(t32, s22, { useDefault: i32, reflect: e3, wrapped: h22 }, r32) {
    var _a2, _b2, _c2;
    i32 && !((_a2 = this._$Ej) != null ? _a2 : this._$Ej = /* @__PURE__ */ new Map()).has(t32) && (this._$Ej.set(t32, (_b2 = r32 != null ? r32 : s22) != null ? _b2 : this[t32]), h22 !== true || r32 !== void 0) || (this._$AL.has(t32) || (this.hasUpdated || i32 || (s22 = void 0), this._$AL.set(t32, s22)), e3 === true && this._$Em !== t32 && ((_c2 = this._$Eq) != null ? _c2 : this._$Eq = /* @__PURE__ */ new Set()).add(t32));
  }
  async _$EP() {
    this.isUpdatePending = true;
    try {
      await this._$ES;
    } catch (t4) {
      Promise.reject(t4);
    }
    const t32 = this.scheduleUpdate();
    return t32 != null && await t32, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var _a2, _b2;
    if (!this.isUpdatePending)
      return;
    if (!this.hasUpdated) {
      if ((_a2 = this.renderRoot) != null ? _a2 : this.renderRoot = this.createRenderRoot(), this._$Ep) {
        for (const [t5, s32] of this._$Ep)
          this[t5] = s32;
        this._$Ep = void 0;
      }
      const t4 = this.constructor.elementProperties;
      if (t4.size > 0)
        for (const [s32, i32] of t4) {
          const { wrapped: t5 } = i32, e3 = this[s32];
          t5 !== true || this._$AL.has(s32) || e3 === void 0 || this.C(s32, void 0, i32, e3);
        }
    }
    let t32 = false;
    const s22 = this._$AL;
    try {
      t32 = this.shouldUpdate(s22), t32 ? (this.willUpdate(s22), (_b2 = this._$EO) == null ? void 0 : _b2.forEach((t4) => {
        var _a3;
        return (_a3 = t4.hostUpdate) == null ? void 0 : _a3.call(t4);
      }), this.update(s22)) : this._$EM();
    } catch (s32) {
      throw t32 = false, this._$EM(), s32;
    }
    t32 && this._$AE(s22);
  }
  willUpdate(t32) {
  }
  _$AE(t32) {
    var _a2;
    (_a2 = this._$EO) == null ? void 0 : _a2.forEach((t4) => {
      var _a3;
      return (_a3 = t4.hostUpdated) == null ? void 0 : _a3.call(t4);
    }), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t32)), this.updated(t32);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t32) {
    return true;
  }
  update(t32) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t4) => this._$ET(t4, this[t4]))), this._$EM();
  }
  updated(t32) {
  }
  firstUpdated(t32) {
  }
}
y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p == null ? void 0 : p({ ReactiveElement: y }), ((_c = a.reactiveElementVersions) != null ? _c : a.reactiveElementVersions = []).push("2.1.2");
var o3 = { attribute: true, type: String, converter: u, reflect: false, hasChanged: f };
var r3 = (t32 = o3, e3, r42) => {
  const { kind: n32, metadata: i32 } = r42;
  let s22 = globalThis.litPropertyMetadata.get(i32);
  if (s22 === void 0 && globalThis.litPropertyMetadata.set(i32, s22 = /* @__PURE__ */ new Map()), n32 === "setter" && ((t32 = Object.create(t32)).wrapped = true), s22.set(r42.name, t32), n32 === "accessor") {
    const { name: o42 } = r42;
    return { set(r5) {
      const n42 = e3.get.call(this);
      e3.set.call(this, r5), this.requestUpdate(o42, n42, t32, true, r5);
    }, init(e42) {
      return e42 !== void 0 && this.C(o42, void 0, t32, e42), e42;
    } };
  }
  if (n32 === "setter") {
    const { name: o42 } = r42;
    return function(r5) {
      const n42 = this[o42];
      e3.call(this, r5), this.requestUpdate(o42, n42, t32, true, r5);
    };
  }
  throw Error("Unsupported decorator location: " + n32);
};
function n3(t32) {
  return (e3, o42) => typeof o42 == "object" ? r3(t32, e3, o42) : ((t4, e42, o52) => {
    const r42 = e42.hasOwnProperty(o52);
    return e42.constructor.createProperty(o52, t4), r42 ? Object.getOwnPropertyDescriptor(e42, o52) : void 0;
  })(t32, e3, o42);
}
var t3 = globalThis;
var i3 = (t4) => t4;
var s2 = t3.trustedTypes;
var e4 = s2 ? s2.createPolicy("lit-html", { createHTML: (t4) => t4 }) : void 0;
var h2 = "$lit$";
var o4 = `lit$${Math.random().toFixed(9).slice(2)}$`;
var n4 = "?" + o4;
var r4 = `<${n4}>`;
var l2 = document;
var c3 = () => l2.createComment("");
var a2 = (t4) => t4 === null || typeof t4 != "object" && typeof t4 != "function";
var u2 = Array.isArray;
var d2 = (t4) => u2(t4) || typeof (t4 == null ? void 0 : t4[Symbol.iterator]) == "function";
var f2 = `[ 	
\f\r]`;
var v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
var _ = /-->/g;
var m = />/g;
var p2 = RegExp(`>|${f2}(?:([^\\s"'>=/]+)(${f2}*=${f2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
var g = /'/g;
var $ = /"/g;
var y2 = /^(?:script|style|textarea|title)$/i;
var x = (t4) => (i42, ...s32) => ({ _$litType$: t4, strings: i42, values: s32 });
var b2 = x(1);
var w = x(2);
var T = x(3);
var E = /* @__PURE__ */ Symbol.for("lit-noChange");
var A = /* @__PURE__ */ Symbol.for("lit-nothing");
var C = /* @__PURE__ */ new WeakMap();
var P = l2.createTreeWalker(l2, 129);
function V(t4, i42) {
  if (!u2(t4) || !t4.hasOwnProperty("raw"))
    throw Error("invalid template strings array");
  return e4 !== void 0 ? e4.createHTML(i42) : i42;
}
var N = (t4, i42) => {
  const s32 = t4.length - 1, e5 = [];
  let n5, l3 = i42 === 2 ? "<svg>" : i42 === 3 ? "<math>" : "", c4 = v;
  for (let i5 = 0; i5 < s32; i5++) {
    const s4 = t4[i5];
    let a3, u3, d3 = -1, f3 = 0;
    for (; f3 < s4.length && (c4.lastIndex = f3, u3 = c4.exec(s4), u3 !== null); )
      f3 = c4.lastIndex, c4 === v ? u3[1] === "!--" ? c4 = _ : u3[1] !== void 0 ? c4 = m : u3[2] !== void 0 ? (y2.test(u3[2]) && (n5 = RegExp("</" + u3[2], "g")), c4 = p2) : u3[3] !== void 0 && (c4 = p2) : c4 === p2 ? u3[0] === ">" ? (c4 = n5 != null ? n5 : v, d3 = -1) : u3[1] === void 0 ? d3 = -2 : (d3 = c4.lastIndex - u3[2].length, a3 = u3[1], c4 = u3[3] === void 0 ? p2 : u3[3] === '"' ? $ : g) : c4 === $ || c4 === g ? c4 = p2 : c4 === _ || c4 === m ? c4 = v : (c4 = p2, n5 = void 0);
    const x2 = c4 === p2 && t4[i5 + 1].startsWith("/>") ? " " : "";
    l3 += c4 === v ? s4 + r4 : d3 >= 0 ? (e5.push(a3), s4.slice(0, d3) + h2 + s4.slice(d3) + o4 + x2) : s4 + o4 + (d3 === -2 ? i5 : x2);
  }
  return [V(t4, l3 + (t4[s32] || "<?>") + (i42 === 2 ? "</svg>" : i42 === 3 ? "</math>" : "")), e5];
};
class S2 {
  constructor({ strings: t4, _$litType$: i42 }, e5) {
    let r5;
    this.parts = [];
    let l3 = 0, a3 = 0;
    const u3 = t4.length - 1, d3 = this.parts, [f3, v2] = N(t4, i42);
    if (this.el = S2.createElement(f3, e5), P.currentNode = this.el.content, i42 === 2 || i42 === 3) {
      const t5 = this.el.content.firstChild;
      t5.replaceWith(...t5.childNodes);
    }
    for (; (r5 = P.nextNode()) !== null && d3.length < u3; ) {
      if (r5.nodeType === 1) {
        if (r5.hasAttributes())
          for (const t5 of r5.getAttributeNames())
            if (t5.endsWith(h2)) {
              const i5 = v2[a3++], s32 = r5.getAttribute(t5).split(o4), e6 = /([.?@])?(.*)/.exec(i5);
              d3.push({ type: 1, index: l3, name: e6[2], strings: s32, ctor: e6[1] === "." ? I : e6[1] === "?" ? L : e6[1] === "@" ? z : H }), r5.removeAttribute(t5);
            } else
              t5.startsWith(o4) && (d3.push({ type: 6, index: l3 }), r5.removeAttribute(t5));
        if (y2.test(r5.tagName)) {
          const t5 = r5.textContent.split(o4), i5 = t5.length - 1;
          if (i5 > 0) {
            r5.textContent = s2 ? s2.emptyScript : "";
            for (let s32 = 0; s32 < i5; s32++)
              r5.append(t5[s32], c3()), P.nextNode(), d3.push({ type: 2, index: ++l3 });
            r5.append(t5[i5], c3());
          }
        }
      } else if (r5.nodeType === 8)
        if (r5.data === n4)
          d3.push({ type: 2, index: l3 });
        else {
          let t5 = -1;
          for (; (t5 = r5.data.indexOf(o4, t5 + 1)) !== -1; )
            d3.push({ type: 7, index: l3 }), t5 += o4.length - 1;
        }
      l3++;
    }
  }
  static createElement(t4, i42) {
    const s32 = l2.createElement("template");
    return s32.innerHTML = t4, s32;
  }
}
function M(t4, i42, s32 = t4, e5) {
  var _a2, _b2, _c2;
  if (i42 === E)
    return i42;
  let h3 = e5 !== void 0 ? (_a2 = s32._$Co) == null ? void 0 : _a2[e5] : s32._$Cl;
  const o52 = a2(i42) ? void 0 : i42._$litDirective$;
  return (h3 == null ? void 0 : h3.constructor) !== o52 && ((_b2 = h3 == null ? void 0 : h3._$AO) == null ? void 0 : _b2.call(h3, false), o52 === void 0 ? h3 = void 0 : (h3 = new o52(t4), h3._$AT(t4, s32, e5)), e5 !== void 0 ? ((_c2 = s32._$Co) != null ? _c2 : s32._$Co = [])[e5] = h3 : s32._$Cl = h3), h3 !== void 0 && (i42 = M(t4, h3._$AS(t4, i42.values), h3, e5)), i42;
}
class R {
  constructor(t4, i42) {
    this._$AV = [], this._$AN = void 0, this._$AD = t4, this._$AM = i42;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t4) {
    var _a2;
    const { el: { content: i42 }, parts: s32 } = this._$AD, e5 = ((_a2 = t4 == null ? void 0 : t4.creationScope) != null ? _a2 : l2).importNode(i42, true);
    P.currentNode = e5;
    let h3 = P.nextNode(), o52 = 0, n5 = 0, r5 = s32[0];
    for (; r5 !== void 0; ) {
      if (o52 === r5.index) {
        let i5;
        r5.type === 2 ? i5 = new k(h3, h3.nextSibling, this, t4) : r5.type === 1 ? i5 = new r5.ctor(h3, r5.name, r5.strings, this, t4) : r5.type === 6 && (i5 = new Z(h3, this, t4)), this._$AV.push(i5), r5 = s32[++n5];
      }
      o52 !== (r5 == null ? void 0 : r5.index) && (h3 = P.nextNode(), o52++);
    }
    return P.currentNode = l2, e5;
  }
  p(t4) {
    let i42 = 0;
    for (const s32 of this._$AV)
      s32 !== void 0 && (s32.strings !== void 0 ? (s32._$AI(t4, s32, i42), i42 += s32.strings.length - 2) : s32._$AI(t4[i42])), i42++;
  }
}
class k {
  get _$AU() {
    var _a2, _b2;
    return (_b2 = (_a2 = this._$AM) == null ? void 0 : _a2._$AU) != null ? _b2 : this._$Cv;
  }
  constructor(t4, i42, s32, e5) {
    var _a2;
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t4, this._$AB = i42, this._$AM = s32, this.options = e5, this._$Cv = (_a2 = e5 == null ? void 0 : e5.isConnected) != null ? _a2 : true;
  }
  get parentNode() {
    let t4 = this._$AA.parentNode;
    const i42 = this._$AM;
    return i42 !== void 0 && (t4 == null ? void 0 : t4.nodeType) === 11 && (t4 = i42.parentNode), t4;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t4, i42 = this) {
    t4 = M(this, t4, i42), a2(t4) ? t4 === A || t4 == null || t4 === "" ? (this._$AH !== A && this._$AR(), this._$AH = A) : t4 !== this._$AH && t4 !== E && this._(t4) : t4._$litType$ !== void 0 ? this.$(t4) : t4.nodeType !== void 0 ? this.T(t4) : d2(t4) ? this.k(t4) : this._(t4);
  }
  O(t4) {
    return this._$AA.parentNode.insertBefore(t4, this._$AB);
  }
  T(t4) {
    this._$AH !== t4 && (this._$AR(), this._$AH = this.O(t4));
  }
  _(t4) {
    this._$AH !== A && a2(this._$AH) ? this._$AA.nextSibling.data = t4 : this.T(l2.createTextNode(t4)), this._$AH = t4;
  }
  $(t4) {
    var _a2;
    const { values: i42, _$litType$: s32 } = t4, e5 = typeof s32 == "number" ? this._$AC(t4) : (s32.el === void 0 && (s32.el = S2.createElement(V(s32.h, s32.h[0]), this.options)), s32);
    if (((_a2 = this._$AH) == null ? void 0 : _a2._$AD) === e5)
      this._$AH.p(i42);
    else {
      const t5 = new R(e5, this), s4 = t5.u(this.options);
      t5.p(i42), this.T(s4), this._$AH = t5;
    }
  }
  _$AC(t4) {
    let i42 = C.get(t4.strings);
    return i42 === void 0 && C.set(t4.strings, i42 = new S2(t4)), i42;
  }
  k(t4) {
    u2(this._$AH) || (this._$AH = [], this._$AR());
    const i42 = this._$AH;
    let s32, e5 = 0;
    for (const h3 of t4)
      e5 === i42.length ? i42.push(s32 = new k(this.O(c3()), this.O(c3()), this, this.options)) : s32 = i42[e5], s32._$AI(h3), e5++;
    e5 < i42.length && (this._$AR(s32 && s32._$AB.nextSibling, e5), i42.length = e5);
  }
  _$AR(t4 = this._$AA.nextSibling, s32) {
    var _a2;
    for ((_a2 = this._$AP) == null ? void 0 : _a2.call(this, false, true, s32); t4 !== this._$AB; ) {
      const s4 = i3(t4).nextSibling;
      i3(t4).remove(), t4 = s4;
    }
  }
  setConnected(t4) {
    var _a2;
    this._$AM === void 0 && (this._$Cv = t4, (_a2 = this._$AP) == null ? void 0 : _a2.call(this, t4));
  }
}
class H {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t4, i42, s32, e5, h3) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t4, this.name = i42, this._$AM = e5, this.options = h3, s32.length > 2 || s32[0] !== "" || s32[1] !== "" ? (this._$AH = Array(s32.length - 1).fill(new String()), this.strings = s32) : this._$AH = A;
  }
  _$AI(t4, i42 = this, s32, e5) {
    const h3 = this.strings;
    let o52 = false;
    if (h3 === void 0)
      t4 = M(this, t4, i42, 0), o52 = !a2(t4) || t4 !== this._$AH && t4 !== E, o52 && (this._$AH = t4);
    else {
      const e6 = t4;
      let n5, r5;
      for (t4 = h3[0], n5 = 0; n5 < h3.length - 1; n5++)
        r5 = M(this, e6[s32 + n5], i42, n5), r5 === E && (r5 = this._$AH[n5]), o52 || (o52 = !a2(r5) || r5 !== this._$AH[n5]), r5 === A ? t4 = A : t4 !== A && (t4 += (r5 != null ? r5 : "") + h3[n5 + 1]), this._$AH[n5] = r5;
    }
    o52 && !e5 && this.j(t4);
  }
  j(t4) {
    t4 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t4 != null ? t4 : "");
  }
}
class I extends H {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t4) {
    this.element[this.name] = t4 === A ? void 0 : t4;
  }
}
class L extends H {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t4) {
    this.element.toggleAttribute(this.name, !!t4 && t4 !== A);
  }
}
class z extends H {
  constructor(t4, i42, s32, e5, h3) {
    super(t4, i42, s32, e5, h3), this.type = 5;
  }
  _$AI(t4, i42 = this) {
    var _a2;
    if ((t4 = (_a2 = M(this, t4, i42, 0)) != null ? _a2 : A) === E)
      return;
    const s32 = this._$AH, e5 = t4 === A && s32 !== A || t4.capture !== s32.capture || t4.once !== s32.once || t4.passive !== s32.passive, h3 = t4 !== A && (s32 === A || e5);
    e5 && this.element.removeEventListener(this.name, this, s32), h3 && this.element.addEventListener(this.name, this, t4), this._$AH = t4;
  }
  handleEvent(t4) {
    var _a2, _b2;
    typeof this._$AH == "function" ? this._$AH.call((_b2 = (_a2 = this.options) == null ? void 0 : _a2.host) != null ? _b2 : this.element, t4) : this._$AH.handleEvent(t4);
  }
}
class Z {
  constructor(t4, i42, s32) {
    this.element = t4, this.type = 6, this._$AN = void 0, this._$AM = i42, this.options = s32;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t4) {
    M(this, t4);
  }
}
var B = t3.litHtmlPolyfillSupport;
B == null ? void 0 : B(S2, k), ((_d = t3.litHtmlVersions) != null ? _d : t3.litHtmlVersions = []).push("3.3.3");
var D = (t4, i42, s32) => {
  var _a2, _b2;
  const e5 = (_a2 = s32 == null ? void 0 : s32.renderBefore) != null ? _a2 : i42;
  let h3 = e5._$litPart$;
  if (h3 === void 0) {
    const t5 = (_b2 = s32 == null ? void 0 : s32.renderBefore) != null ? _b2 : null;
    e5._$litPart$ = h3 = new k(i42.insertBefore(c3(), t5), t5, void 0, s32 != null ? s32 : {});
  }
  return h3._$AI(t4), h3;
};
var s3 = globalThis;
class i4 extends y {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var _a2, _b2;
    const t4 = super.createRenderRoot();
    return (_b2 = (_a2 = this.renderOptions).renderBefore) != null ? _b2 : _a2.renderBefore = t4.firstChild, t4;
  }
  update(t4) {
    const r5 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t4), this._$Do = D(r5, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var _a2;
    super.connectedCallback(), (_a2 = this._$Do) == null ? void 0 : _a2.setConnected(true);
  }
  disconnectedCallback() {
    var _a2;
    super.disconnectedCallback(), (_a2 = this._$Do) == null ? void 0 : _a2.setConnected(false);
  }
  render() {
    return E;
  }
}
i4._$litElement$ = true, i4["finalized"] = true, (_e = s3.litElementHydrateSupport) == null ? void 0 : _e.call(s3, { LitElement: i4 });
var o5 = s3.litElementPolyfillSupport;
o5 == null ? void 0 : o5({ LitElement: i4 });
((_f = s3.litElementVersions) != null ? _f : s3.litElementVersions = []).push("4.2.2");
function debounce(func, wait) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}
var stringToArrayConverter = {
  fromAttribute: (value) => {
    if (!value)
      return [];
    return value.split(",").map((v2) => v2.trim()).filter(Boolean);
  },
  toAttribute: (value) => {
    return value.join(",");
  }
};
var CLEAN_FADE = 0.1;
var MASK_SIZE = 64;
class BeautifulBackground extends i4 {
  constructor() {
    super();
    __publicField(this, "canvas");
    __publicField(this, "ctx");
    __publicField(this, "width", 0);
    __publicField(this, "height", 0);
    __publicField(this, "animationFrameId", null);
    __publicField(this, "maxPixelRatio", 2);
    __publicField(this, "fadeMasks", []);
    __publicField(this, "fadeTurn", 0);
    __publicField(this, "onScreen", true);
    __publicField(this, "screenObserver", new IntersectionObserver((entries) => {
      this.onScreen = entries[entries.length - 1].isIntersecting;
      this.handleVisibilityChange();
    }));
    __publicField(this, "debouncedResize");
    __publicField(this, "handleVisibilityChange", () => {
      if (document.visibilityState === "hidden" || !this.onScreen) {
        this.stopAnimation();
      } else {
        this.startAnimation();
      }
    });
    this.bgColors = ["#000", "#000"];
    this.bgAngle = 0;
    this.backgroundColor = "0, 0, 0";
    this.trailOpacity = 0.1;
    this.cleanTrail = true;
    this.canvas = document.createElement("canvas");
    this.ctx = this.canvas.getContext("2d");
    this.debouncedResize = debounce(this.resizeCanvas.bind(this), 100);
  }
  firstUpdated() {
    this.shadowRoot.appendChild(this.canvas);
    this.resizeCanvas();
    this.initialize();
    this.startAnimation();
    window.addEventListener("resize", this.debouncedResize);
    this.screenObserver.observe(this);
    document.addEventListener("visibilitychange", this.handleVisibilityChange);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("resize", this.debouncedResize);
    this.screenObserver.disconnect();
    document.removeEventListener("visibilitychange", this.handleVisibilityChange);
    this.stopAnimation();
  }
  updated(changedProperties) {
    super.updated(changedProperties);
    this.canvas.style.background = this.cleanTrail ? this.cssBackground() : "";
  }
  drawBackground(ctx) {
    if (this.cleanTrail) {
      ctx.clearRect(0, 0, this.width, this.height);
      return;
    }
    ctx.fillStyle = this.backgroundGradient(ctx);
    ctx.fillRect(0, 0, this.width, this.height);
  }
  fadeTrail() {
    if (this.cleanTrail) {
      this.fadeTrailCleanly();
      return;
    }
    this.ctx.globalAlpha = this.trailOpacity;
    this.drawBackground(this.ctx);
    this.ctx.globalAlpha = 1;
  }
  fadeTrailCleanly() {
    if (this.trailOpacity <= 0)
      return;
    const strength = Math.max(this.trailOpacity, CLEAN_FADE);
    const turns = Math.round(strength / this.trailOpacity);
    if (this.fadeMasks.length !== turns) {
      this.fadeMasks = fadeMasks(this.ctx, turns);
    }
    const ctx = this.ctx;
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.globalAlpha = Math.min(1, strength);
    ctx.fillStyle = this.fadeMasks[this.fadeTurn++ % turns];
    ctx.fillRect(0, 0, this.width, this.height);
    ctx.restore();
  }
  cssBackground() {
    const colors = this.bgColors.length > 0 ? this.bgColors : ["#000"];
    if (colors.length === 1)
      return colors[0];
    return `linear-gradient(${this.bgAngle + 90}deg, ${colors.join(", ")})`;
  }
  backgroundGradient(ctx) {
    const angleRad = this.bgAngle * Math.PI / 180;
    const dx = Math.cos(angleRad);
    const dy = Math.sin(angleRad);
    const r5 = (Math.abs(this.width * dx) + Math.abs(this.height * dy)) / 2;
    const centerX = this.width / 2;
    const centerY = this.height / 2;
    const gradient2 = ctx.createLinearGradient(centerX - dx * r5, centerY - dy * r5, centerX + dx * r5, centerY + dy * r5);
    const colors = this.bgColors.length > 0 ? this.bgColors : ["#000", "#000"];
    try {
      colors.forEach((color, index) => {
        gradient2.addColorStop(index / (colors.length - 1 || 1), color);
      });
    } catch (e3) {
      gradient2.addColorStop(0, "#000");
      gradient2.addColorStop(1, "#000");
    }
    return gradient2;
  }
  resizeCanvas() {
    const rect = this.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, this.maxPixelRatio);
    if (rect.width === this.width && rect.height === this.height)
      return;
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.canvas.style.borderRadius = "inherit";
    this.ctx.scale(dpr, dpr);
    this.drawBackground(this.ctx);
  }
  initialize() {
  }
  startAnimation() {
    if (this.animationFrameId !== null)
      return;
    let lastTime = performance.now();
    const animate = (now) => {
      const deltaTime = Math.min(Math.max(0, now - lastTime) / 1e3, 0.1);
      lastTime = now;
      this.loop(deltaTime);
      this.animationFrameId = requestAnimationFrame(animate);
    };
    this.animationFrameId = requestAnimationFrame(animate);
  }
  stopAnimation() {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }
  render() {
    return;
  }
}
__publicField(BeautifulBackground, "styles", i`
        :host {
            border-radius: inherit;
            display: flex;
        }
    `);
__legacyDecorateClassTS([
  n3({
    type: Array,
    attribute: "bg-colors",
    converter: stringToArrayConverter
  })
], BeautifulBackground.prototype, "bgColors", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "bg-angle" })
], BeautifulBackground.prototype, "bgAngle", void 0);
__legacyDecorateClassTS([
  n3({ type: String, attribute: "background-color" })
], BeautifulBackground.prototype, "backgroundColor", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "trail-opacity" })
], BeautifulBackground.prototype, "trailOpacity", void 0);
__legacyDecorateClassTS([
  n3({
    attribute: "clean-trail",
    converter: (value) => value !== "false"
  })
], BeautifulBackground.prototype, "cleanTrail", void 0);
function fadeMasks(ctx, turns) {
  const turnOf = Array.from({ length: MASK_SIZE ** 2 }, () => Math.floor(Math.random() * turns));
  return Array.from({ length: turns }, (_2, turn) => {
    const mask = new ImageData(MASK_SIZE, MASK_SIZE);
    turnOf.forEach((t4, i5) => {
      if (t4 === turn)
        mask.data[i5 * 4 + 3] = 255;
    });
    const tile = document.createElement("canvas");
    tile.width = tile.height = MASK_SIZE;
    tile.getContext("2d").putImageData(mask, 0, 0);
    return ctx.createPattern(tile, "repeat");
  });
}
function getRandomFloat(min, max) {
  return Math.random() * (max - min) + min;
}
function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1) + min);
}
var probe = null;
function randomColor(hRange = [0, 360], sRange = [0, 100], lRange = [40, 60]) {
  const h3 = getRandomInt(hRange[0], hRange[1]);
  const s4 = getRandomInt(sRange[0], sRange[1]);
  const l3 = getRandomInt(lRange[0], lRange[1]);
  return `hsl(${h3}, ${s4}%, ${l3}%)`;
}
function hsla(hue, saturation, lightness, opacity) {
  return `hsla(${hue}, ${saturation}%, ${lightness}%, ${opacity})`;
}
function toHsl(color) {
  const [r5, g2, b3] = toRgb(color).map((channel) => channel / 255);
  const max = Math.max(r5, g2, b3);
  const min = Math.min(r5, g2, b3);
  const l3 = (max + min) / 2;
  const d3 = max - min;
  if (d3 === 0)
    return { h: 0, s: 0, l: l3 };
  const s4 = d3 / (1 - Math.abs(2 * l3 - 1));
  let h3;
  if (max === r5)
    h3 = ((g2 - b3) / d3 + 6) % 6;
  else if (max === g2)
    h3 = (b3 - r5) / d3 + 2;
  else
    h3 = (r5 - g2) / d3 + 4;
  return { h: h3 * 60, s: s4, l: l3 };
}
function gradient(stops, steps) {
  const rgbs = stops.map(toRgb);
  return Array.from({ length: steps }, (_2, i5) => {
    var _a2;
    const t4 = i5 / (steps - 1) * (rgbs.length - 1);
    const index = Math.floor(t4);
    const from = rgbs[index];
    const to = (_a2 = rgbs[index + 1]) != null ? _a2 : from;
    const channels = from.map((c4, k2) => Math.round(c4 + (to[k2] - c4) * (t4 - index)));
    return `rgb(${channels.join(", ")})`;
  });
}
function toRgb(color) {
  probe != null ? probe : probe = document.createElement("canvas").getContext("2d");
  probe.fillStyle = "#000";
  probe.fillStyle = color;
  const value = String(probe.fillStyle);
  if (value.startsWith("#")) {
    return [1, 3, 5].map((i5) => parseInt(value.slice(i5, i5 + 2), 16));
  }
  return value.match(/[\d.]+/g).slice(0, 3).map(Number);
}
var THINNEST = 2;
function strokeLine(ctx, width) {
  const thinnest = THINNEST / ctx.getTransform().a;
  const alpha = ctx.globalAlpha;
  ctx.lineWidth = Math.max(width, thinnest);
  ctx.globalAlpha = alpha * Math.min(1, Math.max(0, width) / thinnest);
  ctx.stroke();
  ctx.globalAlpha = alpha;
}
class Ribbon {
  constructor(speedMin, speedMax) {
    __publicField(this, "angle");
    __publicField(this, "speedSeeds");
    __publicField(this, "speedSigns");
    __publicField(this, "speed", []);
    __publicField(this, "lines", []);
    this.angle = [
      getRandomFloat(0, Math.PI * 2),
      getRandomFloat(0, Math.PI * 2),
      getRandomFloat(0, Math.PI * 2),
      getRandomFloat(0, Math.PI * 2)
    ];
    const rndSign = () => Math.random() > 0.5 ? 1 : -1;
    this.speedSeeds = [
      Math.random(),
      Math.random(),
      Math.random(),
      Math.random()
    ];
    this.speedSigns = [rndSign(), rndSign(), rndSign(), rndSign()];
    this.updateSpeeds(speedMin, speedMax);
  }
  updateSpeeds(speedMin, speedMax) {
    this.speed = this.speedSeeds.map((seed, i5) => this.speedSigns[i5] * (speedMin + seed * (speedMax - speedMin)));
  }
  update(maxWidth) {
    this.angle[0] += this.speed[0];
    this.angle[1] += this.speed[1];
    this.angle[2] += this.speed[2];
    this.angle[3] += this.speed[3];
    const nextAngle = [
      Math.sin(this.angle[0]),
      Math.sin(this.angle[1]),
      Math.sin(this.angle[2]),
      Math.sin(this.angle[3])
    ];
    this.lines.push(nextAngle);
    if (this.lines.length > maxWidth) {
      this.lines.shift();
    }
  }
}
class BbAmbientRibbon extends BeautifulBackground {
  constructor() {
    super(...arguments);
    __publicField(this, "ribbons", []);
    this.ribbonCount = 5;
    this.ribbonWidth = 100;
    this.ribbonRotation = 45;
    this.ribbonHueStart = 11;
    this.ribbonHueEnd = 14;
    this.ribbonSaturationStart = 100;
    this.ribbonSaturationEnd = 100;
    this.ribbonLightnessStart = 50;
    this.ribbonLightnessEnd = 50;
    this.ribbonAmplitude = 0.5;
    this.ribbonSpeedMin = 4e-3;
    this.ribbonSpeedMax = 8e-3;
    this.ribbonLineWidth = 2;
    this.ribbonLineOpacity = 0.2;
  }
  initialize() {
    this.ribbons = [];
    for (let i5 = 0; i5 < this.ribbonCount; i5++) {
      this.ribbons.push(new Ribbon(this.ribbonSpeedMin, this.ribbonSpeedMax));
    }
    for (let i5 = 0; i5 < this.ribbonCount; i5++) {
      for (let j = 0; j < this.ribbonWidth; j++) {
        this.ribbons[i5].update(this.ribbonWidth);
      }
    }
  }
  updated(changedProperties) {
    super.updated(changedProperties);
    if (changedProperties.has("ribbonSpeedMin") || changedProperties.has("ribbonSpeedMax")) {
      this.ribbons.forEach((r5) => r5.updateSpeeds(this.ribbonSpeedMin, this.ribbonSpeedMax));
    }
    if (changedProperties.has("ribbonCount")) {
      this.initialize();
    }
    if (changedProperties.has("ribbonWidth")) {
      this.ribbons.forEach((r5) => {
        if (r5.lines.length > this.ribbonWidth) {
          r5.lines = r5.lines.slice(-this.ribbonWidth);
        }
      });
    }
  }
  loop() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.drawBackground(this.ctx);
    this.ribbons.forEach((ribbon) => {
      ribbon.update(this.ribbonWidth);
      ribbon.lines.forEach((angle, index) => {
        const progress = index / (ribbon.lines.length - 1 || 1);
        this.ctx.strokeStyle = this.lineColor(progress);
        this.drawLine(angle);
      });
    });
  }
  drawLine(angle) {
    const radius = Math.sqrt(this.width ** 2 + this.height ** 2) / 2;
    const rotation = this.ribbonRotation * Math.PI / 180;
    const amplitude = this.ribbonAmplitude;
    const at = (sign, r5, a3) => [
      this.width / 2 + sign * r5 * Math.cos(a3),
      this.height / 2 + sign * r5 * Math.sin(a3)
    ];
    this.ctx.beginPath();
    this.ctx.moveTo(...at(-1, radius, angle[0] * amplitude + rotation));
    this.ctx.bezierCurveTo(...at(-1, radius / 3, angle[1] * amplitude * 2), ...at(1, radius / 3, angle[2] * amplitude * 2), ...at(1, radius, angle[3] * amplitude + rotation));
    strokeLine(this.ctx, this.ribbonLineWidth);
  }
  lineColor(progress) {
    const mix = (start, end) => end + (start - end) * progress;
    return hsla(mix(this.ribbonHueStart, this.ribbonHueEnd), mix(this.ribbonSaturationStart, this.ribbonSaturationEnd), mix(this.ribbonLightnessStart, this.ribbonLightnessEnd), this.ribbonLineOpacity);
  }
}
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "ribbon-count" })
], BbAmbientRibbon.prototype, "ribbonCount", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "ribbon-width" })
], BbAmbientRibbon.prototype, "ribbonWidth", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "ribbon-rotation" })
], BbAmbientRibbon.prototype, "ribbonRotation", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "ribbon-hue-start" })
], BbAmbientRibbon.prototype, "ribbonHueStart", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "ribbon-hue-end" })
], BbAmbientRibbon.prototype, "ribbonHueEnd", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "ribbon-saturation-start" })
], BbAmbientRibbon.prototype, "ribbonSaturationStart", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "ribbon-saturation-end" })
], BbAmbientRibbon.prototype, "ribbonSaturationEnd", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "ribbon-lightness-start" })
], BbAmbientRibbon.prototype, "ribbonLightnessStart", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "ribbon-lightness-end" })
], BbAmbientRibbon.prototype, "ribbonLightnessEnd", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "ribbon-amplitude" })
], BbAmbientRibbon.prototype, "ribbonAmplitude", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "ribbon-speed-min" })
], BbAmbientRibbon.prototype, "ribbonSpeedMin", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "ribbon-speed-max" })
], BbAmbientRibbon.prototype, "ribbonSpeedMax", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "ribbon-line-width" })
], BbAmbientRibbon.prototype, "ribbonLineWidth", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "ribbon-line-opacity" })
], BbAmbientRibbon.prototype, "ribbonLineOpacity", void 0);
BbAmbientRibbon = __legacyDecorateClassTS([
  t("bb-ambient-ribbon")
], BbAmbientRibbon);
var PERIOD = 256;
var OCTAVES = 4;
function createTerrain() {
  const heights = Float32Array.from({ length: PERIOD * PERIOD }, () => Math.random());
  const height = (x2, y3) => heights[(y3 & PERIOD - 1) * PERIOD + (x2 & PERIOD - 1)];
  const octave = (x2, y3) => {
    const x0 = Math.floor(x2);
    const y0 = Math.floor(y3);
    const tx = ease(x2 - x0);
    const ty = ease(y3 - y0);
    const top = lerp(height(x0, y0), height(x0 + 1, y0), tx);
    const bottom = lerp(height(x0, y0 + 1), height(x0 + 1, y0 + 1), tx);
    return lerp(top, bottom, ty);
  };
  return (x2, y3) => {
    let sum = 0;
    for (let i5 = 1; i5 <= OCTAVES; i5++) {
      sum += octave(x2 * 2 ** (i5 - 1), y3 * 2 ** (i5 - 1)) / 2 ** i5;
    }
    return sum;
  };
}
function ease(t4) {
  return (1 - Math.cos(t4 * Math.PI)) / 2;
}
function lerp(a3, b3, t4) {
  return a3 + (b3 - a3) * t4;
}
var DEFAULT_COLORS = ["#89964e"];
var CELL = 10;
var MARGIN = 100;
var SAMPLES = 64;
var SAMPLE_RADIUS = 0.1;
var STEER = 3 / 2.2 ** 2;
var SHADES = 128;
var PULSE_WAVES = 2;
var CIRCLE = Array.from({ length: SAMPLES }, (_2, i5) => {
  const angle = i5 / SAMPLES * Math.PI * 2;
  return [Math.cos(angle) * SAMPLE_RADIUS, Math.sin(angle) * SAMPLE_RADIUS];
});
class BbContourFlow extends BeautifulBackground {
  constructor() {
    super(...arguments);
    __publicField(this, "trailOpacity", 5e-3);
    __publicField(this, "cols", 0);
    __publicField(this, "rows", 0);
    __publicField(this, "terrain");
    __publicField(this, "flow", new Float32Array());
    __publicField(this, "lowest", 0);
    __publicField(this, "highest", 0);
    __publicField(this, "shades", []);
    __publicField(this, "time", 0);
    __publicField(this, "particles", []);
    __publicField(this, "builtFor", "");
    this.particleAmount = 4500;
    this.particleLife = 6;
    this.pulseStrength = 0.5;
    this.pulseSpeed = 0.1;
    this.lineOpacity = 0.08;
    this.flowSpeed = 132;
    this.terrainSize = 3333;
    this.lineColors = DEFAULT_COLORS;
  }
  initialize() {
    this.cols = Math.ceil((this.width + 2 * MARGIN) / CELL);
    this.rows = Math.ceil((this.height + 2 * MARGIN) / CELL);
    this.terrain = createTerrain();
    this.survey();
    this.shades = gradient(this.colors(), SHADES);
    this.particles = Array.from({ length: this.particleAmount }, () => this.spawn());
    this.builtFor = this.settings();
    this.drawBackground(this.ctx);
  }
  loop(deltaTime) {
    if (this.builtFor !== this.settings())
      this.initialize();
    this.time += deltaTime;
    this.fadeTrail();
    const step = this.flowSpeed * deltaTime;
    const paths = this.shades.map(() => new Path2D());
    for (const particle of this.particles) {
      particle.age += deltaTime;
      if (particle.age > particle.life) {
        Object.assign(particle, this.spawn());
      }
      this.move(particle, step, paths[this.shadeIndex(particle)]);
    }
    this.stroke(paths);
  }
  settings() {
    return [
      this.width,
      this.height,
      this.terrainSize,
      this.particleAmount,
      this.lineColors
    ].join(" ");
  }
  colors() {
    return this.lineColors.length > 0 ? this.lineColors : DEFAULT_COLORS;
  }
  survey() {
    const scale = CELL / this.terrainSize;
    this.flow = new Float32Array(this.cols * this.rows * 2);
    this.lowest = Infinity;
    this.highest = -Infinity;
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        const [x2, y3] = [col * scale, row * scale];
        const height = this.terrain(x2, y3);
        this.lowest = Math.min(this.lowest, height);
        this.highest = Math.max(this.highest, height);
        const i5 = (row * this.cols + col) * 2;
        this.flow.set(downhill(this.terrain, x2, y3), i5);
      }
    }
  }
  shadeIndex({ x: x2, y: y3 }) {
    const height = this.terrain(x2 / this.terrainSize, y3 / this.terrainSize);
    const range = this.highest - this.lowest || 1;
    const shade = Math.floor((height - this.lowest) / range * SHADES);
    return Math.min(SHADES - 1, Math.max(0, shade));
  }
  spawn() {
    return {
      x: Math.random() * this.cols * CELL,
      y: Math.random() * this.rows * CELL,
      dx: 0,
      dy: 0,
      age: 0,
      life: this.particleLife * (0.5 + Math.random())
    };
  }
  pulse(shadeIndex) {
    const height = shadeIndex / SHADES;
    const phase = this.pulseSpeed * this.time + height * PULSE_WAVES;
    return 1 + this.pulseStrength * Math.sin(phase * 2 * Math.PI);
  }
  move(particle, step, path) {
    const cell = Math.floor(particle.y / CELL) * this.cols;
    const i5 = (cell + Math.floor(particle.x / CELL)) * 2;
    const dx = particle.dx + this.flow[i5] * STEER * step;
    const dy = particle.dy + this.flow[i5 + 1] * STEER * step;
    const length = Math.hypot(dx, dy) || 1;
    particle.dx = dx / length;
    particle.dy = dy / length;
    path.moveTo(particle.x, particle.y);
    particle.x += particle.dx * step;
    particle.y += particle.dy * step;
    path.lineTo(particle.x, particle.y);
    particle.x = wrap(particle.x, this.cols * CELL);
    particle.y = wrap(particle.y, this.rows * CELL);
  }
  stroke(paths) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(-MARGIN, -MARGIN);
    ctx.lineWidth = 1;
    paths.forEach((path, i5) => {
      const alpha = this.lineOpacity * this.pulse(i5);
      ctx.globalAlpha = Math.min(1, Math.max(0, alpha));
      ctx.strokeStyle = this.shades[i5];
      ctx.stroke(path);
    });
    ctx.restore();
  }
}
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-amount" })
], BbContourFlow.prototype, "particleAmount", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-life" })
], BbContourFlow.prototype, "particleLife", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "pulse-strength" })
], BbContourFlow.prototype, "pulseStrength", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "pulse-speed" })
], BbContourFlow.prototype, "pulseSpeed", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "line-opacity" })
], BbContourFlow.prototype, "lineOpacity", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "flow-speed" })
], BbContourFlow.prototype, "flowSpeed", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "terrain-size" })
], BbContourFlow.prototype, "terrainSize", void 0);
__legacyDecorateClassTS([
  n3({
    type: Array,
    attribute: "line-colors",
    converter: stringToArrayConverter
  })
], BbContourFlow.prototype, "lineColors", void 0);
BbContourFlow = __legacyDecorateClassTS([
  t("bb-contour-flow")
], BbContourFlow);
function downhill(terrain, x2, y3) {
  const heights = CIRCLE.map(([cx, cy]) => terrain(x2 + cx, y3 + cy));
  const high = heights.indexOf(Math.max(...heights));
  const low = heights.indexOf(Math.min(...heights));
  const dx = CIRCLE[low][0] - CIRCLE[high][0];
  const dy = CIRCLE[low][1] - CIRCLE[high][1];
  const drop = (heights[high] - heights[low]) / (Math.hypot(dx, dy) || 1);
  return [dx * drop, dy * drop];
}
function wrap(value, size) {
  return (value % size + size) % size;
}
function strokeStyle(ctx, attrs, color) {
  var _a2, _b2, _c2;
  const stroke = attrs.stroke && attrs.stroke !== "currentColor" ? String(attrs.stroke) : color;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = Number((_a2 = attrs["stroke-width"]) != null ? _a2 : 2);
  ctx.lineCap = (_b2 = attrs["stroke-linecap"]) != null ? _b2 : "round";
  ctx.lineJoin = (_c2 = attrs["stroke-linejoin"]) != null ? _c2 : "round";
}
function fillStyle(ctx, attrs) {
  if (attrs.fill && attrs.fill !== "none") {
    const value = String(attrs.fill);
    ctx.fillStyle = value;
    return value;
  }
  return null;
}
function drawPath(ctx, attrs, color) {
  var _a2;
  strokeStyle(ctx, attrs, color);
  const fill = fillStyle(ctx, attrs);
  const path = new Path2D(String((_a2 = attrs.d) != null ? _a2 : ""));
  if (fill)
    ctx.fill(path);
  ctx.stroke(path);
}
function drawRect(ctx, attrs, color) {
  var _a2, _b2, _c2, _d2, _e2, _f2;
  strokeStyle(ctx, attrs, color);
  const fill = fillStyle(ctx, attrs);
  const x2 = Number((_a2 = attrs.x) != null ? _a2 : 0);
  const y3 = Number((_b2 = attrs.y) != null ? _b2 : 0);
  const w2 = Number((_c2 = attrs.width) != null ? _c2 : 0);
  const h3 = Number((_d2 = attrs.height) != null ? _d2 : 0);
  const rx = Number((_f2 = (_e2 = attrs.rx) != null ? _e2 : attrs.ry) != null ? _f2 : 0);
  ctx.beginPath();
  if (rx > 0 && typeof ctx.roundRect === "function") {
    ctx.roundRect(x2, y3, w2, h3, rx);
  } else {
    ctx.rect(x2, y3, w2, h3);
  }
  if (fill)
    ctx.fill();
  ctx.stroke();
}
function drawCircle(ctx, attrs, color) {
  drawEllipse(ctx, __spreadProps(__spreadValues({}, attrs), { rx: attrs.r, ry: attrs.r }), color);
}
function drawEllipse(ctx, attrs, color) {
  var _a2, _b2, _c2, _d2;
  strokeStyle(ctx, attrs, color);
  const fill = fillStyle(ctx, attrs);
  const x2 = Number((_a2 = attrs.cx) != null ? _a2 : 0);
  const y3 = Number((_b2 = attrs.cy) != null ? _b2 : 0);
  const rx = Number((_c2 = attrs.rx) != null ? _c2 : 0);
  const ry = Number((_d2 = attrs.ry) != null ? _d2 : 0);
  ctx.beginPath();
  ctx.ellipse(x2, y3, rx, ry, 0, 0, Math.PI * 2);
  if (fill)
    ctx.fill();
  ctx.stroke();
}
function drawLine(ctx, attrs, color) {
  var _a2, _b2, _c2, _d2;
  strokeStyle(ctx, attrs, color);
  ctx.beginPath();
  ctx.moveTo(Number((_a2 = attrs.x1) != null ? _a2 : 0), Number((_b2 = attrs.y1) != null ? _b2 : 0));
  ctx.lineTo(Number((_c2 = attrs.x2) != null ? _c2 : 0), Number((_d2 = attrs.y2) != null ? _d2 : 0));
  ctx.stroke();
}
function drawPoints(ctx, attrs, color, close) {
  var _a2;
  strokeStyle(ctx, attrs, color);
  const fill = fillStyle(ctx, attrs);
  const points = String((_a2 = attrs.points) != null ? _a2 : "").trim().split(/\s+/).map((pair) => pair.split(",").map(Number));
  ctx.beginPath();
  points.forEach((point, index) => {
    if (index === 0)
      ctx.moveTo(point[0], point[1]);
    else
      ctx.lineTo(point[0], point[1]);
  });
  if (close)
    ctx.closePath();
  if (fill)
    ctx.fill();
  ctx.stroke();
}
var handlers = {
  path: drawPath,
  rect: drawRect,
  circle: drawCircle,
  ellipse: drawEllipse,
  line: drawLine,
  polyline: (ctx, attrs, color) => drawPoints(ctx, attrs, color, false),
  polygon: (ctx, attrs, color) => drawPoints(ctx, attrs, color, true)
};
function drawLucideIcon(ctx, node, cx, cy, cellSize, color) {
  const box = cellSize * 0.8;
  const scale = box / 24;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.translate(-12, -12);
  for (const [tag, attrs] of node) {
    const handler = handlers[tag];
    if (handler)
      handler(ctx, attrs, color);
  }
  ctx.restore();
}
class TextBackground extends BeautifulBackground {
  constructor() {
    super();
    __publicField(this, "glyphPool", []);
    __publicField(this, "lucide");
    this.icons = "";
    this.fontColorHueStart = 60;
    this.fontColorHueEnd = 150;
    this.fontColorSaturationStart = 90;
    this.fontColorSaturationEnd = 100;
    this.fontColorLightnessStart = 50;
    this.fontColorLightnessEnd = 50;
    this.fontColors = [];
    this.fontColorHueEnd = this.fontColorHueStart + 90;
  }
  initialize() {
    this.rebuildPool();
  }
  async loadLucide() {
    try {
      this.lucide = await Promise.resolve().then(() => (init_lucide_stub(), exports_lucide_stub));
    } catch (e3) {
      this.lucide = null;
    }
    this.rebuildPool();
  }
  resolveIcon(name) {
    var _a2, _b2, _c2;
    const key = name.trim().split(/[-_\s]+/).filter((part) => part.length > 0).map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase()).join("");
    const candidate = (_c2 = (_b2 = (_a2 = this.lucide.icons) == null ? void 0 : _a2[key]) != null ? _b2 : this.lucide[key]) != null ? _c2 : null;
    return Array.isArray(candidate) ? candidate : null;
  }
  rebuildPool() {
    var _a2;
    const pool = [];
    for (const char of this.characters) {
      pool.push({ kind: "text", char });
    }
    const wantsIcons = ((_a2 = this.icons) != null ? _a2 : "").trim().length > 0;
    if (wantsIcons && this.lucide === void 0) {
      this.lucide = null;
      this.loadLucide();
    }
    if (this.lucide && wantsIcons) {
      for (const name of this.icons.split(/[\s,]+/)) {
        const node = this.resolveIcon(name);
        if (node)
          pool.push({ kind: "icon", node });
      }
    }
    if (pool.length === 0) {
      pool.push({ kind: "text", char: "0" });
    }
    this.glyphPool = pool;
  }
  updated(changedProperties) {
    super.updated(changedProperties);
    if (changedProperties.has("characters") || changedProperties.has("icons")) {
      this.rebuildPool();
    }
  }
  randomGlyph() {
    return this.glyphPool[getRandomInt(0, this.glyphPool.length - 1)];
  }
  drawGlyph(glyph, cx, cy, size, color) {
    if (glyph.kind === "icon") {
      drawLucideIcon(this.ctx, glyph.node, cx, cy, size, color);
      return;
    }
    this.ctx.font = `${size}px monospace`;
    this.ctx.textAlign = "center";
    this.ctx.textBaseline = "middle";
    this.ctx.fillStyle = color;
    this.ctx.fillText(glyph.char, cx, cy);
  }
  randomFontColor() {
    if (this.fontColors.length > 0) {
      return this.fontColors[Math.floor(Math.random() * this.fontColors.length)];
    }
    return randomColor([this.fontColorHueStart, this.fontColorHueEnd], [this.fontColorSaturationStart, this.fontColorSaturationEnd], [this.fontColorLightnessStart, this.fontColorLightnessEnd]);
  }
}
__legacyDecorateClassTS([
  n3({ type: String, attribute: "icons" })
], TextBackground.prototype, "icons", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "font-color-hue-start" })
], TextBackground.prototype, "fontColorHueStart", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "font-color-hue-end" })
], TextBackground.prototype, "fontColorHueEnd", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "font-color-saturation-start" })
], TextBackground.prototype, "fontColorSaturationStart", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "font-color-saturation-end" })
], TextBackground.prototype, "fontColorSaturationEnd", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "font-color-lightness-start" })
], TextBackground.prototype, "fontColorLightnessStart", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "font-color-lightness-end" })
], TextBackground.prototype, "fontColorLightnessEnd", void 0);
__legacyDecorateClassTS([
  n3({
    type: Array,
    attribute: "font-colors",
    converter: stringToArrayConverter
  })
], TextBackground.prototype, "fontColors", void 0);
class BbDigitalGlitch extends TextBackground {
  constructor() {
    super(...arguments);
    __publicField(this, "columns", 0);
    __publicField(this, "rows", 0);
    __publicField(this, "cells", []);
    __publicField(this, "accumulator", 0);
    this.characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    this.randomness = 0.98;
    this.speed = 10;
    this.fontSize = 16;
  }
  initialize() {
    super.initialize();
    this.drawBackground(this.ctx);
  }
  rebuildPool() {
    super.rebuildPool();
    this.cells = [];
  }
  ensureGrid() {
    const cellSize = Math.max(1, this.fontSize);
    const cols = Math.max(1, Math.ceil(this.width / cellSize));
    const rows = Math.max(1, Math.ceil(this.height / cellSize));
    if (cols === this.columns && rows === this.rows && this.cells.length === cols) {
      return;
    }
    this.columns = cols;
    this.rows = rows;
    this.cells = Array.from({ length: cols }, () => Array.from({ length: rows }, () => this.createCell()));
  }
  createCell() {
    return {
      glyph: this.randomGlyph(),
      opacity: 0.1 + Math.random() * 0.9,
      color: this.randomFontColor()
    };
  }
  tickCell(cell) {
    if (Math.random() > this.randomness) {
      cell.glyph = this.randomGlyph();
      cell.opacity = 0.1 + Math.random() * 0.9;
      cell.color = this.randomFontColor();
    } else {
      cell.opacity *= 0.95;
      if (cell.opacity < 0.1)
        cell.opacity = 0.1;
    }
  }
  loop(deltaTime) {
    this.ensureGrid();
    this.runTicks(deltaTime);
    this.renderGrid();
  }
  runTicks(deltaTime) {
    this.accumulator += deltaTime;
    const interval = 1 / Math.max(0.1, this.speed);
    let ticks = 0;
    while (this.accumulator >= interval && ticks < 5) {
      this.accumulator -= interval;
      ticks += 1;
    }
    if (ticks === 0)
      return;
    for (let col = 0; col < this.columns; col++) {
      for (let row = 0; row < this.rows; row++) {
        for (let t4 = 0; t4 < ticks; t4++) {
          this.tickCell(this.cells[col][row]);
        }
      }
    }
  }
  renderGrid() {
    this.drawBackground(this.ctx);
    const cellSize = this.fontSize;
    for (let col = 0; col < this.columns; col++) {
      for (let row = 0; row < this.rows; row++) {
        const cell = this.cells[col][row];
        this.ctx.globalAlpha = cell.opacity;
        this.drawGlyph(cell.glyph, (col + 0.5) * cellSize, (row + 0.5) * cellSize, cellSize, cell.color);
      }
    }
    this.ctx.globalAlpha = 1;
  }
}
__legacyDecorateClassTS([
  n3({ type: String, attribute: "characters" })
], BbDigitalGlitch.prototype, "characters", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "randomness" })
], BbDigitalGlitch.prototype, "randomness", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "speed" })
], BbDigitalGlitch.prototype, "speed", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "font-size" })
], BbDigitalGlitch.prototype, "fontSize", void 0);
BbDigitalGlitch = __legacyDecorateClassTS([
  t("bb-digital-glitch")
], BbDigitalGlitch);
var BASE_SPEED = 30;
class Symbol2 {
  constructor(x2, y3) {
    __publicField(this, "x");
    __publicField(this, "y");
    this.x = x2;
    this.y = y3;
  }
  update(height, randomness, fontSize, deltaTime, speed) {
    const spacingFactor = speed / BASE_SPEED;
    if (this.y * fontSize * spacingFactor > height && Math.random() > randomness) {
      this.y = 0;
    } else {
      this.y += speed * deltaTime;
    }
  }
  position(fontSize, speed) {
    const spacingFactor = speed / BASE_SPEED;
    return {
      x: this.x * fontSize,
      y: this.y * fontSize * spacingFactor - fontSize / 2
    };
  }
}
class BbDigitalRain extends TextBackground {
  constructor() {
    super(...arguments);
    __publicField(this, "columns", 0);
    __publicField(this, "symbols", []);
    this.speed = 10;
    this.characters = "\uFF66\uFF71\uFF73\uFF74\uFF75\uFF76\uFF77\uFF79\uFF7A\uFF7B\uFF7C\uFF7D\uFF7E\uFF7F\uFF80\uFF82\uFF83\uFF85\uFF86\uFF87\uFF88\uFF8A\uFF8B\uFF8E\uFF8F\uFF90\uFF91\uFF92\uFF93\uFF94\uFF95\uFF97\uFF98\uFF9C";
    this.randomness = 0.975;
    this.fontSize = 24;
  }
  initialize() {
    super.initialize();
    this.symbols = [];
    this.createSymbols();
    this.drawBackground(this.ctx);
  }
  createSymbols() {
    this.columns = Math.floor(this.width / this.fontSize);
    for (let i5 = 0; i5 < this.columns; i5++) {
      this.symbols[i5] = this.createSymbol(i5);
    }
  }
  updateSymbols() {
    const currentColumns = Math.floor(this.width / this.fontSize);
    for (let i5 = this.symbols.length; i5 < currentColumns; i5++) {
      this.symbols[i5] = this.createSymbol(i5);
    }
    if (this.symbols.length > currentColumns) {
      this.symbols.length = currentColumns;
    }
  }
  loop(deltaTime) {
    this.updateSymbols();
    this.fadeTrail();
    const speed = this.speed * 3;
    this.symbols.forEach((symbol) => {
      const { x: x2, y: y3 } = symbol.position(this.fontSize, speed);
      this.drawGlyph(this.randomGlyph(), x2, y3, this.fontSize, this.randomFontColor());
      symbol.update(this.height, this.randomness, this.fontSize, deltaTime, speed);
    });
  }
  createSymbol(index) {
    return new Symbol2(index, getRandomInt(0, -this.height / this.fontSize));
  }
}
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "speed" })
], BbDigitalRain.prototype, "speed", void 0);
__legacyDecorateClassTS([
  n3({ type: String, attribute: "characters" })
], BbDigitalRain.prototype, "characters", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "randomness" })
], BbDigitalRain.prototype, "randomness", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "font-size" })
], BbDigitalRain.prototype, "fontSize", void 0);
BbDigitalRain = __legacyDecorateClassTS([
  t("bb-digital-rain")
], BbDigitalRain);
var DEFAULT_COLORS2 = [
  "#1f3d7a",
  "#5c1f7a",
  "#7a1f3d",
  "#7a5c1f",
  "#3d7a1f",
  "#1f7a5c"
];
var DEFAULT_SIZE = 300;
var SHADES2 = 64;
var CYCLE = 6;
var SPOT_SHIFT = 1 / 6;
var PATCH = 650;
var SCALE = 8;
var MAX_STEP = 0.1;
class BbDriftingOrbs extends BeautifulBackground {
  constructor() {
    super(...arguments);
    __publicField(this, "bgColors", ["#0d0d0d"]);
    __publicField(this, "trailOpacity", 1);
    __publicField(this, "maxPixelRatio", 1);
    __publicField(this, "terrain", createTerrain());
    __publicField(this, "time", 0);
    __publicField(this, "orbs", []);
    __publicField(this, "shades", []);
    __publicField(this, "layer", document.createElement("canvas"));
    __publicField(this, "haze", document.createElement("canvas"));
    __publicField(this, "builtFor", "");
    this.orbColors = DEFAULT_COLORS2;
    this.orbAmount = 150;
    this.orbSize = DEFAULT_SIZE;
    this.orbBlur = 50;
    this.speed = 1;
  }
  initialize() {
    const colors = this.orbColors.length > 0 ? this.orbColors : DEFAULT_COLORS2;
    this.shades = gradient([...colors, colors[0]], SHADES2);
    this.orbs = Array.from({ length: this.amount() }, () => this.spawn());
    this.builtFor = this.settings();
  }
  loop(deltaTime) {
    if (this.builtFor !== this.settings())
      this.initialize();
    this.fitLayers();
    const step = Math.min(deltaTime, MAX_STEP) * (Math.max(0, this.speed) || 0);
    this.time += step;
    this.fadeTrail();
    this.drawOrbs(step);
    this.addHaze();
  }
  settings() {
    return [this.amount(), this.radius(), this.orbColors].join(" ");
  }
  amount() {
    return Math.max(0, Math.round(this.orbAmount) || 0);
  }
  radius() {
    return Math.max(1, this.orbSize) || DEFAULT_SIZE;
  }
  fitLayers() {
    const width = Math.max(1, Math.ceil(this.width / SCALE));
    const height = Math.max(1, Math.ceil(this.height / SCALE));
    for (const canvas of [this.layer, this.haze]) {
      if (canvas.width !== width)
        canvas.width = width;
      if (canvas.height !== height)
        canvas.height = height;
    }
  }
  spawn() {
    const x2 = Math.random() * this.width;
    const y3 = Math.random() * this.height;
    const spot = (this.terrain(x2 / PATCH, y3 / PATCH) - 0.5) * 4;
    const cycle = this.time / CYCLE + Math.min(1, Math.max(-1, spot)) * SPOT_SHIFT;
    const angle = Math.random() * 2 * Math.PI;
    const pace = (0.1 + Math.random()) * 60;
    const largest = this.radius();
    return {
      x: x2,
      y: y3,
      vx: Math.cos(angle) * pace,
      vy: Math.sin(angle) * pace,
      age: 0,
      life: 2.5 + Math.random() * 3.3,
      radius: largest / 3 + Math.random() * (largest * 2 / 3),
      color: this.shades[Math.floor((cycle - Math.floor(cycle)) * SHADES2)]
    };
  }
  drawOrbs(step) {
    const layer = this.layer.getContext("2d");
    layer.setTransform(1 / SCALE, 0, 0, 1 / SCALE, 0, 0);
    layer.clearRect(0, 0, this.width, this.height);
    for (const orb of this.orbs) {
      layer.globalAlpha = Math.max(0, 1 - Math.abs(2 * orb.age / orb.life - 1));
      layer.fillStyle = orb.color;
      layer.beginPath();
      layer.arc(orb.x, orb.y, orb.radius, 0, 2 * Math.PI);
      layer.fill();
      orb.x += orb.vx * step;
      orb.y += orb.vy * step;
      orb.age += step;
      if (orb.age > orb.life || this.outside(orb)) {
        Object.assign(orb, this.spawn());
      }
    }
  }
  outside({ x: x2, y: y3, radius }) {
    return x2 < -radius || x2 > this.width + radius || y3 < -radius || y3 > this.height + radius;
  }
  addHaze() {
    const blur = Math.max(0, this.orbBlur) || 0;
    let source = this.layer;
    if (blur > 0) {
      const haze = this.haze.getContext("2d");
      haze.clearRect(0, 0, this.haze.width, this.haze.height);
      haze.filter = `blur(${blur / SCALE}px)`;
      haze.drawImage(this.layer, 0, 0);
      haze.filter = "none";
      source = this.haze;
    }
    this.ctx.drawImage(source, 0, 0, this.width, this.height);
  }
}
__legacyDecorateClassTS([
  n3({
    type: Array,
    attribute: "orb-colors",
    converter: stringToArrayConverter
  })
], BbDriftingOrbs.prototype, "orbColors", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "orb-amount" })
], BbDriftingOrbs.prototype, "orbAmount", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "orb-size" })
], BbDriftingOrbs.prototype, "orbSize", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "orb-blur" })
], BbDriftingOrbs.prototype, "orbBlur", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "speed" })
], BbDriftingOrbs.prototype, "speed", void 0);
BbDriftingOrbs = __legacyDecorateClassTS([
  t("bb-drifting-orbs")
], BbDriftingOrbs);
var DEFAULT_COLORS3 = [
  "#0d9488",
  "#14b8a6",
  "#2dd4bf",
  "#5eead4",
  "#99f6e4",
  "#0f766e",
  "#115e59"
];
var VIEWBOX_WIDTH = 1440;
var VIEWBOX_HEIGHT = 800;
var SAMPLES2 = 300;
var MAX_STEP2 = 0.1;
var MORPH_SECONDS = 4;
var PATHS_DATA = [
  [
    "M -84.52,-81.13 C -94.62,-73.4 -88.88,-59.55 -90.33,-48.91 -89.29,27.31 -89.61,103.5 -88.33,179.8 -85.99,416.1 -81.32,888.9 -81.32,888.9 -81.32,888.9 974.5,888.7 1587,891.9 1518,719.9 1487,644 1429,533 1388,437.7 1447,259.7 1400,187 1362,132 1270,90.53 1207,39.93 1161,2.932 1071,-74.45 1071,-74.45 1071,-74.45 914.5,-77.77 848.2,-80.17 537.6,-80.84 227,-81.38 -83.6,-81.6 -83.91,-81.44 -84.21,-81.29 -84.52,-81.13 Z",
    "M -84.52,-81.13 C -94.62,-73.4 -88.88,-59.55 -90.33,-48.91 -89.29,27.31 -89.61,103.5 -88.33,179.8 -85.99,416.1 -81.32,888.9 -81.32,888.9 -81.32,888.9 974.5,888.7 1587,891.9 1576,704.7 1517,625.7 1459,514.7 1418,419.4 1430,288.5 1382,187 1349,116.3 1296,54.47 1240,0.3429 1205,-33.51 1120,-83.59 1120,-83.59 1120,-83.59 914.5,-77.77 848.2,-80.17 537.6,-80.84 227,-81.38 -83.6,-81.6 -83.91,-81.44 -84.21,-81.29 -84.52,-81.13 Z"
  ],
  [
    "M 665.2,-83.08 C 413.7,-81.89 162.2,-82.43 -89.29,-81.61 -90.35,164.3 -85.06,410.2 -84.09,656.1 -83.37,733.7 -82.64,811.3 -81.92,888.9 442.4,889.8 966.7,890.7 1491,891.6 1253,747.5 1417,429.4 1286,245.4 1227,163.2 1107,142.1 1043,64.54 1009,24.41 973,-76.01 973,-76.01 973,-76.01 706.6,-83.67 665.2,-83.08 Z",
    "M 665.2,-83.08 C 413.7,-81.89 162.2,-82.43 -89.29,-81.61 -90.35,164.3 -85.06,410.2 -84.09,656.1 -83.37,733.7 -82.64,811.3 -81.92,888.9 442.4,889.8 966.7,890.7 1491,891.6 1253,747.5 1349,460.4 1243,260.6 1199,176.6 1145,96.92 1083,24.95 1050,-12.63 973,-76.01 973,-76.01 973,-76.01 706.6,-83.67 665.2,-83.08 Z"
  ],
  [
    "M -85.01,-74.02 C -92.39,-66.64 -85.37,-55.79 -87.81,-46.91 -86.65,265.1 -84.66,577.2 -83.18,889.2 317.2,888.3 717.5,885.8 1118,890.4 1152,890.6 1187,890.9 1221,890 1219,768.3 1224,643.6 1187,526 1153,417 1091,319.3 1029,224.1 998.8,178.5 968.8,132.6 936.6,88.23 891.7,27.39 772.2,-78.96 772.2,-78.96 772.2,-78.96 222.1,-81.07 -85.01,-74.02 Z",
    "M -85.01,-74.02 C -92.39,-66.64 -85.37,-55.79 -87.81,-46.91 -86.65,265.1 -84.66,577.2 -83.18,889.2 317.2,888.3 717.5,885.8 1118,890.4 1152,890.6 1187,890.9 1221,890 1219,768.3 1175,659.3 1150,544.3 1128,438.4 1143,312.6 1081,227.1 1004,121.1 925.8,114.8 851.3,54.73 762,-17.34 772.2,-78.96 772.2,-78.96 772.2,-78.96 222.1,-81.07 -85.01,-74.02 Z"
  ],
  [
    "M -92.42,-79.11 C -89.97,243.8 -87.52,566.7 -85.07,889.6 201.8,889.9 488.7,889.9 775.5,895.6 880.4,896.9 985.2,894 1090,892.5 1064,773.3 1037,651.6 976.1,544.8 946.7,495.8 914.6,448.3 882,401.3 820.9,314.4 742.3,252 666.4,177.4 583.2,98.01 496.5,12.18 386.7,-23.38 328.4,-45.64 232.6,-81.38 232.6,-81.38 232.6,-81.38 9.82,-84.94 -92.42,-79.11 Z",
    "M -92.42,-79.11 C -89.97,243.8 -87.52,566.7 -85.07,889.6 201.8,889.9 488.7,889.9 775.5,895.6 880.4,896.9 1063,889.5 1063,889.5 1063,889.5 1081,768.2 997.4,608.7 958.5,534.8 969.9,436.8 918.5,370.8 848.4,280.8 717,260.3 629.9,186.5 552.6,121.2 491.5,38.73 426.3,-38.61 412.9,-54.44 387.9,-87.47 387.9,-87.47 387.9,-87.47 9.82,-84.94 -92.42,-79.11 Z"
  ],
  [
    "M -88.6,95.54 C -90.38,166.1 -88.23,236.7 -88.68,307.4 L -86.19,890 C 229.7,890.2 939.8,892.4 939.8,892.4 855.2,767 831,639.4 721.4,519.4 634.7,424.5 526.4,360.9 428.8,281.8 332.7,204 251.6,102.3 140.1,48.9 70.75,15.73 -24.82,24.2 -85.28,0.03 Z",
    "M -88.6,95.54 C -90.38,166.1 -88.23,236.7 -88.68,307.4 L -86.19,890 C 229.7,890.2 939.8,892.4 939.8,892.4 906.9,734.7 779.3,676 721.4,519.4 676.8,398.8 566.5,307.1 458.9,236.6 355.2,168.7 220.3,165.7 107.8,113.5 40.05,82.12 -24.82,24.2 -85.28,0.03 Z"
  ],
  [
    "M -95.69,252.3 -87.65,890.4 698.1,892 C 698.1,892 599.1,687.7 518.9,610.6 348,446.2 131.4,466.5 -95.69,252.3 Z",
    "M -95.69,252.3 -87.65,890.4 698.1,892 C 698.1,892 569.8,587.1 448.9,482.7 299.7,353.9 131.4,466.5 -95.69,252.3 Z"
  ],
  [
    "M -85.59,444.4 -85.59,890.6 489,895.6 C 489,895.6 436.8,745.3 382.5,690.8 258.1,565.8 57.98,629.2 -85.59,444.4 Z",
    "M -85.59,444.4 -85.59,890.6 546.9,895.6 C 546.9,895.6 517.4,695.4 339.9,593.4 187.7,505.9 57.98,629.2 -85.59,444.4 Z"
  ]
];
function samplePath(d3) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.style.position = "absolute";
  svg.style.visibility = "hidden";
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d3);
  svg.appendChild(path);
  document.body.appendChild(svg);
  const total = path.getTotalLength();
  const points = [];
  const steps = Math.max(1, SAMPLES2 - 1);
  try {
    for (let i5 = 0; i5 < SAMPLES2; i5++) {
      const point = path.getPointAtLength(i5 / steps * total);
      points.push({ x: point.x, y: point.y });
    }
  } finally {
    svg.remove();
  }
  return points;
}
function easeInOut(t4) {
  const clamped = Math.min(1, Math.max(0, t4));
  return clamped < 0.5 ? 4 * clamped * clamped * clamped : 1 - Math.pow(-2 * clamped + 2, 3) / 2;
}
class BbFluidMorph extends BeautifulBackground {
  constructor() {
    super(...arguments);
    __publicField(this, "bgColors", ["#042f2e"]);
    __publicField(this, "maxPixelRatio", 1);
    __publicField(this, "sampled", []);
    __publicField(this, "time", 0);
    this.speed = 1;
    this.variation = 0.5;
    this.stagger = 0.2;
    this.colors = [...DEFAULT_COLORS3];
  }
  initialize() {
    this.sampled = PATHS_DATA.map(([start, end]) => ({
      start: samplePath(start),
      end: samplePath(end)
    }));
  }
  loop(deltaTime) {
    if (!this.width || !this.height)
      return;
    const step = Math.min(Math.max(0, deltaTime), MAX_STEP2) * (Number.isFinite(this.speed) ? this.speed : 0);
    this.time += step;
    this.draw();
  }
  draw() {
    const ctx = this.ctx;
    this.drawBackground(ctx);
    const colors = this.colors && this.colors.length > 0 ? this.colors : DEFAULT_COLORS3;
    const scaleX = this.width / VIEWBOX_WIDTH;
    const scaleY = this.height / VIEWBOX_HEIGHT;
    this.sampled.forEach((path, index) => {
      const pathSeconds = Math.max(1e-3, MORPH_SECONDS + index % 3 * Math.max(0, this.variation || 0));
      const delay = index % 4 * (this.stagger || 0);
      const cycle = pathSeconds * 2;
      const waited = Math.max(0, Math.abs(this.time) - delay);
      const phase = waited % cycle / pathSeconds;
      const t4 = easeInOut(phase > 1 ? 2 - phase : phase);
      ctx.beginPath();
      path.start.forEach((point, i5) => {
        const end = path.end[i5];
        const x2 = (point.x + (end.x - point.x) * t4) * scaleX;
        const y3 = (point.y + (end.y - point.y) * t4) * scaleY;
        if (i5 === 0)
          ctx.moveTo(x2, y3);
        else
          ctx.lineTo(x2, y3);
      });
      ctx.closePath();
      ctx.fillStyle = colors[index % colors.length];
      ctx.fill();
    });
  }
}
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "speed" })
], BbFluidMorph.prototype, "speed", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "variation" })
], BbFluidMorph.prototype, "variation", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "stagger" })
], BbFluidMorph.prototype, "stagger", void 0);
__legacyDecorateClassTS([
  n3({
    type: Array,
    attribute: "colors",
    converter: stringToArrayConverter
  })
], BbFluidMorph.prototype, "colors", void 0);
BbFluidMorph = __legacyDecorateClassTS([
  t("bb-fluid-morph")
], BbFluidMorph);
var DEFAULT_COLORS4 = ["#3377ff", "#8833ff", "#dd33ff", "#ff33cc"];
var SHADES3 = 32;
var WHIRL = 800;
var CHANGE = 0.03;
var STEER2 = 0.5;
var GLOW_SCALE = 4;
var MAX_STEP3 = 0.1;
class BbGlowSwirl extends BeautifulBackground {
  constructor() {
    super(...arguments);
    __publicField(this, "bgColors", ["#0c0a12"]);
    __publicField(this, "trailOpacity", 1);
    __publicField(this, "maxPixelRatio", 1);
    __publicField(this, "terrains", []);
    __publicField(this, "time", 0);
    __publicField(this, "sparks", []);
    __publicField(this, "shades", []);
    __publicField(this, "layer", document.createElement("canvas"));
    __publicField(this, "halo", document.createElement("canvas"));
    __publicField(this, "builtFor", "");
    this.swirlColors = DEFAULT_COLORS4;
    this.particleAmount = 700;
    this.particleSize = 5;
    this.spread = 0.35;
    this.turns = 8;
    this.glow = 8;
    this.speed = 1;
  }
  initialize() {
    this.terrains = [createTerrain(), createTerrain()];
    this.shades = gradient(this.colors(), SHADES3);
    this.sparks = Array.from({ length: this.amount() }, () => this.spawn());
    this.layer.width = Math.max(1, this.canvas.width);
    this.layer.height = Math.max(1, this.canvas.height);
    this.halo.width = Math.max(1, Math.ceil(this.width / GLOW_SCALE));
    this.halo.height = Math.max(1, Math.ceil(this.height / GLOW_SCALE));
    this.builtFor = this.settings();
  }
  loop(deltaTime) {
    if (this.builtFor !== this.settings())
      this.initialize();
    const step = Math.min(deltaTime, MAX_STEP3) * (Math.max(0, this.speed) || 0);
    this.time += step;
    this.fadeTrail();
    this.drawSparks(step);
    this.addGlow();
  }
  settings() {
    return [
      this.width,
      this.height,
      this.amount(),
      this.particleSize,
      this.spread,
      this.swirlColors
    ].join(" ");
  }
  colors() {
    return this.swirlColors.length > 0 ? this.swirlColors : DEFAULT_COLORS4;
  }
  amount() {
    return Math.max(0, Math.round(this.particleAmount) || 0);
  }
  spawn() {
    const spread = Math.min(1, Math.max(0, this.spread) || 0);
    const size = Math.max(1, this.particleSize || 1);
    return {
      x: Math.random() * this.width,
      y: this.height * (0.5 + spread * (Math.random() - 0.5)),
      vx: 0,
      vy: 0,
      pace: 0.1 + Math.random() * 2,
      age: 0,
      life: 0.8 + Math.random() * 2.5,
      width: 1 + Math.random() * (size - 1),
      color: this.shades[Math.floor(Math.random() * this.shades.length)]
    };
  }
  current(x2, y3) {
    const [a3, b3] = this.terrains;
    const u3 = x2 / WHIRL;
    const v2 = y3 / WHIRL;
    const t4 = this.time * CHANGE;
    const height = a3(u3 + t4, v2) + b3(u3, v2 - t4) - 1;
    return height * (this.turns || 0) * 2 * Math.PI;
  }
  drawSparks(step) {
    const layer = this.layer.getContext("2d");
    const scale = this.layer.width / this.width;
    layer.setTransform(scale, 0, 0, scale, 0, 0);
    layer.clearRect(0, 0, this.width, this.height);
    layer.lineCap = "round";
    const frames = step * 60;
    for (const spark of this.sparks) {
      const angle = this.current(spark.x, spark.y);
      spark.vx += (Math.cos(angle) - spark.vx) * STEER2;
      spark.vy += (Math.sin(angle) - spark.vy) * STEER2;
      const x2 = spark.x + spark.vx * spark.pace * frames;
      const y3 = spark.y + spark.vy * spark.pace * frames;
      layer.globalAlpha = 1 - Math.abs(2 * spark.age / spark.life - 1);
      layer.strokeStyle = spark.color;
      layer.lineWidth = spark.width;
      layer.beginPath();
      layer.moveTo(spark.x, spark.y);
      layer.lineTo(x2, y3);
      layer.stroke();
      spark.x = x2;
      spark.y = y3;
      spark.age += step;
      if (spark.age > spark.life || !this.inside(x2, y3)) {
        Object.assign(spark, this.spawn());
      }
    }
  }
  inside(x2, y3) {
    return x2 >= 0 && x2 <= this.width && y3 >= 0 && y3 <= this.height;
  }
  addGlow() {
    const { ctx, width, height } = this;
    const glow = Math.max(0, this.glow) || 0;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    if (glow > 0) {
      const halo = this.halo.getContext("2d");
      const { width: w2, height: h3 } = this.halo;
      for (const blur of [glow, glow / 2]) {
        halo.clearRect(0, 0, w2, h3);
        halo.filter = `blur(${blur / GLOW_SCALE}px) brightness(200%)`;
        halo.drawImage(this.layer, 0, 0, w2, h3);
        ctx.drawImage(this.halo, 0, 0, width, height);
      }
    }
    ctx.drawImage(this.layer, 0, 0, width, height);
    ctx.restore();
  }
}
__legacyDecorateClassTS([
  n3({
    type: Array,
    attribute: "swirl-colors",
    converter: stringToArrayConverter
  })
], BbGlowSwirl.prototype, "swirlColors", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-amount" })
], BbGlowSwirl.prototype, "particleAmount", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-size" })
], BbGlowSwirl.prototype, "particleSize", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "spread" })
], BbGlowSwirl.prototype, "spread", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "turns" })
], BbGlowSwirl.prototype, "turns", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "glow" })
], BbGlowSwirl.prototype, "glow", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "speed" })
], BbGlowSwirl.prototype, "speed", void 0);
BbGlowSwirl = __legacyDecorateClassTS([
  t("bb-glow-swirl")
], BbGlowSwirl);
var DEFAULT_COLORS5 = ["#c41e3a", "#e0218a", "#6a2c9e", "#3b4fa8", "#f5c800"];
var SHADE = [
  [0, "0, 0, 0", 0.5],
  [0.35, "0, 0, 0", 0],
  [0.7, "255, 255, 255", 0],
  [1, "255, 255, 255", 0.85]
];
var WANDER = 0.45;
var REACH = 0.5;
var WASH_SCALE = 1 / 8;
class BbGradientSlats extends BeautifulBackground {
  constructor() {
    super(...arguments);
    __publicField(this, "trailOpacity", 1);
    __publicField(this, "cleanTrail", false);
    __publicField(this, "maxPixelRatio", 1);
    __publicField(this, "time", 0);
    __publicField(this, "wash", document.createElement("canvas"));
    __publicField(this, "washRgbs", []);
    __publicField(this, "washRgbsFor", "");
    __publicField(this, "slats", document.createElement("canvas"));
    __publicField(this, "slatsFor", "");
    this.washColors = DEFAULT_COLORS5;
    this.slatAmount = 27;
    this.slatAngle = 0;
    this.slatFlip = false;
    this.slatShade = 1;
    this.speed = 1;
  }
  loop(deltaTime) {
    const { ctx, width, height } = this;
    this.time += deltaTime * (Math.max(0, this.speed) || 0);
    this.paintWash();
    ctx.drawImage(this.wash, 0, 0, width, height);
    if (this.slatFlip)
      this.drawFlipped();
    this.drawSlats();
  }
  colors() {
    return this.washColors.length > 0 ? this.washColors : DEFAULT_COLORS5;
  }
  paintWash() {
    const { width, height, wash } = this;
    const colors = this.colors();
    const colorsKey = colors.join(",");
    if (this.washRgbsFor !== colorsKey) {
      this.washRgbs = colors.map((color) => toRgb(color).join(", "));
      this.washRgbsFor = colorsKey;
    }
    const reach = REACH * Math.hypot(width, height);
    const columns = Math.max(1, Math.ceil(width * WASH_SCALE));
    const rows = Math.max(1, Math.ceil(height * WASH_SCALE));
    if (wash.width !== columns)
      wash.width = columns;
    if (wash.height !== rows)
      wash.height = rows;
    const ctx = wash.getContext("2d");
    ctx.setTransform(columns / (width || 1), 0, 0, rows / (height || 1), 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = colors[0];
    ctx.fillRect(0, 0, width, height);
    this.washRgbs.forEach((rgb, i5) => {
      const pace = 0.05 + 0.01 * (i5 % 3);
      const x2 = width * (0.5 + WANDER * Math.sin(this.time * pace + i5 * 2.4));
      const y3 = height * (0.5 + WANDER * Math.cos(this.time * pace * 1.3 + i5 * 1.7));
      const patch = ctx.createRadialGradient(x2, y3, 0, x2, y3, reach);
      patch.addColorStop(0, `rgba(${rgb}, 1)`);
      patch.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = patch;
      ctx.fillRect(0, 0, width, height);
    });
  }
  layout() {
    const { width, height } = this;
    const angle = (this.slatAngle || 0) * Math.PI / 180;
    const cos = Math.abs(Math.cos(angle));
    const sin = Math.abs(Math.sin(angle));
    const across = width * cos + height * sin;
    const along = width * sin + height * cos;
    const wanted = Math.round(this.slatAmount) || 2;
    const amount = Math.min(Math.max(2, wanted), Math.max(2, Math.floor(across)));
    return { angle, across, along, amount, slat: across / amount };
  }
  drawSlats() {
    const { width, height, slatAngle, slatAmount, slatShade } = this;
    const settings = `${width} ${height} ${slatAngle} ${slatAmount} ${slatShade}`;
    if (this.slatsFor !== settings) {
      this.slats.width = this.canvas.width;
      this.slats.height = this.canvas.height;
      const ctx = this.slats.getContext("2d");
      ctx.setTransform(this.ctx.getTransform());
      this.paintSlats(ctx);
      this.slatsFor = settings;
    }
    if (!this.slats.width || !this.slats.height)
      return;
    this.ctx.drawImage(this.slats, 0, 0, width, height);
  }
  paintSlats(ctx) {
    const { angle, across, along, amount, slat } = this.layout();
    const strength = Math.min(1, Math.max(0, this.slatShade));
    const shade = Number.isNaN(strength) ? 1 : strength;
    if (shade === 0)
      return;
    ctx.translate(this.width / 2, this.height / 2);
    ctx.rotate(angle);
    for (let i5 = 0; i5 < amount; i5++) {
      const left = -across / 2 + i5 * slat;
      const fill = ctx.createLinearGradient(left, 0, left + slat, 0);
      for (const [where, rgb, opacity] of SHADE) {
        fill.addColorStop(where, `rgba(${rgb}, ${opacity * shade})`);
      }
      ctx.fillStyle = fill;
      ctx.fillRect(left, -along / 2, slat, along);
    }
  }
  drawFlipped() {
    const { ctx, width, height } = this;
    const { angle, across, along, amount, slat } = this.layout();
    const cos = Math.abs(Math.cos(angle));
    const sin = Math.abs(Math.sin(angle));
    for (let i5 = 0; i5 < amount; i5++) {
      const left = -across / 2 + i5 * slat;
      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.rect(left, -along / 2, slat, along);
      ctx.clip();
      ctx.translate(left + slat / 2, 0);
      ctx.rotate(-angle + (i5 % 2 === 1 ? Math.PI : 0));
      ctx.scale((slat * cos + along * sin) / width, (slat * sin + along * cos) / height);
      ctx.translate(-width / 2, -height / 2);
      ctx.drawImage(this.wash, 0, 0, width, height);
      ctx.restore();
    }
  }
}
__legacyDecorateClassTS([
  n3({
    type: Array,
    attribute: "wash-colors",
    converter: stringToArrayConverter
  })
], BbGradientSlats.prototype, "washColors", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "slat-amount" })
], BbGradientSlats.prototype, "slatAmount", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "slat-angle" })
], BbGradientSlats.prototype, "slatAngle", void 0);
__legacyDecorateClassTS([
  n3({ type: Boolean, attribute: "slat-flip" })
], BbGradientSlats.prototype, "slatFlip", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "slat-shade" })
], BbGradientSlats.prototype, "slatShade", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "speed" })
], BbGradientSlats.prototype, "speed", void 0);
BbGradientSlats = __legacyDecorateClassTS([
  t("bb-gradient-slats")
], BbGradientSlats);
class BbHexagonWave extends BeautifulBackground {
  constructor() {
    super(...arguments);
    __publicField(this, "grid", []);
    __publicField(this, "time", 0);
    this.hexSize = 50;
    this.waveAmplitude = 5.5;
    this.waveSpeed = 1;
    this.waveXFactor = -5e-3;
    this.waveYFactor = -5e-3;
    this.shadeAmplitude = 0.5;
    this.shadeLightnessBoost = 15;
    this.baseLightness = 10;
    this.lightnessRange = 25;
    this.hexHueStart = 310;
    this.hexHueEnd = 200;
    this.hexSaturation = 100;
    this.hexScale = 1;
    this.hexColors = [];
  }
  updated(changedProperties) {
    super.updated(changedProperties);
    if (changedProperties.has("hexSize")) {
      this.initialize();
    }
  }
  initialize() {
    this.grid = [];
    this.time = 0;
    const size = this.hexSize;
    const hexW = Math.sqrt(3) * size;
    const xSpacing = hexW;
    const ySpacing = size * 1.5;
    const cols = Math.ceil(this.width / xSpacing) + 2;
    const rows = Math.ceil(this.height / ySpacing) + 2;
    for (let r5 = -1; r5 < rows; r5++) {
      for (let q = -1; q < cols; q++) {
        const xOffset = r5 % 2 !== 0 ? xSpacing / 2 : 0;
        this.grid.push({
          x: q * xSpacing + xOffset,
          y: r5 * ySpacing,
          colorIndex: Math.floor(Math.random() * 1e3)
        });
      }
    }
  }
  loop(deltaTime) {
    this.time += deltaTime;
    this.fadeTrail();
    for (const cell of this.grid) {
      this.drawCell(cell);
    }
  }
  drawCell(cell) {
    const waveX = cell.x * this.waveXFactor;
    const waveY = cell.y * this.waveYFactor;
    const wavePhase = Math.sin(this.time * this.waveSpeed + waveX + waveY);
    const shade = Math.sin(this.time + cell.x + cell.y) * this.shadeAmplitude;
    const lightness = this.baseLightness + wavePhase * this.lightnessRange + shade;
    this.drawHex(cell.x, cell.y + wavePhase * this.waveAmplitude, this.hexSize * this.hexScale, this.cellFill(cell, lightness));
  }
  cellFill(cell, lightness) {
    if (this.hexColors.length > 0) {
      const { h: h3, s: s4 } = toHsl(this.hexColors[cell.colorIndex % this.hexColors.length]);
      return `hsl(${h3}, ${s4 * 100}%, ${lightness}%)`;
    }
    const posFactor = (cell.x + cell.y) / (this.width + this.height);
    const hue = this.hexHueStart + (this.hexHueEnd - this.hexHueStart) * posFactor;
    return `hsl(${hue}, ${this.hexSaturation}%, ${lightness}%)`;
  }
  drawHex(x2, y3, size, fill) {
    const ctx = this.ctx;
    ctx.beginPath();
    for (let i5 = 0; i5 < 6; i5++) {
      const angle = Math.PI * 2 / 6 * i5 - Math.PI / 2;
      const px = x2 + Math.cos(angle) * size;
      const py = y3 + Math.sin(angle) * size;
      ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }
}
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "hex-size" })
], BbHexagonWave.prototype, "hexSize", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "wave-amplitude" })
], BbHexagonWave.prototype, "waveAmplitude", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "wave-speed" })
], BbHexagonWave.prototype, "waveSpeed", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "wave-x-factor" })
], BbHexagonWave.prototype, "waveXFactor", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "wave-y-factor" })
], BbHexagonWave.prototype, "waveYFactor", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "shade-amplitude" })
], BbHexagonWave.prototype, "shadeAmplitude", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "shade-lightness-boost" })
], BbHexagonWave.prototype, "shadeLightnessBoost", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "base-lightness" })
], BbHexagonWave.prototype, "baseLightness", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "lightness-range" })
], BbHexagonWave.prototype, "lightnessRange", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "hex-hue-start" })
], BbHexagonWave.prototype, "hexHueStart", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "hex-hue-end" })
], BbHexagonWave.prototype, "hexHueEnd", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "hex-saturation" })
], BbHexagonWave.prototype, "hexSaturation", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "hex-scale" })
], BbHexagonWave.prototype, "hexScale", void 0);
__legacyDecorateClassTS([
  n3({
    type: Array,
    attribute: "hex-colors",
    converter: stringToArrayConverter
  })
], BbHexagonWave.prototype, "hexColors", void 0);
BbHexagonWave = __legacyDecorateClassTS([
  t("bb-hexagon-wave")
], BbHexagonWave);
var DEFAULT_COLORS6 = ["#47d1d1", "#475ed1", "#a347d1"];
var SHADES4 = 64;
var FADE = [
  [0, 0],
  [0.2, 0.5],
  [0.5, 0.8],
  [0.8, 0.5],
  [1, 0]
];
var WIDTH = [15, 2];
var LIGHT = [1, 0.3];
var SPEED = [21, 4];
var HEIGHT = [0.5, 0.9];
var LOWEST_TOP = 0.5;
var BLUR = 10;
var MARGIN2 = 2 * BLUR;
var SPRITE_HEIGHT = 64;
class BbLightShafts extends BeautifulBackground {
  constructor() {
    super(...arguments);
    __publicField(this, "trailOpacity", 1);
    __publicField(this, "cleanTrail", false);
    __publicField(this, "maxPixelRatio", 1);
    __publicField(this, "shafts", []);
    __publicField(this, "field", { width: 0, height: 0, angle: 0 });
    __publicField(this, "builtFor", "");
    __publicField(this, "tintedFor", "");
    this.shaftColors = DEFAULT_COLORS6;
    this.shaftAmount = 100;
    this.speed = 1;
    this.shaftAngle = 0;
  }
  initialize() {
    const angle = (this.shaftAngle || 0) * Math.PI / 180;
    const cos = Math.abs(Math.cos(angle));
    const sin = Math.abs(Math.sin(angle));
    this.field = {
      width: this.width * cos + this.height * sin,
      height: this.width * sin + this.height * cos,
      angle
    };
    this.shafts = Array.from({ length: this.shaftAmount }, () => this.shaft());
    this.builtFor = this.layout();
    this.tint();
  }
  loop(deltaTime) {
    if (this.builtFor !== this.layout())
      this.initialize();
    else if (this.tintedFor !== this.shaftColors.join(","))
      this.tint();
    const ctx = this.ctx;
    const step = deltaTime * (this.speed || 0);
    const { field } = this;
    this.fadeTrail();
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.translate(this.width / 2, this.height / 2);
    ctx.rotate(field.angle);
    ctx.translate(-field.width / 2, -field.height / 2);
    for (const shaft of this.shafts) {
      const span = field.width + shaft.sprite.width;
      const moved = shaft.x + shaft.speed * step + shaft.sprite.width;
      shaft.x = (moved % span + span) % span - shaft.sprite.width;
      ctx.drawImage(shaft.sprite, shaft.x, shaft.y, shaft.sprite.width, shaft.height);
    }
    ctx.restore();
  }
  layout() {
    const { width, height, shaftAngle, shaftAmount } = this;
    return `${width} ${height} ${shaftAngle} ${shaftAmount}`;
  }
  tint() {
    const colors = this.shaftColors.length > 0 ? this.shaftColors : DEFAULT_COLORS6;
    const shades = gradient(colors, SHADES4);
    for (const shaft of this.shafts)
      paint(shaft, shades[shaft.shade]);
    this.tintedFor = this.shaftColors.join(",");
  }
  shaft() {
    const depth = Math.random();
    const sprite = document.createElement("canvas");
    sprite.width = Math.ceil(byDepth(WIDTH, depth) + 2 * MARGIN2);
    sprite.height = SPRITE_HEIGHT;
    return {
      x: getRandomFloat(-sprite.width, this.field.width),
      y: getRandomFloat(0, LOWEST_TOP * this.field.height),
      height: this.field.height * getRandomFloat(...HEIGHT),
      speed: byDepth(SPEED, depth),
      depth,
      shade: Math.floor(Math.random() * SHADES4),
      sprite
    };
  }
}
__legacyDecorateClassTS([
  n3({
    type: Array,
    attribute: "shaft-colors",
    converter: stringToArrayConverter
  })
], BbLightShafts.prototype, "shaftColors", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "shaft-amount" })
], BbLightShafts.prototype, "shaftAmount", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "speed" })
], BbLightShafts.prototype, "speed", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "shaft-angle" })
], BbLightShafts.prototype, "shaftAngle", void 0);
BbLightShafts = __legacyDecorateClassTS([
  t("bb-light-shafts")
], BbLightShafts);
function paint({ sprite, depth }, color) {
  const ctx = sprite.getContext("2d");
  const [r5, g2, b3] = toRgb(color);
  const fade = ctx.createLinearGradient(0, 0, 0, SPRITE_HEIGHT);
  for (const [at, opacity] of FADE) {
    const alpha = opacity * byDepth(LIGHT, depth);
    fade.addColorStop(at, `rgba(${r5}, ${g2}, ${b3}, ${alpha})`);
  }
  ctx.clearRect(0, 0, sprite.width, sprite.height);
  ctx.fillStyle = fade;
  ctx.shadowBlur = BLUR;
  ctx.shadowColor = color;
  ctx.fillRect(MARGIN2, 0, byDepth(WIDTH, depth), SPRITE_HEIGHT);
}
function byDepth([near, far], depth) {
  return near + (far - near) * depth;
}
class BbLiquidLines extends BeautifulBackground {
  constructor() {
    super(...arguments);
    __publicField(this, "time", 0);
    this.lineCount = 20;
    this.lineAmplitude = 30;
    this.lineFrequency = 5e-3;
    this.speed = 0.5;
    this.lineSpacing = 40;
    this.lineWidth = 2;
    this.lineHueStart = 200;
    this.lineHueEnd = 280;
    this.lineSaturation = 80;
    this.lineOffsetStep = 0.2;
    this.wiggleAmplitude = 20;
    this.wiggleSpeed = 0.3;
    this.lineColors = [];
  }
  loop(deltaTime) {
    this.time += deltaTime;
    this.fadeTrail();
    const centerY = this.height / 2;
    const startY = centerY - this.lineCount * this.lineSpacing / 2;
    for (let i5 = 0; i5 < this.lineCount; i5++) {
      this.drawLine(i5, startY + i5 * this.lineSpacing);
    }
  }
  drawLine(index, baseY) {
    const ctx = this.ctx;
    const points = 100;
    const step = this.width / (points - 1);
    const phaseOffset = index * this.lineOffsetStep;
    const wiggle = Math.sin(this.time * this.wiggleSpeed + phaseOffset + index) * this.wiggleAmplitude;
    const waveY = (x2) => baseY + Math.sin(x2 * this.lineFrequency + this.time * this.speed + phaseOffset) * this.lineAmplitude + wiggle;
    ctx.beginPath();
    ctx.strokeStyle = this.lineColor(index);
    ctx.moveTo(0, waveY(0));
    for (let j = 0; j < points - 1; j++) {
      const x1 = j * step;
      const x2 = (j + 1) * step;
      const y1 = waveY(x1);
      ctx.quadraticCurveTo(x1, y1, (x1 + x2) / 2, (y1 + waveY(x2)) / 2);
    }
    strokeLine(ctx, this.lineWidth);
  }
  lineColor(index) {
    const lightness = 40 + Math.sin(this.time * 1e-3 + index * 0.5) * 10;
    if (this.lineColors.length > 0) {
      const { h: h3, s: s4 } = toHsl(this.lineColors[index % this.lineColors.length]);
      return `hsl(${h3}, ${s4 * 100}%, ${lightness}%)`;
    }
    const progress = index / this.lineCount;
    const hue = this.lineHueStart + (this.lineHueEnd - this.lineHueStart) * progress;
    return `hsl(${hue}, ${this.lineSaturation}%, ${lightness}%)`;
  }
}
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "line-count" })
], BbLiquidLines.prototype, "lineCount", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "line-amplitude" })
], BbLiquidLines.prototype, "lineAmplitude", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "line-frequency" })
], BbLiquidLines.prototype, "lineFrequency", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "speed" })
], BbLiquidLines.prototype, "speed", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "line-spacing" })
], BbLiquidLines.prototype, "lineSpacing", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "line-width" })
], BbLiquidLines.prototype, "lineWidth", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "line-hue-start" })
], BbLiquidLines.prototype, "lineHueStart", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "line-hue-end" })
], BbLiquidLines.prototype, "lineHueEnd", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "line-saturation" })
], BbLiquidLines.prototype, "lineSaturation", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "line-offset-step" })
], BbLiquidLines.prototype, "lineOffsetStep", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "wiggle-amplitude" })
], BbLiquidLines.prototype, "wiggleAmplitude", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "wiggle-speed" })
], BbLiquidLines.prototype, "wiggleSpeed", void 0);
__legacyDecorateClassTS([
  n3({
    type: Array,
    attribute: "line-colors",
    converter: stringToArrayConverter
  })
], BbLiquidLines.prototype, "lineColors", void 0);
BbLiquidLines = __legacyDecorateClassTS([
  t("bb-liquid-lines")
], BbLiquidLines);
class Particle {
  constructor(options) {
    __publicField(this, "size");
    __publicField(this, "speed");
    __publicField(this, "color");
    __publicField(this, "radius");
    __publicField(this, "angle");
    __publicField(this, "lifespan");
    __publicField(this, "force");
    __publicField(this, "acceleration");
    __publicField(this, "x");
    __publicField(this, "y");
    __publicField(this, "px");
    __publicField(this, "py");
    __publicField(this, "initialized", false);
    __publicField(this, "centerX", 0);
    __publicField(this, "centerY", 0);
    __publicField(this, "age");
    __publicField(this, "fadeInDuration");
    __publicField(this, "fadeOutDuration");
    __publicField(this, "gridSides");
    __publicField(this, "gridSize");
    __publicField(this, "gridAngle");
    __publicField(this, "railFromX", 0);
    __publicField(this, "railFromY", 0);
    __publicField(this, "railToX", 0);
    __publicField(this, "railToY", 0);
    __publicField(this, "railProgress", 0);
    var _a2, _b2, _c2, _d2, _e2, _f2;
    this.size = options.size;
    this.speed = options.speed;
    this.color = options.color;
    this.radius = (_a2 = options.radius) != null ? _a2 : 1;
    this.angle = options.angle;
    this.lifespan = options.lifespan;
    this.force = (_b2 = options.force) != null ? _b2 : 1;
    this.acceleration = (_c2 = options.acceleration) != null ? _c2 : 0;
    this.gridSides = options.gridSides;
    this.gridSize = options.gridSize;
    this.gridAngle = options.gridAngle;
    this.x = (_d2 = options.x) != null ? _d2 : 0;
    this.y = (_e2 = options.y) != null ? _e2 : 0;
    this.px = this.x;
    this.py = this.y;
    this.age = (_f2 = options.age) != null ? _f2 : 0;
    this.fadeInDuration = this.lifespan * 0.25;
    this.fadeOutDuration = this.lifespan * 0.5;
  }
  circularMove(centerX, centerY, deltaTime) {
    if (centerX !== this.centerX || centerY !== this.centerY) {
      this.initialized = false;
      this.centerX = centerX;
      this.centerY = centerY;
    }
    this.angle += this.speed * deltaTime;
    this.radius += (this.force + this.acceleration * this.radius) * deltaTime;
    this.updatePosition(centerX + Math.cos(this.angle) * this.radius, centerY + Math.sin(this.angle) * this.radius);
  }
  draw(ctx) {
    ctx.globalAlpha = this.calculateOpacity();
    ctx.beginPath();
    ctx.lineCap = "round";
    ctx.strokeStyle = this.color;
    ctx.moveTo(this.px, this.py);
    ctx.lineTo(this.x, this.y);
    strokeLine(ctx, this.size * 2);
    ctx.globalAlpha = 1;
  }
  grow(deltaTime) {
    this.age += deltaTime * 1e3;
  }
  isDead() {
    return this.age > this.lifespan;
  }
  railMove(centerX, centerY, deltaTime) {
    if (!this.initialized)
      this.enterRail(centerX, centerY);
    const pxPerFrame = Math.abs(this.speed) * 20;
    this.railProgress += pxPerFrame / this.gridSize * deltaTime;
    while (this.railProgress >= 1) {
      this.railProgress -= 1;
      this.railFromX = this.railToX;
      this.railFromY = this.railToY;
      this.pickNextRailTarget();
    }
    this.updatePosition(this.railFromX + (this.railToX - this.railFromX) * this.railProgress, this.railFromY + (this.railToY - this.railFromY) * this.railProgress);
  }
  enterRail(centerX, centerY) {
    const node = this.snapToGrid(this.x, this.y, centerX, centerY);
    this.railFromX = node.x;
    this.railFromY = node.y;
    this.railProgress = 0;
    this.pickNextRailTarget();
    this.updatePosition(node.x, node.y);
  }
  pickNextRailTarget() {
    const sector = Math.PI * 2 / this.gridSides;
    const k2 = Math.floor(Math.random() * this.gridSides);
    const angle = k2 * sector + this.gridAngle;
    this.railToX = this.railFromX + Math.cos(angle) * this.gridSize;
    this.railToY = this.railFromY + Math.sin(angle) * this.gridSize;
  }
  snapToGrid(x2, y3, ox, oy) {
    const local = rotate(x2 - ox, y3 - oy, -this.gridAngle);
    const node = this.nearestNode(local.x, local.y);
    const world = rotate(node.x, node.y, this.gridAngle);
    return { x: world.x + ox, y: world.y + oy };
  }
  nearestNode(x2, y3) {
    const size = this.gridSize;
    if (this.gridSides === 6 || this.gridSides === 3) {
      const h3 = size * Math.sqrt(3) / 2;
      const row = Math.round(y3 / h3);
      const col = Math.round((x2 - row * size / 2) / size);
      return { x: col * size + row * size / 2, y: row * h3 };
    }
    if (this.gridSides === 4) {
      return {
        x: Math.round(x2 / size) * size,
        y: Math.round(y3 / size) * size
      };
    }
    return { x: x2, y: y3 };
  }
  updatePosition(nx, ny) {
    if (!this.initialized) {
      this.x = nx;
      this.y = ny;
      this.px = nx;
      this.py = ny;
      this.initialized = true;
    } else {
      this.px = this.x;
      this.py = this.y;
      this.x = nx;
      this.y = ny;
    }
  }
  calculateOpacity() {
    const age = this.age;
    if (age < this.fadeInDuration) {
      return age / this.fadeInDuration;
    }
    if (age > this.lifespan - this.fadeOutDuration) {
      return (this.lifespan - age) / this.fadeOutDuration;
    }
    return 1;
  }
}
function rotate(x2, y3, angle) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return { x: x2 * cos - y3 * sin, y: x2 * sin + y3 * cos };
}
class ParticleBackground extends BeautifulBackground {
  constructor() {
    super(...arguments);
    __publicField(this, "particles", []);
    this.particleSizeMin = 1;
    this.particleSizeMax = 1;
    this.particleSpeedMin = -30;
    this.particleSpeedMax = 30;
    this.particleColorHueStart = 130;
    this.particleColorHueEnd = 300;
    this.particleColorSaturationStart = 100;
    this.particleColorSaturationEnd = 100;
    this.particleColorLightnessStart = 50;
    this.particleColorLightnessEnd = 0;
    this.particleLifespanMin = 100;
    this.particleLifespanMax = 5e4;
    this.particleAmount = 2e3;
    this.gridSides = 3;
    this.gridSize = 60;
    this.gridAngle = Math.PI / 2;
    this.particleColors = [];
  }
  initialize() {
    this.particles = [];
    this.drawBackground(this.ctx);
    this.replenish(true);
  }
  loop(deltaTime) {
    this.fadeTrail();
    this.particles.forEach((particle) => particle.grow(deltaTime));
    this.particles = this.particles.filter((particle) => !particle.isDead());
    this.replenish();
    this.particles.forEach((particle) => {
      this.move(particle, deltaTime);
      particle.draw(this.ctx);
    });
  }
  createParticle(headStart = false) {
    const lifespan = getRandomFloat(this.particleLifespanMin, this.particleLifespanMax);
    return new Particle(__spreadValues({
      size: getRandomFloat(this.particleSizeMin, this.particleSizeMax),
      speed: getRandomFloat(this.particleSpeedMin, this.particleSpeedMax),
      lifespan,
      age: headStart ? Math.random() * lifespan : 0,
      color: this.particleColor(),
      gridSides: this.gridSides,
      gridSize: this.gridSize,
      gridAngle: this.gridAngle
    }, this.placement()));
  }
  replenish(headStart = false) {
    while (this.particles.length < this.particleAmount) {
      this.particles.push(this.createParticle(headStart));
    }
  }
  particleColor() {
    if (this.particleColors.length > 0) {
      return this.particleColors[Math.floor(Math.random() * this.particleColors.length)];
    }
    return randomColor([this.particleColorHueStart, this.particleColorHueEnd], [
      this.particleColorSaturationStart,
      this.particleColorSaturationEnd
    ], [this.particleColorLightnessStart, this.particleColorLightnessEnd]);
  }
}
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-size-min" })
], ParticleBackground.prototype, "particleSizeMin", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-size-max" })
], ParticleBackground.prototype, "particleSizeMax", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-speed-min" })
], ParticleBackground.prototype, "particleSpeedMin", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-speed-max" })
], ParticleBackground.prototype, "particleSpeedMax", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-color-hue-start" })
], ParticleBackground.prototype, "particleColorHueStart", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-color-hue-end" })
], ParticleBackground.prototype, "particleColorHueEnd", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-color-saturation-start" })
], ParticleBackground.prototype, "particleColorSaturationStart", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-color-saturation-end" })
], ParticleBackground.prototype, "particleColorSaturationEnd", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-color-lightness-start" })
], ParticleBackground.prototype, "particleColorLightnessStart", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-color-lightness-end" })
], ParticleBackground.prototype, "particleColorLightnessEnd", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-lifespan-min" })
], ParticleBackground.prototype, "particleLifespanMin", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-lifespan-max" })
], ParticleBackground.prototype, "particleLifespanMax", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-amount" })
], ParticleBackground.prototype, "particleAmount", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "grid-sides" })
], ParticleBackground.prototype, "gridSides", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "grid-size" })
], ParticleBackground.prototype, "gridSize", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "grid-angle" })
], ParticleBackground.prototype, "gridAngle", void 0);
__legacyDecorateClassTS([
  n3({
    type: Array,
    attribute: "particle-colors",
    converter: stringToArrayConverter
  })
], ParticleBackground.prototype, "particleColors", void 0);
class BbNeonRails extends ParticleBackground {
  constructor() {
    super(...arguments);
    this.trailOpacity = 0.0125;
  }
  move(particle, deltaTime) {
    particle.railMove(this.width / 2, this.height / 2, deltaTime);
  }
  placement() {
    const x2 = getRandomFloat(0, this.width);
    const y3 = getRandomFloat(0, this.height);
    const angle = Math.atan2(y3 - this.height / 2, x2 - this.width / 2);
    return { angle, x: x2, y: y3 };
  }
}
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "trail-opacity" })
], BbNeonRails.prototype, "trailOpacity", void 0);
BbNeonRails = __legacyDecorateClassTS([
  t("bb-neon-rails")
], BbNeonRails);
var DEFAULT_COLOR = "#005588";
var ROWS = 64;
var COLUMNS = 48;
var HORIZON = 0.2;
var BOTTOM = 1.06;
var FADE2 = 0.22;
var WORLD_WIDTH = 3;
var WORLD_DEPTH = 20;
var REACH2 = 0.65;
var MAX_STEP4 = 1 / 15;
var SWELLS = [
  [1.1, 0.9, 0.7, 1],
  [-0.7, 1.4, 1.3, 0.55],
  [2.1, 0.5, 0.5, 0.3]
];
var SWELL_WEIGHT = SWELLS.reduce((sum, [, , , weight]) => sum + weight, 0);
class BbSilkWaves extends BeautifulBackground {
  constructor() {
    super(...arguments);
    __publicField(this, "trailOpacity", 1);
    __publicField(this, "cleanTrail", false);
    __publicField(this, "maxPixelRatio", 1);
    __publicField(this, "time", 0);
    this.silkColor = DEFAULT_COLOR;
    this.swell = 0.2;
    this.sheen = 0.73;
    this.reach = REACH2;
    this.speed = 1;
  }
  loop(deltaTime) {
    const step = Math.min(deltaTime, MAX_STEP4) * Math.max(0, this.speed);
    this.time += step || 0;
    this.drawSea();
  }
  drawSea() {
    if (!this.width || !this.height)
      return;
    const swell = Math.max(0, this.swell) || 0;
    const sheen = Math.min(1, Math.max(0, this.sheen)) || 0;
    const reach = this.reach > 0 ? this.reach : REACH2;
    const { h: h3, s: s4, l: l3 } = toHsl(this.silkColor || DEFAULT_COLOR);
    const crest = Math.min(0.95, l3 + 0.55 * sheen);
    const far = Math.min(0.5, Math.max(0.01, 0.06 / reach));
    const far2 = far * far;
    const ctx = this.ctx;
    this.fadeTrail();
    const rowN2s = Array.from({ length: ROWS }, (_2, i5) => far2 + (1 - far2) * (i5 / ROWS));
    const curves = rowN2s.map((n22) => this.curve(n22, swell, reach));
    const alphas = rowN2s.map((n22) => Math.min(1, n22 / FADE2));
    curves.forEach((curve, i5) => {
      const bottom = alphas[i5 + 1] === 1 ? Math.max(...curves[i5 + 1].ys) + 1 : this.height + 1;
      this.paintRow(ctx, curve, h3, s4, l3, crest, alphas[i5], bottom);
    });
    ctx.globalAlpha = 1;
  }
  curve(n22, swell, reach) {
    const { width, height } = this;
    const baseline = height * (HORIZON + (BOTTOM - HORIZON) * n22);
    const halfSpan = width * (0.55 + 0.45 * n22);
    const amp = swell * height * n22 / reach;
    const x2 = (u3) => u3 * WORLD_WIDTH * reach / n22;
    const z2 = WORLD_DEPTH * reach / n22;
    const curve = { xs: [], ys: [], swells: [] };
    for (let j = 0; j <= COLUMNS; j++) {
      const u3 = j / COLUMNS * 2 - 1;
      const swellAtPoint = swellHeight(x2(u3), z2, this.time);
      curve.xs.push(width / 2 + u3 * halfSpan);
      curve.ys.push(baseline - amp * swellAtPoint);
      curve.swells.push(swellAtPoint);
    }
    return curve;
  }
  paintRow(ctx, curve, hue, saturation, trough, crest, alpha, bottom) {
    const from = curve.xs[0];
    const to = curve.xs[COLUMNS];
    const gradient2 = ctx.createLinearGradient(from, 0, to, 0);
    curve.swells.forEach((swell, j) => {
      const at = (curve.xs[j] - from) / (to - from);
      const lightness = trough + (crest - trough) * ((swell + 1) / 2);
      gradient2.addColorStop(at, `hsl(${Math.round(hue)}, ${Math.round(saturation * 100)}%, ${(lightness * 100).toFixed(1)}%)`);
    });
    ctx.beginPath();
    curve.xs.forEach((x2, j) => {
      if (j === 0)
        ctx.moveTo(x2, curve.ys[j]);
      else
        ctx.lineTo(x2, curve.ys[j]);
    });
    ctx.lineTo(to, bottom);
    ctx.lineTo(from, bottom);
    ctx.closePath();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = gradient2;
    ctx.fill();
  }
}
__legacyDecorateClassTS([
  n3({ type: String, attribute: "silk-color" })
], BbSilkWaves.prototype, "silkColor", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "swell" })
], BbSilkWaves.prototype, "swell", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "sheen" })
], BbSilkWaves.prototype, "sheen", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "reach" })
], BbSilkWaves.prototype, "reach", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "speed" })
], BbSilkWaves.prototype, "speed", void 0);
BbSilkWaves = __legacyDecorateClassTS([
  t("bb-silk-waves")
], BbSilkWaves);
function swellHeight(x2, z2, time) {
  let height = 0;
  for (const [kx, kz, tempo, weight] of SWELLS) {
    height += weight * Math.sin(kx * x2 + kz * z2 + tempo * time);
  }
  return height / SWELL_WEIGHT;
}
var DEFAULT_COLORS7 = [
  "#b24c8b",
  "#9f972d",
  "#68c44f",
  "#15caa8",
  "#00abea",
  "#156aff",
  "#6810ff",
  "#9f00d7"
];
var BUFFER_PIXELS = 15e4;
var DRIFT = 0.996;
var SPIN = 1e-3;
var SPIN_TURN = 0.35;
var SWIRL = 0.01;
var SWIRL_REST = 0.2;
var SWIRL_SHARE = 0.4;
var FADE_FLOOR = 0.3;
var RING_INNER = 0.6;
var WAVES = 7;
var WAVE_TURN = 0.5;
var WAVE_SWELL = 1.5;
var COLOR_LOOP = 3;
var MAX_STEP5 = 1 / 15;
class BbSmokeRing extends BeautifulBackground {
  constructor() {
    super(...arguments);
    __publicField(this, "trailOpacity", 5e-3);
    __publicField(this, "cleanTrail", false);
    __publicField(this, "maxPixelRatio", 1);
    __publicField(this, "time", 0);
    __publicField(this, "columns", 0);
    __publicField(this, "rows", 0);
    __publicField(this, "smoke", new Float32Array());
    __publicField(this, "next", new Float32Array());
    __publicField(this, "soft", new Float32Array());
    __publicField(this, "image", new ImageData(1, 1));
    __publicField(this, "buffer", document.createElement("canvas"));
    __publicField(this, "builtFor", "");
    this.ringColors = DEFAULT_COLORS7;
    this.ringSize = 0.2;
    this.ringWobble = 0.03;
    this.speed = 1;
  }
  initialize() {
    const scale = Math.min(1, Math.sqrt(BUFFER_PIXELS / (this.width * this.height)));
    this.columns = Math.max(1, Math.round(this.width * scale));
    this.rows = Math.max(1, Math.round(this.height * scale));
    this.smoke = new Float32Array(this.columns * this.rows * 3);
    this.next = new Float32Array(this.smoke.length);
    this.soft = new Float32Array(this.smoke.length);
    this.image = new ImageData(this.columns, this.rows);
    this.buffer.width = this.columns;
    this.buffer.height = this.rows;
    this.builtFor = this.size();
  }
  loop(deltaTime) {
    if (this.builtFor !== this.size())
      this.initialize();
    const step = Math.min(deltaTime, MAX_STEP5) * Math.max(0, this.speed);
    this.time += step;
    this.drift(60 * step);
    this.shine(60 * step);
    this.soften();
    this.show();
  }
  size() {
    return `${this.width} ${this.height}`;
  }
  drift(frames) {
    const { columns, rows, soft } = this;
    const zoom = DRIFT ** frames;
    const fade = Math.min(1, Math.max(0, this.trailOpacity));
    const keep = (1 - fade) ** frames;
    const floor = FADE_FLOOR * fade * frames;
    const pushX = SWIRL * columns * frames;
    const pushY = SWIRL * rows * frames;
    const cx = (columns - 1) / 2;
    const cy = (rows - 1) / 2;
    const spinX = SPIN * columns * frames * Math.cos(SPIN_TURN * this.time);
    const spinY = SPIN * rows * frames * Math.sin(SPIN_TURN * this.time);
    this.next.fill(0);
    for (let y3 = 0; y3 < rows; y3++) {
      for (let x2 = 0; x2 < columns; x2++) {
        const i5 = (y3 * columns + x2) * 3;
        this.takeSmoke(cx + (x2 - cx) * zoom + spinX, cy + (y3 - cy) * zoom + spinY, 1 - SWIRL_SHARE, i5);
        this.takeSmoke(x2 + (soft[i5 + 1] - SWIRL_REST) * pushX, y3 - (soft[i5] - SWIRL_REST) * pushY, SWIRL_SHARE, i5);
        for (let k2 = i5; k2 < i5 + 3; k2++) {
          this.next[k2] = Math.max(0, this.next[k2] - floor) * keep;
        }
      }
    }
    [this.smoke, this.next] = [this.next, this.smoke];
  }
  takeSmoke(x2, y3, share, i5) {
    const { columns, rows, smoke } = this;
    x2 = Math.min(Math.max(x2, 0), columns - 1);
    y3 = Math.min(Math.max(y3, 0), rows - 1);
    const x0 = Math.floor(x2);
    const y0 = Math.floor(y3);
    const x1 = Math.min(x0 + 1, columns - 1);
    const y1 = Math.min(y0 + 1, rows - 1);
    const tx = x2 - x0;
    const ty = y3 - y0;
    const a3 = (y0 * columns + x0) * 3;
    const b3 = (y0 * columns + x1) * 3;
    const c4 = (y1 * columns + x0) * 3;
    const d3 = (y1 * columns + x1) * 3;
    for (let k2 = 0; k2 < 3; k2++) {
      const top = smoke[a3 + k2] + (smoke[b3 + k2] - smoke[a3 + k2]) * tx;
      const bottom = smoke[c4 + k2] + (smoke[d3 + k2] - smoke[c4 + k2]) * tx;
      this.next[i5 + k2] += (top + (bottom - top) * ty) * share;
    }
  }
  shine(frames) {
    const color = this.ringColor();
    const radius = this.ringSize * Math.min(this.columns, this.rows);
    const cx = (this.columns - 1) / 2;
    const cy = (this.rows - 1) / 2;
    const swell = this.ringWobble * Math.sin(WAVE_SWELL * this.time);
    const turn = WAVE_TURN * this.time;
    const inner = RING_INNER - Math.abs(swell);
    const outer = 1 + Math.abs(swell);
    for (let y3 = 0; y3 < this.rows; y3++) {
      for (let x2 = 0; x2 < this.columns; x2++) {
        const distance = Math.hypot(x2 - cx, y3 - cy) / radius;
        if (!(distance >= inner && distance <= outer))
          continue;
        const angle = Math.atan2(y3 - cy, x2 - cx);
        const wave = swell * Math.sin(WAVES * angle + turn);
        const strength = ringLight(Math.abs(distance + wave)) * frames;
        const i5 = (y3 * this.columns + x2) * 3;
        for (let k2 = 0; k2 < 3; k2++) {
          const light = this.smoke[i5 + k2] + color[k2] * strength;
          this.smoke[i5 + k2] = Math.min(1, light);
        }
      }
    }
  }
  ringColor() {
    const colors = (this.ringColors.length > 0 ? this.ringColors : DEFAULT_COLORS7).map(toRgb);
    const at = this.time / COLOR_LOOP % 1 * colors.length;
    const from = colors[Math.floor(at)];
    const to = colors[(Math.floor(at) + 1) % colors.length];
    const t4 = at - Math.floor(at);
    return from.map((channel, i5) => (channel + (to[i5] - channel) * t4) / 255);
  }
  soften() {
    const { columns, rows, smoke } = this;
    for (let y3 = 0; y3 < rows; y3++) {
      const above = Math.max(y3 - 1, 0) * columns;
      const below = Math.min(y3 + 1, rows - 1) * columns;
      for (let x2 = 0; x2 < columns; x2++) {
        const i5 = (y3 * columns + x2) * 3;
        const left = (y3 * columns + Math.max(x2 - 1, 0)) * 3;
        const right = (y3 * columns + Math.min(x2 + 1, columns - 1)) * 3;
        const up = (above + x2) * 3;
        const down = (below + x2) * 3;
        for (let k2 = 0; k2 < 3; k2++) {
          this.soft[i5 + k2] = (smoke[i5 + k2] + smoke[left + k2] + smoke[right + k2] + smoke[up + k2] + smoke[down + k2]) / 5;
        }
      }
    }
  }
  show() {
    const pixels = this.image.data;
    for (let i5 = 0, j = 0; i5 < this.soft.length; i5 += 3, j += 4) {
      pixels[j] = this.soft[i5] * 255;
      pixels[j + 1] = this.soft[i5 + 1] * 255;
      pixels[j + 2] = this.soft[i5 + 2] * 255;
      pixels[j + 3] = 255;
    }
    this.buffer.getContext("2d").putImageData(this.image, 0, 0);
    const ctx = this.ctx;
    this.drawBackground(ctx);
    ctx.globalCompositeOperation = "lighter";
    ctx.drawImage(this.buffer, 0, 0, this.width, this.height);
    ctx.globalCompositeOperation = "source-over";
  }
}
__legacyDecorateClassTS([
  n3({
    type: Array,
    attribute: "ring-colors",
    converter: stringToArrayConverter
  })
], BbSmokeRing.prototype, "ringColors", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "ring-size" })
], BbSmokeRing.prototype, "ringSize", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "ring-wobble" })
], BbSmokeRing.prototype, "ringWobble", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "speed" })
], BbSmokeRing.prototype, "speed", void 0);
BbSmokeRing = __legacyDecorateClassTS([
  t("bb-smoke-ring")
], BbSmokeRing);
function ringLight(edge) {
  const fade = Math.min(1, Math.max(0, (1 - edge) / 0.1));
  return edge ** 20 * fade * fade * (3 - 2 * fade);
}
class BbStarTrail extends ParticleBackground {
  constructor() {
    super(...arguments);
    __publicField(this, "particleSizeMin", 0.5);
    __publicField(this, "particleSizeMax", 1.5);
    __publicField(this, "particleSpeedMin", 0.025);
    __publicField(this, "particleSpeedMax", 0.05);
    __publicField(this, "particleColorHueStart", 30);
    __publicField(this, "particleColorHueEnd", 75);
    __publicField(this, "particleColorLightnessEnd", 50);
    __publicField(this, "particleLifespanMin", 1e3);
    __publicField(this, "particleLifespanMax", 1e4);
    __publicField(this, "particleAmount", 1e3);
    __publicField(this, "gridSides", 6);
    __publicField(this, "gridSize", 40);
    __publicField(this, "gridAngle", 0);
    this.particleForce = 0;
    this.particleAcceleration = 0;
    this.particleRadiusMin = 1;
    this.particleRadiusMax = 100;
  }
  initialize() {
    this.particleRadiusMax = this.particleRadiusMax || this.width;
    super.initialize();
  }
  move(particle, deltaTime) {
    particle.circularMove(this.width / 2, this.height / 2, deltaTime);
  }
  placement() {
    const angle = getRandomFloat(0, Math.PI * 2);
    const radiusRange = this.particleRadiusMax - this.particleRadiusMin;
    const radius = Math.sqrt(Math.random()) * radiusRange + this.particleRadiusMin;
    return {
      angle,
      radius,
      force: this.particleForce,
      acceleration: this.particleAcceleration
    };
  }
}
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-force" })
], BbStarTrail.prototype, "particleForce", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-acceleration" })
], BbStarTrail.prototype, "particleAcceleration", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-radius-min" })
], BbStarTrail.prototype, "particleRadiusMin", void 0);
__legacyDecorateClassTS([
  n3({ type: Number, attribute: "particle-radius-max" })
], BbStarTrail.prototype, "particleRadiusMax", void 0);
BbStarTrail = __legacyDecorateClassTS([
  t("bb-star-trail")
], BbStarTrail);
