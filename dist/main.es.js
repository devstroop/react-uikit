import { jsx as o, jsxs as z, Fragment as tt } from "react/jsx-runtime";
import { forwardRef as ct, useId as ft, isValidElement as Wt, cloneElement as _s, useState as V, useRef as oe, useEffect as ve, useCallback as K, useMemo as Ee, useContext as An, createContext as ur, Fragment as gs, useLayoutEffect as Jr, useImperativeHandle as Io, Children as to } from "react";
function eo(e) {
  return e == null || e === "default" || e === "medium" ? null : `shade-${e}`;
}
const dl = "_button_1lck5_1", ul = "_filled_1lck5_36", fl = "_flat_1lck5_55", pl = "_outlined_1lck5_58", hl = "_text_1lck5_63", ml = "_loading_1lck5_506", _l = "_spinner_1lck5_509", gl = "_xs_1lck5_525", yl = "_sm_1lck5_531", bl = "_md_1lck5_537", xl = "_lg_1lck5_543", vl = "_xl_1lck5_549", wl = "_iconOnly_1lck5_555", kl = "_fullWidth_1lck5_585", In = {
  button: dl,
  filled: ul,
  flat: fl,
  outlined: pl,
  text: hl,
  "style-primary": "_style-primary_1lck5_82",
  "style-secondary": "_style-secondary_1lck5_101",
  "style-base": "_style-base_1lck5_119",
  "style-light": "_style-light_1lck5_139",
  "style-dark": "_style-dark_1lck5_157",
  "style-danger": "_style-danger_1lck5_176",
  "style-success": "_style-success_1lck5_195",
  "style-warning": "_style-warning_1lck5_214",
  "style-info": "_style-info_1lck5_233",
  "shade-lighter": "_shade-lighter_1lck5_418",
  "shade-light": "_shade-light_1lck5_418",
  "shade-dark": "_shade-dark_1lck5_428",
  "shade-darker": "_shade-darker_1lck5_432",
  loading: ml,
  spinner: _l,
  "dx-spin": "_dx-spin_1lck5_1",
  xs: gl,
  sm: yl,
  md: bl,
  lg: xl,
  xl: vl,
  iconOnly: wl,
  fullWidth: kl
};
function Nl(e, t) {
  const n = t, r = e ?? "filled";
  return { variant: r === "filled" || r === "flat" || r === "outlined" || r === "text" ? r : "filled", style: n ?? "primary" };
}
const cn = ct(
  function(t, n) {
    const {
      variant: r = "filled",
      severity: a,
      shade: i = "default",
      size: d = "md",
      fullWidth: s = !1,
      iconOnly: l = !1,
      loading: c = !1,
      visible: u = !0,
      className: p,
      disabled: g,
      children: m,
      ...y
    } = t;
    if (u === !1) return null;
    const h = Nl(r, a), _ = h.style === "light" || h.style === "dark" ? null : eo(i), f = [
      In.button,
      In[h.variant],
      In[`style-${h.style}`],
      _ ? In[_] : null,
      In[d],
      s ? In.fullWidth : null,
      l ? In.iconOnly : null,
      c ? In.loading : null,
      // Press feedback on every button (Radzen material parity).
      "dx-ripple",
      p
    ].filter(Boolean).join(" "), b = /* @__PURE__ */ z(tt, { children: [
      c ? /* @__PURE__ */ o("span", { "aria-hidden": "true", className: In.spinner }) : null,
      m
    ] }), S = t.href;
    if (S != null) {
      const { onClick: w, ...$ } = y, k = g || c;
      return /* @__PURE__ */ o(
        "a",
        {
          ref: n,
          href: S,
          className: f,
          "aria-disabled": k || void 0,
          "aria-busy": c || void 0,
          onClick: (I) => {
            if (k) {
              I.preventDefault();
              return;
            }
            w?.(I);
          },
          ...$,
          children: b
        }
      );
    }
    const { type: v = "button", ...N } = y;
    return /* @__PURE__ */ o(
      "button",
      {
        ref: n,
        type: v,
        className: f,
        disabled: g || c,
        "aria-busy": c || void 0,
        ...N,
        children: b
      }
    );
  }
), $l = "_card_d1fpm_1", Sl = "_elevated_d1fpm_8", Ol = "_filled_d1fpm_12", El = "_outlined_d1fpm_17", Tl = "_interactive_d1fpm_21", Cl = "_text_d1fpm_29", Ml = "_header_d1fpm_45", Al = "_body_d1fpm_52", Dl = "_footer_d1fpm_62", Ar = {
  card: $l,
  elevated: Sl,
  filled: Ol,
  outlined: El,
  interactive: Tl,
  text: Cl,
  header: Ml,
  body: Al,
  footer: Dl
}, q$ = ct(function({
  variant: t = "elevated",
  header: n,
  footer: r,
  className: a,
  visible: i = !0,
  children: d,
  onKeyDown: s,
  ...l
}, c) {
  if (i === !1) return null;
  const u = t === "interactive";
  return (
    // Interactivity is conditional on variant="interactive" (role + tabIndex
    // travel together); static analysis cannot see that.
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    /* @__PURE__ */ z(
      "div",
      {
        ref: c,
        role: u ? "button" : void 0,
        tabIndex: u ? 0 : void 0,
        onKeyDown: (p) => {
          s?.(p), !(!u || p.key !== "Enter" && p.key !== " ") && (p.preventDefault(), p.currentTarget.click());
        },
        className: [Ar.card, Ar[t], a].filter(Boolean).join(" "),
        ...l,
        children: [
          n != null && /* @__PURE__ */ o("div", { className: Ar.header, children: n }),
          /* @__PURE__ */ o("div", { className: Ar.body, children: d }),
          r != null && /* @__PURE__ */ o("div", { className: Ar.footer, children: r })
        ]
      }
    )
  );
});
function Ma(e, t = "filled") {
  return e === "filled" || e === "flat" || e === "outlined" || e === "text" ? e : t;
}
const Il = "_badge_1t0as_1", zl = "_xs_1t0as_21", Ll = "_sm_1t0as_26", Pl = "_md_1t0as_31", Rl = "_lg_1t0as_36", jl = "_xl_1t0as_41", Bl = "_neutral_1t0as_47", Fl = "_primary_1t0as_52", Hl = "_secondary_1t0as_61", Ul = "_light_1t0as_66", Wl = "_base_1t0as_71", ql = "_dark_1t0as_76", Kl = "_info_1t0as_81", Gl = "_success_1t0as_86", Vl = "_warning_1t0as_95", Yl = "_danger_1t0as_104", Xl = "_filled_1t0as_111", Zl = "_outlined_1t0as_161", Jl = "_text_1t0as_213", Dr = {
  badge: Il,
  xs: zl,
  sm: Ll,
  md: Pl,
  lg: Rl,
  xl: jl,
  neutral: Bl,
  primary: Fl,
  secondary: Hl,
  light: Ul,
  base: Wl,
  dark: ql,
  info: Kl,
  success: Gl,
  warning: Vl,
  danger: Yl,
  filled: Xl,
  outlined: Zl,
  text: Jl,
  "shade-lighter": "_shade-lighter_1t0as_486",
  "shade-light": "_shade-light_1t0as_486",
  "shade-dark": "_shade-dark_1t0as_494",
  "shade-darker": "_shade-darker_1t0as_498"
}, K$ = ct(function({
  severity: t = "primary",
  variant: n = "filled",
  shade: r,
  size: a = "md",
  className: i,
  visible: d = !0,
  children: s,
  ...l
}, c) {
  if (d === !1) return null;
  const u = t, p = Ma(n, "filled"), g = eo(r);
  return /* @__PURE__ */ o(
    "span",
    {
      ref: c,
      className: [
        Dr.badge,
        Dr[a],
        Dr[u],
        Dr[p],
        g ? Dr[g] : null,
        i
      ].filter(Boolean).join(" "),
      ...l,
      children: s
    }
  );
}), Ql = "_icon_vn4jx_5", ei = "_xs_vn4jx_24", ti = "_sm_vn4jx_28", ni = "_md_vn4jx_23", ri = "_lg_vn4jx_36", oi = "_xl_vn4jx_40", Es = {
  icon: Ql,
  xs: ei,
  sm: ti,
  md: ni,
  lg: ri,
  xl: oi
}, G$ = [
  "add",
  "block",
  "calendar_month",
  "cancel",
  "check",
  "check_circle",
  "chevron_left",
  "chevron_right",
  "close",
  "dark_mode",
  "delete",
  "download",
  "edit",
  "error",
  "folder",
  "home",
  "info",
  "keyboard_arrow_down",
  "keyboard_arrow_up",
  "key",
  "light_mode",
  "link",
  "logout",
  "menu",
  "refresh",
  "search",
  "settings",
  "shield",
  "star",
  "upload",
  "visibility",
  "visibility_off",
  "warning"
], Ce = ct(function({ icon: t, size: n, color: r, className: a, style: i, ...d }, s) {
  const l = typeof n == "string";
  return /* @__PURE__ */ o(
    "span",
    {
      ref: s,
      className: [Es.icon, l ? Es[n] : null, a].filter(Boolean).join(" "),
      style: {
        ...l || n === void 0 ? null : { fontSize: typeof n == "number" ? `${n}px` : n },
        ...r === void 0 ? null : { color: r },
        ...i
      },
      "aria-hidden": "true",
      ...d,
      children: t
    }
  );
}), si = "_chip_pwkl6_1", ai = "_disabled_pwkl6_16", li = "_remove_pwkl6_20", Uo = {
  chip: si,
  disabled: ai,
  remove: li
};
function V$({
  label: e,
  icon: t,
  onRemove: n,
  disabled: r = !1,
  className: a,
  visible: i = !0
}) {
  return i === !1 ? null : /* @__PURE__ */ z(
    "span",
    {
      className: [Uo.chip, r ? Uo.disabled : null, a].filter(Boolean).join(" "),
      children: [
        t ? /* @__PURE__ */ o(Ce, { icon: t, size: 14 }) : null,
        /* @__PURE__ */ o("span", { children: e }),
        n ? /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Uo.remove,
            "aria-label": "Remove",
            disabled: r,
            onClick: n,
            children: /* @__PURE__ */ o(Ce, { icon: "close", size: 12 })
          }
        ) : null
      ]
    }
  );
}
const ii = "_stat_sjin9_1", ci = "_label_sjin9_8", di = "_row_sjin9_16", ui = "_value_sjin9_22", fi = "_delta_sjin9_28", pi = "_success_sjin9_33", hi = "_danger_sjin9_37", mi = "_neutral_sjin9_41", _i = "_hint_sjin9_45", tr = {
  stat: ii,
  label: ci,
  row: di,
  value: ui,
  delta: fi,
  success: pi,
  danger: hi,
  neutral: mi,
  hint: _i
}, Y$ = ct(function({ label: t, value: n, delta: r, deltaTone: a = "neutral", hint: i, className: d, ...s }, l) {
  return /* @__PURE__ */ z(
    "div",
    {
      ref: l,
      className: [tr.stat, d].filter(Boolean).join(" "),
      ...s,
      children: [
        /* @__PURE__ */ o("div", { className: tr.label, children: t }),
        /* @__PURE__ */ z("div", { className: tr.row, children: [
          /* @__PURE__ */ o("div", { className: tr.value, children: n }),
          r != null && /* @__PURE__ */ o("div", { className: [tr.delta, tr[a]].join(" "), children: r })
        ] }),
        i != null && /* @__PURE__ */ o("div", { className: tr.hint, children: i })
      ]
    }
  );
}), gi = "_wrap_1s5ww_1", yi = "_table_1s5ww_8", bi = "_caption_1s5ww_14", xi = "_selected_1s5ww_51", vi = "_none_1s5ww_55", wi = "_horizontal_1s5ww_61", ki = "_vertical_1s5ww_71", Ni = "_alternating_1s5ww_89", $i = "_start_1s5ww_93", Si = "_center_1s5ww_97", Oi = "_end_1s5ww_101", Ei = "_empty_1s5ww_105", zn = {
  wrap: gi,
  table: yi,
  caption: bi,
  selected: xi,
  none: vi,
  horizontal: wi,
  vertical: ki,
  alternating: Ni,
  start: $i,
  center: Si,
  end: Oi,
  empty: Ei
};
function X$({
  columns: e,
  rows: t,
  rowKey: n,
  empty: r,
  caption: a,
  gridLines: i = "default",
  allowAlternatingRows: d = !0,
  className: s,
  onRowClick: l,
  selectedRowKey: c,
  visible: u = !0
}) {
  if (u === !1) return null;
  const p = i === "default" || i === "both" ? "" : zn[i];
  return /* @__PURE__ */ z("div", { className: [zn.wrap, s].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ z(
      "table",
      {
        className: [
          zn.table,
          p,
          d ? zn.alternating : ""
        ].filter(Boolean).join(" "),
        children: [
          a != null && /* @__PURE__ */ o("caption", { className: zn.caption, children: a }),
          /* @__PURE__ */ o("thead", { children: /* @__PURE__ */ o("tr", { children: e.map((g) => /* @__PURE__ */ o(
            "th",
            {
              className: g.align != null ? zn[g.align] : void 0,
              scope: "col",
              children: g.header
            },
            g.key
          )) }) }),
          /* @__PURE__ */ o("tbody", { children: t.map((g) => /* @__PURE__ */ o(
            "tr",
            {
              className: c === n(g) ? zn.selected : void 0,
              onClick: l ? () => l(g) : void 0,
              style: l ? { cursor: "pointer" } : void 0,
              children: e.map((m) => /* @__PURE__ */ o(
                "td",
                {
                  className: m.align != null ? zn[m.align] : void 0,
                  children: m.render != null ? m.render(g) : g[m.key]
                },
                m.key
              ))
            },
            n(g)
          )) })
        ]
      }
    ),
    t.length === 0 && r != null && /* @__PURE__ */ o("div", { className: zn.empty, children: r })
  ] });
}
const Ti = "_emptyState_1swxw_1", Ci = "_icon_1swxw_13", Mi = "_title_1swxw_18", Ai = "_description_1swxw_24", Di = "_action_1swxw_30", Ir = {
  emptyState: Ti,
  icon: Ci,
  title: Mi,
  description: Ai,
  action: Di
};
function Z$({
  icon: e,
  title: t,
  description: n,
  action: r,
  className: a,
  visible: i = !0
}) {
  return i === !1 ? null : /* @__PURE__ */ z("div", { className: [Ir.emptyState, a].filter(Boolean).join(" "), children: [
    e != null && /* @__PURE__ */ o("div", { className: Ir.icon, children: e }),
    /* @__PURE__ */ o("div", { className: Ir.title, children: t }),
    n != null && /* @__PURE__ */ o("div", { className: Ir.description, children: n }),
    r != null && /* @__PURE__ */ o("div", { className: Ir.action, children: r })
  ] });
}
const Ii = "_field_149oz_1", zi = "_label_149oz_8", Li = "_required_149oz_14", Pi = "_hint_149oz_19", Ri = "_error_149oz_24", zr = {
  field: Ii,
  label: zi,
  required: Li,
  hint: Pi,
  error: Ri
};
function dr({
  label: e,
  htmlFor: t,
  required: n,
  hint: r,
  supporting: a,
  error: i,
  children: d,
  className: s,
  visible: l = !0
}) {
  const c = r ?? a, u = ft(), p = ft(), g = ft();
  if (l === !1) return null;
  const m = i != null ? p : c != null ? g : null, y = typeof d == "function" ? d({ inputId: u, hintId: g, errorId: p }) : d, h = Wt(y) && typeof y.props.id == "string" ? y.props.id : void 0, x = h ?? t ?? u, _ = Wt(y) && (m != null || h == null && typeof y.type == "string"), f = h != null || t != null || _, b = _ && Wt(y) ? _s(y, {
    id: x,
    "aria-describedby": m != null ? [
      y.props["aria-describedby"],
      m
    ].filter((S) => typeof S == "string").join(" ") || void 0 : y.props["aria-describedby"],
    "aria-invalid": i != null ? !0 : y.props["aria-invalid"]
  }) : y;
  return /* @__PURE__ */ z("div", { className: [zr.field, s].filter(Boolean).join(" "), children: [
    e != null && /* @__PURE__ */ z(
      "label",
      {
        className: zr.label,
        htmlFor: f ? x : void 0,
        children: [
          e,
          n === !0 && /* @__PURE__ */ o("span", { className: zr.required, "aria-hidden": "true", children: "*" })
        ]
      }
    ),
    b,
    i != null ? /* @__PURE__ */ o("div", { id: p, className: zr.error, "aria-live": "polite", children: i }) : c != null ? /* @__PURE__ */ o("div", { id: g, className: zr.hint, children: c }) : null
  ] });
}
const ji = "_formfield_1s44e_1", Bi = "_content_1s44e_8", Fi = "_floating_1s44e_43", Hi = "_label_1s44e_111", Ui = "_start_1s44e_132", Wi = "_required_1s44e_169", qi = "_end_1s44e_175", Ki = "_filled_1s44e_192", Gi = "_flat_1s44e_199", Vi = "_helper_1s44e_206", Yi = "_invalid_1s44e_211", Sn = {
  formfield: ji,
  content: Bi,
  floating: Fi,
  label: Hi,
  start: Ui,
  required: Wi,
  end: qi,
  filled: Ki,
  flat: Gi,
  helper: Vi,
  invalid: Yi
};
function J$({
  text: e,
  start: t,
  end: n,
  helper: r,
  component: a,
  allowFloatingLabel: i = !0,
  variant: d = "outlined",
  invalid: s = !1,
  required: l = !1,
  children: c,
  className: u,
  visible: p = !0
}) {
  const g = ft(), m = ft();
  if (p === !1) return null;
  const y = a ?? g, h = typeof c == "function" ? c({
    inputId: y
  }) : c, x = Wt(h) ? h.type : null, _ = typeof x == "string", f = Wt(h) && typeof x != "symbol", b = Wt(h) ? h.props : null, S = typeof b?.id == "string" ? b.id : void 0, v = _ && Wt(h) ? h.type.toLowerCase() : null, N = v != null && (v === "input" ? typeof b?.type != "string" || b.type.toLowerCase() !== "hidden" : v === "button" || v === "meter" || v === "output" || v === "progress" || v === "select" || v === "textarea"), w = f && (r != null || s || S == null && N), $ = S != null || a != null || w, k = v === "input" && typeof b?.type == "string" ? b.type.toLowerCase() : null, I = v === "textarea" || v === "input" && (k == null || [
    "text",
    "search",
    "url",
    "tel",
    "email",
    "password",
    "number"
  ].includes(k)), D = w && Wt(h) ? _s(
    h,
    {
      id: S ?? y,
      ...i && I && b?.placeholder == null ? { placeholder: " " } : {},
      ...r != null ? {
        "aria-describedby": [
          b?.["aria-describedby"],
          m
        ].filter((L) => typeof L == "string").join(" ")
      } : {},
      ...s ? {
        "aria-invalid": !0
      } : {}
    }
  ) : h, P = e != null ? /* @__PURE__ */ z(
    "label",
    {
      className: Sn.label,
      htmlFor: $ ? S ?? y : void 0,
      children: [
        e,
        l === !0 && /* @__PURE__ */ o("span", { className: Sn.required, "aria-hidden": "true", children: "*" })
      ]
    }
  ) : null;
  return /* @__PURE__ */ z(
    "div",
    {
      className: [
        Sn.formfield,
        Sn[d],
        i ? Sn.floating : null,
        s ? Sn.invalid : null,
        u
      ].filter(Boolean).join(" "),
      children: [
        i ? null : P,
        /* @__PURE__ */ z("div", { className: Sn.content, children: [
          t != null && /* @__PURE__ */ o("div", { className: Sn.start, children: t }),
          D,
          i ? P : null,
          n != null && /* @__PURE__ */ o("div", { className: Sn.end, children: n })
        ] }),
        r != null && /* @__PURE__ */ o("div", { id: m, className: Sn.helper, children: r })
      ]
    }
  );
}
const Xi = "_fieldset_8x01p_1", Zi = "_legend_8x01p_11", Ji = "_legendText_8x01p_20", Qi = "_toggle_8x01p_24", ec = "_content_8x01p_45", tc = "_summary_8x01p_49", nr = {
  fieldset: Xi,
  legend: Zi,
  legendText: Ji,
  toggle: Qi,
  content: ec,
  summary: tc
};
function Q$({
  text: e,
  headerTemplate: t,
  icon: n,
  iconColor: r,
  allowCollapse: a = !1,
  collapsed: i,
  defaultCollapsed: d = !1,
  summary: s,
  expandTitle: l,
  collapseTitle: c,
  expandAriaLabel: u,
  collapseAriaLabel: p,
  onExpand: g,
  onCollapse: m,
  children: y,
  className: h,
  visible: x = !0
}) {
  const _ = ft(), [f, b] = V(d);
  if (x === !1) return null;
  const S = i ?? f, v = a ? `${_}-content` : void 0, N = () => {
    const P = !S;
    i === void 0 && b(P), P ? m?.() : g?.();
  }, w = a || e != null || n != null || t != null, $ = a ? S : !1, k = a && S && s != null, I = $ ? l ?? "Expand" : c ?? "Collapse", D = $ ? u ?? "Expand" : p ?? "Collapse";
  return /* @__PURE__ */ z(
    "fieldset",
    {
      className: [nr.fieldset, h].filter(Boolean).join(" "),
      children: [
        w ? /* @__PURE__ */ o("legend", { className: nr.legend, children: a ? /* @__PURE__ */ z(tt, { children: [
          /* @__PURE__ */ z(
            "button",
            {
              type: "button",
              className: nr.toggle,
              title: I,
              "aria-label": e == null ? D : void 0,
              "aria-expanded": !$,
              "aria-controls": v,
              onClick: N,
              children: [
                /* @__PURE__ */ o(
                  Ce,
                  {
                    icon: $ ? "add" : "remove",
                    size: 16,
                    "aria-hidden": "true"
                  }
                ),
                n != null && /* @__PURE__ */ o(Ce, { icon: n, color: r, "aria-hidden": "true" }),
                e != null && /* @__PURE__ */ o("span", { className: nr.legendText, children: e })
              ]
            }
          ),
          t
        ] }) : /* @__PURE__ */ z(tt, { children: [
          n != null && /* @__PURE__ */ o(Ce, { icon: n, color: r, "aria-hidden": "true" }),
          e != null && /* @__PURE__ */ o("span", { className: nr.legendText, children: e }),
          t
        ] }) }) : null,
        /* @__PURE__ */ o(
          "div",
          {
            className: nr.content,
            id: v,
            hidden: $,
            children: y
          }
        ),
        k ? /* @__PURE__ */ o("div", { className: nr.summary, children: s }) : null
      ]
    }
  );
}
const nc = "_form_abp5n_1", rc = {
  form: nc
}, ys = ur(null);
function eS() {
  const e = An(ys);
  if (e == null)
    throw new Error("useFormContext must be used within a <Form>");
  return e;
}
function tS({
  model: e,
  onSubmit: t,
  onInvalidSubmit: n,
  action: r,
  method: a,
  children: i,
  className: d
}) {
  const [s, l] = V({}), [c, u] = V(0), [p, g] = V(0), m = oe(s);
  ve(() => {
    m.current = s;
  });
  const y = K((N) => {
    l(
      (w) => w[N.name] === N ? w : { ...w, [N.name]: N }
    );
  }, []), h = K((N) => {
    l((w) => {
      if (!(N in w)) return w;
      const $ = { ...w };
      return delete $[N], $;
    });
  }, []), x = K(() => {
    const N = {};
    for (const w of Object.values(m.current)) {
      const $ = w.validate();
      $.length > 0 && (N[w.name] = $);
    }
    return N;
  }, []), _ = K(() => {
    const N = x();
    u((w) => w + 1), Object.keys(N).length === 0 ? t?.(e) : n?.(N);
  }, [x, e, t, n]), f = (N) => {
    r != null && a != null || (N.preventDefault(), _());
  }, b = K(() => {
    g((N) => N + 1), u(0);
  }, []), S = Ee(
    () => ({
      registerField: y,
      unregisterField: h,
      submit: _,
      submitCount: c,
      reset: b,
      resetCount: p
    }),
    [y, h, _, c, b, p]
  ), v = [rc.form, d].filter(Boolean).join(" ");
  return /* @__PURE__ */ o(ys.Provider, { value: S, children: /* @__PURE__ */ o(
    "form",
    {
      className: v,
      onSubmit: f,
      action: r,
      method: a,
      noValidate: !0,
      children: i
    }
  ) });
}
const fr = (e) => e == null || e === "" || typeof e == "string" && e.trim() === "", nS = (e = "Required") => (t) => fr(t) ? e : null, rS = (e = "Invalid email") => (t) => fr(t) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(t)) ? null : e, oS = (e, t = "Invalid format") => (n) => {
  if (fr(n)) return null;
  const r = e.lastIndex;
  e.lastIndex = 0;
  const a = e.test(String(n));
  return e.lastIndex = r, a ? null : t;
}, sS = (e, t = `Minimum ${e} characters`) => (n) => fr(n) || String(n).length >= e ? null : t, aS = (e, t = `Maximum ${e} characters`) => (n) => fr(n) || String(n).length <= e ? null : t, lS = (e, t, n = `Between ${e} and ${t}`) => (r) => {
  if (fr(r)) return null;
  const a = Number(r);
  return !Number.isNaN(a) && a >= e && a <= t ? null : n;
}, iS = (e, t = "Values do not match") => (n, r) => {
  if (fr(n)) return null;
  const a = typeof e == "function" ? e(r) : e;
  return n === a ? null : t;
}, cS = (e = "Required") => (t) => t === !0 ? null : e, dS = (e) => (t, n) => e(t, n);
function Ts(e, t, n) {
  return e.map((r) => r(t, n)).filter((r) => r != null);
}
function uS(e, t) {
  const n = An(ys), r = n?.registerField, a = n?.unregisterField, i = n?.submitCount ?? 0, d = n?.resetCount ?? 0, [s, l] = V(t?.initialValue), [c, u] = V(!1), [p, g] = V(!1), m = oe(() => []);
  ve(() => {
    m.current = () => Ts(t?.validate ?? [], s);
  }), ve(() => {
    if (!(!r || !a))
      return r({ name: e, validate: () => m.current() }), () => a(e);
  }, [e, r, a]);
  const [y, h] = V(d), [x, _] = V(i);
  d !== y && (h(d), l(t?.initialValue), u(!1), g(!1)), i !== x && (_(i), i > 0 && (u(!0), g(!1)));
  const f = c && !p ? Ts(t?.validate ?? [], s) : [];
  return { value: s, setValue: (S) => {
    l(S), g(!0);
  }, errors: f };
}
const oc = "_select_78g0u_1", sc = "_invalid_78g0u_33", ac = "_xs_78g0u_54", lc = "_sm_78g0u_62", ic = "_md_78g0u_70", cc = "_lg_78g0u_76", dc = "_xl_78g0u_82", Wo = {
  select: oc,
  invalid: sc,
  xs: ac,
  sm: lc,
  md: ic,
  lg: cc,
  xl: dc
}, Or = ct(
  function({ size: t = "md", invalid: n = !1, options: r, children: a, className: i, ...d }, s) {
    return /* @__PURE__ */ o(
      "select",
      {
        ref: s,
        "data-size": t,
        className: [
          Wo.select,
          Wo[t],
          n ? Wo.invalid : null,
          i
        ].filter(Boolean).join(" "),
        "aria-invalid": n || void 0,
        ...d,
        children: r != null ? r.map((l) => /* @__PURE__ */ o(
          "option",
          {
            value: l.value,
            disabled: l.disabled,
            children: l.label
          },
          l.value
        )) : a
      }
    );
  }
), Aa = [
  "Equals",
  "NotEquals",
  "LessThan",
  "LessThanOrEquals",
  "GreaterThan",
  "GreaterThanOrEquals",
  "Contains",
  "StartsWith",
  "EndsWith",
  "DoesNotContain",
  "In",
  "NotIn",
  "IsNull",
  "IsEmpty",
  "IsNotNull",
  "IsNotEmpty",
  "Custom"
], Lr = {
  string: "Contains",
  number: "Equals",
  boolean: "Equals",
  date: "Equals",
  enum: "Equals"
}, uc = [
  "IsNull",
  "IsEmpty",
  "IsNotNull",
  "IsNotEmpty"
];
function fc(e) {
  return uc.includes(e);
}
function $o(e, t) {
  return t.split(".").reduce((n, r) => {
    if (n != null)
      return n[r];
  }, e);
}
function Cs(e) {
  return e instanceof Date ? e.getTime() : typeof e == "string" && !Number.isNaN(Date.parse(e)) && /^\d{4}-\d{2}-\d{2}/.test(e) ? Date.parse(e) : e;
}
function Yr(e, t) {
  const n = Cs(e), r = Cs(t);
  if (typeof n == "number" && typeof r == "number") return n - r;
  const a = String(n ?? ""), i = String(r ?? "");
  return a < i ? -1 : a > i ? 1 : 0;
}
function zo(e) {
  if (e.secondOperator == null) return !1;
  if (fc(e.secondOperator)) return !0;
  const t = e.secondValue;
  return t != null && t !== "";
}
function Ms(e, t, n) {
  const r = $o(t, e.property), a = As(
    r,
    e.value,
    e.operator,
    n
  );
  if (!zo(e)) return a;
  const i = As(
    r,
    e.secondValue,
    e.secondOperator,
    n
  );
  return (e.logicalOperator ?? "And") === "And" ? a && i : a || i;
}
function As(e, t, n, r) {
  const a = r === "CaseInsensitive", i = (l) => a && typeof l == "string" ? l.toLowerCase() : l, d = i(e), s = i(t);
  switch (n) {
    case "Equals":
      return d === s || Array.isArray(d) && d.some((l) => i(l) === s);
    case "NotEquals":
      return d !== s && !(Array.isArray(d) && d.some((l) => i(l) === s));
    case "LessThan":
      return Yr(d, s) < 0;
    case "LessThanOrEquals":
      return Yr(d, s) <= 0;
    case "GreaterThan":
      return Yr(d, s) > 0;
    case "GreaterThanOrEquals":
      return Yr(d, s) >= 0;
    case "Contains":
      return typeof d == "string" && typeof s == "string" && d.includes(s);
    case "StartsWith":
      return typeof d == "string" && typeof s == "string" && d.startsWith(s);
    case "EndsWith":
      return typeof d == "string" && typeof s == "string" && d.endsWith(s);
    case "DoesNotContain":
      return typeof d == "string" && typeof s == "string" && !d.includes(s);
    case "In":
      return Array.isArray(s) && s.some((l) => i(l) === d);
    case "NotIn":
      return Array.isArray(s) && !s.some((l) => i(l) === d);
    case "IsNull":
      return e == null;
    case "IsNotNull":
      return e != null;
    case "IsEmpty":
      return e == null || e === "";
    case "IsNotEmpty":
      return e != null && e !== "";
    case "Custom":
      return typeof t == "function" ? !!t(e) : !0;
    default:
      return !1;
  }
}
function bs(e) {
  return "filters" in e;
}
function Da(e, t, n = {}) {
  const r = n.logicalOperator ?? "And", a = n.caseSensitivity ?? "CaseInsensitive";
  if (bs(t)) {
    if (t.filters.length === 0) return !0;
    const i = t.operator ?? r;
    return t.filters[i === "Or" ? "some" : "every"](
      (d) => Da(e, d, { logicalOperator: i, caseSensitivity: a })
    );
  }
  return t.operator === "Custom", Ms(t, e, a);
}
function Ia(e, t, n = {}) {
  return e.filter((r) => Da(r, t, n));
}
function pc(e) {
  return e.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}
function on(e) {
  return typeof e == "string" ? `"${pc(e)}"` : typeof e == "number" || typeof e == "boolean" ? String(e) : e instanceof Date ? `"${e.toISOString()}"` : Array.isArray(e) ? `[${e.map(on).join(", ")}]` : `"${String(e)}"`;
}
function hc(e) {
  const t = (a, i) => {
    switch (a) {
      case "Equals":
        return `${e.property}.Equals(${on(i)})`;
      case "NotEquals":
        return `!${e.property}.Equals(${on(i)})`;
      case "LessThan":
        return `${e.property}.LessThan(${on(i)})`;
      case "LessThanOrEquals":
        return `${e.property}.LessThanOrEquals(${on(i)})`;
      case "GreaterThan":
        return `${e.property}.GreaterThan(${on(i)})`;
      case "GreaterThanOrEquals":
        return `${e.property}.GreaterThanOrEquals(${on(i)})`;
      case "Contains":
        return `${e.property}.Contains(${on(i)})`;
      case "StartsWith":
        return `${e.property}.StartsWith(${on(i)})`;
      case "EndsWith":
        return `${e.property}.EndsWith(${on(i)})`;
      case "DoesNotContain":
        return `!${e.property}.Contains(${on(i)})`;
      case "In":
        return `${e.property}.In(${on(i)})`;
      case "NotIn":
        return `!${e.property}.In(${on(i)})`;
      case "IsNull":
        return `${e.property} == null`;
      case "IsNotNull":
        return `${e.property} != null`;
      case "IsEmpty":
        return `${e.property} == ""`;
      case "IsNotEmpty":
        return `${e.property} != ""`;
      case "Custom":
        return `${e.property}.Custom()`;
      default:
        return "";
    }
  };
  if (!zo(e))
    return t(e.operator, e.value);
  const n = e.logicalOperator ?? "And", r = e.secondOperator;
  return `(${t(e.operator, e.value)} ${n} ${t(
    r,
    e.secondValue
  )})`;
}
function mc(e) {
  return bs(e) ? e.filters.length === 0 ? "" : `(${e.filters.map(mc).filter(Boolean).join(` ${e.operator} `)})` : hc(e);
}
function _c(e) {
  return e.replace(/'/g, "''");
}
const gc = {
  Equals: "eq",
  NotEquals: "ne",
  LessThan: "lt",
  LessThanOrEquals: "le",
  GreaterThan: "gt",
  GreaterThanOrEquals: "ge"
};
function yc(e, t) {
  const n = e.property, r = t === "CaseInsensitive", a = (c) => r ? `tolower(${c})` : c, i = (c) => typeof c == "string" ? `'${_c(c)}'` : c instanceof Date ? `'${c.toISOString()}'` : String(c ?? ""), d = (c, u) => {
    const p = typeof u == "string", g = p && r ? a(n) : n;
    switch (c) {
      case "Equals":
      case "NotEquals":
      case "LessThan":
      case "LessThanOrEquals":
      case "GreaterThan":
      case "GreaterThanOrEquals":
        return `${g} ${gc[c]} ${p && r ? a(i(u)) : i(u)}`;
      case "Contains":
        return `contains(${a(n)}, ${a(i(u))})`;
      case "StartsWith":
        return `startswith(${a(n)}, ${a(i(u))})`;
      case "EndsWith":
        return `endswith(${a(n)}, ${a(i(u))})`;
      case "DoesNotContain":
        return `not(contains(${a(n)}, ${a(i(u))}))`;
      case "In":
        return Array.isArray(u) ? `${g} in (${u.map((m) => i(m)).join(", ")})` : `${g} in (${i(u)})`;
      case "NotIn":
        return Array.isArray(u) ? `not(${g} in (${u.map((m) => i(m)).join(", ")}))` : `not(${g} in (${i(u)}))`;
      case "IsNull":
        return `${n} eq null`;
      case "IsNotNull":
        return `${n} ne null`;
      case "IsEmpty":
        return `${n} eq ''`;
      case "IsNotEmpty":
        return `${n} ne ''`;
      case "Custom":
        return `${n} custom`;
      default:
        return "";
    }
  };
  if (!zo(e))
    return d(e.operator, e.value);
  const s = (e.logicalOperator ?? "And") === "And" ? "and" : "or", l = e.secondOperator;
  return `(${d(e.operator, e.value)} ${s} ${d(
    l,
    e.secondValue
  )})`;
}
function bc(e, t = {}) {
  const n = t.caseSensitivity ?? "CaseInsensitive";
  if (bs(e)) {
    if (e.filters.length === 0) return "";
    const r = e.operator === "Or" ? "or" : "and";
    return `(${e.filters.map((a) => bc(a, { caseSensitivity: n })).filter(Boolean).join(` ${r} `)})`;
  }
  return yc(e, n);
}
function xc(e, t) {
  return t.length === 0 ? [...e] : [...e].sort((n, r) => {
    for (const a of t) {
      const i = a.sortOrder === "Ascending" ? 1 : -1, d = Yr(
        $o(n, a.property),
        $o(r, a.property)
      );
      if (d !== 0) return d * i;
    }
    return 0;
  });
}
const vc = "_filter_1dvqt_1", wc = "_rows_1dvqt_9", kc = "_row_1dvqt_9", Nc = "_join_1dvqt_21", $c = "_property_1dvqt_30", Sc = "_operator_1dvqt_34", Oc = "_value_1dvqt_38", Ec = "_remove_1dvqt_42", Tc = "_bar_1dvqt_58", Cc = "_add_1dvqt_64", Mc = "_custom_1dvqt_78", Ac = "_summary_1dvqt_82", Dc = "_second_1dvqt_87", Ic = "_secondAdd_1dvqt_91", zc = "_addSecond_1dvqt_95", Lc = "_joinSelect_1dvqt_109", xt = {
  filter: vc,
  rows: wc,
  row: kc,
  join: Nc,
  property: $c,
  operator: Sc,
  value: Oc,
  remove: Ec,
  bar: Tc,
  add: Cc,
  custom: Mc,
  summary: Ac,
  second: Dc,
  secondAdd: Ic,
  addSecond: zc,
  joinSelect: Lc
}, Pr = [
  "IsNull",
  "IsEmpty",
  "IsNotNull",
  "IsNotEmpty"
], Ds = {
  Equals: "Equals",
  NotEquals: "Not equals",
  LessThan: "Less than",
  LessThanOrEquals: "Less than or equals",
  GreaterThan: "Greater than",
  GreaterThanOrEquals: "Greater than or equals",
  Contains: "Contains",
  StartsWith: "Starts with",
  EndsWith: "Ends with",
  DoesNotContain: "Does not contain",
  In: "In",
  NotIn: "Not in",
  IsNull: "Is null",
  IsEmpty: "Is empty",
  IsNotNull: "Is not null",
  IsNotEmpty: "Is not empty",
  Custom: "Custom"
};
function Is({
  property: e,
  value: t,
  onChange: n
}) {
  if (e.editor != null)
    return /* @__PURE__ */ o(tt, { children: e.editor({ value: t, onChange: n }) });
  const r = e.type ?? "string";
  if (r === "enum" && e.values != null)
    return /* @__PURE__ */ o(
      Or,
      {
        "aria-label": e.title ?? e.name,
        className: xt.value,
        options: e.values,
        value: String(t ?? ""),
        onChange: (i) => n(i.target.value)
      }
    );
  if (r === "boolean")
    return /* @__PURE__ */ o(
      Or,
      {
        "aria-label": e.title ?? e.name,
        className: xt.value,
        options: [
          { value: "", label: "" },
          { value: "true", label: "True" },
          { value: "false", label: "False" }
        ],
        value: t == null ? "" : String(t),
        onChange: (i) => {
          i.target.value === "" ? n(void 0) : n(i.target.value === "true");
        }
      }
    );
  const a = r === "number" ? { type: "number" } : r === "date" ? { type: "date" } : { type: "text" };
  return /* @__PURE__ */ o(
    "input",
    {
      "aria-label": e.title ?? e.name,
      className: xt.value,
      ...a,
      value: t == null ? "" : String(t),
      onChange: (i) => n(
        r === "number" && i.target.value !== "" ? Number(i.target.value) : i.target.value
      )
    }
  );
}
function fS({
  properties: e,
  logicalOperator: t = "And",
  filterCaseSensitivity: n = "CaseInsensitive",
  initialRows: r,
  uniqueFilters: a = !1,
  className: i,
  viewChanged: d,
  items: s,
  children: l
}) {
  const [c, u] = V(
    () => r != null && r.length > 0 ? r.map((_, f) => ({ id: f, ..._ })) : [
      {
        id: 0,
        property: e[0]?.name ?? "",
        operator: Lr[e[0]?.type ?? "string"],
        value: void 0
      }
    ]
  ), p = (_, f) => {
    u(
      (b) => b.map((S) => S.id === _ ? { ...S, ...f } : S)
    );
  }, g = () => {
    const _ = c[c.length - 1], f = Math.max(0, ...c.map((S) => S.id)) + 1, b = e[0];
    u((S) => [
      ...S,
      {
        id: f,
        property: _?.property ?? b?.name ?? "",
        operator: Lr[e.find(
          (v) => v.name === (_?.property ?? b?.name)
        )?.type ?? "string"],
        value: void 0
      }
    ]);
  }, m = (_) => {
    u(
      (f) => f.length > 1 ? f.filter((b) => b.id !== _) : f
    );
  }, y = Ee(() => {
    const _ = [];
    for (const f of c) {
      if (f.property === "" || (f.value == null || f.value === "") && !Pr.includes(f.operator)) continue;
      const S = {
        property: f.property,
        operator: f.operator,
        value: f.value
      }, { secondOperator: v } = f;
      v != null && zo(f) && (S.secondOperator = v, S.secondValue = f.secondValue, S.logicalOperator = f.logicalOperator ?? "And"), _.push(S);
    }
    return _;
  }, [c]), h = Ee(() => s == null || y.length === 0 ? s : Ia(s, {
    operator: t,
    filters: y
  }, {
    caseSensitivity: n
  }), [s, y, t, n]);
  ve(() => {
    d != null && s != null && d(h ?? []);
  }, [h]);
  const x = (_) => e.find((f) => f.name === _) ?? { name: _, type: "string" };
  return /* @__PURE__ */ z("div", { className: [xt.filter, i].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ o("div", { className: xt.rows, role: "group", "aria-label": "Filter conditions", children: c.map((_, f) => {
      const b = x(_.property), S = a ? [Lr[b.type ?? "string"]] : Aa, v = !Pr.includes(_.operator), N = _.secondOperator != null;
      return /* @__PURE__ */ z(gs, { children: [
        /* @__PURE__ */ z("div", { className: xt.row, children: [
          f > 0 ? /* @__PURE__ */ o("span", { className: xt.join, "aria-hidden": "true", children: t }) : null,
          /* @__PURE__ */ o(
            Or,
            {
              "aria-label": `Condition ${f + 1} property`,
              className: xt.property,
              value: _.property,
              onChange: (w) => {
                const $ = e.find(
                  (k) => k.name === w.target.value
                );
                p(_.id, {
                  property: w.target.value,
                  operator: Lr[$?.type ?? "string"],
                  value: void 0,
                  secondOperator: void 0,
                  secondValue: void 0,
                  logicalOperator: void 0
                });
              },
              options: e.map((w) => ({
                value: w.name,
                label: w.title ?? w.name
              }))
            }
          ),
          /* @__PURE__ */ o(
            Or,
            {
              "aria-label": `Condition ${f + 1} operator`,
              className: xt.operator,
              value: _.operator,
              onChange: (w) => {
                const $ = w.target.value;
                p(
                  _.id,
                  Pr.includes($) ? {
                    operator: $,
                    secondOperator: void 0,
                    secondValue: void 0,
                    logicalOperator: void 0
                  } : { operator: $ }
                );
              },
              options: S.map((w) => ({
                value: w,
                label: Ds[w]
              }))
            }
          ),
          v ? /* @__PURE__ */ o(
            Is,
            {
              property: b,
              value: _.value,
              onChange: (w) => p(_.id, { value: w })
            }
          ) : null,
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: xt.remove,
              "aria-label": `Remove condition ${f + 1}`,
              onClick: () => m(_.id),
              children: /* @__PURE__ */ o(Ce, { icon: "close", size: "sm" })
            }
          )
        ] }),
        v ? N ? /* @__PURE__ */ z(
          "div",
          {
            className: [xt.row, xt.second].filter(Boolean).join(" "),
            children: [
              /* @__PURE__ */ o(
                Or,
                {
                  "aria-label": `Condition ${f + 1} second-operator logic`,
                  className: xt.joinSelect,
                  value: _.logicalOperator ?? "And",
                  onChange: (w) => p(_.id, {
                    logicalOperator: w.target.value
                  }),
                  options: [
                    { value: "And", label: "And" },
                    { value: "Or", label: "Or" }
                  ]
                }
              ),
              /* @__PURE__ */ o(
                Or,
                {
                  "aria-label": `Condition ${f + 1} second operator`,
                  className: xt.operator,
                  value: _.secondOperator,
                  onChange: (w) => {
                    const $ = w.target.value;
                    p(
                      _.id,
                      Pr.includes($) ? { secondOperator: $, secondValue: void 0 } : { secondOperator: $ }
                    );
                  },
                  options: S.map((w) => ({
                    value: w,
                    label: Ds[w]
                  }))
                }
              ),
              _.secondOperator == null || !Pr.includes(_.secondOperator) ? /* @__PURE__ */ o(
                Is,
                {
                  property: b,
                  value: _.secondValue,
                  onChange: (w) => p(_.id, { secondValue: w })
                }
              ) : null,
              /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: xt.remove,
                  "aria-label": `Remove second condition ${f + 1}`,
                  onClick: () => p(_.id, {
                    secondOperator: void 0,
                    secondValue: void 0,
                    logicalOperator: void 0
                  }),
                  children: /* @__PURE__ */ o(Ce, { icon: "close", size: "sm" })
                }
              )
            ]
          }
        ) : /* @__PURE__ */ o("div", { className: xt.secondAdd, children: /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: xt.addSecond,
            onClick: () => p(_.id, {
              secondOperator: Lr[b.type ?? "string"],
              secondValue: void 0,
              logicalOperator: "And"
            }),
            children: "+ Second condition"
          }
        ) }) : null
      ] }, _.id);
    }) }),
    /* @__PURE__ */ z("div", { className: xt.bar, children: [
      /* @__PURE__ */ o("button", { type: "button", className: xt.add, onClick: g, children: "Add filter" }),
      l != null ? /* @__PURE__ */ o("div", { className: xt.custom, children: l }) : null,
      s != null ? /* @__PURE__ */ z("span", { className: xt.summary, "aria-live": "polite", children: [
        h?.length ?? 0,
        " of ",
        s.length
      ] }) : null
    ] })
  ] });
}
const Pc = "_pager_1du31_1", Rc = "_alignLeft_1du31_10", jc = "_alignCenter_1du31_14", Bc = "_alignRight_1du31_18", Fc = "_alignJustify_1du31_22", Hc = "_summary_1du31_26", Uc = "_controls_1du31_31", Wc = "_button_1du31_37", qc = "_active_1du31_73", Kc = "_ellipsis_1du31_85", Gc = "_size_1du31_91", Ht = {
  pager: Pc,
  alignLeft: Rc,
  alignCenter: jc,
  alignRight: Bc,
  alignJustify: Fc,
  summary: Hc,
  controls: Uc,
  button: Wc,
  active: qc,
  ellipsis: Kc,
  size: Gc
};
function Vc(e, t, n, r) {
  return e.replace("{0}", String(t)).replace("{1}", String(n)).replace("{2}", String(r));
}
function zs(e, t) {
  return e.replace("{0}", String(t));
}
function Yc(e, t, n) {
  if (t <= n)
    return Array.from({ length: t }, (s, l) => l + 1);
  const r = Math.floor(n / 2);
  let a = Math.max(1, e - r);
  const i = Math.min(t, a + n - 1);
  a = Math.max(1, i - n + 1);
  const d = [];
  for (let s = a; s <= i; s++) d.push(s);
  return a > 2 && d.unshift("ellipsis"), a > 1 && d.unshift(1), i < t - 1 && d.push("ellipsis"), i < t && d.push(t), d;
}
function Xc({
  count: e,
  pageSize: t,
  page: n,
  defaultPage: r = 1,
  pageSizeOptions: a,
  pageNumbersCount: i = 5,
  alwaysVisible: d = !1,
  horizontalAlign: s = "left",
  showPagingSummary: l,
  showPageSizeSelector: c = !0,
  pagingSummaryFormat: u = "Page {0} of {1} ({2} items)",
  pagingSummaryTemplate: p,
  pageSizeText: g = "Items per page",
  firstPageTitle: m = "First page",
  prevPageTitle: y = "Previous page",
  nextPageTitle: h = "Next page",
  lastPageTitle: x = "Last page",
  pageTitleFormat: _ = "Page {0}",
  pageAriaLabelFormat: f = "Page {0}",
  onPageChange: b,
  onPageSizeChange: S,
  ariaLabel: v = "Pagination",
  className: N,
  visible: w = !0
}) {
  const $ = n ?? r, [k, I] = V($), D = n !== void 0, P = D ? $ : k, L = Math.max(1, Math.ceil(e / t)), E = Math.min(Math.max(1, P), L), C = l ?? !0, M = d || L > 1, T = Yc(E, L, i), A = K(
    (ne) => {
      const F = Math.min(Math.max(1, ne), L);
      D || I(F);
      const U = (F - 1) * t;
      b?.({
        page: F,
        skip: U,
        top: t,
        pageCount: L,
        pageSize: t
      });
    },
    [D, b, L, t]
  ), R = s === "center" ? Ht.alignCenter : s === "right" ? Ht.alignRight : s === "justify" ? Ht.alignJustify : Ht.alignLeft, W = {
    count: e,
    pageNumber: E,
    pageSize: t,
    pageCount: L
  }, te = (ne) => {
    const F = Array.from(
      ne.currentTarget.querySelectorAll(
        "button[data-pager-page]"
      )
    ), U = F.indexOf(document.activeElement);
    U !== -1 && (ne.key === "ArrowRight" || ne.key === "ArrowDown" ? (ne.preventDefault(), (F[U + 1] ?? F[0])?.focus()) : ne.key === "ArrowLeft" || ne.key === "ArrowUp" ? (ne.preventDefault(), (F[U - 1] ?? F[F.length - 1])?.focus()) : ne.key === "Home" ? (ne.preventDefault(), F[0]?.focus()) : ne.key === "End" && (ne.preventDefault(), F[F.length - 1]?.focus()));
  };
  return w === !1 || !M ? null : /* @__PURE__ */ z(
    "nav",
    {
      className: [Ht.pager, R, N].filter(Boolean).join(" "),
      "aria-label": v,
      children: [
        C && /* @__PURE__ */ o("span", { className: Ht.summary, "aria-live": "polite", children: p ? p(W) : Vc(u, E, L, e) }),
        /* @__PURE__ */ z(
          "div",
          {
            className: Ht.controls,
            role: "group",
            "aria-label": v,
            onKeyDown: te,
            children: [
              /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: Ht.button,
                  disabled: E <= 1,
                  onClick: () => A(1),
                  "aria-label": m,
                  title: m,
                  children: "«"
                }
              ),
              /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: Ht.button,
                  disabled: E <= 1,
                  onClick: () => A(E - 1),
                  "aria-label": y,
                  title: y,
                  children: "‹"
                }
              ),
              T.map(
                (ne, F) => ne === "ellipsis" ? /* @__PURE__ */ o("span", { className: Ht.ellipsis, "aria-hidden": "true", children: "…" }, `e${F}`) : /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    "data-pager-page": ne,
                    className: [Ht.button, ne === E ? Ht.active : ""].filter(Boolean).join(" "),
                    "aria-current": ne === E ? "page" : void 0,
                    "aria-label": zs(f, ne),
                    title: zs(_, ne),
                    onClick: () => A(ne),
                    children: ne
                  },
                  ne
                )
              ),
              /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: Ht.button,
                  disabled: E >= L,
                  onClick: () => A(E + 1),
                  "aria-label": h,
                  title: h,
                  children: "›"
                }
              ),
              /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: Ht.button,
                  disabled: E >= L,
                  onClick: () => A(L),
                  "aria-label": x,
                  title: x,
                  children: "»"
                }
              )
            ]
          }
        ),
        c && a && a.length > 0 && /* @__PURE__ */ z("label", { className: Ht.size, children: [
          /* @__PURE__ */ o("span", { children: g }),
          /* @__PURE__ */ o(
            "select",
            {
              value: t,
              onChange: (ne) => S?.(Number(ne.target.value)),
              "aria-label": g,
              children: a.map((ne) => /* @__PURE__ */ o("option", { value: ne, children: ne }, ne))
            }
          )
        ] })
      ]
    }
  );
}
function rs(e) {
  const { pageNumber: t, onPageChange: n, summaryTemplate: r, showSummary: a, ...i } = e;
  return /* @__PURE__ */ o(
    Xc,
    {
      page: t,
      showPagingSummary: a,
      pagingSummaryFormat: "Page {0} of {1}",
      pageAriaLabelFormat: "{0}",
      pageTitleFormat: "{0}",
      alwaysVisible: !0,
      pagingSummaryTemplate: r ? (s) => r({
        count: s.count,
        pageNumber: s.pageNumber,
        pageSize: s.pageSize
      }) : void 0,
      onPageChange: n ? (s) => n(s.page) : void 0,
      ...i
    }
  );
}
const za = "";
function Zc(e, t, n, r, a) {
  if (t.length === 0) return e.map((s) => ({ type: "row", row: s }));
  const i = (s) => n.find((l) => l.property === s), d = (s, l, c) => {
    const u = t[l];
    if (u === void 0)
      return s.map((h) => ({ type: "row", row: h }));
    const p = i(u), g = /* @__PURE__ */ new Map(), m = [];
    s.forEach((h) => {
      const x = String(a(h, u) ?? ""), _ = g.get(x);
      _ ? _.push(h) : (g.set(x, [h]), m.push(x));
    });
    const y = [];
    return m.forEach((h) => {
      const x = g.get(h), _ = [...c, h].join(za), f = x[0], b = f !== void 0 ? a(f, u) : void 0;
      y.push({
        type: "group",
        group: {
          key: _,
          display: So(b, p?.format),
          property: u,
          title: p?.title ?? u,
          count: x.length,
          level: l
        }
      }), r.has(_) && y.push(...d(x, l + 1, [...c, h]));
    }), y;
  };
  return d(e, 0, []);
}
function Ls(e, t, n) {
  const r = /* @__PURE__ */ new Set(), a = (i, d, s) => {
    const l = t[d];
    if (l === void 0 || i.length === 0) return;
    const c = /* @__PURE__ */ new Map(), u = [];
    i.forEach((p) => {
      const g = String(n(p, l) ?? ""), m = c.get(g);
      m ? m.push(p) : (c.set(g, [p]), u.push(g));
    }), u.forEach((p) => {
      const g = [...s, p].join(za);
      r.add(g), a(c.get(p), d + 1, [...s, p]);
    });
  };
  return a(e, 0, []), r;
}
function io(e, t) {
  return e.property ?? `col-${t}`;
}
function Jc(e, t) {
  const n = {};
  let r = 0;
  return e.forEach(({ key: a, column: i }) => {
    if (!i.frozen) return;
    n[a] = r === 0 ? "0px" : `${r}px`;
    const d = t[a] ?? i.width ?? "8rem";
    r += parseFloat(d);
  }), n;
}
function Qc(e, t) {
  if (e !== void 0)
    switch (t) {
      case "number": {
        const n = Number(e);
        return Number.isNaN(n) ? e : n;
      }
      case "date": {
        const n = new Date(e);
        return Number.isNaN(n.getTime()) ? e : n;
      }
      case "boolean":
        return e === "true" ? !0 : e === "false" ? !1 : e;
      default:
        return e;
    }
}
function ir(e, t) {
  if (t != null)
    return $o(e, t);
}
function So(e, t) {
  if (t == null || t === "") return String(e ?? "");
  const n = /^N(\d+)$/i.exec(t);
  if (n && typeof e == "number") return e.toFixed(Number(n[1]));
  if (t === "d" || t === "D") {
    const r = e instanceof Date ? e : typeof e == "string" ? new Date(e) : null;
    return r != null && !Number.isNaN(r.getTime()) ? r.toLocaleDateString() : String(e ?? "");
  }
  return String(e ?? "");
}
const Ps = [
  "Ascending",
  "Descending",
  null
];
function ed(e, t, n = {}) {
  const r = e.find((i) => i.property === t), a = Ps[(r ? Ps.indexOf(r.sortOrder) : -1) + 1] ?? null;
  return a == null ? e.filter((i) => i.property !== t) : n.multi ? [
    ...e.filter((i) => i.property !== t),
    { property: t, sortOrder: a }
  ] : [{ property: t, sortOrder: a }];
}
function td(e, t) {
  return xc(e, t);
}
function nd(e, t, n) {
  const r = Math.max(1, Math.ceil(e.length / n)), a = Math.min(Math.max(1, t), r), i = (a - 1) * n;
  return {
    items: e.slice(i, i + n),
    pageCount: r,
    pageNumber: a,
    total: e.length
  };
}
function rd(e, t, n = {}) {
  const r = [...t.filters.entries()].filter(([, s]) => s.value !== "" && s.value !== void 0).map(
    ([s, l]) => ({
      property: s,
      operator: l.operator ?? "Contains",
      value: Qc(
        l.value,
        n.types?.[s] ?? "string"
      )
    })
  ), a = r.length > 0 ? Ia(
    e,
    { operator: n.logicalOperator ?? "And", filters: r },
    {
      logicalOperator: n.logicalOperator ?? "And",
      caseSensitivity: n.caseSensitivity ?? "CaseInsensitive"
    }
  ) : e, i = td(a, t.sorts);
  return {
    ...nd(i, t.pageNumber, t.pageSize),
    filtered: i,
    sorts: t.sorts,
    filters: t.filters,
    pageSize: t.pageSize
  };
}
function Rs(e) {
  return e === "number" || e === "date" ? "Equals" : "Contains";
}
function od(e, t, n) {
  if (t.type === "custom") return t.compute?.(e);
  if (t.type === "count") return e.length;
  const r = [];
  switch (e.forEach((a) => {
    const i = n(a, t.property);
    if (i == null || i === "") return;
    const d = Number(i);
    Number.isFinite(d) && r.push(d);
  }), t.type) {
    case "sum":
      return r.length > 0 ? r.reduce((a, i) => a + i, 0) : void 0;
    case "avg":
      return r.length > 0 ? r.reduce((a, i) => a + i, 0) / r.length : void 0;
    case "min":
      return r.length > 0 ? Math.min(...r) : void 0;
    case "max":
      return r.length > 0 ? Math.max(...r) : void 0;
    default:
      return;
  }
}
function sd(e, t, n = ir) {
  const r = (i) => /["\r\n,]/.test(i) ? `"${i.replace(/"/g, '""')}"` : i, a = [
    t.map((i) => r(i.title ?? i.property ?? "")).join(",")
  ];
  return e.forEach((i) => {
    a.push(
      t.map((d) => r(So(n(i, d.property), d.format))).join(",")
    );
  }), `${a.join(`\r
`)}\r
`;
}
const ad = "_grid_1m1io_1", ld = "_toolbar_1m1io_8", id = "_picker_1m1io_13", cd = "_pickerButton_1m1io_17", dd = "_pickerPanel_1m1io_31", ud = "_pickerItem_1m1io_46", fd = "_groupPanel_1m1io_55", pd = "_groupPanelActive_1m1io_66", hd = "_groupPanelText_1m1io_70", md = "_groupChip_1m1io_74", _d = "_groupRemove_1m1io_85", gd = "_groupRow_1m1io_94", yd = "_groupCell_1m1io_98", bd = "_groupToggle_1m1io_104", xd = "_editRow_1m1io_117", vd = "_editCell_1m1io_121", wd = "_editInput_1m1io_127", kd = "_commandCell_1m1io_137", Nd = "_commandButton_1m1io_144", $d = "_data_1m1io_159", Sd = "_table_1m1io_166", Od = "_header_1m1io_172", Ed = "_center_1m1io_185", Td = "_right_1m1io_189", Cd = "_sortButton_1m1io_193", Md = "_sortIndicator_1m1io_211", Ad = "_sortIndex_1m1io_215", Dd = "_cell_1m1io_226", Id = "_clickable_1m1io_241", zd = "_frozen_1m1io_249", Ld = "_selected_1m1io_255", Pd = "_resizeHandle_1m1io_263", Rd = "_filterCell_1m1io_281", jd = "_filterSelect_1m1io_292", Bd = "_filterInput_1m1io_303", Fd = "_empty_1m1io_314", Hd = "_loading_1m1io_320", Ud = "_visuallyHidden_1m1io_334", Wd = "_virtualScroller_1m1io_343", qd = "_spacerRow_1m1io_348", Kd = "_footerRow_1m1io_353", Gd = "_footerCell_1m1io_357", Vd = "_footerValue_1m1io_364", Yd = "_expandCell_1m1io_368", Xd = "_expandToggle_1m1io_373", Zd = "_detailRow_1m1io_386", Jd = "_detailCell_1m1io_390", Ne = {
  grid: ad,
  toolbar: ld,
  picker: id,
  pickerButton: cd,
  pickerPanel: dd,
  pickerItem: ud,
  groupPanel: fd,
  groupPanelActive: pd,
  groupPanelText: hd,
  groupChip: md,
  groupRemove: _d,
  groupRow: gd,
  groupCell: yd,
  groupToggle: bd,
  editRow: xd,
  editCell: vd,
  editInput: wd,
  commandCell: kd,
  commandButton: Nd,
  data: $d,
  table: Sd,
  header: Od,
  center: Ed,
  right: Td,
  sortButton: Cd,
  sortIndicator: Md,
  sortIndex: Ad,
  cell: Dd,
  clickable: Id,
  frozen: zd,
  selected: Ld,
  resizeHandle: Pd,
  filterCell: Rd,
  filterSelect: jd,
  filterInput: Bd,
  empty: Fd,
  loading: Hd,
  visuallyHidden: Ud,
  virtualScroller: Wd,
  spacerRow: qd,
  footerRow: Kd,
  footerCell: Gd,
  footerValue: Vd,
  expandCell: Yd,
  expandToggle: Xd,
  detailRow: Zd,
  detailCell: Jd
}, Qd = {
  Ascending: "ascending",
  Descending: "descending"
};
function js(e, t) {
  return e.filterable ?? t;
}
function eu(e, t) {
  return e.sortable ?? t;
}
function tu(e) {
  return e instanceof HTMLElement && !!e.closest("button, select, input, a, label, [data-dx-grid-resize]");
}
function pS({
  columns: e,
  rows: t,
  rowKey: n,
  allowSorting: r = !1,
  allowMultiColumnSorting: a = !1,
  showSortIndex: i = !1,
  allowFiltering: d = !1,
  filterCaseSensitivity: s = "CaseInsensitive",
  logicalOperator: l = "And",
  allowPaging: c = !1,
  pageSize: u = 10,
  pageSizeOptions: p,
  pageNumbersCount: g = 5,
  pagerPosition: m = "Bottom",
  showPagingSummary: y = !0,
  showPageSizeSelector: h = !0,
  selectionMode: x = "None",
  selectedKeys: _,
  onSelectionChange: f,
  showColumnPicker: b = !1,
  columnPickerText: S = "Columns",
  allowColumnResize: v = !1,
  allowColumnReorder: N = !1,
  allowGrouping: w = !1,
  groupPanelText: $ = "Drag a column header here to group",
  groupExpanded: k = !0,
  aggregates: I,
  showExportButton: D = !1,
  exportFileName: P = "grid-data",
  serverMode: L = !1,
  totalCount: E,
  onRangeChange: C,
  virtualize: M = !1,
  virtualRowHeight: T = 40,
  virtualHeight: A = 480,
  editMode: R = "None",
  allowRowCreate: W = !1,
  onRowUpdate: te,
  onRowCreate: ne,
  onRowDelete: F,
  isLoading: U = !1,
  empty: ie = "No records found",
  ariaLabel: X,
  className: j,
  onRowClick: Y,
  renderRowDetail: fe,
  expandedRowKeys: re,
  onExpandedRowKeysChange: ge
}) {
  const J = X != null ? `${X} ` : "", [be, ce] = V([]), [Ie, Se] = V(
    /* @__PURE__ */ new Map()
  ), [Pe, Ve] = V(1), [Re, at] = V(u), [Ue, $t] = V(
    () => e.map((G, Z) => io(G, Z))
  ), [se, Me] = V(
    () => new Set(
      e.map((G, Z) => G.visible !== !1 ? io(G, Z) : "").filter(Boolean)
    )
  ), [Qe, We] = V({}), [lt, nt] = V(!1), [rt, wt] = V([]), [dt, kt] = V(
    null
  ), [et, Dt] = V(/* @__PURE__ */ new Set()), [le, ze] = V(null), [it, Mt] = V({}), [St, B] = V(0), [Q, xe] = V(A), Oe = oe(null), ye = oe(null), q = Ee(() => {
    const G = /* @__PURE__ */ new Map();
    return e.forEach((Z, me) => G.set(io(Z, me), Z)), G;
  }, [e]), pe = Ee(
    () => Ue.filter((G) => se.has(G)).map((G) => ({ key: G, column: q.get(G) })).filter(
      (G) => G.column != null
    ),
    [Ue, se, q]
  ), je = Ee(
    () => Jc(pe, Qe),
    [pe, Qe]
  ), De = R !== "None" || F != null || W, Ze = Ee(() => {
    if (L) {
      const G = E ?? t.length, Z = Math.max(1, Math.ceil(G / Re));
      return {
        items: [...t],
        filtered: [...t],
        total: G,
        pageCount: Z,
        pageNumber: Pe,
        pageSize: Re,
        sorts: be,
        filters: Ie
      };
    }
    return rd(
      t,
      {
        sorts: be,
        filters: Ie,
        pageNumber: Pe,
        // Without a pager the grid shows every row (Radzen parity); the
        // internal slice only applies when paging UI is on.
        pageSize: c ? Re : Number.MAX_SAFE_INTEGER
      },
      {
        logicalOperator: l,
        caseSensitivity: s,
        types: Object.fromEntries(
          e.filter((G) => G.type != null && G.property != null).map((G) => [
            G.property,
            G.type
          ])
        )
      }
    );
  }, [
    t,
    be,
    Ie,
    Pe,
    Re,
    l,
    s,
    e,
    L,
    E,
    c
  ]), ht = oe(C);
  ve(() => {
    ht.current = C;
  });
  const dn = Ee(
    () => [...Ie.entries()].filter(([, G]) => G.value !== "" && G.value !== void 0).map(([G, Z]) => ({
      property: G,
      operator: Z.operator ?? Rs(
        e.find((me) => me.property === G)?.type ?? "string"
      ),
      value: Z.value ?? ""
    })),
    [Ie, e]
  );
  ve(() => {
    !L || ht.current == null || ht.current({
      start: (Pe - 1) * Re,
      count: Re,
      pageNumber: Pe,
      pageSize: Re,
      sorts: be,
      filters: dn,
      logicalOperator: l
    });
  }, [
    L,
    Pe,
    Re,
    be,
    dn,
    l
  ]);
  const kn = Ee(() => new Set(rt), [rt]), ee = Ee(() => dt || (k ? Ls(Ze.items, rt, ir) : /* @__PURE__ */ new Set()), [dt, k, Ze.items, rt]), de = Ee(
    () => Zc(Ze.items, rt, e, ee, ir),
    [Ze.items, rt, e, ee]
  ), _e = !!fe, we = (G) => re != null ? re.includes(G) : et.has(G), $e = (G) => {
    const Z = re ?? et, me = new Set(Z);
    me.has(G) ? me.delete(G) : me.add(G), re != null ? ge?.([...me]) : Dt(me);
  }, Te = Ee(
    () => rt.length > 0 ? pe.filter(
      (G) => G.column.property == null || !kn.has(G.column.property)
    ) : pe,
    [pe, rt, kn]
  ), Ye = (G) => {
    G !== "" && ce(ed(be, G, { multi: a }));
  }, Be = (G, Z) => {
    Se((me) => {
      const ke = new Map(me);
      return ke.set(G, Z), ke;
    }), Ve(1);
  }, ut = (G) => {
    at(G), Ve(1);
  }, bt = (G) => {
    if (x === "None") return;
    const Z = n(G), me = _ ?? [];
    let ke;
    x === "Single" ? ke = me.length === 1 && me[0] === Z ? [] : [Z] : ke = me.includes(Z) ? me.filter((Xe) => Xe !== Z) : [...me, Z], f?.(ke);
  }, Fe = (G) => {
    Y?.(G);
  }, ot = (G, Z, me) => {
    Oe.current = { key: G, startX: Z, startWidth: me };
  }, pt = (G) => {
    const Z = Oe.current;
    if (!Z) return;
    const me = G - Z.startX, ke = Math.max(48, Z.startWidth + me);
    We((Xe) => ({ ...Xe, [Z.key]: `${ke}px` }));
  }, qt = () => {
    Oe.current = null;
  }, Bt = (G) => {
    ye.current = G;
  }, _n = (G) => {
    const Z = ye.current;
    ye.current = null, !(!Z || Z === G) && $t((me) => {
      const ke = [...me], Xe = ke.indexOf(Z), Ot = ke.indexOf(G);
      return Xe < 0 || Ot < 0 ? me : (ke.splice(Xe, 1), ke.splice(Ot, 0, Z), ke);
    });
  }, pr = (G) => {
    Me((Z) => {
      const me = new Set(Z);
      return me.has(G) ? me.delete(G) : me.add(G), me;
    });
  }, hr = () => {
    const G = ye.current;
    if (ye.current = null, !G || !w) return;
    const me = q.get(G)?.property;
    me && (wt(
      (ke) => ke.includes(me) ? ke : [...ke, me]
    ), kt(null));
  }, Wn = (G) => {
    wt((Z) => Z.filter((me) => me !== G)), kt(null);
  }, Ro = (G) => {
    kt((Z) => {
      const me = Z ?? (k ? Ls(Ze.items, rt, ir) : /* @__PURE__ */ new Set()), ke = new Set(me);
      return ke.has(G) ? ke.delete(G) : ke.add(G), ke;
    });
  }, jo = (G) => {
    const Z = {};
    e.forEach((me) => {
      me.property && (Z[me.property] = ir(G, me.property));
    }), Mt(Z), ze(String(n(G)));
  }, Nn = () => {
    const G = {};
    e.forEach((Z) => {
      Z.property && Z.type === "boolean" && (G[Z.property] = !1);
    }), Mt(G), ze("__new__");
  }, mr = () => {
    ze(null), Mt({});
  }, er = (G) => {
    if (le === "__new__") {
      const Z = Object.fromEntries(
        e.filter((me) => me.property).map((me) => [me.property, it[me.property]])
      );
      ne?.(Z);
    } else if (G != null) {
      const Z = { ...G, ...it };
      te?.(G, Z);
    }
    mr();
  }, $n = c && (m === "Top" || m === "TopAndBottom"), no = c && (m === "Bottom" || m === "TopAndBottom"), _r = d && e.some((G) => js(G, d)), ro = (G, Z, me) => G.render ? G.render(Z, { index: 0 }) : So(ir(Z, G.property), G.format), Bo = (G) => {
    const Z = [Ne.cell];
    return G.align === "center" && Z.push(Ne.center), G.align === "right" && Z.push(Ne.right), G.frozen && Z.push(Ne.frozen), Z.join(" ");
  }, Mr = L ? t : Ze.filtered, oo = () => {
    const G = sd(
      Mr,
      Te.map((Xe) => Xe.column)
    ), Z = new Blob([`\uFEFF${G}`], {
      type: "text/csv;charset=utf-8"
    }), me = URL.createObjectURL(Z), ke = document.createElement("a");
    ke.href = me, ke.download = `${P}.csv`, document.body.appendChild(ke), ke.click(), ke.remove(), URL.revokeObjectURL(me);
  }, gn = de.length, yn = Ee(() => {
    if (!M || gn === 0)
      return { start: 0, end: gn, top: 0, bottom: 0 };
    const G = 5, Z = Math.max(
      0,
      Math.floor(St / T) - G
    ), me = Math.ceil(Q / T) + G * 2, ke = Math.min(gn, Z + me), Xe = Z * T, Ot = Math.max(0, (gn - ke) * T);
    return { start: Z, end: ke, top: Xe, bottom: Ot };
  }, [M, gn, St, T, Q]), Dn = Te.length + (De ? 1 : 0) + (_e ? 1 : 0);
  return /* @__PURE__ */ z("div", { className: [Ne.grid, j].filter(Boolean).join(" "), children: [
    $n && /* @__PURE__ */ o(
      rs,
      {
        pageNumber: Ze.pageNumber,
        pageSize: Ze.pageSize,
        count: Ze.total,
        pageSizeOptions: p,
        pageNumbersCount: g,
        showSummary: y,
        showPageSizeSelector: h,
        ariaLabel: `${J}${no ? "Pagination (top)" : "Pagination"}`,
        onPageChange: Ve,
        onPageSizeChange: ut
      }
    ),
    (w || W || b || D) && /* @__PURE__ */ z("div", { className: Ne.toolbar, children: [
      w && // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- drop target for drag-to-group (pointer affordance)
      /* @__PURE__ */ o(
        "div",
        {
          className: [
            Ne.groupPanel,
            rt.length > 0 ? Ne.groupPanelActive : ""
          ].filter(Boolean).join(" "),
          "data-dx-grid-group-panel": !0,
          onDragOver: w ? (G) => G.preventDefault() : void 0,
          onDrop: w ? hr : void 0,
          children: rt.length > 0 ? rt.map((G) => {
            const Z = e.find((me) => me.property === G)?.title ?? G;
            return /* @__PURE__ */ z("span", { className: Ne.groupChip, children: [
              Z,
              ":",
              " ",
              /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: Ne.groupRemove,
                  onClick: () => Wn(G),
                  "aria-label": `Remove group by ${Z}`,
                  children: /* @__PURE__ */ o(Ce, { icon: "close", size: "sm" })
                }
              )
            ] }, G);
          }) : /* @__PURE__ */ o("span", { className: Ne.groupPanelText, children: $ })
        }
      ),
      W && /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          className: Ne.pickerButton,
          onClick: Nn,
          children: "Add row"
        }
      ),
      b && /* @__PURE__ */ z("div", { className: Ne.picker, children: [
        /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Ne.pickerButton,
            "aria-haspopup": "menu",
            "aria-expanded": lt,
            onClick: () => nt((G) => !G),
            children: S
          }
        ),
        lt && /* @__PURE__ */ o(
          "div",
          {
            className: Ne.pickerPanel,
            role: "menu",
            "aria-label": S,
            children: e.map((G, Z) => {
              const me = io(G, Z);
              return /* @__PURE__ */ z("label", { className: Ne.pickerItem, children: [
                /* @__PURE__ */ o(
                  "input",
                  {
                    type: "checkbox",
                    checked: se.has(me),
                    onChange: () => pr(me)
                  }
                ),
                G.title ?? G.property
              ] }, me);
            })
          }
        )
      ] }),
      D && /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          className: Ne.pickerButton,
          onClick: oo,
          children: "Export CSV"
        }
      )
    ] }),
    /* @__PURE__ */ z(
      "div",
      {
        className: [Ne.data, M ? Ne.virtualScroller : ""].filter(Boolean).join(" "),
        style: M ? { maxHeight: A } : void 0,
        onScroll: M ? (G) => {
          B(G.currentTarget.scrollTop), xe(G.currentTarget.clientHeight);
        } : void 0,
        children: [
          /* @__PURE__ */ z(
            "table",
            {
              className: Ne.table,
              role: "grid",
              "aria-rowcount": (M ? gn : Ze.total) + 1,
              "aria-label": X,
              "aria-busy": U || void 0,
              children: [
                /* @__PURE__ */ z("colgroup", { children: [
                  Te.map(({ key: G, column: Z }) => /* @__PURE__ */ o(
                    "col",
                    {
                      style: {
                        width: Qe[G] ?? Z.width,
                        minWidth: Z.minWidth,
                        maxWidth: Z.maxWidth
                      }
                    },
                    G
                  )),
                  De && /* @__PURE__ */ o("col", { style: { width: "8rem" } })
                ] }),
                /* @__PURE__ */ z("thead", { children: [
                  /* @__PURE__ */ z("tr", { children: [
                    Te.map(({ key: G, column: Z }) => {
                      const me = eu(Z, r), ke = be.find((Et) => Et.property === Z.property), Xe = ke ? be.indexOf(ke) + 1 : 0, Ot = Z.align ?? "left";
                      return /* @__PURE__ */ z(
                        "th",
                        {
                          "aria-sort": me && ke ? Qd[ke.sortOrder] : "none",
                          className: [
                            Ne.header,
                            Ot === "center" ? Ne.center : "",
                            Ot === "right" ? Ne.right : "",
                            Z.frozen ? Ne.frozen : ""
                          ].filter(Boolean).join(" "),
                          style: Z.frozen ? { left: je[G] } : void 0,
                          scope: "col",
                          draggable: N || w || void 0,
                          onDragStart: N || w ? (Et) => {
                            Et.dataTransfer && (Et.dataTransfer.effectAllowed = "move"), Bt(G);
                          } : void 0,
                          onDragOver: N ? (Et) => Et.preventDefault() : void 0,
                          onDrop: N ? () => _n(G) : void 0,
                          children: [
                            me ? /* @__PURE__ */ z(
                              "button",
                              {
                                type: "button",
                                className: Ne.sortButton,
                                onClick: () => Z.property != null && Ye(Z.property),
                                "aria-label": ke ? ke.sortOrder === "Ascending" ? `Sort ${Z.title ?? Z.property} descending` : `Sort ${Z.title ?? Z.property} ascending` : `Sort ${Z.title ?? Z.property} ascending`,
                                children: [
                                  Z.title ?? Z.property,
                                  ke && /* @__PURE__ */ o(
                                    "span",
                                    {
                                      className: Ne.sortIndicator,
                                      "aria-hidden": "true",
                                      children: ke.sortOrder === "Ascending" ? "▲" : "▼"
                                    }
                                  ),
                                  Xe > 1 && i && /* @__PURE__ */ o("span", { className: Ne.sortIndex, children: Xe })
                                ]
                              }
                            ) : Z.title ?? Z.property,
                            v && // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- pointer-drag column resize; keyboard column resize is not implemented
                            /* @__PURE__ */ o(
                              "span",
                              {
                                className: Ne.resizeHandle,
                                "data-dx-grid-resize": !0,
                                role: "separator",
                                "aria-orientation": "vertical",
                                "aria-label": `Resize ${Z.title ?? Z.property}`,
                                onMouseDown: (Et) => {
                                  Et.preventDefault(), Et.stopPropagation();
                                  const Jt = Qe[G] ?? Z.width, Qt = Jt ? parseFloat(Jt) : 96;
                                  ot(
                                    G,
                                    Et.clientX,
                                    Number.isFinite(Qt) ? Qt : 96
                                  );
                                },
                                onMouseMove: (Et) => {
                                  Oe.current?.key === G && pt(Et.clientX);
                                },
                                onMouseUp: qt,
                                onMouseLeave: () => {
                                  Oe.current?.key === G && qt();
                                }
                              }
                            )
                          ]
                        },
                        G
                      );
                    }),
                    _e && /* @__PURE__ */ o("th", { className: Ne.header, scope: "col", children: "Expand" }),
                    De && /* @__PURE__ */ o("th", { className: Ne.header, scope: "col", children: "Actions" })
                  ] }),
                  _r && /* @__PURE__ */ o("tr", { children: Te.map(({ key: G, column: Z }) => {
                    if (!js(Z, d))
                      return /* @__PURE__ */ o("td", { className: Ne.filterCell }, G);
                    const me = Ie.get(Z.property ?? "");
                    return /* @__PURE__ */ z("td", { className: Ne.filterCell, children: [
                      /* @__PURE__ */ z(
                        "label",
                        {
                          className: Ne.visuallyHidden,
                          htmlFor: `df-${Z.property}`,
                          children: [
                            "Filter ",
                            Z.title ?? Z.property
                          ]
                        }
                      ),
                      /* @__PURE__ */ o(
                        "select",
                        {
                          id: `df-${Z.property}`,
                          className: Ne.filterSelect,
                          value: me?.operator ?? Rs(Z.type ?? "string"),
                          onChange: (ke) => Be(Z.property ?? "", {
                            ...me,
                            operator: ke.target.value
                          }),
                          "aria-label": `${Z.title ?? Z.property} operator`,
                          children: Aa.filter((ke) => ke !== "Custom").map(
                            (ke) => /* @__PURE__ */ o("option", { value: ke, children: ke }, ke)
                          )
                        }
                      ),
                      /* @__PURE__ */ o(
                        "input",
                        {
                          className: Ne.filterInput,
                          value: me?.value ?? "",
                          onChange: (ke) => Be(Z.property ?? "", {
                            ...me,
                            value: ke.target.value
                          }),
                          placeholder: `Filter ${Z.title ?? Z.property}`,
                          "aria-label": `${Z.title ?? Z.property} value`
                        }
                      )
                    ] }, G);
                  }) })
                ] }),
                /* @__PURE__ */ z("tbody", { children: [
                  le === "__new__" && /* @__PURE__ */ z("tr", { className: Ne.editRow, children: [
                    Te.map(({ key: G, column: Z }) => /* @__PURE__ */ o("td", { className: Ne.editCell, children: Z.property && /* @__PURE__ */ o(
                      "input",
                      {
                        className: Ne.editInput,
                        type: Z.type === "number" ? "number" : Z.type === "boolean" ? "checkbox" : "text",
                        checked: Z.type === "boolean" ? !!it[Z.property] : void 0,
                        value: Z.type === "boolean" ? void 0 : String(it[Z.property] ?? ""),
                        onChange: (me) => Mt((ke) => ({
                          ...ke,
                          [Z.property]: Z.type === "boolean" ? me.target.checked : me.target.value
                        })),
                        "aria-label": `${Z.title ?? Z.property} (new)`
                      }
                    ) }, G)),
                    De && /* @__PURE__ */ z("td", { className: Ne.editCell, children: [
                      /* @__PURE__ */ o(
                        "button",
                        {
                          type: "button",
                          className: Ne.commandButton,
                          onClick: () => er(),
                          children: "Save"
                        }
                      ),
                      /* @__PURE__ */ o(
                        "button",
                        {
                          type: "button",
                          className: Ne.commandButton,
                          onClick: mr,
                          children: "Cancel"
                        }
                      )
                    ] })
                  ] }),
                  yn.top > 0 && /* @__PURE__ */ o("tr", { className: Ne.spacerRow, "aria-hidden": "true", children: /* @__PURE__ */ o(
                    "td",
                    {
                      colSpan: Dn,
                      style: { height: yn.top }
                    }
                  ) }),
                  de.slice(yn.start, yn.end).map((G, Z) => {
                    const me = yn.start + Z, ke = M ? me + 2 : void 0;
                    if (G.type === "group" && G.group) {
                      const Qt = ee.has(G.group.key);
                      return /* @__PURE__ */ o(
                        "tr",
                        {
                          className: Ne.groupRow,
                          "aria-rowindex": ke,
                          children: /* @__PURE__ */ o("td", { colSpan: Dn, className: Ne.groupCell, children: /* @__PURE__ */ z(
                            "button",
                            {
                              type: "button",
                              className: Ne.groupToggle,
                              "aria-expanded": Qt,
                              style: {
                                paddingInlineStart: `${G.group.level * 16}px`
                              },
                              onClick: () => Ro(G.group.key),
                              children: [
                                /* @__PURE__ */ o("span", { "aria-hidden": "true", children: Qt ? "▼" : "▶" }),
                                G.group.title,
                                ": ",
                                G.group.display,
                                " (",
                                G.group.count,
                                ")"
                              ]
                            }
                          ) })
                        },
                        `group-${G.group.key}`
                      );
                    }
                    const Xe = G.row, Ot = n(Xe), Et = (_ ?? []).includes(Ot), Jt = le != null && le === String(Ot);
                    return /* @__PURE__ */ z(tt, { children: [
                      /* @__PURE__ */ z(
                        "tr",
                        {
                          "aria-rowindex": ke,
                          className: [
                            Y || x !== "None" ? Ne.clickable : "",
                            Et ? Ne.selected : "",
                            Jt ? Ne.editRow : ""
                          ].filter(Boolean).join(" "),
                          "aria-selected": x !== "None" ? Et : void 0,
                          onClick: Y || x !== "None" ? (Qt) => {
                            tu(Qt.target) || (Fe(Xe), bt(Xe));
                          } : void 0,
                          children: [
                            Te.map(({ key: Qt, column: At }) => /* @__PURE__ */ o(
                              "td",
                              {
                                className: Bo(At),
                                style: At.frozen ? { left: je[Qt] } : void 0,
                                children: Jt && At.property ? /* @__PURE__ */ o(
                                  "input",
                                  {
                                    className: Ne.editInput,
                                    type: At.type === "number" ? "number" : At.type === "boolean" ? "checkbox" : "text",
                                    checked: At.type === "boolean" ? !!it[At.property] : void 0,
                                    value: At.type === "boolean" ? void 0 : String(it[At.property] ?? ""),
                                    onChange: (so) => Mt((ao) => ({
                                      ...ao,
                                      [At.property]: At.type === "boolean" ? so.target.checked : so.target.value
                                    })),
                                    "aria-label": `${At.title ?? At.property} (edit)`
                                  }
                                ) : ro(At, Xe)
                              },
                              Qt
                            )),
                            _e && /* @__PURE__ */ o("td", { className: Ne.expandCell, children: /* @__PURE__ */ o(
                              "button",
                              {
                                type: "button",
                                className: Ne.expandToggle,
                                "aria-expanded": we(Ot),
                                "aria-label": we(Ot) ? "Collapse row" : "Expand row",
                                onClick: () => $e(Ot),
                                children: we(Ot) ? "▼" : "▶"
                              }
                            ) }),
                            De && /* @__PURE__ */ o("td", { className: Ne.commandCell, children: Jt ? /* @__PURE__ */ z(tt, { children: [
                              /* @__PURE__ */ o(
                                "button",
                                {
                                  type: "button",
                                  className: Ne.commandButton,
                                  onClick: () => er(Xe),
                                  children: "Save"
                                }
                              ),
                              /* @__PURE__ */ o(
                                "button",
                                {
                                  type: "button",
                                  className: Ne.commandButton,
                                  onClick: mr,
                                  children: "Cancel"
                                }
                              )
                            ] }) : /* @__PURE__ */ z(tt, { children: [
                              R !== "None" && /* @__PURE__ */ o(
                                "button",
                                {
                                  type: "button",
                                  className: Ne.commandButton,
                                  onClick: () => jo(Xe),
                                  children: "Edit"
                                }
                              ),
                              F && /* @__PURE__ */ o(
                                "button",
                                {
                                  type: "button",
                                  className: Ne.commandButton,
                                  onClick: () => F(Xe),
                                  children: "Delete"
                                }
                              )
                            ] }) })
                          ]
                        },
                        Ot
                      ),
                      _e && we(Ot) && fe && /* @__PURE__ */ o("tr", { className: Ne.detailRow, children: /* @__PURE__ */ o(
                        "td",
                        {
                          colSpan: Dn,
                          className: Ne.detailCell,
                          children: fe(Xe)
                        }
                      ) })
                    ] });
                  }),
                  yn.bottom > 0 && /* @__PURE__ */ o("tr", { className: Ne.spacerRow, "aria-hidden": "true", children: /* @__PURE__ */ o(
                    "td",
                    {
                      colSpan: Dn,
                      style: { height: yn.bottom }
                    }
                  ) })
                ] }),
                I && I.length > 0 && /* @__PURE__ */ o("tfoot", { children: /* @__PURE__ */ z("tr", { className: Ne.footerRow, children: [
                  Te.map(({ key: G, column: Z }) => {
                    const me = I.filter(
                      (ke) => ke.property === Z.property
                    );
                    return /* @__PURE__ */ o(
                      "td",
                      {
                        className: [
                          Ne.footerCell,
                          Z.align === "right" ? Ne.right : "",
                          Z.align === "center" ? Ne.center : ""
                        ].filter(Boolean).join(" "),
                        children: me.map((ke, Xe) => /* @__PURE__ */ z(
                          "div",
                          {
                            className: Ne.footerValue,
                            children: [
                              ke.title ? `${ke.title}: ` : "",
                              So(
                                od(Mr, ke, ir),
                                ke.format
                              )
                            ]
                          },
                          `${ke.property}-${ke.type}-${Xe}`
                        ))
                      },
                      G
                    );
                  }),
                  De && /* @__PURE__ */ o("td", { className: Ne.footerCell })
                ] }) })
              ]
            }
          ),
          Ze.items.length === 0 && !U && /* @__PURE__ */ o("div", { className: Ne.empty, children: ie }),
          U && /* @__PURE__ */ o("div", { className: Ne.loading, role: "status", children: "Loading…" })
        ]
      }
    ),
    no && /* @__PURE__ */ o(
      rs,
      {
        pageNumber: Ze.pageNumber,
        pageSize: Ze.pageSize,
        count: Ze.total,
        pageSizeOptions: p,
        pageNumbersCount: g,
        showSummary: y,
        showPageSizeSelector: h,
        ariaLabel: `${J}${$n ? "Pagination (bottom)" : "Pagination"}`,
        onPageChange: Ve,
        onPageSizeChange: ut
      }
    )
  ] });
}
const nu = "_wrap_avqds_1", ru = "_grid_avqds_7", ou = "_stacked_avqds_13", su = "_item_avqds_19", au = "_empty_avqds_25", Rr = {
  wrap: nu,
  grid: ru,
  stacked: ou,
  item: su,
  empty: au
};
function hS({
  data: e,
  pageSize: t = 10,
  pageSizeOptions: n,
  wrapItems: r = !1,
  itemTemplate: a,
  emptyMessage: i = "No records found",
  emptyTemplate: d,
  loadingTemplate: s,
  isLoading: l = !1,
  showPageSizeSelector: c = !0,
  className: u,
  ariaLabel: p = "Data list"
}) {
  const [g, m] = V(1), [y, h] = V(t), x = e.length, _ = Math.max(1, Math.ceil(x / y)), f = Math.min(Math.max(1, g), _), b = Ee(() => {
    const v = (f - 1) * y;
    return e.slice(v, v + y);
  }, [e, f, y]), S = r ? Rr.grid : Rr.stacked;
  return /* @__PURE__ */ z(
    "div",
    {
      className: [Rr.wrap, u].filter(Boolean).join(" "),
      "aria-label": p,
      children: [
        l && s != null ? s : x === 0 ? d ?? /* @__PURE__ */ o("div", { className: Rr.empty, children: i }) : /* @__PURE__ */ o("div", { className: S, children: b.map((v, N) => /* @__PURE__ */ o("div", { className: Rr.item, children: a ? a(v, N) : String(v) }, N)) }),
        /* @__PURE__ */ o(
          rs,
          {
            ariaLabel: `${p} Pagination`,
            pageNumber: f,
            pageSize: y,
            count: x,
            pageSizeOptions: n,
            showPageSizeSelector: c,
            onPageChange: m,
            onPageSizeChange: (v) => {
              h(v), m(1);
            }
          }
        )
      ]
    }
  );
}
const lu = "_label_1qfpw_1", iu = {
  label: lu
}, mS = ct(function({ className: t, children: n, ...r }, a) {
  return /* @__PURE__ */ o(
    "label",
    {
      ref: a,
      className: [iu.label, t].filter(Boolean).join(" "),
      ...r,
      children: n
    }
  );
}), cu = "_textbox_162vt_1", du = "_invalid_162vt_37", uu = "_xs_162vt_58", fu = "_sm_162vt_64", pu = "_md_162vt_70", hu = "_lg_162vt_76", mu = "_xl_162vt_82", qo = {
  textbox: cu,
  invalid: du,
  xs: uu,
  sm: fu,
  md: pu,
  lg: hu,
  xl: mu
}, xs = ct(
  function({
    size: t = "md",
    invalid: n = !1,
    className: r,
    visible: a = !0,
    type: i = "text",
    ...d
  }, s) {
    return a === !1 ? null : /* @__PURE__ */ o(
      "input",
      {
        ref: s,
        type: i,
        "data-size": t,
        className: [
          qo.textbox,
          qo[t],
          n ? qo.invalid : null,
          r
        ].filter(Boolean).join(" "),
        "aria-invalid": n || void 0,
        ...d
      }
    );
  }
), co = xs, _u = "_checkbox_1bb6c_1", gu = {
  checkbox: _u
}, yu = ct(
  function({ className: t, indeterminate: n = !1, ...r }, a) {
    const i = oe(null);
    return ve(() => {
      i.current && (i.current.indeterminate = n);
    }, [n]), /* @__PURE__ */ o(
      "input",
      {
        ref: (d) => {
          i.current = d, typeof a == "function" ? a(d) : a && (a.current = d);
        },
        type: "checkbox",
        className: [gu.checkbox, t].filter(Boolean).join(" "),
        ...r
      }
    );
  }
), bu = {
  switch: "_switch_19gf1_1"
}, _S = ct(function({ className: t, ...n }, r) {
  const [a, i] = V(
    !!n.defaultChecked
  ), d = n.checked ?? a;
  return /* @__PURE__ */ o(
    "input",
    {
      ref: r,
      type: "checkbox",
      role: "switch",
      checked: n.checked,
      defaultChecked: n.defaultChecked,
      "aria-checked": d,
      className: [bu.switch, t].filter(Boolean).join(" "),
      ...n,
      onChange: (s) => {
        n.checked === void 0 && i(s.target.checked), n.onChange?.(s);
      }
    }
  );
}), xu = "_trigger_1degz_1", vu = "_tooltip_1degz_7", wu = "_top_1degz_37", ku = "_right_1degz_43", Nu = "_bottom_1degz_49", $u = "_left_1degz_55", Su = "_arrow_1degz_61", Ou = "_floating_1degz_73", qn = {
  trigger: xu,
  tooltip: vu,
  "se-tooltip-in": "_se-tooltip-in_1degz_1",
  top: wu,
  right: ku,
  bottom: Nu,
  left: $u,
  arrow: Su,
  floating: Ou,
  "se-floating-tooltip-in": "_se-floating-tooltip-in_1degz_1"
}, uo = 8;
function Eu(e, t) {
  switch (t) {
    case "bottom":
      return {
        top: e.bottom + uo,
        left: e.left + e.width / 2,
        transform: "translate(-50%, 0)"
      };
    case "left":
      return {
        top: e.top + e.height / 2,
        left: e.left - uo,
        transform: "translate(-100%, -50%)"
      };
    case "right":
      return {
        top: e.top + e.height / 2,
        left: e.right + uo,
        transform: "translate(0, -50%)"
      };
    default:
      return {
        top: e.top - uo,
        left: e.left + e.width / 2,
        transform: "translate(-50%, -100%)"
      };
  }
}
function gS({
  content: e,
  children: t,
  placement: n = "top",
  delayMs: r = 300,
  durationMs: a,
  targetSelector: i,
  className: d
}) {
  const s = ft(), l = oe(null), c = oe(null), u = oe(null), p = oe(!1), g = oe(() => {
  }), [m, y] = V(!1), [h, x] = V(n), [_, f] = V(n);
  n !== _ && (f(n), x(n));
  const [b, S] = V(null), v = () => {
    l.current !== null && (window.clearTimeout(l.current), l.current = null);
  }, N = () => {
    v(), l.current = window.setTimeout(() => {
      l.current = null, y(!0);
    }, r);
  }, w = () => {
    v(), y(!1);
  };
  if (ve(() => () => v(), []), ve(() => {
    if (i || !m || !u.current) return;
    const k = u.current.getBoundingClientRect(), I = k.top, D = window.innerHeight - k.bottom, P = k.left, L = window.innerWidth - k.right;
    let E = n;
    n === "top" && I < 64 && D > I ? E = "bottom" : n === "bottom" && D < 64 && I > D ? E = "top" : n === "left" && P < 64 && L > P ? E = "right" : n === "right" && L < 64 && P > L && (E = "left"), x(E);
  }, [i, m, n]), Jr(() => {
    if (i || !m) return;
    p.current = !1;
    const k = c.current;
    if (!(!k || typeof k.showPopover != "function")) {
      try {
        k.showPopover();
      } catch {
      }
      return () => {
        if (p.current = !0, typeof k.hidePopover == "function" && typeof k.matches == "function" && k.matches(":popover-open"))
          try {
            k.hidePopover();
          } catch {
          }
      };
    }
  }, [i, m]), ve(() => {
    if (!m || a == null) return;
    const k = window.setTimeout(() => y(!1), a);
    return () => window.clearTimeout(k);
  }, [m, a]), ve(() => {
    if (i || !m) return;
    const k = (I) => {
      I.key === "Escape" && w();
    };
    return window.addEventListener("keydown", k), () => window.removeEventListener("keydown", k);
  }, [i, m]), ve(() => {
    if (!i) return;
    let k = null, I = null;
    const D = () => {
      k !== null && (window.clearTimeout(k), k = null);
    }, P = () => {
      D(), I = null, S(null);
    };
    g.current = P;
    const L = (R) => {
      D(), I = R, k = window.setTimeout(() => {
        k = null, S(R);
      }, r);
    }, E = (R) => R instanceof Element ? R.closest(i) : null, C = (R) => {
      const W = E(R.target);
      !W || W === I || L(W);
    }, M = (R) => {
      const W = E(R.target);
      if (!W || W !== I) return;
      const te = R.relatedTarget;
      te instanceof Element && W.contains(te) || P();
    }, T = (R) => {
      R.key === "Escape" && P();
    }, A = () => P();
    return document.addEventListener("mouseover", C), document.addEventListener("mouseout", M), document.addEventListener("focusin", C), document.addEventListener("focusout", M), document.addEventListener("keydown", T), document.addEventListener("scroll", A, !0), window.addEventListener("resize", A), () => {
      D(), document.removeEventListener("mouseover", C), document.removeEventListener("mouseout", M), document.removeEventListener("focusin", C), document.removeEventListener("focusout", M), document.removeEventListener("keydown", T), document.removeEventListener("scroll", A, !0), window.removeEventListener("resize", A), I = null, S(null);
    };
  }, [i, r]), ve(() => {
    if (!i || b === null || a == null) return;
    const k = window.setTimeout(() => g.current(), a);
    return () => window.clearTimeout(k);
  }, [i, b, a]), Jr(() => {
    const k = b;
    if (!k) return;
    const I = k.getAttribute("aria-describedby");
    return k.setAttribute(
      "aria-describedby",
      [I, s].filter(Boolean).join(" ")
    ), () => {
      I == null ? k.removeAttribute("aria-describedby") : k.setAttribute("aria-describedby", I);
    };
  }, [b, s]), Jr(() => {
    const k = c.current, I = b;
    if (!k || !I) return;
    if (p.current = !1, typeof k.showPopover == "function")
      try {
        k.showPopover();
      } catch {
      }
    const D = I.getBoundingClientRect(), P = k.getBoundingClientRect(), L = D.top, E = window.innerHeight - D.bottom, C = D.left, M = window.innerWidth - D.right;
    let T = n;
    return n === "top" && L < P.height + 8 && E > L ? T = "bottom" : n === "bottom" && E < P.height + 8 && L > E ? T = "top" : n === "left" && C < P.width + 8 && M > C ? T = "right" : n === "right" && M < P.width + 8 && C > M && (T = "left"), x(T), Object.assign(k.style, Eu(D, T)), () => {
      if (p.current = !0, typeof k.hidePopover == "function" && typeof k.matches == "function" && k.matches(":popover-open"))
        try {
          k.hidePopover();
        } catch {
        }
    };
  }, [b, n]), i)
    return b ? /* @__PURE__ */ z(
      "span",
      {
        ref: c,
        popover: typeof HTMLElement < "u" && "showPopover" in HTMLElement.prototype ? "auto" : void 0,
        onToggle: (k) => {
          k.newState === "closed" && !p.current && g.current();
        },
        role: "tooltip",
        id: s,
        className: [
          qn.tooltip,
          qn[h],
          qn.floating,
          d
        ].filter(Boolean).join(" "),
        children: [
          e,
          /* @__PURE__ */ o("span", { className: qn.arrow, "aria-hidden": "true" })
        ]
      }
    ) : null;
  const $ = Wt(t) ? _s(t, {
    "aria-describedby": [
      t.props["aria-describedby"],
      m ? s : null
    ].filter((k) => typeof k == "string").join(" ") || void 0
  }) : t;
  return (
    // Presentational hit-area: hover/focus handlers here, semantics and
    // keyboard interaction live on the child trigger.
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    /* @__PURE__ */ z(
      "span",
      {
        ref: u,
        className: [qn.trigger, d].filter(Boolean).join(" "),
        onMouseEnter: N,
        onMouseLeave: w,
        onFocus: N,
        onBlur: w,
        children: [
          $,
          m && /* @__PURE__ */ z(
            "span",
            {
              ref: c,
              popover: typeof HTMLElement < "u" && "showPopover" in HTMLElement.prototype ? "auto" : void 0,
              onToggle: (k) => {
                k.newState === "closed" && !p.current && w();
              },
              role: "tooltip",
              id: s,
              className: [qn.tooltip, qn[h]].filter(Boolean).join(" "),
              children: [
                e,
                /* @__PURE__ */ o("span", { className: qn.arrow, "aria-hidden": "true" })
              ]
            }
          )
        ]
      }
    )
  );
}
const Tu = "_dialog_1t7pw_1", Cu = "_sm_1t7pw_104", Mu = "_resizable_1t7pw_110", Au = "_md_1t7pw_113", Du = "_lg_1t7pw_117", Iu = "_header_1t7pw_121", zu = "_title_1t7pw_132", Lu = "_description_1t7pw_139", Pu = "_close_1t7pw_146", Ru = "_body_1t7pw_176", ju = "_footer_1t7pw_188", bn = {
  dialog: Tu,
  "se-dialog-in": "_se-dialog-in_1t7pw_1",
  "side-right": "_side-right_1t7pw_63",
  "side-left": "_side-left_1t7pw_69",
  "side-top": "_side-top_1t7pw_75",
  "side-bottom": "_side-bottom_1t7pw_81",
  "no-mask": "_no-mask_1t7pw_89",
  sm: Cu,
  resizable: Mu,
  md: Au,
  lg: Du,
  header: Iu,
  title: zu,
  description: Lu,
  close: Pu,
  body: Ru,
  footer: ju
};
function La({
  open: e,
  onClose: t,
  title: n,
  description: r,
  children: a,
  footer: i,
  size: d = "md",
  width: s,
  height: l,
  closeOnOverlayClick: c = !0,
  closeOnEsc: u = !0,
  resizable: p = !1,
  side: g = null,
  showCloseButton: m = !0,
  showMask: y = !0,
  canClose: h,
  className: x
}) {
  const _ = oe(null), f = ft(), b = ft(), S = oe(t);
  ve(() => {
    S.current = t;
  });
  const v = oe(h);
  ve(() => {
    v.current = h;
  });
  const N = oe(u);
  ve(() => {
    N.current = u;
  });
  const w = oe(!1), $ = oe(!1), k = K(() => {
    if (w.current) return;
    const P = v.current?.();
    if (P instanceof Promise) {
      P.then((L) => {
        L && !w.current && (w.current = !0, S.current());
      });
      return;
    }
    P !== !1 && (w.current = !0, S.current());
  }, []), I = K(() => {
    if ($.current) {
      $.current = !1;
      return;
    }
    S.current();
  }, []), D = K(
    (P) => {
      if (P.key !== "Tab" || !_.current) return;
      const L = Array.from(
        _.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(
        (C) => C.offsetWidth > 0 || C.offsetHeight > 0 || C === document.activeElement
      );
      if (L.length === 0) {
        P.preventDefault();
        return;
      }
      const E = L.indexOf(document.activeElement);
      if (P.shiftKey) {
        if (E <= 0) {
          P.preventDefault();
          const C = L[L.length - 1];
          C && C.focus();
        }
      } else if (E === -1 || E === L.length - 1) {
        P.preventDefault();
        const C = L[0];
        C && C.focus();
      }
    },
    []
  );
  return ve(() => {
    const P = _.current;
    if (P)
      if (e && !P.open) {
        const L = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        P.showModal(), (P.querySelector(
          'button[aria-label="Close dialog"]'
        ) ?? P.querySelector("button"))?.focus();
        const C = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const M = (T) => {
          T.preventDefault(), N.current && k();
        };
        return P.addEventListener("cancel", M), () => {
          P.removeEventListener("cancel", M), document.body.style.overflow = C, L?.focus({ preventScroll: !0 });
        };
      } else !e && P.open && ($.current = w.current, w.current = !1, P.close());
  }, [e, k]), // Backdrop dismissal is mouse-only by design; keyboard users close
  // via ESC (cancel path above) or the X button. The dialog's own
  // onKeyDown={keepFocusInside} satisfies the keyboard-listener rules.
  // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- backdrop click closes the dialog; ESC and the close button are the keyboard paths
  /* @__PURE__ */ z(
    "dialog",
    {
      ref: _,
      className: [
        bn.dialog,
        bn[d],
        p ? bn.resizable : null,
        g ? bn[`side-${g}`] : null,
        y === !1 ? bn["no-mask"] : null,
        x
      ].filter(Boolean).join(" "),
      style: {
        width: s ?? void 0,
        // Explicit width escapes the size tier's max-width cap.
        maxWidth: s != null ? "none" : void 0,
        height: l ?? void 0
      },
      onClose: I,
      onClick: (P) => {
        P.target === _.current && c && k();
      },
      "aria-modal": "true",
      "aria-labelledby": n ? f : void 0,
      "aria-describedby": r ? b : void 0,
      onKeyDown: D,
      children: [
        n && /* @__PURE__ */ z("header", { className: bn.header, children: [
          /* @__PURE__ */ z("div", { children: [
            /* @__PURE__ */ o("h2", { id: f, className: bn.title, children: n }),
            r && /* @__PURE__ */ o("p", { id: b, className: bn.description, children: r })
          ] }),
          m !== !1 && /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: bn.close,
              onClick: () => {
                k();
              },
              "aria-label": "Close dialog",
              children: /* @__PURE__ */ o(Ce, { icon: "close", size: "sm" })
            }
          )
        ] }),
        a && /* @__PURE__ */ o("div", { className: bn.body, children: a }),
        i && /* @__PURE__ */ o("footer", { className: bn.footer, children: i })
      ]
    }
  );
}
const Bu = "_typography_1jy8x_1", Fu = "_h1_1jy8x_39", Hu = "_h2_1jy8x_45", Uu = "_h3_1jy8x_51", Wu = "_h4_1jy8x_57", qu = "_h5_1jy8x_63", Ku = "_h6_1jy8x_69", Gu = "_button_1jy8x_99", Vu = "_caption_1jy8x_106", Yu = "_overline_1jy8x_112", Ko = {
  typography: Bu,
  "display-1": "_display-1_1jy8x_8",
  "display-2": "_display-2_1jy8x_13",
  "display-3": "_display-3_1jy8x_18",
  "display-4": "_display-4_1jy8x_23",
  "display-5": "_display-5_1jy8x_28",
  "display-6": "_display-6_1jy8x_33",
  h1: Fu,
  h2: Hu,
  h3: Uu,
  h4: Wu,
  h5: qu,
  h6: Ku,
  "subtitle-1": "_subtitle-1_1jy8x_75",
  "subtitle-2": "_subtitle-2_1jy8x_81",
  "body-1": "_body-1_1jy8x_87",
  "body-2": "_body-2_1jy8x_92",
  button: Gu,
  caption: Vu,
  overline: Yu,
  "align-left": "_align-left_1jy8x_121",
  "align-center": "_align-center_1jy8x_125",
  "align-right": "_align-right_1jy8x_129",
  "align-justify": "_align-justify_1jy8x_133"
}, Xu = {
  displayH1: "h1",
  displayH2: "h2",
  displayH3: "h3",
  displayH4: "h4",
  displayH5: "h5",
  displayH6: "h6",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  // Radzen parity: subtitles render as h6.
  subtitle1: "h6",
  subtitle2: "h6",
  body1: "p",
  body2: "p",
  button: "span",
  caption: "span",
  overline: "span"
}, Zu = {
  displayH1: "display-1",
  displayH2: "display-2",
  displayH3: "display-3",
  displayH4: "display-4",
  displayH5: "display-5",
  displayH6: "display-6",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  subtitle1: "subtitle-1",
  subtitle2: "subtitle-2",
  body1: "body-1",
  body2: "body-2",
  button: "button",
  caption: "caption",
  overline: "overline"
}, Ju = {
  div: "div",
  span: "span",
  p: "p",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  a: "a",
  button: "button",
  pre: "pre",
  strong: "strong"
}, Qu = {
  left: "align-left",
  right: "align-right",
  center: "align-center",
  justify: "align-justify",
  start: "align-left",
  end: "align-right",
  justifyAll: "align-justify"
}, Pa = ct(function({
  textStyle: t = "body1",
  tagName: n = "auto",
  textAlign: r,
  text: a,
  visible: i = !0,
  className: d,
  children: s,
  ...l
}, c) {
  if (i === !1) return null;
  const u = n === "auto" ? Xu[t] : Ju[n];
  return /* @__PURE__ */ o(
    u,
    {
      ref: c,
      className: [
        Ko.typography,
        Ko[Zu[t]],
        r ? Ko[Qu[r]] : null,
        d
      ].filter(Boolean).join(" "),
      ...l,
      children: a ?? s
    }
  );
}), Ra = ur(null);
function yS() {
  const e = An(Ra);
  if (!e)
    throw new Error("useDialog must be used within a <DialogProvider>");
  return e;
}
function bS({ children: e }) {
  const [t, n] = V([]), [, r] = V(0), a = oe(0), i = () => (a.current += 1, a.current), d = oe([]);
  ve(() => {
    d.current = t;
  });
  const s = (g) => {
    const m = d.current[0];
    m && (m.kind === "confirm" ? m.resolve(!!g) : m.kind === "alert" ? m.resolve() : m.resolve(g), n((y) => y.slice(1)));
  }, l = Ee(
    () => ({
      confirm: (g = {}) => new Promise((m) => {
        n((y) => [
          ...y,
          { seq: i(), kind: "confirm", options: g, resolve: m }
        ]);
      }),
      alert: (g = {}) => new Promise((m) => {
        n((y) => [
          ...y,
          { seq: i(), kind: "alert", options: g, resolve: m }
        ]);
      }),
      open: (g = {}) => new Promise((m) => {
        n((y) => [
          ...y,
          { seq: i(), kind: "custom", options: g, resolve: m }
        ]);
      }),
      openSide: ({ position: g, showMask: m = !0, ...y }) => new Promise((h) => {
        n((x) => [
          ...x,
          {
            seq: i(),
            kind: "custom",
            options: { ...y, side: g, showMask: m },
            resolve: h
          }
        ]);
      }),
      close: (g) => s(g),
      closeAll: () => {
        n((g) => (g.forEach((m) => {
          m.kind === "confirm" ? m.resolve(!1) : m.kind === "alert" ? m.resolve() : m.resolve(void 0);
        }), []));
      },
      refresh: () => r((g) => g + 1)
    }),
    // settleHead reads the live queue ref, so the empty dep list is safe.
    []
  ), c = t[0];
  function u(g) {
    c && (c.kind === "confirm" ? c.resolve(!!g) : c.kind === "alert" ? c.resolve() : c.resolve(g), n((m) => m.slice(1)));
  }
  const p = c?.kind === "custom" ? c.options : null;
  return /* @__PURE__ */ z(Ra.Provider, { value: l, children: [
    e,
    /* @__PURE__ */ o(
      La,
      {
        open: t.length > 0,
        onClose: () => u(!1),
        title: c?.kind === "custom" ? p?.title ?? "Dialog" : c?.options.title ?? (c?.kind === "confirm" ? "Confirm" : "Alert"),
        description: p?.description,
        size: c?.kind === "custom" ? p?.size : c?.options.size,
        width: p?.width,
        height: p?.height,
        side: p?.side ?? null,
        showCloseButton: p?.showCloseButton,
        showMask: p?.showMask,
        closeOnOverlayClick: p?.closeOnOverlayClick,
        closeOnEsc: p?.closeOnEsc,
        className: p?.className,
        footer: c?.kind === "confirm" ? /* @__PURE__ */ z(tt, { children: [
          /* @__PURE__ */ o(cn, { variant: "text", onClick: () => u(!1), children: c.options.cancelText ?? "Cancel" }),
          /* @__PURE__ */ o(
            cn,
            {
              severity: c.options.tone ?? "primary",
              onClick: () => u(!0),
              children: c.options.confirmText ?? "Confirm"
            }
          )
        ] }) : c?.kind === "custom" ? p?.footer ?? /* @__PURE__ */ o(cn, { variant: "text", onClick: () => u(void 0), children: "Close" }) : /* @__PURE__ */ o(cn, { onClick: () => u(!0), children: c?.kind === "alert" ? c.options.okText ?? "OK" : "OK" }),
        children: c?.kind === "custom" ? p?.content : c?.options.message != null && /* @__PURE__ */ o(Pa, { textStyle: "body1", children: c.options.message })
      },
      c?.seq ?? 0
    )
  ] });
}
const ef = "_viewport_11t1p_1", tf = "_topLeft_11t1p_13", nf = "_topRight_11t1p_20", rf = "_bottomLeft_11t1p_25", of = "_toast_11t1p_30", sf = "_leaving_11t1p_61", af = "_info_11t1p_77", lf = "_success_11t1p_86", cf = "_warning_11t1p_95", df = "_danger_11t1p_104", uf = "_content_11t1p_113", ff = "_title_11t1p_118", pf = "_description_11t1p_141", hf = "_dismiss_11t1p_148", mf = "_actions_11t1p_169", _f = "_action_11t1p_169", gf = "_cancel_11t1p_177", yf = "_progress_11t1p_215", tn = {
  viewport: ef,
  topLeft: tf,
  topRight: nf,
  bottomLeft: rf,
  toast: of,
  "se-toast-in": "_se-toast-in_11t1p_1",
  leaving: sf,
  "se-toast-out": "_se-toast-out_11t1p_1",
  info: af,
  success: lf,
  warning: cf,
  danger: df,
  content: uf,
  title: ff,
  description: pf,
  dismiss: hf,
  actions: mf,
  action: _f,
  cancel: gf,
  progress: yf,
  "se-toast-progress": "_se-toast-progress_11t1p_1"
}, ja = ur(null);
function xS() {
  const e = An(ja);
  if (!e)
    throw new Error("useToast must be used within a <ToastProvider>");
  return e;
}
const bf = 200, xf = {
  "top-left": "topLeft",
  "top-right": "topRight",
  "bottom-left": "bottomLeft",
  "bottom-right": "bottomRight"
};
function vS({
  children: e,
  durationMs: t = 4e3,
  position: n = "bottom-right",
  pauseOnHover: r = !0,
  className: a
}) {
  const [i, d] = V([]), [s, l] = V(!1), c = oe([]), u = oe(/* @__PURE__ */ new Map()), p = oe(!1), g = oe(0), m = (E) => {
    p.current = E, l(E);
  }, y = K((E) => {
    const C = u.current.get(E);
    C && (window.clearTimeout(C.timeoutId), C.remaining = Math.max(
      0,
      C.remaining - (Date.now() - C.startedAt)
    ));
  }, []), h = K((E) => {
    const C = u.current.get(E);
    C && (window.clearTimeout(C.timeoutId), u.current.delete(E));
  }, []), x = K(
    (E) => {
      h(E), d((C) => {
        const M = C.filter((T) => T.id !== E);
        return c.current = M, M;
      });
    },
    [h]
  ), _ = K(
    (E) => {
      const C = c.current.find((M) => M.id === E);
      !C || C.leaving || (C.onAutoClose?.(), x(E));
    },
    [x]
  ), f = K(
    (E) => {
      const C = u.current.get(E);
      !C || C.remaining <= 0 || (C.startedAt = Date.now(), C.timeoutId = window.setTimeout(() => _(E), C.remaining));
    },
    [_]
  ), b = K(() => {
    p.current || u.current.forEach((E, C) => y(C)), m(!0);
  }, [y]), S = K(() => {
    u.current.forEach((E, C) => f(C)), m(!1);
  }, [f]);
  ve(() => {
    if (!r) return;
    const E = () => {
      document.hidden ? b() : S();
    };
    return document.addEventListener("visibilitychange", E), () => document.removeEventListener("visibilitychange", E);
  }, [r, b, S]);
  const v = K(
    (E) => {
      const C = c.current.find((M) => M.id === E);
      !C || C.leaving || (C.onDismiss?.(), d((M) => {
        const T = M.map(
          (A) => A.id === E ? { ...A, leaving: !0 } : A
        );
        return c.current = T, T;
      }), window.setTimeout(() => x(E), bf));
    },
    [x]
  ), N = K(
    (E) => {
      if (E.durationMs <= 0) return;
      const C = {
        remaining: E.durationMs,
        startedAt: Date.now(),
        timeoutId: 0
      };
      u.current.set(E.id, C), p.current || f(E.id);
    },
    [f]
  ), w = K(
    (E) => {
      const C = c.current.find((T) => T.id === E.id), M = {
        id: E.id ?? ++g.current,
        title: E.title,
        description: E.description,
        severity: E.severity ?? "info",
        durationMs: E.durationMs ?? t,
        action: E.action,
        cancel: E.cancel,
        dismissible: E.dismissible ?? !0,
        closeOnClick: E.closeOnClick ?? !1,
        payload: E.payload,
        click: E.click,
        showProgress: E.showProgress ?? !1,
        position: E.position ?? n,
        onDismiss: E.onDismiss,
        onAutoClose: E.onAutoClose
      };
      d((T) => {
        const A = C ? T.map(
          (R) => R.id === M.id ? { ...M, leaving: !1 } : R
        ) : [...T, M];
        return c.current = A, A;
      }), C && h(M.id), N(M);
    },
    [t, n, N, h]
  ), $ = K(
    (E) => {
      w({
        severity: E.severity ?? "info",
        title: E.summary ?? E.summaryContent,
        description: E.detail ?? E.detailContent,
        durationMs: E.duration,
        click: E.click,
        closeOnClick: E.closeOnClick,
        payload: E.payload
      });
    },
    [w]
  ), k = K(
    (E) => (C, M) => $({ severity: E, summary: C, detail: M }),
    [$]
  ), I = Ee(
    () => ({
      toast: w,
      notify: $,
      notifyInfo: k("info"),
      notifySuccess: k("success"),
      notifyWarning: k("warning"),
      notifyError: k("danger")
    }),
    [w, $, k]
  ), D = Ee(
    () => Array.from(/* @__PURE__ */ new Set([n, ...i.map((E) => E.position)])),
    [n, i]
  ), P = r ? b : void 0, L = r ? S : void 0;
  return /* @__PURE__ */ z(ja.Provider, { value: I, children: [
    e,
    D.map((E) => (
      // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- hover listeners pause auto-dismiss; the live region itself is not interactive
      /* @__PURE__ */ o(
        "div",
        {
          className: [tn.viewport, tn[xf[E]], a].filter(Boolean).join(" "),
          "aria-live": "polite",
          "aria-atomic": "false",
          onMouseEnter: P,
          onMouseLeave: L,
          children: i.filter((C) => C.position === E).map((C) => (
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- click-to-close is a pointer affordance; the dismiss button provides the keyboard path
            /* @__PURE__ */ z(
              "div",
              {
                role: C.severity === "danger" ? "alert" : "status",
                "data-paused": s ? "true" : "false",
                "data-clickable": C.closeOnClick ? "true" : "false",
                className: [
                  tn.toast,
                  tn[C.severity],
                  C.leaving ? tn.leaving : ""
                ].filter(Boolean).join(" "),
                onClick: C.click || C.closeOnClick ? () => {
                  C.click?.(C.payload), C.closeOnClick && v(C.id);
                } : void 0,
                children: [
                  /* @__PURE__ */ z("div", { className: tn.content, children: [
                    /* @__PURE__ */ o("div", { className: tn.title, children: C.title }),
                    C.description && /* @__PURE__ */ o("div", { className: tn.description, children: C.description }),
                    (C.action || C.cancel) && /* @__PURE__ */ z("div", { className: tn.actions, children: [
                      C.action && /* @__PURE__ */ o(
                        "button",
                        {
                          type: "button",
                          className: tn.action,
                          onClick: () => {
                            C.action?.onClick?.(), v(C.id);
                          },
                          children: C.action.label
                        }
                      ),
                      C.cancel && /* @__PURE__ */ o(
                        "button",
                        {
                          type: "button",
                          className: tn.cancel,
                          onClick: () => {
                            C.cancel?.onClick?.(), v(C.id);
                          },
                          children: C.cancel.label
                        }
                      )
                    ] })
                  ] }),
                  C.dismissible && /* @__PURE__ */ o(
                    "button",
                    {
                      type: "button",
                      className: tn.dismiss,
                      onClick: () => v(C.id),
                      "aria-label": "Dismiss notification",
                      children: /* @__PURE__ */ o(Ce, { icon: "close", size: "sm" })
                    }
                  ),
                  C.showProgress && C.durationMs > 0 && /* @__PURE__ */ o(
                    "div",
                    {
                      className: tn.progress,
                      style: { animationDuration: `${C.durationMs}ms` }
                    }
                  )
                ]
              },
              C.id
            )
          ))
        },
        E
      )
    ))
  ] });
}
const vf = "_navigator_1yt5f_3", wf = "_track_1yt5f_9", kf = "_spark_1yt5f_19", Nf = "_window_1yt5f_28", $f = "_handle_1yt5f_37", Kn = {
  navigator: vf,
  track: wf,
  spark: kf,
  window: Nf,
  handle: $f
};
function Bs(e, t, n, r, a) {
  let i = Math.max(n, Math.min(r, e)), d = Math.max(n, Math.min(r, t));
  if (d - i < a) {
    const s = (i + d) / 2;
    i = Math.max(n, s - a / 2), d = Math.min(r, i + a), i = Math.max(n, d - a);
  }
  return i > d && ([i, d] = [d, i]), { start: i, end: d };
}
function wS({
  min: e = 0,
  max: t = 100,
  value: n,
  defaultValue: r,
  onChange: a,
  data: i,
  minSpan: d = 0,
  ariaLabel: s = "Range navigator",
  className: l
}) {
  const c = n !== void 0, [u, p] = V(
    () => r && Bs(
      r.start,
      r.end,
      e,
      t,
      d
    ) || {
      start: e,
      end: t
    }
  ), g = c && n ? n : u, m = oe(null), y = oe(null), h = K(
    ($) => {
      const k = Bs($.start, $.end, e, t, d);
      c || p(k), a?.(k);
    },
    [c, e, t, d, a]
  ), x = K(
    ($) => {
      const k = y.current;
      if (!k) return e;
      const I = k.getBoundingClientRect(), D = I.width > 0 ? ($ - I.left) / I.width : 0;
      return e + Math.max(0, Math.min(1, D)) * (t - e || 1);
    },
    [e, t]
  ), _ = K(
    ($) => (Math.max(e, Math.min(t, $)) - e) / (t - e || 1) * 100,
    [e, t]
  );
  ve(() => {
    const $ = (I) => {
      const D = m.current;
      if (!D) return;
      const P = x(I.clientX);
      if (D.mode === "start") h({ start: P, end: g.end });
      else if (D.mode === "end") h({ start: g.start, end: P });
      else {
        const L = g.end - g.start, E = P - D.grabOffset;
        h({ start: E, end: E + L });
      }
    }, k = () => {
      m.current = null;
    };
    return document.addEventListener("pointermove", $), document.addEventListener("pointerup", k), () => {
      document.removeEventListener("pointermove", $), document.removeEventListener("pointerup", k);
    };
  }, [h, x, g]);
  const f = ($, k) => {
    k.preventDefault(), k.target.focus?.(), m.current = { mode: $, grabOffset: 0 };
  }, b = ($) => {
    const k = x($.clientX);
    if (k >= g.start && k <= g.end)
      m.current = { mode: "pan", grabOffset: k - g.start };
    else {
      const I = Math.abs(k - g.start), D = Math.abs(k - g.end);
      I <= D ? h({ start: k, end: g.end }) : h({ start: g.start, end: k });
    }
  }, S = (t - e || 1) / 100, v = ($) => (k) => {
    const I = k.shiftKey ? S * 10 : S;
    k.key === "ArrowLeft" || k.key === "ArrowDown" ? (k.preventDefault(), h(
      $ === "start" ? { start: g.start - I, end: g.end } : { start: g.start, end: g.end - I }
    )) : k.key === "ArrowRight" || k.key === "ArrowUp" ? (k.preventDefault(), h(
      $ === "start" ? { start: g.start + I, end: g.end } : { start: g.start, end: g.end + I }
    )) : k.key === "Home" ? (k.preventDefault(), h(
      $ === "start" ? { start: e, end: g.end } : { start: g.start, end: t }
    )) : k.key === "End" && (k.preventDefault(), h(
      $ === "start" ? { start: g.end - d, end: g.end } : { start: g.start, end: t }
    ));
  }, N = _(g.start), w = Math.max(0, _(g.end) - N);
  return /* @__PURE__ */ o(
    "div",
    {
      className: [Kn.navigator, l].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      children: /* @__PURE__ */ z("div", { ref: y, className: Kn.track, onPointerDown: b, children: [
        i && i.length > 1 && /* @__PURE__ */ o(
          "svg",
          {
            className: Kn.spark,
            viewBox: "0 0 100 24",
            preserveAspectRatio: "none",
            "aria-hidden": "true",
            children: /* @__PURE__ */ o(
              "polyline",
              {
                points: i.map(($, k) => {
                  const I = k / (i.length - 1) * 100, D = Math.max(...i), P = Math.min(...i), L = D === P ? 12 : 22 - ($ - P) / (D - P) * 20;
                  return `${I},${L}`;
                }).join(" "),
                fill: "none",
                stroke: "currentColor",
                strokeWidth: 1,
                vectorEffect: "non-scaling-stroke"
              }
            )
          }
        ),
        /* @__PURE__ */ o(
          "div",
          {
            className: Kn.window,
            style: { left: `${N}%`, width: `${w}%` }
          }
        ),
        /* @__PURE__ */ o(
          "div",
          {
            role: "slider",
            tabIndex: 0,
            "aria-label": "Window start",
            "aria-valuemin": e,
            "aria-valuemax": t,
            "aria-valuenow": Math.round(g.start * 100) / 100,
            className: [Kn.handle, Kn.handleStart].filter(Boolean).join(" "),
            style: { left: `${N}%` },
            onPointerDown: ($) => f("start", $),
            onKeyDown: v("start")
          }
        ),
        /* @__PURE__ */ o(
          "div",
          {
            role: "slider",
            tabIndex: 0,
            "aria-label": "Window end",
            "aria-valuemin": e,
            "aria-valuemax": t,
            "aria-valuenow": Math.round(g.end * 100) / 100,
            className: [Kn.handle, Kn.handleEnd].filter(Boolean).join(" "),
            style: { left: `${N + w}%` },
            onPointerDown: ($) => f("end", $),
            onKeyDown: v("end")
          }
        )
      ] })
    }
  );
}
const Sf = "_gauge_pyq6q_3", Of = "_value_pyq6q_11", Ef = "_tick_pyq6q_16", Fn = {
  gauge: Sf,
  value: Of,
  tick: Ef
}, fo = 150, Fs = 240;
function Hs(e, t, n, r) {
  const a = (r - 90) * Math.PI / 180;
  return [e + n * Math.cos(a), t + n * Math.sin(a)];
}
function Us(e, t, n, r, a) {
  const [i, d] = Hs(e, t, n, r), [s, l] = Hs(e, t, n, a), c = a - r > 180 ? 1 : 0;
  return `M ${i} ${d} A ${n} ${n} 0 ${c} 1 ${s} ${l}`;
}
function Tf(e, t, n) {
  if (!t || t.length === 0) return n;
  let r = n;
  for (const a of t)
    e >= a.offset && (r = a.color);
  return r;
}
function kS({
  value: e,
  min: t = 0,
  max: n = 100,
  arcWidth: r = 16,
  color: a,
  colorStops: i,
  size: d = 200,
  showValue: s = !0,
  formatValue: l = (p) => String(Math.round(p * 100) / 100),
  ariaLabel: c = "Gauge",
  className: u
}) {
  const p = n - t || 1, g = Math.max(0, Math.min(1, (e - t) / p)), m = "var(--dx-border-color)", y = a ?? "var(--dx-primary-color)", h = 100, x = 96, _ = 80, f = fo + Fs * g;
  return /* @__PURE__ */ z(
    "div",
    {
      role: "meter",
      "aria-label": c,
      "aria-valuenow": e,
      "aria-valuemin": t,
      "aria-valuemax": n,
      className: [Fn.gauge, u].filter(Boolean).join(" "),
      style: { width: d },
      children: [
        /* @__PURE__ */ z("svg", { viewBox: "0 0 200 130", width: "100%", "aria-hidden": "true", children: [
          /* @__PURE__ */ o(
            "path",
            {
              d: Us(h, x, _, fo, fo + Fs),
              fill: "none",
              stroke: m,
              strokeWidth: r,
              strokeLinecap: "round"
            }
          ),
          g > 0 && /* @__PURE__ */ o(
            "path",
            {
              d: Us(h, x, _, fo, f),
              fill: "none",
              stroke: Tf(g, i, y),
              strokeWidth: r,
              strokeLinecap: "round"
            }
          )
        ] }),
        s && /* @__PURE__ */ o("div", { className: Fn.value, children: l(e) })
      ]
    }
  );
}
function Ba(e, t, n, r) {
  if (n <= 0) return [];
  if (r && r > 0) {
    const a = Math.floor((t - e) / r + 1e-9);
    return Array.from(
      { length: a + 1 },
      (i, d) => Number((e + d * r).toFixed(6))
    );
  }
  return n === 1 ? [e] : Array.from(
    { length: n },
    (a, i) => e + (t - e) * i / (n - 1)
  );
}
const Oo = (e) => new Intl.NumberFormat(void 0, { maximumFractionDigits: 2 }).format(e);
function Er(e, t, n, r) {
  const a = (r - 90) * Math.PI / 180;
  return [e + n * Math.cos(a), t + n * Math.sin(a)];
}
function Ws(e, t, n, r, a) {
  const [i, d] = Er(e, t, n, r), [s, l] = Er(e, t, n, a), c = a - r > 180 ? 1 : 0;
  return `M ${i} ${d} A ${n} ${n} 0 ${c} 1 ${s} ${l}`;
}
function NS({
  value: e,
  min: t = 0,
  max: n = 100,
  startAngle: r = 0,
  endAngle: a = 360,
  ticks: i = {},
  ranges: d = [],
  pointers: s = [],
  color: l,
  size: c = 200,
  showValue: u = !0,
  formatValue: p = (y) => String(Math.round(y * 100) / 100),
  ariaLabel: g = "Gauge",
  className: m
}) {
  const y = n - t || 1, h = (P) => Math.max(0, Math.min(1, (P - t) / y)), _ = a - r >= 360 ? r + 359.999 : a, f = (P) => r + (_ - r) * h(P), b = l ?? "var(--dx-primary-color)", S = "var(--dx-border-color)", { count: v = 8, step: N, showLabels: w = !0 } = i, $ = 100, k = 100, I = 78, D = (P, L, E) => {
    const [C, M] = Er($, k, I - 14, f(P));
    return /* @__PURE__ */ o("g", { children: /* @__PURE__ */ o(
      "line",
      {
        x1: $,
        y1: k,
        x2: C,
        y2: M,
        stroke: L,
        strokeWidth: 4,
        strokeLinecap: "round"
      }
    ) }, E);
  };
  return /* @__PURE__ */ z(
    "div",
    {
      role: "meter",
      "aria-label": g,
      "aria-valuenow": e,
      "aria-valuemin": t,
      "aria-valuemax": n,
      className: [Fn.gauge, m].filter(Boolean).join(" "),
      style: { width: c },
      children: [
        /* @__PURE__ */ z("svg", { viewBox: "0 0 200 200", width: "100%", "aria-hidden": "true", children: [
          /* @__PURE__ */ o(
            "path",
            {
              d: Ws($, k, I, r, _),
              fill: "none",
              stroke: S,
              strokeWidth: 12,
              strokeLinecap: "round"
            }
          ),
          d.map((P, L) => /* @__PURE__ */ o(
            "path",
            {
              d: Ws(
                $,
                k,
                I,
                f(Math.max(t, P.from)),
                f(Math.min(n, P.to))
              ),
              fill: "none",
              stroke: P.color,
              strokeWidth: 12
            },
            `range-${L}`
          )),
          Ba(t, n, v, N).map((P, L) => {
            const [E, C] = Er($, k, I - 10, f(P)), [M, T] = Er($, k, I - 16, f(P)), [A, R] = Er($, k, I - 26, f(P));
            return /* @__PURE__ */ z("g", { children: [
              /* @__PURE__ */ o(
                "line",
                {
                  x1: E,
                  y1: C,
                  x2: M,
                  y2: T,
                  stroke: S,
                  strokeWidth: 1.5
                }
              ),
              w && /* @__PURE__ */ o(
                "text",
                {
                  x: A,
                  y: R + 4,
                  textAnchor: "middle",
                  className: Fn.tick,
                  children: Oo(P)
                }
              )
            ] }, L);
          }),
          D(e, b, "value"),
          s.map(
            (P, L) => D(P.value, P.color ?? b, `extra-${L}`)
          ),
          /* @__PURE__ */ o("circle", { cx: $, cy: k, r: 7, fill: b })
        ] }),
        u && /* @__PURE__ */ o("div", { className: Fn.value, children: p(e) })
      ]
    }
  );
}
function $S({
  value: e,
  min: t = 0,
  max: n = 100,
  orientation: r = "horizontal",
  ticks: a = {},
  ranges: i = [],
  color: d,
  length: s,
  thickness: l = 20,
  showValue: c = !0,
  formatValue: u = (m) => String(Math.round(m * 100) / 100),
  ariaLabel: p = "Gauge",
  className: g
}) {
  const m = n - t || 1, y = r === "vertical", h = s ?? (y ? 220 : 280), { count: x = 5, step: _, showLabels: f = !0 } = a, b = d ?? "var(--dx-primary-color)", S = "var(--dx-border-color)", v = 8, N = (D) => {
    const L = (Math.max(t, Math.min(n, D)) - t) / m;
    return y ? h - v - L * (h - v * 2) : v + L * (h - v * 2);
  }, w = () => Ba(t, n, x, _).map((D, P) => {
    const L = N(D);
    return /* @__PURE__ */ z("g", { children: [
      y ? /* @__PURE__ */ o(
        "line",
        {
          x1: -6,
          y1: L,
          x2: 0,
          y2: L,
          stroke: S,
          strokeWidth: 1.5
        }
      ) : /* @__PURE__ */ o(
        "line",
        {
          x1: L,
          y1: -6,
          x2: L,
          y2: 0,
          stroke: S,
          strokeWidth: 1.5
        }
      ),
      f && (y ? /* @__PURE__ */ o("text", { x: -10, y: L + 4, textAnchor: "end", className: Fn.tick, children: Oo(D) }) : /* @__PURE__ */ o("text", { x: L, y: -10, textAnchor: "middle", className: Fn.tick, children: Oo(D) }))
    ] }, P);
  }), $ = () => i.map((D, P) => {
    const L = N(D.from), E = N(D.to), C = Math.min(L, E), M = Math.abs(E - L);
    return y ? /* @__PURE__ */ o(
      "rect",
      {
        x: -l / 2,
        y: C,
        width: l,
        height: M,
        fill: D.color,
        opacity: 0.35
      },
      P
    ) : /* @__PURE__ */ o(
      "rect",
      {
        x: C,
        y: -l / 2,
        width: M,
        height: l,
        fill: D.color,
        opacity: 0.35
      },
      P
    );
  }), k = N(e), I = /* @__PURE__ */ z("g", { children: [
    $(),
    y ? /* @__PURE__ */ o(
      "rect",
      {
        x: -l / 2,
        y: v,
        width: l,
        height: h - v * 2,
        rx: l / 2,
        fill: "none",
        stroke: S,
        strokeWidth: 2
      }
    ) : /* @__PURE__ */ o(
      "rect",
      {
        x: v,
        y: -l / 2,
        width: h - v * 2,
        height: l,
        rx: l / 2,
        fill: "none",
        stroke: S,
        strokeWidth: 2
      }
    ),
    y ? /* @__PURE__ */ o(
      "rect",
      {
        x: -l / 2,
        y: k,
        width: l,
        height: h - v - k,
        rx: l / 2,
        fill: b
      }
    ) : /* @__PURE__ */ o(
      "rect",
      {
        x: v,
        y: -l / 2,
        width: Math.max(0, k - v),
        height: l,
        rx: l / 2,
        fill: b
      }
    ),
    y ? /* @__PURE__ */ o(
      "path",
      {
        d: `M ${-l / 2 - 10} ${k} L ${-l / 2 - 2} ${k - 5} L ${-l / 2 - 2} ${k + 5} Z`,
        fill: b
      }
    ) : /* @__PURE__ */ o(
      "path",
      {
        d: `M ${k} ${-l / 2 - 10} L ${k - 5} ${-l / 2 - 2} L ${k + 5} ${-l / 2 - 2} Z`,
        fill: b
      }
    ),
    w()
  ] });
  return /* @__PURE__ */ z(
    "div",
    {
      role: "meter",
      "aria-label": p,
      "aria-valuenow": e,
      "aria-valuemin": t,
      "aria-valuemax": n,
      className: [Fn.gauge, g].filter(Boolean).join(" "),
      children: [
        y ? /* @__PURE__ */ o(
          "svg",
          {
            width: l + 64,
            height: h + 8,
            viewBox: `${-l / 2 - 56} -16 ${l + 64} ${h + 24}`,
            "aria-hidden": "true",
            children: I
          }
        ) : /* @__PURE__ */ o(
          "svg",
          {
            width: h,
            height: l + 48,
            viewBox: `0 -24 ${h} ${l + 56}`,
            "aria-hidden": "true",
            children: I
          }
        ),
        c && /* @__PURE__ */ o("div", { className: Fn.value, children: u(e) })
      ]
    }
  );
}
const Cf = "_chat_fk1x7_3", Mf = "_messages_fk1x7_9", Af = "_message_fk1x7_9", Df = "_user_fk1x7_29", If = "_assistant_fk1x7_35", zf = "_system_fk1x7_40", Lf = "_typing_fk1x7_46", Pf = "_inputRow_fk1x7_51", yr = {
  chat: Cf,
  messages: Mf,
  message: Af,
  user: Df,
  assistant: If,
  system: zf,
  typing: Lf,
  inputRow: Pf
};
function SS({
  messages: e = [],
  onSend: t,
  placeholder: n = "Type a message…",
  sendText: r = "Send",
  inputLabel: a = "Message",
  ariaLabel: i = "Chat",
  messageTemplate: d,
  inputTemplate: s,
  loading: l = !1,
  disabled: c = !1,
  className: u
}) {
  const [p, g] = V(""), m = l || c, y = p.trim().length > 0 && !m, h = (_) => {
    _.preventDefault();
    const f = p.trim();
    !f || m || (g(""), t?.(f));
  }, x = /* @__PURE__ */ z("form", { className: yr.inputRow, onSubmit: (_) => {
    h(_);
  }, children: [
    /* @__PURE__ */ o(
      xs,
      {
        value: p,
        placeholder: n,
        "aria-label": a,
        disabled: m,
        onChange: (_) => g(_.target.value)
      }
    ),
    /* @__PURE__ */ o(cn, { type: "submit", disabled: !y, loading: l, children: r })
  ] });
  return /* @__PURE__ */ z(
    "div",
    {
      className: [yr.chat, u].filter(Boolean).join(" "),
      role: "log",
      "aria-label": i,
      "aria-live": "polite",
      children: [
        /* @__PURE__ */ z("div", { className: yr.messages, children: [
          e.map(
            (_, f) => d ? /* @__PURE__ */ o("div", { children: d(_, f) }, f) : /* @__PURE__ */ o(
              "div",
              {
                className: [yr.message, yr[_.role]].filter(Boolean).join(" "),
                children: _.content
              },
              f
            )
          ),
          l && /* @__PURE__ */ o("div", { className: yr.typing, children: "…" })
        ] }),
        s ? s(x) : x
      ]
    }
  );
}
const Rf = "_wrapper_1wk1k_1", jf = "_input_1wk1k_8", Bf = "_invalid_1wk1k_38", Ff = "_toggle_1wk1k_59", Hf = "_xs_1wk1k_94", Uf = "_sm_1wk1k_100", Wf = "_md_1wk1k_106", qf = "_lg_1wk1k_112", Kf = "_xl_1wk1k_118", jr = {
  wrapper: Rf,
  input: jf,
  invalid: Bf,
  toggle: Ff,
  xs: Hf,
  sm: Uf,
  md: Wf,
  lg: qf,
  xl: Kf
}, Gf = ct(
  function({
    size: t = "md",
    invalid: n = !1,
    className: r,
    disabled: a,
    showLabel: i = "Show password",
    hideLabel: d = "Hide password",
    ...s
  }, l) {
    const [c, u] = V(!1);
    return (
      // Size hook for containers (FormField reads it to size the box).
      /* @__PURE__ */ z("div", { className: jr.wrapper, "data-size": t, children: [
        /* @__PURE__ */ o(
          "input",
          {
            ref: l,
            type: c ? "text" : "password",
            disabled: a,
            className: [
              jr.input,
              jr[t],
              n ? jr.invalid : null,
              r
            ].filter(Boolean).join(" "),
            "aria-invalid": n || void 0,
            ...s
          }
        ),
        /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: jr.toggle,
            "aria-pressed": c,
            "aria-label": c ? d : i,
            disabled: a,
            onClick: () => u((p) => !p),
            children: /* @__PURE__ */ o(Ce, { icon: c ? "visibility_off" : "visibility", size: 16 })
          }
        )
      ] })
    );
  }
), Vf = "_login_30qie_3", Yf = "_title_30qie_9", Xf = "_remember_30qie_14", Zf = "_link_30qie_21", Br = {
  login: Vf,
  title: Yf,
  remember: Xf,
  link: Zf
}, vs = "dx-login-username";
function Jf(e) {
  const t = e === void 0 ? vs : e;
  if (t !== null)
    try {
      return typeof localStorage > "u" ? void 0 : localStorage.getItem(t) ?? void 0;
    } catch {
      return;
    }
}
function Qf(e, t) {
  const n = e === void 0 ? vs : e;
  if (n !== null)
    try {
      if (typeof localStorage > "u") return;
      localStorage.setItem(n, t);
    } catch {
    }
}
function ep(e) {
  const t = e === void 0 ? vs : e;
  if (t !== null)
    try {
      if (typeof localStorage > "u") return;
      localStorage.removeItem(t);
    } catch {
    }
}
function OS({
  action: e,
  method: t = "post",
  onLogin: n,
  onRegister: r,
  onForgotPassword: a,
  registerContent: i,
  forgotPasswordContent: d,
  rememberMe: s = !0,
  loading: l = !1,
  title: c,
  usernameLabel: u = "Username",
  passwordLabel: p = "Password",
  submitText: g = "Sign in",
  storageKey: m,
  className: y
}) {
  const [h, x] = V(() => Jf(m) ?? ""), [_, f] = V(""), [b, S] = V(!1), [v, N] = V(!1), [w, $] = V({}), k = l || v, I = e != null && n == null, D = async (P) => {
    I || P.preventDefault();
    const L = {};
    if (h.trim() || (L.username = "Username is required."), _ || (L.password = "Password is required."), $(L), !(L.username || L.password || !n)) {
      N(!0);
      try {
        await n({
          username: h.trim(),
          password: _,
          rememberMe: b
        }), b ? Qf(m, h.trim()) : ep(m);
      } finally {
        N(!1);
      }
    }
  };
  return /* @__PURE__ */ z(
    "form",
    {
      className: [Br.login, y].filter(Boolean).join(" "),
      action: I ? e : void 0,
      method: I ? t : void 0,
      noValidate: !0,
      onSubmit: (P) => {
        D(P);
      },
      children: [
        c != null && /* @__PURE__ */ o("div", { className: Br.title, children: c }),
        /* @__PURE__ */ o(dr, { label: u, required: !0, error: w.username, children: ({ inputId: P }) => /* @__PURE__ */ o(
          xs,
          {
            id: P,
            value: h,
            autoComplete: "username",
            disabled: k,
            "aria-invalid": w.username ? !0 : void 0,
            onChange: (L) => {
              x(L.target.value), $((E) => ({ ...E, username: void 0 }));
            }
          }
        ) }),
        /* @__PURE__ */ o(dr, { label: p, required: !0, error: w.password, children: ({ inputId: P }) => /* @__PURE__ */ o(
          Gf,
          {
            id: P,
            value: _,
            autoComplete: "current-password",
            disabled: k,
            "aria-invalid": w.password ? !0 : void 0,
            onChange: (L) => {
              f(L.target.value), $((E) => ({ ...E, password: void 0 }));
            }
          }
        ) }),
        s && /* @__PURE__ */ z("label", { className: Br.remember, children: [
          /* @__PURE__ */ o(
            yu,
            {
              checked: b,
              disabled: k,
              onChange: (P) => S(P.target.checked)
            }
          ),
          " ",
          "Remember me"
        ] }),
        /* @__PURE__ */ o(cn, { type: "submit", loading: k, disabled: k, children: g }),
        (d ?? a) && /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Br.link,
            onClick: () => a?.(),
            children: d ?? "Forgot password?"
          }
        ),
        (i ?? r) && /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Br.link,
            onClick: () => r?.(),
            children: i ?? "Create account"
          }
        )
      ]
    }
  );
}
function qs(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function tp(e) {
  if (Array.isArray(e)) return e;
}
function np(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var r, a, i, d, s = [], l = !0, c = !1;
    try {
      if (i = (n = n.call(e)).next, t !== 0) for (; !(l = (r = i.call(n)).done) && (s.push(r.value), s.length !== t); l = !0) ;
    } catch (u) {
      c = !0, a = u;
    } finally {
      try {
        if (!l && n.return != null && (d = n.return(), Object(d) !== d)) return;
      } finally {
        if (c) throw a;
      }
    }
    return s;
  }
}
function rp() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function op(e, t) {
  return tp(e) || np(e, t) || sp(e, t) || rp();
}
function sp(e, t) {
  if (e) {
    if (typeof e == "string") return qs(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? qs(e, t) : void 0;
  }
}
const Fa = Object.entries, Ks = Object.setPrototypeOf, ap = Object.isFrozen, lp = Object.getPrototypeOf, ip = Object.getOwnPropertyDescriptor;
let Nt = Object.freeze, Ct = Object.seal, Sr = Object.create, Ha = typeof Reflect < "u" && Reflect, os = Ha.apply, ss = Ha.construct;
Nt || (Nt = function(t) {
  return t;
});
Ct || (Ct = function(t) {
  return t;
});
os || (os = function(t, n) {
  for (var r = arguments.length, a = new Array(r > 2 ? r - 2 : 0), i = 2; i < r; i++) a[i - 2] = arguments[i];
  return t.apply(n, a);
});
ss || (ss = function(t) {
  for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), a = 1; a < n; a++) r[a - 1] = arguments[a];
  return new t(...r);
});
const cr = vt(Array.prototype.forEach), cp = vt(Array.prototype.lastIndexOf), Gs = vt(Array.prototype.pop), Fr = vt(Array.prototype.push), dp = vt(Array.prototype.splice), Tr = Array.isArray, Xr = vt(String.prototype.toLowerCase), Go = vt(String.prototype.toString), Vs = vt(String.prototype.match), Hr = vt(String.prototype.replace), Ys = vt(String.prototype.indexOf), up = vt(String.prototype.trim), fp = vt(Number.prototype.toString), pp = vt(Boolean.prototype.toString), Xs = typeof BigInt > "u" ? null : vt(BigInt.prototype.toString), Zs = typeof Symbol > "u" ? null : vt(Symbol.prototype.toString), Yt = vt(Object.prototype.hasOwnProperty), Ur = vt(Object.prototype.toString), Pt = vt(RegExp.prototype.test), Gn = hp(TypeError);
function vt(e) {
  return function(t) {
    t instanceof RegExp && (t.lastIndex = 0);
    for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), a = 1; a < n; a++) r[a - 1] = arguments[a];
    return os(e, t, r);
  };
}
function hp(e) {
  return function() {
    for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++) n[r] = arguments[r];
    return ss(e, n);
  };
}
function Ge(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Xr;
  if (Ks && Ks(e, null), !Tr(t)) return e;
  let r = t.length;
  for (; r--; ) {
    let a = t[r];
    if (typeof a == "string") {
      const i = n(a);
      i !== a && (ap(t) || (t[r] = i), a = i);
    }
    e[a] = !0;
  }
  return e;
}
function mp(e) {
  for (let t = 0; t < e.length; t++) Yt(e, t) || (e[t] = null);
  return e;
}
function sn(e) {
  const t = Sr(null);
  for (const r of Fa(e)) {
    var n = op(r, 2);
    const a = n[0], i = n[1];
    Yt(e, a) && (Tr(i) ? t[a] = mp(i) : i && typeof i == "object" && i.constructor === Object ? t[a] = sn(i) : t[a] = i);
  }
  return t;
}
function _p(e) {
  switch (typeof e) {
    case "string":
      return e;
    case "number":
      return fp(e);
    case "boolean":
      return pp(e);
    case "bigint":
      return Xs ? Xs(e) : "0";
    case "symbol":
      return Zs ? Zs(e) : "Symbol()";
    case "undefined":
      return Ur(e);
    case "function":
    case "object": {
      if (e === null) return Ur(e);
      const t = e, n = mn(t, "toString");
      if (typeof n == "function") {
        const r = n(t);
        return typeof r == "string" ? r : Ur(r);
      }
      return Ur(e);
    }
    default:
      return Ur(e);
  }
}
function mn(e, t) {
  for (; e !== null; ) {
    const r = ip(e, t);
    if (r) {
      if (r.get) return vt(r.get);
      if (typeof r.value == "function") return vt(r.value);
    }
    e = lp(e);
  }
  function n() {
    return null;
  }
  return n;
}
function gp(e) {
  try {
    return Pt(e, ""), !0;
  } catch {
    return !1;
  }
}
const Js = Nt([
  "a",
  "abbr",
  "acronym",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "bdi",
  "bdo",
  "big",
  "blink",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "center",
  "cite",
  "code",
  "col",
  "colgroup",
  "content",
  "data",
  "datalist",
  "dd",
  "decorator",
  "del",
  "details",
  "dfn",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "element",
  "em",
  "fieldset",
  "figcaption",
  "figure",
  "font",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meter",
  "nav",
  "nobr",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "search",
  "section",
  "select",
  "shadow",
  "slot",
  "small",
  "source",
  "spacer",
  "span",
  "strike",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "template",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "track",
  "tt",
  "u",
  "ul",
  "var",
  "video",
  "wbr"
]), Vo = Nt([
  "svg",
  "a",
  "altglyph",
  "altglyphdef",
  "altglyphitem",
  "animatecolor",
  "animatemotion",
  "animatetransform",
  "circle",
  "clippath",
  "defs",
  "desc",
  "ellipse",
  "enterkeyhint",
  "exportparts",
  "filter",
  "font",
  "g",
  "glyph",
  "glyphref",
  "hkern",
  "image",
  "inputmode",
  "line",
  "lineargradient",
  "marker",
  "mask",
  "metadata",
  "mpath",
  "part",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialgradient",
  "rect",
  "stop",
  "style",
  "switch",
  "symbol",
  "text",
  "textpath",
  "title",
  "tref",
  "tspan",
  "view",
  "vkern"
]), Yo = Nt([
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
  "feDropShadow",
  "feFlood",
  "feFuncA",
  "feFuncB",
  "feFuncG",
  "feFuncR",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "fePointLight",
  "feSpecularLighting",
  "feSpotLight",
  "feTile",
  "feTurbulence"
]), yp = Nt([
  "animate",
  "color-profile",
  "cursor",
  "discard",
  "font-face",
  "font-face-format",
  "font-face-name",
  "font-face-src",
  "font-face-uri",
  "foreignobject",
  "hatch",
  "hatchpath",
  "mesh",
  "meshgradient",
  "meshpatch",
  "meshrow",
  "missing-glyph",
  "script",
  "set",
  "solidcolor",
  "unknown",
  "use"
]), Xo = Nt([
  "math",
  "menclose",
  "merror",
  "mfenced",
  "mfrac",
  "mglyph",
  "mi",
  "mlabeledtr",
  "mmultiscripts",
  "mn",
  "mo",
  "mover",
  "mpadded",
  "mphantom",
  "mroot",
  "mrow",
  "ms",
  "mspace",
  "msqrt",
  "mstyle",
  "msub",
  "msup",
  "msubsup",
  "mtable",
  "mtd",
  "mtext",
  "mtr",
  "munder",
  "munderover",
  "mprescripts"
]), bp = Nt([
  "maction",
  "maligngroup",
  "malignmark",
  "mlongdiv",
  "mscarries",
  "mscarry",
  "msgroup",
  "mstack",
  "msline",
  "msrow",
  "semantics",
  "annotation",
  "annotation-xml",
  "mprescripts",
  "none"
]), Qs = Nt(["#text"]), ea = Nt([
  "accept",
  "action",
  "align",
  "alt",
  "autocapitalize",
  "autocomplete",
  "autopictureinpicture",
  "autoplay",
  "background",
  "bgcolor",
  "border",
  "capture",
  "cellpadding",
  "cellspacing",
  "checked",
  "cite",
  "class",
  "clear",
  "color",
  "cols",
  "colspan",
  "command",
  "commandfor",
  "controls",
  "controlslist",
  "coords",
  "crossorigin",
  "datetime",
  "decoding",
  "default",
  "dir",
  "disabled",
  "disablepictureinpicture",
  "disableremoteplayback",
  "download",
  "draggable",
  "enctype",
  "enterkeyhint",
  "exportparts",
  "face",
  "for",
  "headers",
  "height",
  "hidden",
  "high",
  "href",
  "hreflang",
  "id",
  "inert",
  "inputmode",
  "integrity",
  "ismap",
  "kind",
  "label",
  "lang",
  "list",
  "loading",
  "loop",
  "low",
  "max",
  "maxlength",
  "media",
  "method",
  "min",
  "minlength",
  "multiple",
  "muted",
  "name",
  "nonce",
  "noshade",
  "novalidate",
  "nowrap",
  "open",
  "optimum",
  "part",
  "pattern",
  "placeholder",
  "playsinline",
  "popover",
  "popovertarget",
  "popovertargetaction",
  "poster",
  "preload",
  "pubdate",
  "radiogroup",
  "readonly",
  "rel",
  "required",
  "rev",
  "reversed",
  "role",
  "rows",
  "rowspan",
  "spellcheck",
  "scope",
  "selected",
  "shape",
  "size",
  "sizes",
  "slot",
  "span",
  "srclang",
  "start",
  "src",
  "srcset",
  "step",
  "style",
  "summary",
  "tabindex",
  "title",
  "translate",
  "type",
  "usemap",
  "valign",
  "value",
  "width",
  "wrap",
  "xmlns"
]), Zo = Nt([
  "accent-height",
  "accumulate",
  "additive",
  "alignment-baseline",
  "amplitude",
  "ascent",
  "attributename",
  "attributetype",
  "azimuth",
  "basefrequency",
  "baseline-shift",
  "begin",
  "bias",
  "by",
  "class",
  "clip",
  "clippathunits",
  "clip-path",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  "color-profile",
  "color-rendering",
  "cx",
  "cy",
  "d",
  "dx",
  "dy",
  "diffuseconstant",
  "direction",
  "display",
  "divisor",
  "dominant-baseline",
  "dur",
  "edgemode",
  "elevation",
  "end",
  "exponent",
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "filterunits",
  "flood-color",
  "flood-opacity",
  "font-family",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyph-name",
  "glyphref",
  "gradientunits",
  "gradienttransform",
  "height",
  "href",
  "id",
  "image-rendering",
  "in",
  "in2",
  "intercept",
  "k",
  "k1",
  "k2",
  "k3",
  "k4",
  "kerning",
  "keypoints",
  "keysplines",
  "keytimes",
  "lang",
  "lengthadjust",
  "letter-spacing",
  "kernelmatrix",
  "kernelunitlength",
  "lighting-color",
  "local",
  "marker-end",
  "marker-mid",
  "marker-start",
  "markerheight",
  "markerunits",
  "markerwidth",
  "maskcontentunits",
  "maskunits",
  "max",
  "mask",
  "mask-type",
  "media",
  "method",
  "mode",
  "min",
  "name",
  "numoctaves",
  "offset",
  "operator",
  "opacity",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "paint-order",
  "path",
  "pathlength",
  "patterncontentunits",
  "patterntransform",
  "patternunits",
  "pointer-events",
  "points",
  "preservealpha",
  "preserveaspectratio",
  "primitiveunits",
  "r",
  "rx",
  "ry",
  "radius",
  "refx",
  "refy",
  "repeatcount",
  "repeatdur",
  "restart",
  "result",
  "rotate",
  "scale",
  "seed",
  "shape-rendering",
  "slope",
  "specularconstant",
  "specularexponent",
  "spreadmethod",
  "startoffset",
  "stddeviation",
  "stitchtiles",
  "stop-color",
  "stop-opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke",
  "stroke-width",
  "style",
  "surfacescale",
  "systemlanguage",
  "tabindex",
  "tablevalues",
  "targetx",
  "targety",
  "transform",
  "transform-origin",
  "text-anchor",
  "text-decoration",
  "text-orientation",
  "text-rendering",
  "textlength",
  "type",
  "u1",
  "u2",
  "unicode",
  "values",
  "vector-effect",
  "viewbox",
  "visibility",
  "version",
  "vert-adv-y",
  "vert-origin-x",
  "vert-origin-y",
  "width",
  "word-spacing",
  "wrap",
  "writing-mode",
  "xchannelselector",
  "ychannelselector",
  "x",
  "x1",
  "x2",
  "xmlns",
  "y",
  "y1",
  "y2",
  "z",
  "zoomandpan"
]), ta = Nt([
  "accent",
  "accentunder",
  "align",
  "bevelled",
  "close",
  "columnalign",
  "columnlines",
  "columnspacing",
  "columnspan",
  "denomalign",
  "depth",
  "dir",
  "display",
  "displaystyle",
  "encoding",
  "fence",
  "frame",
  "height",
  "href",
  "id",
  "largeop",
  "length",
  "linethickness",
  "lquote",
  "lspace",
  "mathbackground",
  "mathcolor",
  "mathsize",
  "mathvariant",
  "maxsize",
  "minsize",
  "movablelimits",
  "notation",
  "numalign",
  "open",
  "rowalign",
  "rowlines",
  "rowspacing",
  "rowspan",
  "rspace",
  "rquote",
  "scriptlevel",
  "scriptminsize",
  "scriptsizemultiplier",
  "selection",
  "separator",
  "separators",
  "stretchy",
  "subscriptshift",
  "supscriptshift",
  "symmetric",
  "voffset",
  "width",
  "xmlns"
]), po = Nt([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), xp = Ct(/{{[\w\W]*|^[\w\W]*}}/g), vp = Ct(/<%[\w\W]*|^[\w\W]*%>/g), wp = Ct(/\${[\w\W]*/g), kp = Ct(/^data-[\-\w.\u00B7-\uFFFF]+$/), Np = Ct(/^aria-[\-\w]+$/), na = Ct(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), $p = Ct(/^(?:\w+script|data):/i), Sp = Ct(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), Op = Ct(/^html$/i), Ep = Ct(/^[a-z][.\w]*(-[.\w]+)+$/i), ra = Ct(/<[/\w!]/g), oa = Ct(/<[/\w]/g), Tp = Ct(/<\/no(script|embed|frames)/i), Cp = Ct(/\/>/i), nn = {
  element: 1,
  attribute: 2,
  text: 3,
  cdataSection: 4,
  entityReference: 5,
  entityNode: 6,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentType: 10,
  documentFragment: 11,
  notation: 12
}, Ua = [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
], Mp = Nt(Ge({}, Ua)), Ap = (function() {
  const e = {};
  return cr(Ua, (t) => {
    e[t] = Ct(new RegExp("</" + t + "(?=[\\t\\n\\f\\r />])", "i"));
  }), Nt(e);
})(), Dp = function() {
  return typeof window > "u" ? null : window;
}, Ip = function(t, n) {
  if (typeof t != "object" || typeof t.createPolicy != "function") return null;
  let r = null;
  const a = "data-tt-policy-suffix";
  n && n.hasAttribute(a) && (r = n.getAttribute(a));
  const i = "dompurify" + (r ? "#" + r : "");
  try {
    return t.createPolicy(i, {
      createHTML(d) {
        return d;
      },
      createScriptURL(d) {
        return d;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + i + " could not be created."), null;
  }
}, sa = function() {
  return {
    afterSanitizeAttributes: [],
    afterSanitizeElements: [],
    afterSanitizeShadowDOM: [],
    beforeSanitizeAttributes: [],
    beforeSanitizeElements: [],
    beforeSanitizeShadowDOM: [],
    uponSanitizeAttribute: [],
    uponSanitizeElement: [],
    uponSanitizeShadowNode: []
  };
}, Vn = function(t, n, r, a) {
  return Yt(t, n) && Tr(t[n]) ? Ge(a.base ? sn(a.base) : {}, t[n], a.transform) : r;
}, Jo = function(t, n, r) {
  const a = Yt(t, n) ? t[n] : void 0;
  return a && typeof a == "object" ? sn(a) : r();
};
function Wa() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Dp();
  const t = (ue) => Wa(ue);
  if (t.version = "3.4.16", t.removed = [], !e || !e.document || e.document.nodeType !== nn.document || !e.Element)
    return t.isSupported = !1, t;
  let n = e.document;
  const r = n, a = r.currentScript;
  e.DocumentFragment;
  const i = e.HTMLTemplateElement, d = e.Node, s = e.Element, l = e.NodeFilter;
  e.NamedNodeMap === void 0 && (e.NamedNodeMap || e.MozNamedAttrMap), e.HTMLFormElement;
  const c = e.DOMParser, u = e.trustedTypes, p = s.prototype, g = mn(p, "cloneNode"), m = mn(p, "remove"), y = mn(p, "removeAttributeNode"), h = mn(p, "nextSibling"), x = mn(p, "childNodes"), _ = mn(p, "parentNode"), f = mn(p, "shadowRoot"), b = mn(p, "attributes"), S = d && d.prototype ? mn(d.prototype, "nodeType") : null, v = d && d.prototype ? mn(d.prototype, "nodeName") : null, N = d && d.prototype ? mn(d.prototype, "ownerDocument") : null, w = function(O) {
    return S ? S(O) : O.nodeType;
  }, $ = function(O) {
    return v ? v(O) : O.nodeName;
  };
  if (typeof i == "function") {
    const ue = n.createElement("template");
    ue.content && ue.content.ownerDocument && (n = ue.content.ownerDocument);
  }
  let k, I = "", D, P = !1, L = 0;
  const E = function() {
    if (L > 0) throw Gn('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, C = function(O) {
    E(), L++;
    try {
      return k.createHTML(O);
    } finally {
      L--;
    }
  }, M = function(O) {
    E(), L++;
    try {
      return k.createScriptURL(O);
    } finally {
      L--;
    }
  }, T = function() {
    return P || (D = Ip(u, a), P = !0), D;
  }, A = n, R = A.implementation, W = A.createNodeIterator, te = A.createDocumentFragment, ne = A.getElementsByTagName, F = r.importNode;
  let U = sa();
  t.isSupported = typeof Fa == "function" && typeof _ == "function" && R && R.createHTMLDocument !== void 0;
  const ie = xp, X = vp, j = wp, Y = kp, fe = Np, re = $p, ge = Sp, J = Ep;
  let be = na, ce = null;
  const Ie = Ge({}, [
    ...Js,
    ...Vo,
    ...Yo,
    ...Xo,
    ...Qs
  ]);
  let Se = null;
  const Pe = Ge({}, [
    ...ea,
    ...Zo,
    ...ta,
    ...po
  ]);
  let Ve = Object.seal(Sr(null, {
    tagNameCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    attributeNameCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    allowCustomizedBuiltInElements: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: !1
    }
  })), Re = null, at = null;
  const Ue = Object.seal(Sr(null, {
    tagCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    attributeCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    }
  }));
  let $t = !0, se = !0, Me = !1, Qe = !0, We = !1, lt = !0, nt = !1, rt = !1, wt = null, dt = null, kt = !1, et = !1, Dt = !1, le = !1, ze = !0, it = !1;
  const Mt = "user-content-";
  let St = !0, B = !1, Q = {}, xe = null;
  const Oe = Ge({}, [
    "annotation-xml",
    "audio",
    "colgroup",
    "desc",
    "foreignobject",
    "head",
    "iframe",
    "math",
    "mi",
    "mn",
    "mo",
    "ms",
    "mtext",
    "noembed",
    "noframes",
    "noscript",
    "plaintext",
    "script",
    "selectedcontent",
    "style",
    "svg",
    "template",
    "thead",
    "title",
    "video",
    "xmp"
  ]);
  let ye = null;
  const q = Ge({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let pe = null;
  const je = Ge({}, [
    "alt",
    "class",
    "for",
    "id",
    "label",
    "name",
    "pattern",
    "placeholder",
    "role",
    "summary",
    "title",
    "value",
    "style",
    "xmlns"
  ]), De = "http://www.w3.org/1998/Math/MathML", Ze = "http://www.w3.org/2000/svg", ht = "http://www.w3.org/1999/xhtml";
  let dn = ht, kn = !1, ee = null;
  const de = Ge({}, [
    De,
    Ze,
    ht
  ], Go), _e = Nt([
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]);
  let we = Ge({}, _e);
  const $e = Nt(["annotation-xml"]);
  let Te = Ge({}, $e);
  const Ye = Ge({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let Be = null;
  const ut = ["application/xhtml+xml", "text/html"], bt = "text/html";
  let Fe = null, ot = null;
  const pt = n.createElement("form"), qt = function(O) {
    return O instanceof RegExp || O instanceof Function;
  }, Bt = function() {
    let O = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (ot && ot === O) return;
    (!O || typeof O != "object") && (O = {}), O = sn(O), Be = ut.indexOf(O.PARSER_MEDIA_TYPE) === -1 ? bt : O.PARSER_MEDIA_TYPE, Fe = Be === "application/xhtml+xml" ? Go : Xr, ce = Vn(O, "ALLOWED_TAGS", Ie, { transform: Fe }), Se = Vn(O, "ALLOWED_ATTR", Pe, { transform: Fe }), ee = Vn(O, "ALLOWED_NAMESPACES", de, { transform: Go }), pe = Vn(O, "ADD_URI_SAFE_ATTR", je, {
      transform: Fe,
      base: je
    }), ye = Vn(O, "ADD_DATA_URI_TAGS", q, {
      transform: Fe,
      base: q
    }), xe = Vn(O, "FORBID_CONTENTS", Oe, { transform: Fe }), Re = Vn(O, "FORBID_TAGS", sn({}), { transform: Fe }), at = Vn(O, "FORBID_ATTR", sn({}), { transform: Fe }), Q = Yt(O, "USE_PROFILES") ? O.USE_PROFILES && typeof O.USE_PROFILES == "object" ? sn(O.USE_PROFILES) : O.USE_PROFILES : !1, $t = O.ALLOW_ARIA_ATTR !== !1, se = O.ALLOW_DATA_ATTR !== !1, Me = O.ALLOW_UNKNOWN_PROTOCOLS || !1, Qe = O.ALLOW_SELF_CLOSE_IN_ATTR !== !1, We = O.SAFE_FOR_TEMPLATES || !1, lt = O.SAFE_FOR_XML !== !1, nt = O.WHOLE_DOCUMENT || !1, et = O.RETURN_DOM || !1, Dt = O.RETURN_DOM_FRAGMENT || !1, le = O.RETURN_TRUSTED_TYPE || !1, kt = O.FORCE_BODY || !1, ze = O.SANITIZE_DOM !== !1, it = O.SANITIZE_NAMED_PROPS || !1, St = O.KEEP_CONTENT !== !1, B = O.IN_PLACE || !1, be = gp(O.ALLOWED_URI_REGEXP) ? O.ALLOWED_URI_REGEXP : na, dn = typeof O.NAMESPACE == "string" ? O.NAMESPACE : ht, we = Jo(O, "MATHML_TEXT_INTEGRATION_POINTS", () => Ge({}, _e)), Te = Jo(O, "HTML_INTEGRATION_POINTS", () => Ge({}, $e));
    const H = Jo(O, "CUSTOM_ELEMENT_HANDLING", () => Sr(null));
    if (Ve = Sr(null), Yt(H, "tagNameCheck") && qt(H.tagNameCheck) && (Ve.tagNameCheck = H.tagNameCheck), Yt(H, "attributeNameCheck") && qt(H.attributeNameCheck) && (Ve.attributeNameCheck = H.attributeNameCheck), Yt(H, "allowCustomizedBuiltInElements") && typeof H.allowCustomizedBuiltInElements == "boolean" && (Ve.allowCustomizedBuiltInElements = H.allowCustomizedBuiltInElements), Ct(Ve), We && (se = !1), Dt && (et = !0), Q && (ce = Ge({}, Qs), Se = Sr(null), Q.html === !0 && (Ge(ce, Js), Ge(Se, ea)), Q.svg === !0 && (Ge(ce, Vo), Ge(Se, Zo), Ge(Se, po)), Q.svgFilters === !0 && (Ge(ce, Yo), Ge(Se, Zo), Ge(Se, po)), Q.mathMl === !0 && (Ge(ce, Xo), Ge(Se, ta), Ge(Se, po))), Ue.tagCheck = null, Ue.attributeCheck = null, Yt(O, "ADD_TAGS") && (typeof O.ADD_TAGS == "function" ? Ue.tagCheck = O.ADD_TAGS : Tr(O.ADD_TAGS) && (ce === Ie && (ce = sn(ce)), Ge(ce, O.ADD_TAGS, Fe))), Yt(O, "ADD_ATTR") && (typeof O.ADD_ATTR == "function" ? Ue.attributeCheck = O.ADD_ATTR : Tr(O.ADD_ATTR) && (Se === Pe && (Se = sn(Se)), Ge(Se, O.ADD_ATTR, Fe))), Yt(O, "ADD_FORBID_CONTENTS") && Tr(O.ADD_FORBID_CONTENTS) && (xe === Oe && (xe = sn(xe)), Ge(xe, O.ADD_FORBID_CONTENTS, Fe)), St && (ce["#text"] = !0), nt && Ge(ce, [
      "html",
      "head",
      "body"
    ]), ce.table && (Ge(ce, ["tbody"]), delete Re.tbody), O.TRUSTED_TYPES_POLICY) {
      if (typeof O.TRUSTED_TYPES_POLICY.createHTML != "function") throw Gn('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof O.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Gn('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const ae = k;
      k = O.TRUSTED_TYPES_POLICY;
      try {
        I = C("");
      } catch (he) {
        throw k = ae, he;
      }
    } else O.TRUSTED_TYPES_POLICY === null ? (k = void 0, I = "") : (k === void 0 && (k = T()), k && typeof I == "string" && (I = C("")));
    Nt && Nt(O), ot = O;
  }, _n = Ge({}, [
    ...Vo,
    ...Yo,
    ...yp
  ]), pr = Ge({}, [...Xo, ...bp]), hr = function(O, H, ae) {
    return H.namespaceURI === ht ? O === "svg" : H.namespaceURI === De ? O === "svg" && (ae === "annotation-xml" || we[ae]) : !!_n[O];
  }, Wn = function(O, H, ae) {
    return H.namespaceURI === ht ? O === "math" : H.namespaceURI === Ze ? O === "math" && Te[ae] : !!pr[O];
  }, Ro = function(O, H, ae) {
    return H.namespaceURI === Ze && !Te[ae] || H.namespaceURI === De && !we[ae] ? !1 : !pr[O] && (Ye[O] || !_n[O]);
  }, jo = function(O) {
    let H = _(O);
    (!H || !H.tagName) && (H = {
      namespaceURI: dn,
      tagName: "template"
    });
    const ae = Xr(O.tagName), he = Xr(H.tagName);
    return ee[O.namespaceURI] ? O.namespaceURI === Ze ? hr(ae, H, he) : O.namespaceURI === De ? Wn(ae, H, he) : O.namespaceURI === ht ? Ro(ae, H, he) : !!(Be === "application/xhtml+xml" && ee[O.namespaceURI]) : !1;
  }, Nn = function(O) {
    Fr(t.removed, { element: O });
    try {
      _(O).removeChild(O);
    } catch {
      if (m(O), !_(O)) throw Gn("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, mr = function(O, H, ae) {
    try {
      y(O, H);
    } catch {
      try {
        O.removeAttribute(ae);
      } catch {
      }
    }
  }, er = function(O) {
    _r(O);
    const H = x(O);
    if (H) {
      const he = [];
      cr(H, (Ae) => {
        Fr(he, Ae);
      }), cr(he, (Ae) => {
        try {
          m(Ae);
        } catch {
        }
      });
    }
    const ae = b(O);
    if (ae) for (let he = ae.length - 1; he >= 0; --he) {
      const Ae = ae[he], He = Ae && Ae.name;
      typeof He == "string" && mr(O, Ae, He);
    }
  }, $n = function(O, H, ae) {
    if (!ae) try {
      ae = H.getAttributeNode(O);
    } catch {
      ae = null;
    }
    Fr(t.removed, {
      attribute: ae || null,
      from: H
    });
    try {
      ae ? y(H, ae) : H.removeAttribute(O);
    } catch {
      try {
        H.removeAttribute(O);
      } catch {
      }
    }
    if (O === "is")
      if (et || Dt) try {
        Nn(H);
      } catch {
      }
      else try {
        H.setAttribute(O, "");
      } catch {
      }
  }, no = function(O) {
    const H = b(O);
    if (H)
      for (let ae = H.length - 1; ae >= 0; --ae) {
        const he = H[ae], Ae = he && he.name;
        typeof Ae != "string" || Se[Fe(Ae)] || mr(O, he, Ae);
      }
  }, _r = function(O) {
    const H = [O];
    for (; H.length > 0; ) {
      const ae = H.pop();
      w(ae) === nn.element && no(ae);
      const he = x(ae);
      if (he) for (let Ae = he.length - 1; Ae >= 0; --Ae) H.push(he[Ae]);
    }
  }, ro = function(O, H) {
    return lt ? O === "patchsrc" ? !0 : O === "for" && H !== "label" && H !== "output" : !1;
  }, Bo = function(O) {
    if (!lt) return;
    const H = [O];
    for (; H.length > 0; ) {
      const ae = H.pop(), he = w(ae);
      if (he === nn.processingInstruction || he === nn.comment && Pt(oa, ae.data)) {
        try {
          m(ae);
        } catch {
        }
        continue;
      }
      if (he === nn.element) {
        const He = ae, qe = Fe($(ae));
        try {
          He.hasAttribute && He.hasAttribute("patchsrc") && He.removeAttribute("patchsrc"), He.hasAttribute && He.hasAttribute("for") && ro("for", qe) && He.removeAttribute("for");
        } catch {
        }
      }
      const Ae = x(ae);
      if (Ae) for (let He = Ae.length - 1; He >= 0; --He) H.push(Ae[He]);
    }
  }, Mr = function(O) {
    let H = null, ae = null;
    if (kt) O = "<remove></remove>" + O;
    else {
      const He = Vs(O, /^[\r\n\t ]+/);
      ae = He && He[0];
    }
    Be === "application/xhtml+xml" && dn === ht && (O = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + O + "</body></html>");
    const he = k ? C(O) : O;
    if (dn === ht) try {
      H = new c().parseFromString(he, Be);
    } catch {
    }
    if (!H || !H.documentElement) {
      H = R.createDocument(dn, "template", null);
      try {
        H.documentElement.innerHTML = kn ? I : he;
      } catch {
      }
    }
    const Ae = H.body || H.documentElement;
    return O && ae && Ae.insertBefore(n.createTextNode(ae), Ae.childNodes[0] || null), dn === ht ? ne.call(H, nt ? "html" : "body")[0] : nt ? H.documentElement : Ae;
  }, oo = function(O) {
    const H = N ? N(O) : O.ownerDocument;
    return W.call(H || O, O, l.SHOW_ELEMENT | l.SHOW_COMMENT | l.SHOW_TEXT | l.SHOW_PROCESSING_INSTRUCTION | l.SHOW_CDATA_SECTION, null);
  }, gn = function(O) {
    return O = Hr(O, ie, " "), O = Hr(O, X, " "), O = Hr(O, j, " "), O;
  }, yn = function(O) {
    var H;
    O.normalize();
    const ae = N ? N(O) : O.ownerDocument, he = W.call(ae || O, O, l.SHOW_TEXT | l.SHOW_COMMENT | l.SHOW_CDATA_SECTION | l.SHOW_PROCESSING_INSTRUCTION, null);
    let Ae = he.nextNode();
    for (; Ae; )
      Ae.data = gn(Ae.data), Ae = he.nextNode();
    const He = (H = O.querySelectorAll) === null || H === void 0 ? void 0 : H.call(O, "template");
    He && cr(He, (qe) => {
      G(qe.content) && yn(qe.content);
    });
  }, Dn = function(O) {
    const H = v ? v(O) : null;
    return typeof H != "string" || Fe(H) !== "form" ? !1 : typeof O.nodeName != "string" || typeof O.textContent != "string" || typeof O.removeChild != "function" || O.attributes !== b(O) || typeof O.removeAttribute != "function" || typeof O.removeAttributeNode != "function" || typeof O.getAttributeNode != "function" || typeof O.setAttribute != "function" || typeof O.namespaceURI != "string" || typeof O.insertBefore != "function" || typeof O.hasChildNodes != "function" || O.nodeType !== S(O) || O.childNodes !== x(O);
  }, G = function(O) {
    if (!S || typeof O != "object" || O === null) return !1;
    try {
      return S(O) === nn.documentFragment;
    } catch {
      return !1;
    }
  }, Z = function(O) {
    if (!S || typeof O != "object" || O === null) return !1;
    try {
      return typeof S(O) == "number";
    } catch {
      return !1;
    }
  };
  function me(ue, O, H) {
    ue.length !== 0 && cr(ue, (ae) => {
      ae.call(t, O, H, ot);
    });
  }
  const ke = function(O, H) {
    return !!(lt && O.hasChildNodes() && !Z(O.firstElementChild) && Pt(ra, O.textContent) && Pt(ra, O.innerHTML) || lt && O.namespaceURI === ht && Mp[H] && (Z(O.firstElementChild) || typeof O.textContent == "string" && Pt(Ap[H], O.textContent)) || O.nodeType === nn.processingInstruction || lt && O.nodeType === nn.comment && Pt(oa, O.data));
  }, Xe = function(O, H) {
    if (O instanceof RegExp) return Pt(O, H);
    if (O instanceof Function) {
      for (var ae = arguments.length, he = new Array(ae > 2 ? ae - 2 : 0), Ae = 2; Ae < ae; Ae++) he[Ae - 2] = arguments[Ae];
      return !!O(H, ...he);
    }
    return !1;
  }, Ot = function(O, H, ae) {
    if (!Re[H] && ao(H) && Xe(Ve.tagNameCheck, H)) return !1;
    if (St && !xe[H]) {
      const he = _(O), Ae = x(O);
      if (Ae && he) {
        const He = Ae.length;
        for (let qe = He - 1; qe >= 0; --qe) {
          const mt = O === ae ? g(Ae[qe], !0) : Ae[qe];
          he.insertBefore(mt, h(O));
        }
      }
    }
    return Nn(O), !0;
  }, Et = function(O, H, ae, he) {
    return O.length === 0 ? H : H === ae || H === he ? sn(H) : H;
  }, Jt = function(O, H) {
    return O === H || _(O) !== null ? !1 : (B && _r(O), !0);
  }, Qt = function(O, H) {
    if (me(U.beforeSanitizeElements, O, null), Jt(O, H)) return !0;
    if (Dn(O))
      return Nn(O), !0;
    const ae = Fe($(O));
    if (ce = Et(U.uponSanitizeElement, ce, Ie, wt), me(U.uponSanitizeElement, O, {
      tagName: ae,
      allowedTags: ce
    }), Jt(O, H)) return !0;
    if (ke(O, ae))
      return Nn(O), !0;
    if (Re[ae] || !(Ue.tagCheck instanceof Function && Ue.tagCheck(ae)) && !ce[ae]) {
      const he = Ot(O, ae, H);
      return he === !1 && (me(U.afterSanitizeElements, O, null), Jt(O, H)) ? !0 : he;
    }
    if (w(O) === nn.element && !jo(O) || (ae === "noscript" || ae === "noembed" || ae === "noframes") && Pt(Tp, O.innerHTML))
      return Nn(O), !0;
    if (We && O.nodeType === nn.text) {
      const he = gn(O.textContent);
      O.textContent !== he && (Fr(t.removed, { element: O.cloneNode() }), O.textContent = he);
    }
    return me(U.afterSanitizeElements, O, null), Jt(O, H);
  }, At = function(O, H, ae) {
    if (at[H] || ro(H, O) || ze && (H === "id" || H === "name") && (ae in n || ae in pt)) return !1;
    const he = Se[H] || Ue.attributeCheck instanceof Function && Ue.attributeCheck(H, O);
    return se && Pt(Y, H) || $t && Pt(fe, H) ? !0 : he ? pe[H] || Pt(be, Hr(ae, ge, "")) || (H === "src" || H === "xlink:href" || H === "href") && O !== "script" && Ys(ae, "data:") === 0 && ye[O] || Me && !Pt(re, Hr(ae, ge, "")) ? !0 : !ae : ao(O) && Xe(Ve.tagNameCheck, O) && Xe(Ve.attributeNameCheck, H, O) || H === "is" && Ve.allowCustomizedBuiltInElements && Xe(Ve.tagNameCheck, ae);
  }, so = Ge({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), ao = function(O) {
    return !so[Xr(O)] && Pt(J, O);
  }, il = function(O, H, ae, he) {
    if (k && typeof u == "object" && typeof u.getAttributeType == "function" && !ae) switch (u.getAttributeType(O, H)) {
      case "TrustedHTML":
        return C(he);
      case "TrustedScriptURL":
        return M(he);
    }
    return he;
  }, cl = function(O, H, ae, he) {
    try {
      return ae ? O.setAttributeNS(ae, H, he) : O.setAttribute(H, he), Dn(O) ? (Nn(O), !1) : !0;
    } catch {
      return $n(H, O), !1;
    }
  }, Ss = function(O, H) {
    if (me(U.beforeSanitizeAttributes, O, null), Jt(O, H)) return;
    const ae = O.attributes;
    if (!ae || Dn(O)) return;
    Se = Et(U.uponSanitizeAttribute, Se, Pe, dt);
    const he = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: Se,
      forceKeepAttr: void 0
    };
    let Ae = ae.length;
    const He = Fe(O.nodeName);
    for (; Ae--; ) {
      const qe = ae[Ae], mt = qe.name, un = qe.namespaceURI, en = qe.value, gr = Fe(mt), Ho = en;
      let Ft = mt === "value" ? Ho : up(Ho), Os = !1;
      if (he.attrName = gr, he.attrValue = Ft, he.keepAttr = !0, he.forceKeepAttr = void 0, me(U.uponSanitizeAttribute, O, he), Ft = he.attrValue, it && (gr === "id" || gr === "name") && Ys(Ft, Mt) !== 0 && ($n(mt, O, qe), Ft = Mt + Ft, Os = !0), lt && Pt(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, Ft)) {
        $n(mt, O, qe);
        continue;
      }
      if (gr === "attributename" && Vs(Ft, "href")) {
        $n(mt, O, qe);
        continue;
      }
      if (!he.forceKeepAttr) {
        if (!he.keepAttr) {
          $n(mt, O, qe);
          continue;
        }
        if (!Qe && Pt(Cp, Ft)) {
          $n(mt, O, qe);
          continue;
        }
        if (We && (Ft = gn(Ft)), !At(He, gr, Ft)) {
          $n(mt, O, qe);
          continue;
        }
        Ft = il(He, gr, un, Ft), Ft !== Ho && cl(O, mt, un, Ft) && Os && Gs(t.removed);
      }
    }
    me(U.afterSanitizeAttributes, O, null), Jt(O, H);
  }, lo = function(O) {
    let H = null;
    const ae = oo(O);
    for (me(U.beforeSanitizeShadowDOM, O, null); H = ae.nextNode(); )
      if (me(U.uponSanitizeShadowNode, H, null), Qt(H, O), Ss(H, O), G(H.content) && lo(H.content), w(H) === nn.element) {
        const he = f(H);
        G(he) && (Fo(he), lo(he));
      }
    me(U.afterSanitizeShadowDOM, O, null);
  }, Fo = function(O) {
    const H = [{
      node: O,
      shadow: null
    }];
    for (; H.length > 0; ) {
      const ae = H.pop();
      if (ae.shadow) {
        lo(ae.shadow);
        continue;
      }
      const he = ae.node, Ae = w(he) === nn.element, He = x(he);
      if (He) for (let qe = He.length - 1; qe >= 0; --qe) H.push({
        node: He[qe],
        shadow: null
      });
      if (Ae) {
        const qe = v ? v(he) : null;
        if (typeof qe == "string" && Fe(qe) === "template") {
          const mt = he.content;
          G(mt) && H.push({
            node: mt,
            shadow: null
          });
        }
      }
      if (Ae) {
        const qe = f(he);
        G(qe) && H.push({
          node: null,
          shadow: qe
        }, {
          node: qe,
          shadow: null
        });
      }
    }
  };
  return t.sanitize = function(ue) {
    let O = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, H = null, ae = null, he = null, Ae = null;
    if (kn = !ue, kn && (ue = "<!-->"), typeof ue != "string" && !Z(ue) && (ue = _p(ue), typeof ue != "string"))
      throw Gn("dirty is not a string, aborting");
    if (!t.isSupported) return ue;
    rt ? (ce = wt, Se = dt) : Bt(O), (U.uponSanitizeElement.length > 0 || U.uponSanitizeAttribute.length > 0) && (ce = sn(ce)), U.uponSanitizeAttribute.length > 0 && (Se = sn(Se)), t.removed = [];
    const He = B && typeof ue != "string" && Z(ue);
    if (He) {
      Bo(ue);
      const un = $(ue);
      if (typeof un == "string") {
        const en = Fe(un);
        if (!ce[en] || Re[en])
          throw er(ue), Gn("root node is forbidden and cannot be sanitized in-place");
      }
      if (Dn(ue))
        throw er(ue), Gn("root node is clobbered and cannot be sanitized in-place");
      try {
        Fo(ue);
      } catch (en) {
        throw er(ue), en;
      }
    } else if (Z(ue))
      H = Mr("<!---->"), ae = H.ownerDocument.importNode(ue, !0), ae.nodeType === nn.element && ae.nodeName === "BODY" || ae.nodeName === "HTML" ? H = ae : H.appendChild(ae), Fo(H);
    else {
      if (!et && !We && !nt && ue.indexOf("<") === -1) return k && le ? C(ue) : ue;
      if (H = Mr(ue), !H) return et ? null : le ? I : "";
    }
    H && kt && Nn(H.firstChild);
    const qe = He ? ue : H;
    try {
      const un = oo(qe);
      for (; he = un.nextNode(); )
        Qt(he, qe), Ss(he, qe), G(he.content) && lo(he.content);
    } catch (un) {
      throw He && (er(ue), cr(t.removed, (en) => {
        en.element && _r(en.element);
      })), un;
    }
    if (He) {
      let un = !1;
      if (cr(t.removed, (en) => {
        en.element && (en.element === ue && (un = !0), _r(en.element));
      }), un) throw Gn("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return We && yn(ue), ue;
    }
    if (et) {
      if (We && yn(H), Dt)
        for (Ae = te.call(H.ownerDocument); H.firstChild; ) Ae.appendChild(H.firstChild);
      else Ae = H;
      return (Se.shadowroot || Se.shadowrootmode) && (Ae = F.call(r, Ae, !0)), Ae;
    }
    let mt = nt ? H.outerHTML : H.innerHTML;
    return nt && ce["!doctype"] && H.ownerDocument && H.ownerDocument.doctype && H.ownerDocument.doctype.name && Pt(Op, H.ownerDocument.doctype.name) && (mt = "<!DOCTYPE " + H.ownerDocument.doctype.name + `>
` + mt), We && (mt = gn(mt)), k && le ? C(mt) : mt;
  }, t.setConfig = function() {
    let ue = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    Bt(ue), rt = !0, wt = ce, dt = Se;
  }, t.clearConfig = function() {
    ot = null, rt = !1, wt = null, dt = null, k = D, I = "";
  }, t.isValidAttribute = function(ue, O, H) {
    ot || Bt({});
    const ae = Fe(ue), he = Fe(O);
    return At(ae, he, H);
  }, t.addHook = function(ue, O) {
    typeof O == "function" && Yt(U, ue) && Fr(U[ue], O);
  }, t.removeHook = function(ue, O) {
    if (Yt(U, ue)) {
      if (O !== void 0) {
        const H = cp(U[ue], O);
        return H === -1 ? void 0 : dp(U[ue], H, 1)[0];
      }
      return Gs(U[ue]);
    }
  }, t.removeHooks = function(ue) {
    Yt(U, ue) && (U[ue] = []);
  }, t.removeAllHooks = function() {
    U = sa();
  }, t;
}
var qa = Wa();
function Qr(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function zp(e) {
  const t = e.trim();
  return /^(https?:|mailto:|\/|#)/i.test(t) || /^[a-zA-Z0-9._~:/?#[\]@!$&'()*+,;=%-]+$/.test(t) && !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(t) ? t : null;
}
const ho = "\0";
function mo(e, t) {
  const n = [];
  let r = e.replace(/`([^`\n]+)`/g, (a, i) => (n.push(`<code>${Qr(i)}</code>`), `${ho}${n.length - 1}${ho}`));
  return t || (r = Qr(r)), r = r.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/__(.+?)__/g, "<strong>$1</strong>").replace(new RegExp("(?<!\\w)\\*([^*\\n]+)\\*(?!\\w)", "g"), "<em>$1</em>").replace(new RegExp("(?<!\\w)_([^_\\n]+)_(?!\\w)", "g"), "<em>$1</em>").replace(/~~(.+?)~~/g, "<del>$1</del>").replace(
    /\[([^\]\n]+)\]\(([^()\n]*(?:\([^()\n]*\)[^()\n]*)*)\)/g,
    (a, i, d) => {
      const s = zp(d);
      return s == null ? i : `<a href="${Qr(s)}">${i}</a>`;
    }
  ), r = r.replace(
    new RegExp(`${ho}(\\d+)${ho}`, "g"),
    (a, i) => n[Number(i)] ?? ""
  ), r;
}
function Lp(e, t = {}) {
  const n = t.allowHtml === !0, r = e.replace(/\r\n?/g, `
`).split(`
`), a = (l) => r[l] ?? "", i = [];
  let d = 0;
  const s = (l, c) => {
    const u = c ? "ol" : "ul";
    i.push(
      `<${u}>${l.map((p) => `<li>${mo(p, n)}</li>`).join("")}</${u}>`
    );
  };
  for (; d < r.length; ) {
    const l = a(d) ?? "";
    if (/^\s*$/.test(l)) {
      d += 1;
      continue;
    }
    const c = /^(#{1,6})\s+(.*)$/.exec(l), u = c?.[1], p = c?.[2];
    if (u !== void 0 && p !== void 0) {
      i.push(
        `<h${u.length}>${mo(p.trim(), n)}</h${u.length}>`
      ), d += 1;
      continue;
    }
    if (/^(`{3,}|~{3,})\s*(\w*)\s*$/.test(l)) {
      const h = /^(`{3,}|~{3,})\s*(\w*)\s*$/.exec(l)?.[2] ?? "", x = [];
      for (d += 1; d < r.length; ) {
        const f = a(d) ?? "";
        if (/^(`{3,}|~{3,})\s*$/.test(f)) break;
        x.push(f), d += 1;
      }
      d += 1;
      const _ = h ? ` class="language-${Qr(h)}"` : "";
      i.push(
        `<pre><code${_}>${Qr(x.join(`
`))}</code></pre>`
      );
      continue;
    }
    if (/^>\s?(.*)$/.test(l)) {
      const h = [];
      for (; d < r.length && /^>\s?(.*)$/.test(a(d)); )
        h.push(/^>\s?(.*)$/.exec(a(d))?.[1] ?? ""), d += 1;
      i.push(
        `<blockquote>${h.map((x) => `<p>${mo(x, n)}</p>`).join("")}</blockquote>`
      );
      continue;
    }
    if (/^(\*\*\*|---|___)\s*$/.test(l.trim())) {
      i.push("<hr>"), d += 1;
      continue;
    }
    if (/^\s*[-*+]\s+(.*)$/.exec(l)) {
      const h = [];
      for (; d < r.length; ) {
        const _ = /^\s*[-*+]\s+(.*)$/.exec(a(d))?.[1];
        if (_ === void 0) break;
        h.push(_), d += 1;
      }
      s(h, !1);
      continue;
    }
    if (/^\s*\d+[.)]\s+(.*)$/.exec(l)) {
      const h = [];
      for (; d < r.length; ) {
        const _ = /^\s*\d+[.)]\s+(.*)$/.exec(a(d))?.[1];
        if (_ === void 0) break;
        h.push(_), d += 1;
      }
      s(h, !0);
      continue;
    }
    const y = [];
    for (; d < r.length && !/^\s*$/.test(a(d)) && !/^(#{1,6}\s|`{3,}|~{3,}|>|(\*\*\*|---|___)\s*$|\s*[-*+]\s+|\s*\d+[.)]\s+)/.test(
      a(d)
    ); )
      y.push(a(d)), d += 1;
    i.push(`<p>${mo(y.join(`
`), n)}</p>`);
  }
  return i.join(`
`);
}
const Pp = "_markdown_oj741_3", Rp = "_resize_oj741_61", aa = {
  markdown: Pp,
  resize: Rp
};
function ES({
  value: e,
  allowHtml: t = !1,
  resize: n = !1,
  ariaLabel: r = "Markdown content",
  className: a
}) {
  const i = Ee(
    () => qa.sanitize(Lp(e, { allowHtml: t })),
    [e, t]
  );
  return /* @__PURE__ */ o(
    "div",
    {
      className: [aa.markdown, n ? aa.resize : "", a].filter(Boolean).join(" "),
      role: "article",
      "aria-label": r,
      dangerouslySetInnerHTML: { __html: i }
    }
  );
}
const jp = "_editor_2a7al_3", Bp = "_toolbar_2a7al_13", Fp = "_tool_2a7al_13", Hp = "_separator_2a7al_56", Up = "_area_2a7al_63", Wp = "_source_2a7al_73", qp = "_alignGlyph_2a7al_84", Kp = "_colorInput_2a7al_89", Gp = "_select_2a7al_98", Tt = {
  editor: jp,
  toolbar: Bp,
  tool: Fp,
  separator: Hp,
  area: Up,
  source: Wp,
  alignGlyph: qp,
  colorInput: Kp,
  select: Gp
}, Vp = [
  "bold",
  "italic",
  "underline",
  "strikethrough",
  "separator",
  "foreColor",
  "backgroundColor",
  "separator",
  "formatBlock",
  "fontName",
  "fontSize",
  "separator",
  "unorderedList",
  "orderedList",
  "indent",
  "outdent",
  "separator",
  "justifyLeft",
  "justifyCenter",
  "justifyRight",
  "justifyFull",
  "separator",
  "link",
  "unlink",
  "image",
  "table",
  "separator",
  "undo",
  "redo",
  "removeFormat",
  "separator",
  "source"
], la = {
  bold: { label: "Bold", glyph: /* @__PURE__ */ o("b", { children: "B" }), command: "bold" },
  italic: { label: "Italic", glyph: /* @__PURE__ */ o("i", { children: "I" }), command: "italic" },
  underline: { label: "Underline", glyph: /* @__PURE__ */ o("u", { children: "U" }), command: "underline" },
  strikethrough: {
    label: "Strikethrough",
    glyph: /* @__PURE__ */ o("s", { children: "S" }),
    command: "strikeThrough"
  },
  unorderedList: {
    label: "Bulleted list",
    glyph: "☰",
    command: "insertUnorderedList"
  },
  orderedList: {
    label: "Numbered list",
    glyph: "1☰",
    command: "insertOrderedList"
  },
  indent: { label: "Increase indent", glyph: "→", command: "indent" },
  outdent: { label: "Decrease indent", glyph: "←", command: "outdent" },
  justifyLeft: {
    label: "Align left",
    glyph: /* @__PURE__ */ o("span", { className: Tt.alignGlyph, style: { textAlign: "left" }, children: "≡" }),
    command: "justifyLeft"
  },
  justifyCenter: {
    label: "Align center",
    glyph: /* @__PURE__ */ o("span", { className: Tt.alignGlyph, style: { textAlign: "center" }, children: "≡" }),
    command: "justifyCenter"
  },
  justifyRight: {
    label: "Align right",
    glyph: /* @__PURE__ */ o("span", { className: Tt.alignGlyph, style: { textAlign: "right" }, children: "≡" }),
    command: "justifyRight"
  },
  justifyFull: {
    label: "Justify",
    glyph: /* @__PURE__ */ o("span", { className: Tt.alignGlyph, style: { textAlign: "justify" }, children: "≡" }),
    command: "justifyFull"
  },
  unlink: { label: "Remove link", glyph: "⛓̸", command: "unlink" },
  undo: { label: "Undo", glyph: "↺", command: "undo" },
  redo: { label: "Redo", glyph: "↻", command: "redo" },
  removeFormat: {
    label: "Remove formatting",
    glyph: "Tₓ",
    command: "removeFormat"
  }
}, Yp = [
  "sans-serif",
  "serif",
  "monospace",
  "Arial",
  "Georgia",
  "Courier New"
], Xp = ["1", "2", "3", "4", "5", "6", "7"], Zp = ["p", "h1", "h2", "h3", "blockquote", "pre"];
function as(e, t) {
  if (typeof document > "u") return !1;
  const n = document.execCommand;
  if (typeof n != "function") return !1;
  try {
    return n.call(document, e, !1, t);
  } catch {
    return !1;
  }
}
function Jp(e) {
  return as("formatBlock", `<${e}>`) || as("formatBlock", e);
}
function Qp(e) {
  if (typeof e == "string") return e.trim();
  if (e != null && typeof e == "object" && "url" in e) {
    const t = e.url;
    if (typeof t == "string") return t;
  }
  throw new Error("Upload response has no url");
}
const TS = ct(
  function({
    value: t,
    defaultValue: n = "",
    onChange: r,
    onError: a,
    toolbar: i = Vp,
    imageUpload: d,
    readOnly: s = !1,
    disabled: l = !1,
    ariaLabel: c = "HTML editor",
    className: u,
    sanitize: p = !0
  }, g) {
    const [m, y] = V(!1), [h, x] = V(n), [_, f] = V(
      null
    ), [b, S] = V(""), [v, N] = V(""), [w, $] = V(2), [k, I] = V(2), [D, P] = V(!1), L = oe(null), E = oe(null), C = oe(n), M = K(
      (J) => p ? qa.sanitize(J) : J,
      [p]
    );
    ve(() => {
      const J = L.current;
      t !== void 0 && J && J.innerHTML !== t && (J.innerHTML = t), t !== void 0 && (C.current = t);
    }, [t]);
    const T = K(
      (J) => {
        C.current = M(J), r?.(C.current);
      },
      [M, r]
    ), A = K(
      (J, be) => {
        if (s || l) return !1;
        L.current?.focus();
        const ce = as(J, be);
        if (ce) {
          const Ie = L.current;
          Ie && T(Ie.innerHTML);
        }
        return ce;
      },
      [T, s, l]
    ), R = K(
      () => L.current?.innerHTML ?? C.current,
      []
    ), W = K(
      (J) => {
        A("insertHTML", J);
      },
      [A]
    ), te = K(() => {
      L.current?.focus();
    }, []), ne = Ee(
      () => ({
        execCommand: A,
        getHtml: R,
        insertHtml: W,
        focus: te
      }),
      [A, R, W, te]
    );
    Io(g, () => ({ execCommand: A, getHtml: R }), [
      A,
      R
    ]);
    const F = K(
      (J) => {
        const be = la[J];
        !be || s || l || A(be.command);
      },
      [A, s, l]
    ), U = K(() => {
      s || l || (m ? (y(!1), T(h)) : (x(L.current?.innerHTML ?? ""), y(!0)));
    }, [m, h, T, s, l]), ie = K(
      (J) => {
        if (!(J.ctrlKey || J.metaKey) || s || l) return;
        const be = J.key.toLowerCase(), ce = be === "b" ? "bold" : be === "i" ? "italic" : be === "u" ? "underline" : null;
        ce && (J.preventDefault(), F(ce));
      },
      [F, s, l]
    ), X = K(() => {
      const J = L.current;
      J && T(J.innerHTML);
    }, [T]), j = K(() => {
      b.trim() && (A("createLink", b.trim()), S(""), f(null));
    }, [b, A]), Y = K(() => {
      v.trim() && (A("insertImage", v.trim()), N(""), f(null));
    }, [v, A]), fe = K(
      async (J) => {
        if (d) {
          P(!0);
          try {
            const be = new FormData();
            be.append(d.parameterName ?? "file", J);
            const ce = await fetch(d.url, {
              method: "POST",
              headers: d.headers,
              body: be
            });
            if (!ce.ok)
              throw new Error(`Upload failed: ${ce.status}`);
            const Se = (ce.headers.get("content-type") ?? "").includes("application/json") ? await ce.json() : await ce.text(), Pe = (d.parseUrl ?? Qp)(Se);
            A("insertImage", Pe);
          } catch (be) {
            a?.(be instanceof Error ? be.message : "Image upload failed");
          } finally {
            P(!1), f(null);
          }
        }
      },
      [d, a, A]
    ), re = K(() => {
      const J = Math.max(1, Math.min(10, Math.floor(w) || 1)), be = Math.max(1, Math.min(10, Math.floor(k) || 1)), ce = Array.from({ length: be }, () => "<td><br></td>").join(
        ""
      ), Ie = Array.from({ length: J }, () => `<tr>${ce}</tr>`).join(
        ""
      );
      A("insertHTML", `<table><tbody>${Ie}</tbody></table>`), f(null);
    }, [w, k, A]), ge = (J, be) => {
      if (J === "separator")
        return /* @__PURE__ */ o(
          "span",
          {
            role: "separator",
            className: Tt.separator
          },
          `sep-${be}`
        );
      if (typeof J == "object")
        return /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Tt.tool,
            "aria-label": J.label,
            title: J.title ?? J.label,
            disabled: l,
            onMouseDown: (Ie) => Ie.preventDefault(),
            onClick: () => {
              !s && !l && J.onExecute(ne);
            },
            children: J.glyph ?? J.label
          },
          J.id
        );
      if (J === "source")
        return /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Tt.tool,
            "aria-label": "Source",
            "aria-pressed": m,
            disabled: l,
            onMouseDown: (Ie) => Ie.preventDefault(),
            onClick: U,
            children: "</>"
          },
          "source"
        );
      if (J === "foreColor" || J === "backgroundColor") {
        const Ie = J === "foreColor" ? "Text color" : "Background color";
        return /* @__PURE__ */ z("label", { className: Tt.tool, title: Ie, children: [
          /* @__PURE__ */ o("span", { "aria-hidden": "true", children: "A" }),
          /* @__PURE__ */ o(
            "input",
            {
              type: "color",
              "aria-label": Ie,
              disabled: l,
              className: Tt.colorInput,
              onMouseDown: (Se) => Se.preventDefault(),
              onChange: (Se) => A(
                J === "foreColor" ? "foreColor" : "hiliteColor",
                Se.target.value
              )
            }
          )
        ] }, J);
      }
      if (J === "formatBlock" || J === "fontName" || J === "fontSize") {
        const Ie = J === "formatBlock" ? "Format block" : J === "fontName" ? "Font name" : "Font size", Se = J === "formatBlock" ? Zp : J === "fontName" ? Yp : Xp;
        return /* @__PURE__ */ z(
          "select",
          {
            "aria-label": Ie,
            title: Ie,
            disabled: l,
            defaultValue: "",
            className: Tt.select,
            onMouseDown: (Pe) => Pe.preventDefault(),
            onChange: (Pe) => {
              !Pe.target.value || s || l || (J === "formatBlock" ? Jp(Pe.target.value) : A(J === "fontName" ? "fontName" : "fontSize", Pe.target.value), Pe.target.value = "");
            },
            children: [
              /* @__PURE__ */ o("option", { value: "", disabled: !0, children: J === "formatBlock" ? "¶" : J === "fontName" ? "Aa" : "12" }),
              Se.map((Pe) => /* @__PURE__ */ o("option", { value: Pe, children: Pe }, Pe))
            ]
          },
          J
        );
      }
      if (J === "link")
        return /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Tt.tool,
            "aria-label": "Insert link",
            disabled: l,
            onMouseDown: (Ie) => Ie.preventDefault(),
            onClick: () => {
              !s && !l && (S(""), f("link"));
            },
            children: "🔗"
          },
          "link"
        );
      if (J === "image")
        return /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Tt.tool,
            "aria-label": "Insert image",
            disabled: l,
            onMouseDown: (Ie) => Ie.preventDefault(),
            onClick: () => {
              !s && !l && (N(""), f("image"));
            },
            children: "🖼"
          },
          "image"
        );
      if (J === "table")
        return /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Tt.tool,
            "aria-label": "Insert table",
            disabled: l,
            onMouseDown: (Ie) => Ie.preventDefault(),
            onClick: () => {
              !s && !l && ($(2), I(2), f("table"));
            },
            children: "▦"
          },
          "table"
        );
      const ce = la[J];
      return ce ? /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          className: Tt.tool,
          "aria-label": ce.label,
          disabled: l,
          onMouseDown: (Ie) => Ie.preventDefault(),
          onClick: () => F(J),
          children: ce.glyph
        },
        J
      ) : null;
    };
    return /* @__PURE__ */ z("div", { className: [Tt.editor, u].filter(Boolean).join(" "), children: [
      /* @__PURE__ */ o(
        "div",
        {
          role: "toolbar",
          "aria-label": `${c} toolbar`,
          className: Tt.toolbar,
          children: i.map((J, be) => ge(J, be))
        }
      ),
      m ? /* @__PURE__ */ o(
        "textarea",
        {
          className: Tt.source,
          "aria-label": `${c} source`,
          value: h,
          disabled: l,
          readOnly: s,
          onChange: (J) => {
            x(J.target.value), T(J.target.value);
          }
        }
      ) : /* @__PURE__ */ o(
        "div",
        {
          ref: L,
          className: Tt.area,
          contentEditable: !s && !l,
          suppressContentEditableWarning: !0,
          role: "textbox",
          tabIndex: 0,
          "aria-label": c,
          "aria-multiline": "true",
          "aria-readonly": s || void 0,
          "aria-disabled": l || void 0,
          dangerouslySetInnerHTML: { __html: C.current },
          onInput: X,
          onKeyDown: ie
        }
      ),
      /* @__PURE__ */ z(
        La,
        {
          open: _ !== null,
          onClose: () => f(null),
          title: _ === "link" ? "Insert link" : _ === "image" ? "Insert image" : "Insert table",
          size: "sm",
          footer: /* @__PURE__ */ z(tt, { children: [
            /* @__PURE__ */ o(cn, { variant: "text", onClick: () => f(null), children: "Cancel" }),
            _ === "link" && /* @__PURE__ */ o(cn, { onClick: j, children: "Insert" }),
            _ === "image" && /* @__PURE__ */ o(cn, { onClick: Y, disabled: D, children: "Insert" }),
            _ === "table" && /* @__PURE__ */ o(cn, { onClick: re, children: "Insert" })
          ] }),
          children: [
            _ === "link" && /* @__PURE__ */ o(dr, { label: "URL", required: !0, children: ({ inputId: J }) => /* @__PURE__ */ o(
              co,
              {
                id: J,
                value: b,
                placeholder: "https://",
                onChange: (be) => S(be.target.value)
              }
            ) }),
            _ === "image" && /* @__PURE__ */ z(tt, { children: [
              /* @__PURE__ */ o(dr, { label: "Image URL", children: ({ inputId: J }) => /* @__PURE__ */ o(
                co,
                {
                  id: J,
                  value: v,
                  placeholder: "https://",
                  onChange: (be) => N(be.target.value)
                }
              ) }),
              d && /* @__PURE__ */ o(dr, { label: "Or upload a file", children: ({ inputId: J }) => /* @__PURE__ */ o(
                "input",
                {
                  id: J,
                  ref: E,
                  type: "file",
                  accept: "image/*",
                  "aria-label": "Upload image file",
                  onChange: (be) => {
                    const ce = be.target.files?.[0];
                    ce && fe(ce), be.target.value = "";
                  }
                }
              ) }),
              D && /* @__PURE__ */ o(Pa, { textStyle: "body2", children: "Uploading…" })
            ] }),
            _ === "table" && /* @__PURE__ */ z(tt, { children: [
              /* @__PURE__ */ o(dr, { label: "Rows", children: ({ inputId: J }) => /* @__PURE__ */ o(
                co,
                {
                  id: J,
                  type: "number",
                  value: String(w),
                  onChange: (be) => $(Number(be.target.value))
                }
              ) }),
              /* @__PURE__ */ o(dr, { label: "Columns", children: ({ inputId: J }) => /* @__PURE__ */ o(
                co,
                {
                  id: J,
                  type: "number",
                  value: String(k),
                  onChange: (be) => I(Number(be.target.value))
                }
              ) })
            ] })
          ]
        }
      )
    ] });
  }
), eh = "_popup_kciss_4", Ka = {
  popup: eh
}, Ga = ur(null);
function CS() {
  const e = An(Ga);
  if (!e) throw new Error("usePopup must be used inside <PopupProvider>");
  return e;
}
function ia(e) {
  if (e != null)
    return typeof e == "number" ? `${e}px` : e;
}
function th({ state: e, onClose: t }) {
  const n = oe(null), r = oe(t), a = oe(!1), [i, d] = V(null);
  return ve(() => {
    r.current = t;
  }, [t]), ve(() => {
    const s = n.current;
    if (!s) return;
    const l = e.anchor.getBoundingClientRect(), c = s.getBoundingClientRect(), u = Math.max(
      0,
      Math.min(l.left, window.innerWidth - c.width)
    );
    let p = l.bottom + 4;
    p + c.height > window.innerHeight && l.top - 4 - c.height >= 0 && (p = l.top - 4 - c.height), d({ left: u, top: Math.max(0, p) });
  }, [e]), ve(() => {
    n.current?.focus();
  }, []), ve(() => {
    const s = n.current;
    if (!(!s || typeof s.showPopover != "function")) {
      try {
        s.showPopover();
      } catch {
      }
      return () => {
        if (a.current = !0, typeof s.hidePopover == "function" && typeof s.matches == "function" && s.matches(":popover-open"))
          try {
            s.hidePopover();
          } catch {
          }
      };
    }
  }, []), /* @__PURE__ */ o(
    "div",
    {
      ref: n,
      popover: typeof HTMLElement < "u" && "showPopover" in HTMLElement.prototype ? "auto" : void 0,
      onToggle: (s) => {
        s.newState === "closed" && !a.current && r.current();
      },
      role: "dialog",
      "aria-label": e.ariaLabel ?? "Popup",
      tabIndex: -1,
      className: [Ka.popup, e.className].filter(Boolean).join(" "),
      style: {
        left: i?.left ?? e.anchor.getBoundingClientRect().left,
        top: i?.top,
        width: ia(e.width),
        height: ia(e.height)
      },
      children: e.content
    }
  );
}
function MS({ children: e }) {
  const [t, n] = V(null), r = oe(0), a = oe(null), i = K(() => {
    a.current?.(), a.current = null;
  }, []), d = K(() => {
    n((c) => c && (c.invoker && document.body.contains(c.invoker) && c.invoker.focus({ preventScroll: !0 }), i(), null));
  }, [i]), s = K(
    (c) => {
      r.current += 1;
      const u = r.current;
      a.current = c.onClose ?? null, n({
        ...c,
        seq: u,
        invoker: document.activeElement instanceof HTMLElement ? document.activeElement : null
      }), c.onOpen?.();
      let p = !1;
      return () => {
        p || (p = !0, n((g) => g?.seq !== u ? g : (g.invoker && document.body.contains(g.invoker) && g.invoker.focus({ preventScroll: !0 }), i(), null)));
      };
    },
    [i]
  );
  ve(() => {
    if (!t) return;
    const c = (m) => {
      const y = document.querySelector(`.${Ka.popup}`);
      y && !y.contains(m.target) && d();
    }, u = (m) => {
      m.key === "Escape" && (m.preventDefault(), d());
    }, p = () => d(), g = () => d();
    return document.addEventListener("pointerdown", c, !0), document.addEventListener("keydown", u, !0), window.addEventListener("resize", p), window.addEventListener("hashchange", g), () => {
      document.removeEventListener("pointerdown", c, !0), document.removeEventListener("keydown", u, !0), window.removeEventListener("resize", p), window.removeEventListener("hashchange", g);
    };
  }, [t, d]);
  const l = Ee(
    () => ({ open: s, close: d, isOpen: t != null }),
    [s, d, t]
  );
  return /* @__PURE__ */ z(Ga.Provider, { value: l, children: [
    e,
    t && /* @__PURE__ */ o(th, { state: t, onClose: d }, t.seq)
  ] });
}
const nh = "_alert_146r9_1", rh = "_xs_146r9_28", oh = "_sm_146r9_38", sh = "_lg_146r9_48", ah = "_xl_146r9_58", lh = "_primary_146r9_69", ih = "_secondary_146r9_74", ch = "_light_146r9_79", dh = "_base_146r9_84", uh = "_dark_146r9_89", fh = "_info_146r9_94", ph = "_success_146r9_99", hh = "_warning_146r9_104", mh = "_danger_146r9_109", _h = "_flat_146r9_116", gh = "_outlined_146r9_123", yh = "_filled_146r9_132", bh = "_text_146r9_139", xh = "_icon_146r9_181", vh = "_content_146r9_192", wh = "_title_146r9_197", kh = "_body_146r9_203", Nh = "_dismiss_146r9_209", On = {
  alert: nh,
  xs: rh,
  sm: oh,
  lg: sh,
  xl: ah,
  primary: lh,
  secondary: ih,
  light: ch,
  base: dh,
  dark: uh,
  info: fh,
  success: ph,
  warning: hh,
  danger: mh,
  flat: _h,
  outlined: gh,
  filled: yh,
  text: bh,
  icon: xh,
  content: vh,
  title: wh,
  body: kh,
  dismiss: Nh,
  "shade-lighter": "_shade-lighter_146r9_453",
  "shade-light": "_shade-light_146r9_453",
  "shade-dark": "_shade-dark_146r9_463",
  "shade-darker": "_shade-darker_146r9_467"
}, $h = {
  primary: "info",
  secondary: "info",
  light: "info",
  base: "info",
  dark: "info",
  info: "info",
  success: "check_circle",
  warning: "warning",
  danger: "cancel"
};
function AS({
  // Intentional Radzen-parity breaking change (1.0): defaults were
  // severity="info" variant="flat" dismissible={false}; Radzen ships
  // AlertStyle.Base + Variant.Filled + AllowClose. Migrate by passing
  // the old values explicitly.
  severity: e = "base",
  variant: t = "filled",
  shade: n,
  size: r = "md",
  title: a,
  icon: i,
  showIcon: d = !0,
  children: s,
  dismissible: l = !0,
  onDismiss: c,
  visible: u,
  onVisibleChange: p,
  className: g,
  ...m
}) {
  const [y, h] = V(!1);
  if (u === !1 || u === void 0 && y)
    return null;
  const x = () => {
    u === void 0 && h(!0), c?.(), p?.(!1);
  }, _ = e, f = Ma(t, "filled"), b = eo(n), S = i ?? (d ? /* @__PURE__ */ o(Ce, { icon: $h[e] }) : null);
  return /* @__PURE__ */ z(
    "div",
    {
      role: "alert",
      ...m,
      className: [
        On.alert,
        On[_],
        On[f],
        b ? On[b] : null,
        On[r],
        g
      ].filter(Boolean).join(" "),
      children: [
        S != null && /* @__PURE__ */ o("span", { className: On.icon, "aria-hidden": "true", children: S }),
        /* @__PURE__ */ z("div", { className: On.content, children: [
          a && /* @__PURE__ */ o("div", { className: On.title, children: a }),
          s && /* @__PURE__ */ o("div", { className: On.body, children: s })
        ] }),
        l && /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: On.dismiss,
            onClick: x,
            "aria-label": "Dismiss alert",
            children: /* @__PURE__ */ o(Ce, { icon: "close", size: "sm" })
          }
        )
      ]
    }
  );
}
const Sh = "_skeleton_pj5nu_1", Oh = "_text_pj5nu_35", Eh = "_circle_pj5nu_40", Th = "_rect_pj5nu_44", ca = {
  skeleton: Sh,
  "se-skeleton-shimmer": "_se-skeleton-shimmer_pj5nu_1",
  text: Oh,
  circle: Eh,
  rect: Th
};
function DS({
  variant: e = "text",
  width: t,
  height: n,
  className: r
}) {
  const a = {};
  return t !== void 0 && (a.width = typeof t == "number" ? `${t}px` : t), n !== void 0 && (a.height = typeof n == "number" ? `${n}px` : n), /* @__PURE__ */ o(
    "span",
    {
      "aria-hidden": "true",
      className: [ca.skeleton, ca[e], r].filter(Boolean).join(" "),
      style: a
    }
  );
}
function Eo(e) {
  return typeof e == "number" ? `${e}px` : /^\d+$/.test(e) ? `${e}px` : e;
}
const Ch = "_row_juebr_1", Mh = "_start_juebr_14", Ah = "_center_juebr_18", Dh = "_end_juebr_22", Ih = "_stretch_juebr_26", zh = "_baseline_juebr_30", Lh = "_normal_juebr_34", Ph = "_noWrap_juebr_90", Rh = "_wrapReverse_juebr_94", _o = {
  row: Ch,
  start: Mh,
  center: Ah,
  end: Dh,
  stretch: Ih,
  baseline: zh,
  normal: Lh,
  "justify-start": "_justify-start_juebr_38",
  "justify-center": "_justify-center_juebr_42",
  "justify-end": "_justify-end_juebr_46",
  "justify-between": "_justify-between_juebr_50",
  "justify-around": "_justify-around_juebr_54",
  "justify-evenly": "_justify-evenly_juebr_58",
  "justify-normal": "_justify-normal_juebr_62",
  "justify-left": "_justify-left_juebr_66",
  "justify-right": "_justify-right_juebr_70",
  "justify-stretch": "_justify-stretch_juebr_74",
  "justify-space-between": "_justify-space-between_juebr_78",
  "justify-space-around": "_justify-space-around_juebr_82",
  "justify-space-evenly": "_justify-space-evenly_juebr_86",
  noWrap: Ph,
  wrapReverse: Rh
};
function da(e) {
  return e === !1 || e === "nowrap" ? "noWrap" : e === "wrap-reverse" ? "wrapReverse" : null;
}
function IS({
  gap: e,
  rowGap: t,
  align: n = "stretch",
  justify: r = "start",
  wrap: a = !0,
  className: i,
  style: d,
  ...s
}) {
  const l = e != null ? Eo(e) : null, c = t != null ? Eo(t) : null, u = {
    // Keep --dx-col-gap in sync so Column grid math compensates for any
    // gap exactly like it does for the stylesheet default (space-4).
    // Set columnGap (not the gap shorthand): an inline `gap` would also
    // fix row-gap inline and clobber the rowGap prop.
    ...l ? {
      columnGap: l,
      "--dx-col-gap": l
    } : {},
    ...c ? { rowGap: c } : {},
    ...d
  };
  return /* @__PURE__ */ o(
    "div",
    {
      className: [
        _o.row,
        _o[n],
        _o[`justify-${r}`],
        da(a) != null ? _o[da(a)] : null,
        i
      ].filter(Boolean).join(" "),
      style: u,
      ...s
    }
  );
}
const jh = "_column_sh0ss_1", Bh = "_Size1_sh0ss_15", Fh = "_Size2_sh0ss_24", Hh = "_Size3_sh0ss_33", Uh = "_Size4_sh0ss_42", Wh = "_Size5_sh0ss_51", qh = "_Size6_sh0ss_60", Kh = "_Size7_sh0ss_69", Gh = "_Size8_sh0ss_78", Vh = "_Size9_sh0ss_87", Yh = "_Size10_sh0ss_96", Xh = "_Size11_sh0ss_105", Zh = "_Size12_sh0ss_114", Jh = "_Offset0_sh0ss_119", Qh = "_Offset1_sh0ss_122", em = "_Offset2_sh0ss_127", tm = "_Offset3_sh0ss_132", nm = "_Offset4_sh0ss_137", rm = "_Offset5_sh0ss_142", om = "_Offset6_sh0ss_147", sm = "_Offset7_sh0ss_152", am = "_Offset8_sh0ss_157", lm = "_Offset9_sh0ss_162", im = "_Offset10_sh0ss_167", cm = "_Offset11_sh0ss_172", dm = "_Offset12_sh0ss_177", um = "_OrderFirst_sh0ss_182", fm = "_OrderLast_sh0ss_185", pm = "_Order0_sh0ss_188", hm = "_Order1_sh0ss_191", mm = "_Order2_sh0ss_194", _m = "_Order3_sh0ss_197", gm = "_Order4_sh0ss_200", ym = "_Order5_sh0ss_203", bm = "_Order6_sh0ss_206", xm = "_Order7_sh0ss_209", vm = "_Order8_sh0ss_212", wm = "_Order9_sh0ss_215", km = "_Order10_sh0ss_218", Nm = "_Order11_sh0ss_221", $m = "_Order12_sh0ss_224", Sm = "_xsSize1_sh0ss_229", Om = "_xsSize2_sh0ss_238", Em = "_xsSize3_sh0ss_247", Tm = "_xsSize4_sh0ss_256", Cm = "_xsSize5_sh0ss_265", Mm = "_xsSize6_sh0ss_274", Am = "_xsSize7_sh0ss_283", Dm = "_xsSize8_sh0ss_292", Im = "_xsSize9_sh0ss_301", zm = "_xsSize10_sh0ss_310", Lm = "_xsSize11_sh0ss_321", Pm = "_xsSize12_sh0ss_332", Rm = "_xsOffset0_sh0ss_337", jm = "_xsOffset1_sh0ss_340", Bm = "_xsOffset2_sh0ss_345", Fm = "_xsOffset3_sh0ss_350", Hm = "_xsOffset4_sh0ss_355", Um = "_xsOffset5_sh0ss_360", Wm = "_xsOffset6_sh0ss_365", qm = "_xsOffset7_sh0ss_370", Km = "_xsOffset8_sh0ss_375", Gm = "_xsOffset9_sh0ss_380", Vm = "_xsOffset10_sh0ss_385", Ym = "_xsOffset11_sh0ss_391", Xm = "_xsOffset12_sh0ss_397", Zm = "_xsOrderFirst_sh0ss_403", Jm = "_xsOrderLast_sh0ss_406", Qm = "_xsOrder0_sh0ss_409", e_ = "_xsOrder1_sh0ss_412", t_ = "_xsOrder2_sh0ss_415", n_ = "_xsOrder3_sh0ss_418", r_ = "_xsOrder4_sh0ss_421", o_ = "_xsOrder5_sh0ss_424", s_ = "_xsOrder6_sh0ss_427", a_ = "_xsOrder7_sh0ss_430", l_ = "_xsOrder8_sh0ss_433", i_ = "_xsOrder9_sh0ss_436", c_ = "_xsOrder10_sh0ss_439", d_ = "_xsOrder11_sh0ss_442", u_ = "_xsOrder12_sh0ss_445", f_ = "_smSize1_sh0ss_451", p_ = "_smSize2_sh0ss_460", h_ = "_smSize3_sh0ss_469", m_ = "_smSize4_sh0ss_478", __ = "_smSize5_sh0ss_487", g_ = "_smSize6_sh0ss_496", y_ = "_smSize7_sh0ss_505", b_ = "_smSize8_sh0ss_514", x_ = "_smSize9_sh0ss_523", v_ = "_smSize10_sh0ss_532", w_ = "_smSize11_sh0ss_543", k_ = "_smSize12_sh0ss_554", N_ = "_smOffset0_sh0ss_559", $_ = "_smOffset1_sh0ss_562", S_ = "_smOffset2_sh0ss_567", O_ = "_smOffset3_sh0ss_572", E_ = "_smOffset4_sh0ss_577", T_ = "_smOffset5_sh0ss_582", C_ = "_smOffset6_sh0ss_587", M_ = "_smOffset7_sh0ss_592", A_ = "_smOffset8_sh0ss_597", D_ = "_smOffset9_sh0ss_602", I_ = "_smOffset10_sh0ss_607", z_ = "_smOffset11_sh0ss_613", L_ = "_smOffset12_sh0ss_619", P_ = "_smOrderFirst_sh0ss_625", R_ = "_smOrderLast_sh0ss_628", j_ = "_smOrder0_sh0ss_631", B_ = "_smOrder1_sh0ss_634", F_ = "_smOrder2_sh0ss_637", H_ = "_smOrder3_sh0ss_640", U_ = "_smOrder4_sh0ss_643", W_ = "_smOrder5_sh0ss_646", q_ = "_smOrder6_sh0ss_649", K_ = "_smOrder7_sh0ss_652", G_ = "_smOrder8_sh0ss_655", V_ = "_smOrder9_sh0ss_658", Y_ = "_smOrder10_sh0ss_661", X_ = "_smOrder11_sh0ss_664", Z_ = "_smOrder12_sh0ss_667", J_ = "_mdSize1_sh0ss_673", Q_ = "_mdSize2_sh0ss_682", e1 = "_mdSize3_sh0ss_691", t1 = "_mdSize4_sh0ss_700", n1 = "_mdSize5_sh0ss_709", r1 = "_mdSize6_sh0ss_718", o1 = "_mdSize7_sh0ss_727", s1 = "_mdSize8_sh0ss_736", a1 = "_mdSize9_sh0ss_745", l1 = "_mdSize10_sh0ss_754", i1 = "_mdSize11_sh0ss_765", c1 = "_mdSize12_sh0ss_776", d1 = "_mdOffset0_sh0ss_781", u1 = "_mdOffset1_sh0ss_784", f1 = "_mdOffset2_sh0ss_789", p1 = "_mdOffset3_sh0ss_794", h1 = "_mdOffset4_sh0ss_799", m1 = "_mdOffset5_sh0ss_804", _1 = "_mdOffset6_sh0ss_809", g1 = "_mdOffset7_sh0ss_814", y1 = "_mdOffset8_sh0ss_819", b1 = "_mdOffset9_sh0ss_824", x1 = "_mdOffset10_sh0ss_829", v1 = "_mdOffset11_sh0ss_835", w1 = "_mdOffset12_sh0ss_841", k1 = "_mdOrderFirst_sh0ss_847", N1 = "_mdOrderLast_sh0ss_850", $1 = "_mdOrder0_sh0ss_853", S1 = "_mdOrder1_sh0ss_856", O1 = "_mdOrder2_sh0ss_859", E1 = "_mdOrder3_sh0ss_862", T1 = "_mdOrder4_sh0ss_865", C1 = "_mdOrder5_sh0ss_868", M1 = "_mdOrder6_sh0ss_871", A1 = "_mdOrder7_sh0ss_874", D1 = "_mdOrder8_sh0ss_877", I1 = "_mdOrder9_sh0ss_880", z1 = "_mdOrder10_sh0ss_883", L1 = "_mdOrder11_sh0ss_886", P1 = "_mdOrder12_sh0ss_889", R1 = "_lgSize1_sh0ss_895", j1 = "_lgSize2_sh0ss_904", B1 = "_lgSize3_sh0ss_913", F1 = "_lgSize4_sh0ss_922", H1 = "_lgSize5_sh0ss_931", U1 = "_lgSize6_sh0ss_940", W1 = "_lgSize7_sh0ss_949", q1 = "_lgSize8_sh0ss_958", K1 = "_lgSize9_sh0ss_967", G1 = "_lgSize10_sh0ss_976", V1 = "_lgSize11_sh0ss_987", Y1 = "_lgSize12_sh0ss_998", X1 = "_lgOffset0_sh0ss_1003", Z1 = "_lgOffset1_sh0ss_1006", J1 = "_lgOffset2_sh0ss_1011", Q1 = "_lgOffset3_sh0ss_1016", eg = "_lgOffset4_sh0ss_1021", tg = "_lgOffset5_sh0ss_1026", ng = "_lgOffset6_sh0ss_1031", rg = "_lgOffset7_sh0ss_1036", og = "_lgOffset8_sh0ss_1041", sg = "_lgOffset9_sh0ss_1046", ag = "_lgOffset10_sh0ss_1051", lg = "_lgOffset11_sh0ss_1057", ig = "_lgOffset12_sh0ss_1063", cg = "_lgOrderFirst_sh0ss_1069", dg = "_lgOrderLast_sh0ss_1072", ug = "_lgOrder0_sh0ss_1075", fg = "_lgOrder1_sh0ss_1078", pg = "_lgOrder2_sh0ss_1081", hg = "_lgOrder3_sh0ss_1084", mg = "_lgOrder4_sh0ss_1087", _g = "_lgOrder5_sh0ss_1090", gg = "_lgOrder6_sh0ss_1093", yg = "_lgOrder7_sh0ss_1096", bg = "_lgOrder8_sh0ss_1099", xg = "_lgOrder9_sh0ss_1102", vg = "_lgOrder10_sh0ss_1105", wg = "_lgOrder11_sh0ss_1108", kg = "_lgOrder12_sh0ss_1111", Ng = "_xlSize1_sh0ss_1117", $g = "_xlSize2_sh0ss_1126", Sg = "_xlSize3_sh0ss_1135", Og = "_xlSize4_sh0ss_1144", Eg = "_xlSize5_sh0ss_1153", Tg = "_xlSize6_sh0ss_1162", Cg = "_xlSize7_sh0ss_1171", Mg = "_xlSize8_sh0ss_1180", Ag = "_xlSize9_sh0ss_1189", Dg = "_xlSize10_sh0ss_1198", Ig = "_xlSize11_sh0ss_1209", zg = "_xlSize12_sh0ss_1220", Lg = "_xlOffset0_sh0ss_1225", Pg = "_xlOffset1_sh0ss_1228", Rg = "_xlOffset2_sh0ss_1233", jg = "_xlOffset3_sh0ss_1238", Bg = "_xlOffset4_sh0ss_1243", Fg = "_xlOffset5_sh0ss_1248", Hg = "_xlOffset6_sh0ss_1253", Ug = "_xlOffset7_sh0ss_1258", Wg = "_xlOffset8_sh0ss_1263", qg = "_xlOffset9_sh0ss_1268", Kg = "_xlOffset10_sh0ss_1273", Gg = "_xlOffset11_sh0ss_1279", Vg = "_xlOffset12_sh0ss_1285", Yg = "_xlOrderFirst_sh0ss_1291", Xg = "_xlOrderLast_sh0ss_1294", Zg = "_xlOrder0_sh0ss_1297", Jg = "_xlOrder1_sh0ss_1300", Qg = "_xlOrder2_sh0ss_1303", e0 = "_xlOrder3_sh0ss_1306", t0 = "_xlOrder4_sh0ss_1309", n0 = "_xlOrder5_sh0ss_1312", r0 = "_xlOrder6_sh0ss_1315", o0 = "_xlOrder7_sh0ss_1318", s0 = "_xlOrder8_sh0ss_1321", a0 = "_xlOrder9_sh0ss_1324", l0 = "_xlOrder10_sh0ss_1327", i0 = "_xlOrder11_sh0ss_1330", c0 = "_xlOrder12_sh0ss_1333", d0 = "_xxSize1_sh0ss_1339", u0 = "_xxSize2_sh0ss_1348", f0 = "_xxSize3_sh0ss_1357", p0 = "_xxSize4_sh0ss_1366", h0 = "_xxSize5_sh0ss_1375", m0 = "_xxSize6_sh0ss_1384", _0 = "_xxSize7_sh0ss_1393", g0 = "_xxSize8_sh0ss_1402", y0 = "_xxSize9_sh0ss_1411", b0 = "_xxSize10_sh0ss_1420", x0 = "_xxSize11_sh0ss_1431", v0 = "_xxSize12_sh0ss_1442", w0 = "_xxOffset0_sh0ss_1447", k0 = "_xxOffset1_sh0ss_1450", N0 = "_xxOffset2_sh0ss_1455", $0 = "_xxOffset3_sh0ss_1460", S0 = "_xxOffset4_sh0ss_1465", O0 = "_xxOffset5_sh0ss_1470", E0 = "_xxOffset6_sh0ss_1475", T0 = "_xxOffset7_sh0ss_1480", C0 = "_xxOffset8_sh0ss_1485", M0 = "_xxOffset9_sh0ss_1490", A0 = "_xxOffset10_sh0ss_1495", D0 = "_xxOffset11_sh0ss_1501", I0 = "_xxOffset12_sh0ss_1507", z0 = "_xxOrderFirst_sh0ss_1513", L0 = "_xxOrderLast_sh0ss_1516", P0 = "_xxOrder0_sh0ss_1519", R0 = "_xxOrder1_sh0ss_1522", j0 = "_xxOrder2_sh0ss_1525", B0 = "_xxOrder3_sh0ss_1528", F0 = "_xxOrder4_sh0ss_1531", H0 = "_xxOrder5_sh0ss_1534", U0 = "_xxOrder6_sh0ss_1537", W0 = "_xxOrder7_sh0ss_1540", q0 = "_xxOrder8_sh0ss_1543", K0 = "_xxOrder9_sh0ss_1546", G0 = "_xxOrder10_sh0ss_1549", V0 = "_xxOrder11_sh0ss_1552", Y0 = "_xxOrder12_sh0ss_1555", go = {
  column: jh,
  Size1: Bh,
  Size2: Fh,
  Size3: Hh,
  Size4: Uh,
  Size5: Wh,
  Size6: qh,
  Size7: Kh,
  Size8: Gh,
  Size9: Vh,
  Size10: Yh,
  Size11: Xh,
  Size12: Zh,
  Offset0: Jh,
  Offset1: Qh,
  Offset2: em,
  Offset3: tm,
  Offset4: nm,
  Offset5: rm,
  Offset6: om,
  Offset7: sm,
  Offset8: am,
  Offset9: lm,
  Offset10: im,
  Offset11: cm,
  Offset12: dm,
  OrderFirst: um,
  OrderLast: fm,
  Order0: pm,
  Order1: hm,
  Order2: mm,
  Order3: _m,
  Order4: gm,
  Order5: ym,
  Order6: bm,
  Order7: xm,
  Order8: vm,
  Order9: wm,
  Order10: km,
  Order11: Nm,
  Order12: $m,
  xsSize1: Sm,
  xsSize2: Om,
  xsSize3: Em,
  xsSize4: Tm,
  xsSize5: Cm,
  xsSize6: Mm,
  xsSize7: Am,
  xsSize8: Dm,
  xsSize9: Im,
  xsSize10: zm,
  xsSize11: Lm,
  xsSize12: Pm,
  xsOffset0: Rm,
  xsOffset1: jm,
  xsOffset2: Bm,
  xsOffset3: Fm,
  xsOffset4: Hm,
  xsOffset5: Um,
  xsOffset6: Wm,
  xsOffset7: qm,
  xsOffset8: Km,
  xsOffset9: Gm,
  xsOffset10: Vm,
  xsOffset11: Ym,
  xsOffset12: Xm,
  xsOrderFirst: Zm,
  xsOrderLast: Jm,
  xsOrder0: Qm,
  xsOrder1: e_,
  xsOrder2: t_,
  xsOrder3: n_,
  xsOrder4: r_,
  xsOrder5: o_,
  xsOrder6: s_,
  xsOrder7: a_,
  xsOrder8: l_,
  xsOrder9: i_,
  xsOrder10: c_,
  xsOrder11: d_,
  xsOrder12: u_,
  smSize1: f_,
  smSize2: p_,
  smSize3: h_,
  smSize4: m_,
  smSize5: __,
  smSize6: g_,
  smSize7: y_,
  smSize8: b_,
  smSize9: x_,
  smSize10: v_,
  smSize11: w_,
  smSize12: k_,
  smOffset0: N_,
  smOffset1: $_,
  smOffset2: S_,
  smOffset3: O_,
  smOffset4: E_,
  smOffset5: T_,
  smOffset6: C_,
  smOffset7: M_,
  smOffset8: A_,
  smOffset9: D_,
  smOffset10: I_,
  smOffset11: z_,
  smOffset12: L_,
  smOrderFirst: P_,
  smOrderLast: R_,
  smOrder0: j_,
  smOrder1: B_,
  smOrder2: F_,
  smOrder3: H_,
  smOrder4: U_,
  smOrder5: W_,
  smOrder6: q_,
  smOrder7: K_,
  smOrder8: G_,
  smOrder9: V_,
  smOrder10: Y_,
  smOrder11: X_,
  smOrder12: Z_,
  mdSize1: J_,
  mdSize2: Q_,
  mdSize3: e1,
  mdSize4: t1,
  mdSize5: n1,
  mdSize6: r1,
  mdSize7: o1,
  mdSize8: s1,
  mdSize9: a1,
  mdSize10: l1,
  mdSize11: i1,
  mdSize12: c1,
  mdOffset0: d1,
  mdOffset1: u1,
  mdOffset2: f1,
  mdOffset3: p1,
  mdOffset4: h1,
  mdOffset5: m1,
  mdOffset6: _1,
  mdOffset7: g1,
  mdOffset8: y1,
  mdOffset9: b1,
  mdOffset10: x1,
  mdOffset11: v1,
  mdOffset12: w1,
  mdOrderFirst: k1,
  mdOrderLast: N1,
  mdOrder0: $1,
  mdOrder1: S1,
  mdOrder2: O1,
  mdOrder3: E1,
  mdOrder4: T1,
  mdOrder5: C1,
  mdOrder6: M1,
  mdOrder7: A1,
  mdOrder8: D1,
  mdOrder9: I1,
  mdOrder10: z1,
  mdOrder11: L1,
  mdOrder12: P1,
  lgSize1: R1,
  lgSize2: j1,
  lgSize3: B1,
  lgSize4: F1,
  lgSize5: H1,
  lgSize6: U1,
  lgSize7: W1,
  lgSize8: q1,
  lgSize9: K1,
  lgSize10: G1,
  lgSize11: V1,
  lgSize12: Y1,
  lgOffset0: X1,
  lgOffset1: Z1,
  lgOffset2: J1,
  lgOffset3: Q1,
  lgOffset4: eg,
  lgOffset5: tg,
  lgOffset6: ng,
  lgOffset7: rg,
  lgOffset8: og,
  lgOffset9: sg,
  lgOffset10: ag,
  lgOffset11: lg,
  lgOffset12: ig,
  lgOrderFirst: cg,
  lgOrderLast: dg,
  lgOrder0: ug,
  lgOrder1: fg,
  lgOrder2: pg,
  lgOrder3: hg,
  lgOrder4: mg,
  lgOrder5: _g,
  lgOrder6: gg,
  lgOrder7: yg,
  lgOrder8: bg,
  lgOrder9: xg,
  lgOrder10: vg,
  lgOrder11: wg,
  lgOrder12: kg,
  xlSize1: Ng,
  xlSize2: $g,
  xlSize3: Sg,
  xlSize4: Og,
  xlSize5: Eg,
  xlSize6: Tg,
  xlSize7: Cg,
  xlSize8: Mg,
  xlSize9: Ag,
  xlSize10: Dg,
  xlSize11: Ig,
  xlSize12: zg,
  xlOffset0: Lg,
  xlOffset1: Pg,
  xlOffset2: Rg,
  xlOffset3: jg,
  xlOffset4: Bg,
  xlOffset5: Fg,
  xlOffset6: Hg,
  xlOffset7: Ug,
  xlOffset8: Wg,
  xlOffset9: qg,
  xlOffset10: Kg,
  xlOffset11: Gg,
  xlOffset12: Vg,
  xlOrderFirst: Yg,
  xlOrderLast: Xg,
  xlOrder0: Zg,
  xlOrder1: Jg,
  xlOrder2: Qg,
  xlOrder3: e0,
  xlOrder4: t0,
  xlOrder5: n0,
  xlOrder6: r0,
  xlOrder7: o0,
  xlOrder8: s0,
  xlOrder9: a0,
  xlOrder10: l0,
  xlOrder11: i0,
  xlOrder12: c0,
  xxSize1: d0,
  xxSize2: u0,
  xxSize3: f0,
  xxSize4: p0,
  xxSize5: h0,
  xxSize6: m0,
  xxSize7: _0,
  xxSize8: g0,
  xxSize9: y0,
  xxSize10: b0,
  xxSize11: x0,
  xxSize12: v0,
  xxOffset0: w0,
  xxOffset1: k0,
  xxOffset2: N0,
  xxOffset3: $0,
  xxOffset4: S0,
  xxOffset5: O0,
  xxOffset6: E0,
  xxOffset7: T0,
  xxOffset8: C0,
  xxOffset9: M0,
  xxOffset10: A0,
  xxOffset11: D0,
  xxOffset12: I0,
  xxOrderFirst: z0,
  xxOrderLast: L0,
  xxOrder0: P0,
  xxOrder1: R0,
  xxOrder2: j0,
  xxOrder3: B0,
  xxOrder4: F0,
  xxOrder5: H0,
  xxOrder6: U0,
  xxOrder7: W0,
  xxOrder8: q0,
  xxOrder9: K0,
  xxOrder10: G0,
  xxOrder11: V0,
  xxOrder12: Y0
}, X0 = [
  ["", "size", "offset", "order"],
  ["xs", "sizeXs", "offsetXs", "orderXs"],
  ["sm", "sizeSm", "offsetSm", "orderSm"],
  ["md", "sizeMd", "offsetMd", "orderMd"],
  ["lg", "sizeLg", "offsetLg", "orderLg"],
  ["xl", "sizeXl", "offsetXl", "orderXl"],
  ["xx", "sizeXx", "offsetXx", "orderXx"]
];
function Z0(e, t) {
  if (!Number.isInteger(t) || t < 1 || t > 12)
    throw new RangeError(
      `Column property ${e} value should be between 1 and 12.`
    );
}
function J0(e, t) {
  if (!Number.isInteger(t) || t < 0 || t > 12)
    throw new RangeError(
      `Column property ${e} value should be between 0 and 12.`
    );
}
function Q0(e, t) {
  if (!Number.isInteger(t) || t < 0 || t > 12)
    throw new RangeError(
      `Column property ${e} value should be between 0 and 12 or first/last.`
    );
}
function ey(e, t, n) {
  return t === "first" ? `${e}OrderFirst` : t === "last" ? `${e}OrderLast` : (Q0(n, t), `${e}Order${t}`);
}
function zS({ className: e, style: t, ...n }) {
  const r = [go.column], a = { ...t };
  for (const [D, P, L, E] of X0) {
    const C = n[P], M = n[L], T = n[E];
    if (C != null) {
      Z0(P, C);
      const A = go[`${D}Size${C}`];
      A && r.push(A);
    }
    if (M != null) {
      J0(L, M);
      const A = go[`${D}Offset${M}`];
      A && r.push(A);
    }
    if (T != null) {
      const A = go[ey(D, T, E)];
      A && r.push(A);
    }
  }
  const {
    size: i,
    offset: d,
    sizeXs: s,
    offsetXs: l,
    sizeSm: c,
    offsetSm: u,
    sizeMd: p,
    offsetMd: g,
    sizeLg: m,
    offsetLg: y,
    sizeXl: h,
    offsetXl: x,
    sizeXx: _,
    offsetXx: f,
    order: b,
    orderXs: S,
    orderSm: v,
    orderMd: N,
    orderLg: w,
    orderXl: $,
    orderXx: k,
    ...I
  } = n;
  return /* @__PURE__ */ o(
    "div",
    {
      className: [...r, e].filter(Boolean).join(" "),
      style: a,
      ...I
    }
  );
}
const ty = "_stack_bmbbp_1", Wr = {
  stack: ty,
  "dir-row": "_dir-row_bmbbp_6",
  "dir-row-reverse": "_dir-row-reverse_bmbbp_10",
  "dir-column": "_dir-column_bmbbp_14",
  "dir-column-reverse": "_dir-column-reverse_bmbbp_18",
  "wrap-nowrap": "_wrap-nowrap_bmbbp_22",
  "wrap-wrap-reverse": "_wrap-wrap-reverse_bmbbp_26",
  "align-start": "_align-start_bmbbp_30",
  "align-center": "_align-center_bmbbp_34",
  "align-end": "_align-end_bmbbp_38",
  "align-stretch": "_align-stretch_bmbbp_42",
  "align-baseline": "_align-baseline_bmbbp_46",
  "align-normal": "_align-normal_bmbbp_50",
  "justify-start": "_justify-start_bmbbp_54",
  "justify-center": "_justify-center_bmbbp_58",
  "justify-end": "_justify-end_bmbbp_62",
  "justify-between": "_justify-between_bmbbp_66",
  "justify-around": "_justify-around_bmbbp_70",
  "justify-evenly": "_justify-evenly_bmbbp_74",
  "justify-normal": "_justify-normal_bmbbp_78",
  "justify-space-between": "_justify-space-between_bmbbp_85",
  "justify-space-around": "_justify-space-around_bmbbp_89",
  "justify-space-evenly": "_justify-space-evenly_bmbbp_93"
};
function ua(e) {
  return e === !1 || e === "nowrap" ? "nowrap" : e === "wrap-reverse" ? "wrap-reverse" : "wrap";
}
function LS({
  orientation: e = "vertical",
  reverse: t = !1,
  wrap: n = !0,
  gap: r = 16,
  align: a,
  justify: i,
  className: d,
  style: s,
  ...l
}) {
  const c = e === "horizontal" ? t ? "row-reverse" : "row" : t ? "column-reverse" : "column", u = {
    ...r != null ? { gap: Eo(r) } : {},
    ...s
  };
  return /* @__PURE__ */ o(
    "div",
    {
      className: [
        Wr.stack,
        Wr[`dir-${c}`],
        ua(n) !== "wrap" ? Wr[`wrap-${ua(n)}`] : null,
        a != null ? Wr[`align-${a}`] : null,
        i != null ? Wr[`justify-${i}`] : null,
        d
      ].filter(Boolean).join(" "),
      style: u,
      ...l
    }
  );
}
const ny = "_autogrid_16x9f_1", ry = {
  autogrid: ny
};
function PS({
  min: e = 240,
  gap: t = 12,
  className: n,
  style: r,
  visible: a = !0,
  ...i
}) {
  if (a === !1) return null;
  const d = {
    // Keep --dx-autogrid-min in sync so the track math follows the prop.
    "--dx-autogrid-min": typeof e == "number" ? `${e}px` : e,
    ...t != null ? { gap: Eo(t) } : {},
    ...r
  };
  return /* @__PURE__ */ o(
    "div",
    {
      className: [ry.autogrid, n].filter(Boolean).join(" "),
      style: d,
      ...i
    }
  );
}
const oy = "_layout_fxvw1_1", sy = "_row_fxvw1_7", ay = "_grid_fxvw1_21", ly = "_gridRight_fxvw1_27", iy = "_gridHeader_fxvw1_31", cy = "_gridFooter_fxvw1_36", dy = "_gridContents_fxvw1_41", uy = "_gridBody_fxvw1_45", Ln = {
  layout: oy,
  row: sy,
  grid: ay,
  gridRight: ly,
  gridHeader: iy,
  gridFooter: cy,
  gridContents: dy,
  gridBody: uy
}, fy = "_footer_3be5w_1", py = "_sticky_3be5w_9", fa = {
  footer: fy,
  sticky: py
};
function hy({
  sticky: e = !1,
  className: t,
  children: n,
  ...r
}) {
  return /* @__PURE__ */ o(
    "footer",
    {
      className: [fa.footer, e ? fa.sticky : null, t].filter(Boolean).join(" "),
      ...r,
      children: n
    }
  );
}
const my = "_header_1tw8b_1", _y = "_sticky_1tw8b_9", pa = {
  header: my,
  sticky: _y
};
function gy({
  sticky: e = !1,
  className: t,
  children: n,
  ...r
}) {
  return /* @__PURE__ */ o(
    "header",
    {
      className: [pa.header, e ? pa.sticky : null, t].filter(Boolean).join(" "),
      ...r,
      children: n
    }
  );
}
const yy = "_sidebar_175d5_1", by = "_sticky_175d5_23", xy = "_left_175d5_41", vy = "_right_175d5_45", wy = "_start_175d5_50", ky = "_end_175d5_54", Ny = "_fullHeight_175d5_60", $y = "_collapsed_175d5_64", Sy = "_responsive_175d5_72", Oy = "_overlay_175d5_80", Ey = "_mask_175d5_108", Yn = {
  sidebar: yy,
  sticky: by,
  left: xy,
  right: vy,
  start: wy,
  end: ky,
  fullHeight: Ny,
  collapsed: $y,
  responsive: Sy,
  overlay: Oy,
  mask: Ey
};
function Ty({
  position: e = "left",
  expanded: t = !0,
  responsive: n = !1,
  overlay: r = !1,
  fullHeight: a = !1,
  sticky: i = !1,
  onClose: d,
  className: s,
  children: l,
  ...c
}) {
  return ve(() => {
    if (!r || !t || d == null) return;
    const u = (p) => {
      p.key === "Escape" && d();
    };
    return document.addEventListener("keydown", u), () => document.removeEventListener("keydown", u);
  }, [r, t, d]), /* @__PURE__ */ z(tt, { children: [
    r && t ? /* @__PURE__ */ o(
      "div",
      {
        className: `${Yn.mask} se-layout-mask`,
        "aria-hidden": "true",
        onClick: d
      }
    ) : null,
    /* @__PURE__ */ o(
      "aside",
      {
        className: [
          Yn.sidebar,
          Yn[e],
          t ? null : Yn.collapsed,
          n ? Yn.responsive : null,
          r ? [Yn.overlay, "se-sidebar--overlay"] : null,
          a ? Yn.fullHeight : null,
          i && !r && !a ? Yn.sticky : null,
          s
        ].flat().filter(Boolean).join(" "),
        ...c,
        children: l
      }
    )
  ] });
}
function RS(e) {
  if (e.bare === !0)
    return /* @__PURE__ */ o(tt, { children: e.children });
  const { className: t, children: n, ...r } = e, a = [], i = [], d = [], s = [], l = [], c = [];
  to.forEach(n, (g) => {
    if (!Wt(g)) {
      d.push(g);
      return;
    }
    if (g.type === gy)
      a.push(g);
    else if (g.type === hy)
      i.push(g);
    else if (g.type === Ty) {
      const m = g, y = m.props.position;
      c.push(m), (y === "right" || y === "end" ? l : s).push(m);
    } else
      d.push(g);
  });
  const u = c.length === 1 && c[0]?.props.fullHeight === !0 ? c[0] : null, p = u != null && (u.props.position === "right" || u.props.position === "end");
  if (u) {
    const g = p ? l : s;
    return /* @__PURE__ */ z(
      "div",
      {
        className: [
          Ln.layout,
          Ln.grid,
          p ? Ln.gridRight : null,
          t
        ].filter(Boolean).join(" "),
        ...r,
        children: [
          a.length > 0 && /* @__PURE__ */ o("div", { className: Ln.gridHeader, children: a }),
          /* @__PURE__ */ z("div", { className: Ln.gridContents, children: [
            g,
            /* @__PURE__ */ o("div", { className: Ln.gridBody, children: d })
          ] }),
          i.length > 0 && /* @__PURE__ */ o("div", { className: Ln.gridFooter, children: i })
        ]
      }
    );
  }
  return /* @__PURE__ */ z(
    "div",
    {
      className: [Ln.layout, t].filter(Boolean).join(" "),
      ...r,
      children: [
        a,
        /* @__PURE__ */ z("div", { className: Ln.row, children: [
          s,
          d,
          l
        ] }),
        i
      ]
    }
  );
}
const Cy = "_body_1ge00_4", My = "_bare_1ge00_12", ha = {
  body: Cy,
  bare: My
};
function jS({
  as: e = "main",
  padded: t = !0,
  className: n,
  children: r,
  ...a
}) {
  return /* @__PURE__ */ o(
    e,
    {
      className: [ha.body, t ? null : ha.bare, n].filter(Boolean).join(" "),
      ...a,
      children: r
    }
  );
}
const Ay = "_toggle_lxnk5_1", Dy = {
  toggle: Ay
};
function BS({
  icon: e = "menu",
  label: t = "Toggle sidebar",
  className: n,
  type: r = "button",
  children: a,
  ...i
}) {
  return /* @__PURE__ */ o(
    "button",
    {
      type: r,
      "aria-label": t,
      className: [Dy.toggle, n].filter(Boolean).join(" "),
      ...i,
      children: a ?? /* @__PURE__ */ o(Ce, { icon: e, size: 20 })
    }
  );
}
const Iy = "_track_14127_1", zy = "_bar_14127_31", Ly = "_primary_14127_39", Py = "_success_14127_43", Ry = "_warning_14127_47", jy = "_danger_14127_51", By = "_indeterminate_14127_149", Fy = "_circular_14127_163", Hy = "_fill_14127_203", rn = {
  track: Iy,
  "linear-xs": "_linear-xs_14127_11",
  "linear-sm": "_linear-sm_14127_15",
  "linear-md": "_linear-md_14127_19",
  "linear-lg": "_linear-lg_14127_23",
  "linear-xl": "_linear-xl_14127_27",
  bar: zy,
  primary: Ly,
  success: Py,
  warning: Ry,
  danger: jy,
  "shade-lighter": "_shade-lighter_14127_133",
  "shade-light": "_shade-light_14127_133",
  "shade-dark": "_shade-dark_14127_141",
  "shade-darker": "_shade-darker_14127_145",
  indeterminate: By,
  "se-progress-slide": "_se-progress-slide_14127_1",
  circular: Fy,
  "circular-xs": "_circular-xs_14127_169",
  "circular-sm": "_circular-sm_14127_174",
  "circular-md": "_circular-md_14127_179",
  "circular-lg": "_circular-lg_14127_184",
  "circular-xl": "_circular-xl_14127_189",
  fill: Hy,
  "se-progress-spin": "_se-progress-spin_14127_1"
};
function FS({
  value: e = 0,
  max: t = 100,
  severity: n = "primary",
  shade: r,
  indeterminate: a = !1,
  variant: i = "linear",
  size: d = "md",
  className: s,
  visible: l = !0,
  ...c
}) {
  if (l === !1) return null;
  const u = t > 0 ? Math.min(t, Math.max(0, e)) : 0, p = t > 0 ? u / t * 100 : 0;
  if (i === "circular") {
    const m = typeof d == "string", y = 2, h = 10.5, x = 2 * Math.PI * h, _ = x * (a ? 0.75 : 1), f = a ? 0 : x * (1 - p / 100), b = eo(r);
    return /* @__PURE__ */ z(
      "svg",
      {
        width: m ? void 0 : d,
        height: m ? void 0 : d,
        viewBox: "0 0 24 24",
        role: "progressbar",
        "aria-label": c["aria-label"],
        "aria-labelledby": c["aria-labelledby"],
        "aria-valuenow": a ? void 0 : Math.round(u),
        "aria-valuemin": 0,
        "aria-valuemax": t,
        ...c,
        className: [
          rn.circular,
          rn[n],
          b ? rn[b] : null,
          m ? rn[`circular-${d}`] : null,
          a ? rn.indeterminate : null,
          s
        ].filter(Boolean).join(" "),
        children: [
          /* @__PURE__ */ o(
            "circle",
            {
              className: rn.track,
              cx: 12,
              cy: 12,
              r: h,
              strokeWidth: y
            }
          ),
          /* @__PURE__ */ o(
            "circle",
            {
              className: rn.fill,
              cx: 12,
              cy: 12,
              r: h,
              strokeWidth: y,
              strokeDasharray: `${_} ${x}`,
              strokeDashoffset: f
            }
          )
        ]
      }
    );
  }
  const g = eo(r);
  return /* @__PURE__ */ o(
    "div",
    {
      role: "progressbar",
      "aria-valuenow": a ? void 0 : Math.round(u),
      "aria-valuemin": 0,
      "aria-valuemax": t,
      className: [
        rn.track,
        rn[n],
        g ? rn[g] : null,
        typeof d == "string" ? rn[`linear-${d}`] : null,
        a ? rn.indeterminate : null,
        s
      ].filter(Boolean).join(" "),
      ...c,
      children: /* @__PURE__ */ o(
        "div",
        {
          className: rn.bar,
          style: a ? void 0 : { width: `${p}%` }
        }
      )
    }
  );
}
function Uy(e) {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia(e).matches;
}
function Lo(e) {
  const [t, n] = V(() => Uy(e));
  return ve(() => {
    if (typeof window > "u" || typeof window.matchMedia != "function")
      return;
    const r = window.matchMedia(e);
    n(r.matches);
    const a = (i) => n(i.matches);
    return typeof r.addEventListener == "function" ? (r.addEventListener("change", a), () => r.removeEventListener("change", a)) : (r.addListener(a), () => r.removeListener(a));
  }, [e]), t;
}
const Wy = "_pressed_171j7_8", qy = {
  pressed: Wy
}, Ky = ct(
  function({
    pressed: t,
    defaultPressed: n = !1,
    onChange: r,
    toggleVariant: a,
    toggleSeverity: i = "primary",
    toggleShade: d = "darker",
    toggleContent: s,
    size: l = "md",
    className: c,
    onClick: u,
    children: p,
    variant: g,
    severity: m,
    shade: y,
    ...h
  }, x) {
    const [_, f] = V(n), b = t ?? _, S = (v) => {
      const N = !b;
      t === void 0 && f(N), r?.(N), u?.(v);
    };
    return /* @__PURE__ */ o(
      cn,
      {
        ...h,
        ref: x,
        variant: b && a ? a : g,
        severity: b ? i : m,
        shade: b ? d : y,
        size: l,
        "aria-pressed": b,
        className: [b ? qy.pressed : null, c].filter(Boolean).join(" "),
        onClick: S,
        children: b && s !== void 0 ? s : p
      }
    );
  }
), Va = "dx-theme";
function Gy(e) {
  const t = e === void 0 ? Va : e;
  if (!(t === null || typeof localStorage > "u"))
    try {
      const n = localStorage.getItem(t);
      return n === "light" || n === "dark" || n === "system" ? n : void 0;
    } catch {
      return;
    }
}
function Vy(e, t) {
  const n = e === void 0 ? Va : e;
  if (!(n === null || typeof localStorage > "u"))
    try {
      localStorage.setItem(n, t);
    } catch {
    }
}
function HS({
  value: e,
  defaultValue: t,
  storageKey: n,
  onChange: r,
  label: a = "Dark mode",
  id: i,
  className: d,
  size: s
}) {
  const l = Lo("(prefers-color-scheme: dark)"), [c, u] = V(void 0), p = e !== void 0, g = e ?? c ?? Gy(n) ?? t ?? "system", m = g === "system" ? l ? "dark" : "light" : g;
  return ve(() => {
    if (!p) {
      if (g === "system") {
        delete document.documentElement.dataset.theme;
        return;
      }
      document.documentElement.dataset.theme = g;
    }
  }, [g, p]), /* @__PURE__ */ o(
    Ky,
    {
      id: i,
      size: s,
      className: d,
      "aria-label": a,
      variant: "text",
      severity: "base",
      pressed: m === "dark",
      onChange: (h) => {
        const x = h ? "dark" : "light";
        p || (u(x), Vy(n, x)), r?.(x);
      },
      toggleContent: /* @__PURE__ */ o(Ce, { icon: "light_mode", size: s ?? "md" }),
      children: /* @__PURE__ */ o(Ce, { icon: "dark_mode", size: s ?? "md" })
    }
  );
}
const Ya = "dx-palette", Xa = "dx-theme", ls = "data-palette", is = "data-theme", cs = /* @__PURE__ */ new Set();
function Yy() {
  if (typeof document > "u") return { theme: null, appearance: null };
  const e = document.documentElement.getAttribute(ls), t = document.documentElement.getAttribute(is);
  return {
    theme: e,
    appearance: t === "light" || t === "dark" ? t : null
  };
}
function ws(e) {
  typeof document > "u" || (e.theme == null ? document.documentElement.removeAttribute(ls) : document.documentElement.setAttribute(ls, e.theme), e.appearance == null ? document.documentElement.removeAttribute(is) : document.documentElement.setAttribute(is, e.appearance));
}
function Za(e, t) {
  try {
    if (typeof localStorage > "u") return;
    t == null ? localStorage.removeItem(e) : localStorage.setItem(e, t);
  } catch {
  }
}
function ma(e) {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(e);
  } catch {
    return null;
  }
}
let _a = !1;
function Cr() {
  const e = Yy();
  if (!_a) {
    _a = !0;
    const t = ma(Ya), n = ma(Xa), r = e.appearance ?? (n === "light" || n === "dark" ? n : null), a = { theme: e.theme ?? t, appearance: r };
    return (a.theme != null || a.appearance != null) && ws(a), a;
  }
  return e;
}
function Ja() {
  const e = Cr();
  cs.forEach((t) => t({ ...e }));
}
function ga(e) {
  return cs.add(e), () => {
    cs.delete(e);
  };
}
function US() {
  return Cr().theme;
}
function Xy(e) {
  const t = Cr();
  t.theme !== e && (t.theme = e, ws(t), Za(Ya, e), Ja());
}
function WS() {
  return Cr().appearance;
}
function Zy(e) {
  const t = Cr();
  t.appearance !== e && (t.appearance = e, ws(t), Za(Xa, e), Ja());
}
function qS() {
  const [, e] = V(0);
  ve(() => ga(() => e((n) => n + 1)), []);
  const t = Cr();
  return {
    theme: t.theme,
    appearance: t.appearance,
    setTheme: Xy,
    setAppearance: Zy,
    subscribe: ga
  };
}
function Jy(e) {
  const t = new TextEncoder().encode(e), n = t.length * 8, r = ((t.length + 8 >> 6) + 1) * 64, a = new Uint8Array(r);
  a.set(t), a[t.length] = 128;
  const i = new DataView(a.buffer);
  i.setUint32(r - 8, n >>> 0, !0), i.setUint32(r - 4, Math.floor(n / 4294967296), !0);
  const d = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21], s = Array.from(
    { length: 64 },
    (h, x) => Math.floor(Math.abs(Math.sin(x + 1)) * 4294967296)
  ), l = (h, x) => h + x | 0, c = (h, x) => h << x | h >>> 32 - x;
  let u = 1732584193, p = 4023233417, g = 2562383102, m = 271733878;
  for (let h = 0; h < r; h += 64) {
    const x = [];
    for (let v = 0; v < 16; v += 1)
      x.push(i.getUint32(h + v * 4, !0));
    let _ = u, f = p, b = g, S = m;
    for (let v = 0; v < 64; v += 1) {
      let N, w;
      v < 16 ? (N = f & b | ~f & S, w = v) : v < 32 ? (N = S & f | ~S & b, w = (5 * v + 1) % 16) : v < 48 ? (N = f ^ b ^ S, w = (3 * v + 5) % 16) : (N = b ^ (f | ~S), w = 7 * v % 16), N = l(l(l(N, _), s[v]), x[w]), _ = S, S = b, b = f, f = l(f, c(N, d[Math.floor(v / 16) * 4 + v % 4]));
    }
    u = l(u, _), p = l(p, f), g = l(g, b), m = l(m, S);
  }
  const y = (h) => {
    let x = "";
    for (let _ = 0; _ < 4; _ += 1)
      x += `0${(h >>> _ * 8 & 255).toString(16)}`.slice(-2);
    return x;
  };
  return y(u) + y(p) + y(g) + y(m);
}
const Qy = "_avatar_1mhfr_1", eb = "_xs_1mhfr_12", tb = "_sm_1mhfr_18", nb = "_md_1mhfr_24", rb = "_lg_1mhfr_30", ob = "_xl_1mhfr_36", sb = "_initials_1mhfr_42", ab = "_image_1mhfr_57", lb = "_status_1mhfr_64", ib = "_online_1mhfr_84", cb = "_offline_1mhfr_88", db = "_away_1mhfr_92", br = {
  avatar: Qy,
  xs: eb,
  sm: tb,
  md: nb,
  lg: rb,
  xl: ob,
  initials: sb,
  image: ab,
  status: lb,
  online: ib,
  offline: cb,
  away: db
}, Qo = {
  xs: 20,
  sm: 28,
  md: 36,
  lg: 44,
  xl: 52
}, No = [
  "var(--dx-palette-0-color)",
  "var(--dx-palette-1-color)",
  "var(--dx-palette-2-color)",
  "var(--dx-palette-3-color)",
  "var(--dx-palette-4-color)",
  "var(--dx-palette-5-color)"
];
function ub(e) {
  return e.split(/\s+/).filter(Boolean).slice(0, 2).map((t) => t[0]?.toUpperCase() ?? "").join("");
}
function fb(e) {
  let t = 0;
  for (let n = 0; n < e.length; n += 1)
    t = t * 31 + e.charCodeAt(n) >>> 0;
  return No[t % No.length] ?? No[0];
}
function KS({
  name: e,
  src: t,
  email: n,
  gravatarDefault: r = "retro",
  gravatarRating: a = "g",
  alt: i,
  size: d = "md",
  status: s,
  className: l
}) {
  const c = Ee(() => e ? ub(e) : "?", [e]), u = Ee(() => e ? fb(e) : No[0], [e]), p = Ee(() => {
    if (t != null || n == null) return;
    const S = n.trim().toLowerCase();
    return S === "" ? void 0 : `https://secure.gravatar.com/avatar/${Jy(S)}?d=${r}&s=${Qo[d]}&r=${a}`;
  }, [t, n, r, a, d]), g = t ?? p, [m, y] = V(null), h = g != null && m !== g, x = h && i === "", _ = i ?? e ?? "avatar", f = s ? `${_}, ${s}` : _, b = h ? (
    // onError here is load handling, not interaction — no mouse or
    // keyboard listener is attached to the image.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    /* @__PURE__ */ o(
      "img",
      {
        className: br.image,
        src: g,
        alt: x ? "" : s ? f : _,
        width: Qo[d],
        height: Qo[d],
        loading: "lazy",
        decoding: "async",
        onError: () => y(g ?? null)
      }
    )
  ) : /* @__PURE__ */ o(
    "span",
    {
      "aria-hidden": "true",
      className: br.initials,
      style: { background: u },
      children: c
    }
  );
  return /* @__PURE__ */ z(
    "span",
    {
      className: [
        br.avatar,
        br[d],
        s ? br[s] : null,
        l
      ].filter(Boolean).join(" "),
      role: h ? void 0 : "img",
      "aria-label": h ? void 0 : f,
      children: [
        b,
        s && /* @__PURE__ */ o("span", { className: br.status, "aria-hidden": "true" })
      ]
    }
  );
}
const pb = "_root_zzwfz_1", hb = "_left_zzwfz_6", mb = "_right_zzwfz_7", _b = "_panel_zzwfz_12", gb = "_bottom_zzwfz_20", yb = "_tabList_zzwfz_24", bb = "_underline_zzwfz_53", xb = "_pills_zzwfz_72", vb = "_tab_zzwfz_24", wb = "_active_zzwfz_113", kb = "_disabled_zzwfz_139", Pn = {
  root: pb,
  left: hb,
  right: mb,
  panel: _b,
  bottom: gb,
  tabList: yb,
  underline: bb,
  pills: xb,
  tab: vb,
  active: wb,
  disabled: kb
};
function GS({
  items: e,
  value: t,
  defaultValue: n,
  onChange: r,
  variant: a = "underline",
  position: i = "top",
  className: d,
  ariaLabel: s,
  ariaLabelledBy: l
}) {
  const c = ft(), u = oe(null), [p, g] = V(
    n ?? e[0]?.key ?? ""
  ), m = t ?? p, y = i === "left" || i === "right", h = (f) => {
    g(f), r?.(f);
  }, x = (f) => {
    const b = e.filter((N) => !N.disabled), S = b.findIndex((N) => N.key === m);
    let v = -1;
    f.key === "ArrowRight" || y && f.key === "ArrowDown" ? v = (S + 1) % b.length : f.key === "ArrowLeft" || y && f.key === "ArrowUp" ? v = (S - 1 + b.length) % b.length : f.key === "Home" ? v = 0 : f.key === "End" && (v = b.length - 1), v >= 0 && (f.preventDefault(), u.current?.querySelector(
      `[data-tab-key="${CSS.escape(b[v]?.key ?? "")}"]`
    )?.focus(), h(b[v]?.key ?? ""));
  }, _ = e.find((f) => f.key === m);
  return /* @__PURE__ */ z(
    "div",
    {
      className: [Pn.root, Pn[i], d].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ o(
          "div",
          {
            ref: u,
            role: "tablist",
            "aria-label": s,
            "aria-labelledby": l,
            tabIndex: -1,
            className: [Pn.tabList, Pn[a], Pn[i]].filter(Boolean).join(" "),
            onKeyDown: x,
            children: e.map((f) => {
              const b = f.key === m;
              return /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  role: "tab",
                  id: `${c}-tab-${f.key}`,
                  "data-tab-key": f.key,
                  "aria-selected": b,
                  "aria-controls": `${c}-panel-${f.key}`,
                  tabIndex: b ? 0 : -1,
                  disabled: f.disabled,
                  className: [
                    Pn.tab,
                    b ? Pn.active : null,
                    f.disabled ? Pn.disabled : null
                  ].filter(Boolean).join(" "),
                  onClick: () => h(f.key),
                  children: f.label
                },
                f.key
              );
            })
          }
        ),
        _ && /* @__PURE__ */ o(
          "div",
          {
            role: "tabpanel",
            id: `${c}-panel-${_.key}`,
            "aria-labelledby": `${c}-tab-${_.key}`,
            className: Pn.panel,
            children: _.content
          }
        )
      ]
    }
  );
}
const Nb = "_root_1l1j2_1", $b = "_item_1l1j2_9", Sb = "_heading_1l1j2_13", Ob = "_trigger_1l1j2_17", Eb = "_disabled_1l1j2_34", Tb = "_title_1l1j2_48", Cb = "_chevron_1l1j2_52", Mb = "_open_1l1j2_59", Ab = "_content_1l1j2_63", Rn = {
  root: Nb,
  item: $b,
  heading: Sb,
  trigger: Ob,
  disabled: Eb,
  title: Tb,
  chevron: Cb,
  open: Mb,
  content: Ab
};
function VS({
  items: e,
  multiple: t = !1,
  value: n,
  defaultValue: r,
  onChange: a,
  className: i
}) {
  const d = ft(), [s, l] = V(
    r ?? []
  ), c = n ?? s, u = (p) => {
    const g = c.includes(p) ? c.filter((m) => m !== p) : t ? [...c, p] : [p];
    l(g), a?.(g);
  };
  return /* @__PURE__ */ o("div", { className: [Rn.root, i].filter(Boolean).join(" "), children: e.map((p) => {
    const g = c.includes(p.key), m = `${d}-panel-${p.key}`, y = `${d}-trigger-${p.key}`;
    return /* @__PURE__ */ z("div", { className: Rn.item, children: [
      /* @__PURE__ */ o("h3", { className: Rn.heading, children: /* @__PURE__ */ z(
        "button",
        {
          type: "button",
          id: y,
          "aria-expanded": g,
          "aria-controls": m,
          disabled: p.disabled,
          className: [
            Rn.trigger,
            p.disabled ? Rn.disabled : null
          ].filter(Boolean).join(" "),
          onClick: () => u(p.key),
          children: [
            /* @__PURE__ */ o("span", { className: Rn.title, children: p.title }),
            /* @__PURE__ */ o(
              "span",
              {
                className: [Rn.chevron, g ? Rn.open : null].filter(Boolean).join(" "),
                "aria-hidden": "true",
                children: /* @__PURE__ */ o(Ce, { icon: "keyboard_arrow_down", size: 12 })
              }
            )
          ]
        }
      ) }),
      /* @__PURE__ */ o(
        "div",
        {
          id: m,
          role: "region",
          "aria-labelledby": y,
          hidden: !g,
          className: Rn.content,
          children: p.content
        }
      )
    ] }, p.key);
  }) });
}
const Db = "_textarea_1ljef_1", Ib = "_invalid_1ljef_27", zb = "_xs_1ljef_48", Lb = "_sm_1ljef_53", Pb = "_md_1ljef_58", Rb = "_lg_1ljef_63", jb = "_xl_1ljef_68", yo = {
  textarea: Db,
  invalid: Ib,
  xs: zb,
  sm: Lb,
  md: Pb,
  lg: Rb,
  xl: jb,
  "resize-none": "_resize-none_1ljef_73",
  "resize-vertical": "_resize-vertical_1ljef_77",
  "resize-horizontal": "_resize-horizontal_1ljef_81",
  "resize-both": "_resize-both_1ljef_85"
}, YS = ct(
  function({ size: t = "md", resize: n = "none", invalid: r = !1, className: a, ...i }, d) {
    return /* @__PURE__ */ o(
      "textarea",
      {
        ref: d,
        "data-size": t,
        className: [
          yo.textarea,
          yo[t],
          yo[`resize-${n}`],
          r ? yo.invalid : null,
          a
        ].filter(Boolean).join(" "),
        "aria-invalid": r || void 0,
        ...i
      }
    );
  }
), Bb = "_root_1prd1_1", Fb = "_trigger_1prd1_9", Hb = "_invalid_1prd1_40", Ub = "_placeholder_1prd1_61", Wb = "_label_1prd1_68", qb = "_chevron_1prd1_74", Kb = "_chevronOpen_1prd1_84", Gb = "_menu_1prd1_88", Vb = "_menuUp_1prd1_105", Yb = "_option_1prd1_110", Xb = "_disabled_1prd1_121", Zb = "_active_1prd1_125", Jb = "_selected_1prd1_126", Qb = "_header_1prd1_136", ex = "_xs_1prd1_143", tx = "_sm_1prd1_149", nx = "_md_1prd1_155", rx = "_lg_1prd1_161", ox = "_xl_1prd1_167", It = {
  root: Bb,
  trigger: Fb,
  invalid: Hb,
  placeholder: Ub,
  label: Wb,
  chevron: qb,
  chevronOpen: Kb,
  menu: Gb,
  menuUp: Vb,
  option: Yb,
  disabled: Xb,
  active: Zb,
  selected: Jb,
  header: Qb,
  xs: ex,
  sm: tx,
  md: nx,
  lg: rx,
  xl: ox
}, sx = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`;
function XS({
  options: e = [],
  value: t,
  defaultValue: n,
  onChange: r,
  placeholder: a = "Select…",
  size: i = "md",
  invalid: d = !1,
  disabled: s = !1,
  className: l,
  ...c
}) {
  const u = ft(), p = `${u}-listbox`, g = oe(null), m = oe(null), y = oe(null), h = oe(!1), [x, _] = V(
    n
  ), [f, b] = V(!1), [S, v] = V(!1), N = t ?? x, w = e.map(
    (T, A) => T.label === "" || T.disabled ? -1 : A
  ).filter((T) => T >= 0), $ = e.findIndex(
    (T) => T.value === N
  ), [k, I] = V(
    () => w.includes(0) ? 0 : w[0] ?? -1
  ), D = K(() => {
    if (s) return;
    const T = $ >= 0 && w.includes($) ? $ : w[0];
    I(T ?? -1);
    const A = m.current;
    if (A) {
      const R = A.getBoundingClientRect(), W = window.innerHeight - R.bottom;
      v(W < 280 && R.top > W);
    } else
      v(!1);
    b(!0);
  }, [s, $, w]), P = K(() => {
    b(!1), v(!1), m.current?.focus();
  }, []);
  ve(() => {
    if (!f) return;
    const T = (A) => {
      g.current && !g.current.contains(A.target) && b(!1);
    };
    return document.addEventListener("mousedown", T), () => document.removeEventListener("mousedown", T);
  }, [f]), Jr(() => {
    if (!f) return;
    h.current = !1;
    const T = y.current;
    if (!(!T || typeof T.showPopover != "function")) {
      try {
        T.showPopover();
      } catch {
      }
      return () => {
        if (h.current = !0, typeof T.hidePopover == "function" && typeof T.matches == "function" && T.matches(":popover-open"))
          try {
            T.hidePopover();
          } catch {
          }
      };
    }
  }, [f]);
  const L = (T) => {
    _(T), r?.(T), b(!1), v(!1), m.current?.focus();
  }, E = (T) => {
    if (w.length === 0) return;
    const A = w.includes(k) ? w.indexOf(k) : 0, R = w[(A + T + w.length) % w.length];
    R != null && I(R);
  }, C = (T) => {
    if (!f) {
      T.key === "ArrowDown" && (T.preventDefault(), D());
      return;
    }
    switch (T.key) {
      case "ArrowDown":
        T.preventDefault(), E(1);
        break;
      case "ArrowUp":
        T.preventDefault(), E(-1);
        break;
      case "Home":
        T.preventDefault(), w[0] != null && I(w[0]);
        break;
      case "End":
        T.preventDefault(), w[w.length - 1] != null && I(w[w.length - 1]);
        break;
      case "Enter":
      case " ":
        T.preventDefault(), k >= 0 && e[k] && w.includes(k) && L(e[k]?.value ?? "");
        break;
      case "Escape":
        T.preventDefault(), P();
        break;
      case "Tab":
        b(!1);
        break;
    }
  }, M = e.find(
    (T) => T.value === N
  );
  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- delegates keyboard handling to the trigger and popup; the root has no click semantics of its own
    /* @__PURE__ */ z(
      "div",
      {
        ref: g,
        className: [It.root, l].filter(Boolean).join(" "),
        onKeyDown: C,
        children: [
          /* @__PURE__ */ z(
            "button",
            {
              ref: m,
              type: "button",
              role: "combobox",
              "aria-haspopup": "listbox",
              "aria-expanded": f,
              "aria-controls": p,
              "aria-invalid": d || void 0,
              disabled: s,
              className: [
                It.trigger,
                It[i],
                f ? It.open : null,
                d ? It.invalid : null
              ].filter(Boolean).join(" "),
              onClick: () => f ? b(!1) : D(),
              ...c,
              children: [
                /* @__PURE__ */ o("span", { className: M ? It.label : It.placeholder, children: M ? M.label : a }),
                /* @__PURE__ */ o(
                  "span",
                  {
                    className: [It.chevron, f ? It.chevronOpen : null].filter(Boolean).join(" "),
                    style: { backgroundImage: sx },
                    "aria-hidden": "true"
                  }
                )
              ]
            }
          ),
          f && /* @__PURE__ */ o(
            "div",
            {
              ref: y,
              id: p,
              popover: typeof HTMLElement < "u" && "showPopover" in HTMLElement.prototype ? "auto" : void 0,
              onToggle: (T) => {
                T.newState === "closed" && !h.current && (b(!1), v(!1));
              },
              role: "listbox",
              "aria-activedescendant": k >= 0 ? `${u}-option-${k}` : void 0,
              tabIndex: -1,
              className: [It.menu, S ? It.menuUp : null].filter(Boolean).join(" "),
              children: e.map(
                (T, A) => T.label === "" ? /* @__PURE__ */ o(
                  "div",
                  {
                    className: It.header,
                    role: "presentation",
                    children: T.value
                  },
                  T.value
                ) : (
                  // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- Enter/Space select the active option via the root keydown handler
                  /* @__PURE__ */ o(
                    "div",
                    {
                      id: `${u}-option-${A}`,
                      role: "option",
                      tabIndex: -1,
                      "aria-selected": T.value === N,
                      "aria-disabled": T.disabled || void 0,
                      className: [
                        It.option,
                        A === k ? It.active : null,
                        T.value === N ? It.selected : null,
                        T.disabled ? It.disabled : null
                      ].filter(Boolean).join(" "),
                      onClick: () => {
                        T.disabled || L(T.value);
                      },
                      onMouseEnter: () => {
                        !T.disabled && T.label !== "" && I(A);
                      },
                      children: T.label
                    },
                    T.value
                  )
                )
              )
            }
          )
        ]
      }
    )
  );
}
const ax = "_root_1df6k_1", lx = "_wrap_1df6k_9", ix = "_input_1df6k_26", cx = "_invalid_1df6k_31", dx = "_clear_1df6k_72", ux = "_menu_1df6k_97", fx = "_option_1df6k_112", px = "_disabled_1df6k_123", hx = "_active_1df6k_127", mx = "_empty_1df6k_137", _x = "_xs_1df6k_143", gx = "_sm_1df6k_150", yx = "_md_1df6k_157", bx = "_lg_1df6k_164", xx = "_xl_1df6k_171", fn = {
  root: ax,
  wrap: lx,
  input: ix,
  invalid: cx,
  clear: dx,
  menu: ux,
  option: fx,
  disabled: px,
  active: hx,
  empty: mx,
  xs: _x,
  sm: gx,
  md: yx,
  lg: bx,
  xl: xx
}, vx = (e, t) => e.label.toLowerCase().includes(t.toLowerCase());
function ZS({
  options: e = [],
  value: t,
  defaultValue: n = "",
  onChange: r,
  onSelect: a,
  placeholder: i = "",
  size: d = "md",
  invalid: s = !1,
  disabled: l = !1,
  filter: c = vx,
  minLength: u = 0,
  filterDelay: p = 0,
  loadData: g,
  className: m,
  ...y
}) {
  const h = ft(), x = `${h}-listbox`, _ = oe(null), f = oe(null), [b, S] = V(n), [v, N] = V(!1), w = t ?? b, $ = oe(e), k = oe(c), I = oe(g);
  ve(() => {
    $.current = e, k.current = c, I.current = g;
  });
  const D = !!g || p > 0, P = Ee(
    () => e.map((j) => `${j.value}\0${j.label}\0${j.disabled ?? ""}`).join(""),
    [e]
  ), [L, E] = V(
    () => {
      const j = (t ?? n ?? "").trim();
      return j.length < u ? [] : g ? [] : j === "" ? [...e] : [...e.filter((Y) => c(Y, j))];
    }
  ), C = Ee(() => {
    if (D) return L;
    const j = w.trim();
    return j.length < u ? [] : j === "" ? [...e] : [...e.filter((Y) => c(Y, j))];
  }, [D, L, w, e, c, u]);
  ve(() => {
    if (!D) return;
    const j = w.trim();
    if (j.length < u) {
      E([]);
      return;
    }
    let Y = !1;
    const fe = setTimeout(async () => {
      try {
        const re = $.current, ge = k.current, J = I.current;
        let be;
        J ? be = await J(j) : be = j === "" ? [...re] : re.filter((ce) => ge(ce, j)), Y || E([...be]);
      } catch {
        Y || E([]);
      }
    }, p);
    return () => {
      Y = !0, clearTimeout(fe);
    };
  }, [w, u, p, D, P]);
  const M = C.map((j, Y) => j.disabled ? -1 : Y).filter((j) => j >= 0), [T, A] = V(-1), R = (j) => {
    S(j), r?.(j);
  }, W = (j) => {
    R(j.label), a?.(j.value, j), N(!1);
  }, te = (j) => {
    if (M.length === 0) return;
    const Y = M.includes(T) ? M.indexOf(T) : j === 1 ? -1 : 0, fe = M[(Y + j + M.length) % M.length];
    fe != null && A(fe);
  }, ne = (j) => {
    l || (R(j.target.value), N(!0), A(-1));
  }, F = () => {
    l || w !== "" && N(!0);
  }, U = (j) => {
    _.current && !_.current.contains(j.relatedTarget) && N(!1);
  }, ie = (j) => {
    if (!l)
      switch (j.key) {
        case "ArrowDown":
          j.preventDefault(), v ? te(1) : (N(!0), A(M[0] ?? -1));
          break;
        case "ArrowUp":
          j.preventDefault(), v && te(-1);
          break;
        case "Enter":
          j.preventDefault(), v && T >= 0 && C[T] && W(C[T]);
          break;
        case "Escape":
          j.preventDefault(), N(!1);
          break;
        case "Tab":
          v && T >= 0 && C[T] && W(C[T]), N(!1);
          break;
      }
  }, X = () => {
    R(""), A(-1), N(!0), f.current?.focus();
  };
  return /* @__PURE__ */ z(
    "div",
    {
      ref: _,
      className: [fn.root, m].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ z(
          "div",
          {
            className: [fn.wrap, fn[d], s ? fn.invalid : null].filter(Boolean).join(" "),
            children: [
              /* @__PURE__ */ o(
                "input",
                {
                  ref: f,
                  type: "text",
                  role: "combobox",
                  "aria-expanded": v,
                  "aria-controls": x,
                  "aria-autocomplete": "list",
                  "aria-activedescendant": v && T >= 0 ? `${h}-option-${T}` : void 0,
                  "aria-invalid": s || void 0,
                  disabled: l,
                  value: w,
                  placeholder: i,
                  className: fn.input,
                  onChange: ne,
                  onFocus: F,
                  onBlur: U,
                  onKeyDown: ie,
                  ...y
                }
              ),
              w !== "" && !l && /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: fn.clear,
                  "aria-label": "Clear",
                  onClick: X,
                  children: /* @__PURE__ */ o(Ce, { icon: "close", size: "sm" })
                }
              )
            ]
          }
        ),
        v && (C.length === 0 ? (
          // No options → no listbox: an empty role="listbox" fails axe
          // aria-required-children either way (bare text child or no
          // children at all), so the empty state renders without the role.
          /* @__PURE__ */ o("div", { id: x, className: fn.menu, children: /* @__PURE__ */ o("div", { className: fn.empty, children: "No matches" }) })
        ) : /* @__PURE__ */ o("div", { id: x, role: "listbox", className: fn.menu, children: C.map((j, Y) => (
          // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- Enter/Space select the active option through the input's keydown handler
          /* @__PURE__ */ o(
            "div",
            {
              id: `${h}-option-${Y}`,
              role: "option",
              tabIndex: -1,
              "aria-selected": !1,
              "aria-disabled": j.disabled || void 0,
              className: [
                fn.option,
                Y === T ? fn.active : null,
                j.disabled ? fn.disabled : null
              ].filter(Boolean).join(" "),
              onClick: () => {
                j.disabled || W(j);
              },
              onMouseDown: (fe) => {
                fe.preventDefault(), j.disabled || W(j);
              },
              onMouseEnter: () => {
                j.disabled || A(Y);
              },
              children: j.label
            },
            j.value
          )
        )) }))
      ]
    }
  );
}
const wx = "_box_1vf7c_1", kx = "_option_1vf7c_12", Nx = "_disabled_1vf7c_23", $x = "_selected_1vf7c_27", Sx = "_active_1vf7c_33", Ox = "_empty_1vf7c_43", Ex = "_sm_1vf7c_49", Tx = "_md_1vf7c_52", Cx = "_lg_1vf7c_55", Xn = {
  box: wx,
  option: kx,
  disabled: Nx,
  selected: $x,
  active: Sx,
  empty: Ox,
  sm: Ex,
  md: Tx,
  lg: Cx
};
function JS({
  options: e = [],
  value: t,
  defaultValue: n,
  multiple: r = !1,
  disabled: a = !1,
  size: i = "md",
  readOnly: d = !1,
  emptyText: s = "No options",
  empty: l,
  onChange: c,
  className: u,
  style: p,
  ...g
}) {
  const m = ft(), [y, h] = V(() => {
    const I = n;
    return I == null ? [] : Array.isArray(I) ? [...I] : [I];
  }), x = t == null ? y : Array.isArray(t) ? t : [t], _ = e.findIndex((I) => !I.disabled), [f, b] = V(
    () => _ >= 0 ? _ : 0
  ), S = oe(""), v = oe(null), N = (I) => {
    a || d || (h(I), c?.(r ? I : I[0] ?? ""));
  }, w = e.map((I, D) => I.disabled ? -1 : D).filter((I) => I >= 0), $ = (I) => {
    if (a || d) return;
    const D = e[I];
    if (!(!D || D.disabled))
      if (b(I), r) {
        const P = x.includes(D.value) ? x.filter((L) => L !== D.value) : [...x, D.value];
        N(P);
      } else
        N([D.value]);
  }, k = (I) => {
    if (w.length === 0) return;
    const D = w.includes(f) ? f : w[0];
    let P = -1;
    if (I.key === "ArrowDown")
      P = w[(w.indexOf(D) + 1) % w.length];
    else if (I.key === "ArrowUp")
      P = w[(w.indexOf(D) - 1 + w.length) % w.length];
    else if (I.key === "Home")
      P = w[0];
    else if (I.key === "End")
      P = w[w.length - 1];
    else if (I.key === "Enter" || I.key === " ") {
      I.preventDefault(), $(D);
      return;
    } else if (/^[a-zA-Z0-9]$/.test(I.key)) {
      I.preventDefault();
      const L = (S.current + I.key).toLowerCase();
      S.current = L, v.current && clearTimeout(v.current), v.current = setTimeout(() => {
        S.current = "";
      }, 500);
      const E = [...w, ...w], C = w.indexOf(D) + 1, M = E.slice(C).find((T) => e[T]?.label.toLowerCase().startsWith(L));
      M != null && b(M);
      return;
    }
    P >= 0 && (I.preventDefault(), b(P), r || N([e[P]?.value ?? ""]));
  };
  return /* @__PURE__ */ o(
    "div",
    {
      role: "listbox",
      tabIndex: a ? -1 : 0,
      "aria-multiselectable": r || void 0,
      "aria-disabled": a || void 0,
      "aria-readonly": d || void 0,
      "data-size": i,
      "aria-activedescendant": e.length > 0 && !a && f >= 0 && f < e.length ? `${m}-option-${f}` : void 0,
      style: p,
      className: [
        Xn.box,
        Xn[i],
        a ? Xn.disabled : null,
        u
      ].filter(Boolean).join(" "),
      onKeyDown: a ? void 0 : k,
      ...g,
      children: e.length === 0 ? /* @__PURE__ */ o("div", { className: Xn.empty, children: l ?? s }) : e.map((I, D) => {
        const P = x.includes(I.value), L = D === f;
        return (
          // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- Enter/Space handled by the listbox container's keydown handler
          /* @__PURE__ */ o(
            "div",
            {
              id: `${m}-option-${D}`,
              role: "option",
              tabIndex: -1,
              "aria-selected": P,
              "aria-disabled": I.disabled || void 0,
              className: [
                Xn.option,
                P ? Xn.selected : null,
                L ? Xn.active : null,
                I.disabled ? Xn.disabled : null
              ].filter(Boolean).join(" "),
              onClick: a || d || I.disabled ? void 0 : () => $(D),
              children: I.label
            },
            I.value
          )
        );
      })
    }
  );
}
const Mx = "_group_oinj7_1", Ax = "_legend_oinj7_8", Dx = "_list_oinj7_16", Ix = "_item_oinj7_25", zx = "_disabled_oinj7_32", Lx = "_label_oinj7_37", Px = "_checkbox_oinj7_48", rr = {
  group: Mx,
  legend: Ax,
  list: Dx,
  item: Ix,
  disabled: zx,
  label: Lx,
  checkbox: Px
};
function QS({
  options: e = [],
  value: t,
  defaultValue: n = [],
  onChange: r,
  legend: a,
  name: i,
  className: d
}) {
  const [s, l] = V(() => [
    ...n
  ]), c = t ?? s, u = (p, g) => {
    const m = g ? [...c, p] : c.filter((y) => y !== p);
    l(m), r?.(m);
  };
  return /* @__PURE__ */ z("fieldset", { className: [rr.group, d].filter(Boolean).join(" "), children: [
    a != null && /* @__PURE__ */ o("legend", { className: rr.legend, children: a }),
    /* @__PURE__ */ o("ul", { className: rr.list, children: e.map((p) => {
      const g = c.includes(p.value);
      return /* @__PURE__ */ o(
        "li",
        {
          className: [rr.item, p.disabled ? rr.disabled : null].filter(Boolean).join(" "),
          children: /* @__PURE__ */ z("label", { className: rr.label, children: [
            /* @__PURE__ */ o(
              "input",
              {
                type: "checkbox",
                className: rr.checkbox,
                name: i,
                value: p.value,
                checked: g,
                disabled: p.disabled,
                onChange: (m) => u(p.value, m.target.checked)
              }
            ),
            /* @__PURE__ */ o("span", { children: p.label })
          ] })
        },
        p.value
      );
    }) })
  ] });
}
const Rx = "_group_46668_1", jx = "_legend_46668_8", Bx = "_list_46668_16", Fx = "_item_46668_25", Hx = "_disabled_46668_32", Ux = "_label_46668_37", Wx = "_radio_46668_48", or = {
  group: Rx,
  legend: jx,
  list: Bx,
  item: Fx,
  disabled: Hx,
  label: Ux,
  radio: Wx
};
function eO({
  options: e = [],
  value: t,
  defaultValue: n,
  onChange: r,
  legend: a,
  name: i,
  className: d
}) {
  const [s, l] = V(
    n
  ), c = t ?? s, u = (p) => {
    l(p), r?.(p);
  };
  return /* @__PURE__ */ z("fieldset", { className: [or.group, d].filter(Boolean).join(" "), children: [
    a != null && /* @__PURE__ */ o("legend", { className: or.legend, children: a }),
    /* @__PURE__ */ o("ul", { className: or.list, children: e.map((p) => {
      const g = p.value === c;
      return /* @__PURE__ */ o(
        "li",
        {
          className: [or.item, p.disabled ? or.disabled : null].filter(Boolean).join(" "),
          children: /* @__PURE__ */ z("label", { className: or.label, children: [
            /* @__PURE__ */ o(
              "input",
              {
                type: "radio",
                className: or.radio,
                name: i,
                value: p.value,
                checked: g,
                disabled: p.disabled,
                onChange: (m) => u(m.target.value)
              }
            ),
            /* @__PURE__ */ o("span", { children: p.label })
          ] })
        },
        p.value
      );
    }) })
  ] });
}
const qx = "_bar_9zyxn_1", Kx = "_vertical_9zyxn_12", Gx = "_option_9zyxn_17", Vx = "_selected_9zyxn_40", Yx = "_sm_9zyxn_56", Xx = "_md_9zyxn_62", Zx = "_lg_9zyxn_68", xr = {
  bar: qx,
  vertical: Kx,
  option: Gx,
  selected: Vx,
  sm: Yx,
  md: Xx,
  lg: Zx
};
function ya(e) {
  return e == null ? [] : Array.isArray(e) ? e : [e];
}
function tO(e) {
  const {
    options: t = [],
    value: n,
    defaultValue: r,
    multiple: a,
    orientation: i = "horizontal",
    onChange: d,
    size: s = "md",
    className: l,
    ...c
  } = e, u = a ?? !1, [p, g] = V(r ?? (u ? [] : t[0]?.value)), m = n ?? p, y = a === !0 || a === void 0 && Array.isArray(m), h = (_) => {
    if (!y) {
      g(_), d?.(_);
      return;
    }
    const f = ya(m), b = f.includes(_) ? f.filter((S) => S !== _) : [...f, _];
    g(b), d?.(b);
  }, x = (_) => y ? ya(m).includes(_) : m === _;
  return /* @__PURE__ */ o(
    "div",
    {
      role: "group",
      className: [
        xr.bar,
        xr[s],
        i === "vertical" ? xr.vertical : null,
        l
      ].filter(Boolean).join(" "),
      ...c,
      children: t.map((_) => {
        const f = x(_.value);
        return /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            "aria-pressed": f,
            disabled: _.disabled,
            className: [
              xr.option,
              f ? xr.selected : null,
              _.disabled ? xr.disabled : null
            ].filter(Boolean).join(" "),
            onClick: () => h(_.value),
            children: _.label
          },
          _.value
        );
      })
    }
  );
}
const Jx = "_root_11hdr_1", Qx = "_action_11hdr_10", ev = "_caret_11hdr_15", tv = "_sm_11hdr_49", nv = "_md_11hdr_53", rv = "_lg_11hdr_57", ov = "_fullWidth_11hdr_62", sv = "_menu_11hdr_70", av = "_item_11hdr_83", lv = "_itemIcon_11hdr_105", iv = "_disabled_11hdr_110", cv = "_active_11hdr_114", dv = "_danger_11hdr_123", xn = {
  root: Jx,
  action: Qx,
  caret: ev,
  sm: tv,
  md: nv,
  lg: rv,
  fullWidth: ov,
  menu: sv,
  item: av,
  itemIcon: lv,
  disabled: iv,
  active: cv,
  danger: dv
}, nO = ct(
  function({
    label: t,
    onClick: n,
    items: r = [],
    severity: a = "primary",
    variant: i = "filled",
    shade: d = "default",
    size: s = "md",
    loading: l = !1,
    visible: c = !0,
    fullWidth: u = !1,
    disabled: p = !1,
    className: g,
    "aria-label": m,
    openAriaLabel: y = "More actions",
    ...h
  }, x) {
    const f = `${ft()}-menu`, b = oe(null), S = oe(null), v = oe([]), [N, w] = V(!1), [$, k] = V(-1), I = p || l, D = Ee(
      () => r.map((R, W) => R.disabled ? -1 : W).filter((R) => R >= 0),
      [r]
    ), P = K(() => {
      I || (k(D[0] ?? -1), w(!0));
    }, [I, D]), L = K(() => {
      w(!1), S.current?.focus();
    }, []);
    ve(() => {
      if (!N) return;
      const R = (W) => {
        b.current && !b.current.contains(W.target) && w(!1);
      };
      return document.addEventListener("mousedown", R), () => document.removeEventListener("mousedown", R);
    }, [N]), ve(() => {
      N && (I || !c) && w(!1);
    }, [N, I, c]);
    const E = oe(N);
    if (ve(() => {
      const R = E.current;
      if (E.current = N, !N || R) return;
      const W = D.includes($) ? $ : D[0] ?? -1;
      W >= 0 && v.current[W]?.focus();
    }, [N, $, D]), c === !1) return null;
    const C = (R) => {
      const W = r[R];
      !W || W.disabled || (W.onClick?.(), w(!1), S.current?.focus());
    }, M = (R) => {
      if (D.length === 0) return;
      const W = D.includes($) ? D.indexOf($) : R === 1 ? -1 : 0, te = D[(W + R + D.length) % D.length];
      te != null && (k(te), v.current[te]?.focus());
    }, T = (R) => {
      const W = R === "first" ? D[0] : D[D.length - 1];
      W != null && (k(W), v.current[W]?.focus());
    }, A = (R) => {
      switch (R.key) {
        case "ArrowDown":
          R.preventDefault(), M(1);
          break;
        case "ArrowUp":
          R.preventDefault(), M(-1);
          break;
        case "Home":
          R.preventDefault(), T("first");
          break;
        case "End":
          R.preventDefault(), T("last");
          break;
        case "Escape":
          R.preventDefault(), L();
          break;
        case "Tab":
          w(!1);
          break;
      }
    };
    return /* @__PURE__ */ z(
      "div",
      {
        ref: (R) => {
          b.current = R, typeof x == "function" ? x(R) : x && (x.current = R);
        },
        className: [
          xn.root,
          xn[s],
          u ? xn.fullWidth : null,
          g
        ].filter(Boolean).join(" "),
        children: [
          /* @__PURE__ */ o(
            cn,
            {
              className: xn.action,
              variant: i,
              severity: a,
              shade: d,
              size: s,
              loading: l,
              disabled: p,
              "aria-label": m,
              onClick: () => {
                N && w(!1), n?.();
              },
              children: t
            }
          ),
          /* @__PURE__ */ o(
            cn,
            {
              ref: S,
              className: xn.caret,
              variant: i,
              severity: a,
              shade: d,
              size: s,
              disabled: I,
              "aria-haspopup": "menu",
              "aria-expanded": N,
              "aria-controls": f,
              "aria-label": y,
              onClick: () => N ? w(!1) : P(),
              onKeyDown: (R) => {
                !N && (R.key === "ArrowDown" || R.key === "ArrowUp") && (R.preventDefault(), P());
              },
              children: /* @__PURE__ */ o(Ce, { icon: "keyboard_arrow_down", "aria-hidden": "true" })
            }
          ),
          N && /* @__PURE__ */ o(
            "div",
            {
              id: f,
              role: "menu",
              tabIndex: -1,
              "aria-label": y,
              className: xn.menu,
              onKeyDown: A,
              ...h,
              children: r.map((R, W) => /* @__PURE__ */ z(
                "button",
                {
                  ref: (te) => {
                    v.current[W] = te;
                  },
                  type: "button",
                  role: "menuitem",
                  tabIndex: W === $ ? 0 : -1,
                  disabled: R.disabled,
                  className: [
                    xn.item,
                    W === $ ? xn.active : null,
                    R.danger ? xn.danger : null,
                    R.disabled ? xn.disabled : null
                  ].filter(Boolean).join(" "),
                  onClick: () => C(W),
                  onMouseEnter: () => {
                    R.disabled || k(W);
                  },
                  children: [
                    R.icon ? /* @__PURE__ */ o("span", { className: xn.itemIcon, "aria-hidden": "true", children: /* @__PURE__ */ o(Ce, { icon: R.icon, size: 16 }) }) : null,
                    R.label
                  ]
                },
                R.key
              ))
            }
          )
        ]
      }
    );
  }
), uv = "_mask_1l6di_1", fv = "_invalid_1l6di_31", pv = "_xs_1l6di_52", hv = "_sm_1l6di_58", mv = "_md_1l6di_64", _v = "_lg_1l6di_70", gv = "_xl_1l6di_76", es = {
  mask: uv,
  invalid: fv,
  xs: pv,
  sm: hv,
  md: mv,
  lg: _v,
  xl: gv
}, ds = /[A-Za-z0-9]/;
function ba(e, t, n = ds) {
  const r = [...e].slice(0, 4096);
  let a = 0, i = "";
  const s = /\([^)]*[*+?{][^)]*\)\s*[*+{]/.test(
    n.source
  ) ? ds : n, l = new RegExp(
    s.source,
    s.flags.replace(/[gy]/g, "")
  );
  for (let c = 0; c < t.length; c++) {
    const u = t[c] ?? "";
    if (u === "#") {
      for (; a < r.length && !/\d/.test(r[a] ?? ""); ) a++;
      if (a >= r.length) break;
      i += r[a++] ?? "";
    } else if (u === "*") {
      for (; a < r.length && !l.test(r[a] ?? ""); ) a++;
      if (a >= r.length) break;
      i += r[a++] ?? "";
    } else if (/[#*]/.test(t.slice(c + 1))) {
      let g = !1;
      const m = t.slice(c + 1);
      if (/#/.test(m)) {
        for (let y = a; y < r.length; y++)
          if (/\d/.test(r[y] ?? "")) {
            g = !0;
            break;
          }
      }
      if (!g && /\*/.test(m)) {
        for (let y = a; y < r.length; y++)
          if (l.test(r[y] ?? "")) {
            g = !0;
            break;
          }
      }
      g && (i += u);
    } else a > 0 && (i += u);
  }
  return i;
}
const rO = ct(function({
  size: t = "md",
  invalid: n = !1,
  mask: r,
  characterPattern: a,
  value: i,
  defaultValue: d = "",
  onChange: s,
  className: l,
  onKeyDown: c,
  ...u
}, p) {
  const [g, m] = V(d ?? ""), y = i !== void 0, h = y ? i ?? "" : g, x = a ?? ds, _ = (S) => {
    const v = ba(S, r, x);
    return y || m(v), s?.(v), v;
  };
  return /* @__PURE__ */ o(
    "input",
    {
      ref: p,
      type: "text",
      "data-size": t,
      value: h,
      onChange: (S) => {
        _(S.target.value);
      },
      onKeyDown: (S) => {
        if (S.key === "Backspace") {
          const v = S.currentTarget.selectionStart ?? h.length, N = h[v - 1];
          if (N !== void 0 && !/\d/.test(N)) {
            S.preventDefault();
            const w = h.replace(/\D/g, "");
            _(ba(w.slice(0, -1), r));
          }
        }
        c?.(S);
      },
      className: [
        es.mask,
        es[t],
        n ? es.invalid : null,
        l
      ].filter(Boolean).join(" "),
      "aria-invalid": n || void 0,
      ...u
    }
  );
}), yv = "_wrapper_7oyhe_1", bv = "_input_7oyhe_8", xv = "_invalid_7oyhe_38", vv = "_button_7oyhe_59", wv = "_up_7oyhe_91", kv = "_down_7oyhe_96", Nv = "_xs_7oyhe_101", $v = "_sm_7oyhe_107", Sv = "_md_7oyhe_113", Ov = "_lg_7oyhe_119", Ev = "_xl_7oyhe_125", Zn = {
  wrapper: yv,
  input: bv,
  invalid: xv,
  button: vv,
  up: wv,
  down: kv,
  xs: Nv,
  sm: $v,
  md: Sv,
  lg: Ov,
  xl: Ev
};
function us(e) {
  const t = parseFloat(e);
  return Number.isNaN(t) ? null : t;
}
function Tv(e) {
  let t = "", n = !1;
  for (const r of e)
    r >= "0" && r <= "9" ? t += r : r === "." && !n ? (n = !0, t += r) : r === "-" && t.length === 0 && (t += r);
  return t;
}
function Qa(e, t, n) {
  return Math.min(n ?? 1 / 0, Math.max(t ?? -1 / 0, e));
}
function Cv(e, t, n) {
  return t === void 0 ? e : t + Math.round((e - t) / n) * n;
}
function Mv(e, t, n, r, a) {
  const d = us(e) ?? n ?? 0;
  let s;
  return n === void 0 ? s = d + t * a : t > 0 ? s = n + Math.ceil((d - n + 1e-9) / a) * a : s = n + Math.floor((d - n - 1e-9) / a) * a, Qa(s, n, r);
}
const oO = ct(
  function({
    size: t = "md",
    invalid: n = !1,
    className: r,
    disabled: a,
    value: i,
    defaultValue: d,
    onChange: s,
    min: l,
    max: c,
    step: u = 1,
    incrementLabel: p = "Increment",
    decrementLabel: g = "Decrement",
    onBlur: m,
    onKeyDown: y,
    ...h
  }, x) {
    const [_, f] = V(
      d != null ? String(d) : ""
    ), b = i !== void 0, S = b ? i == null ? "" : String(i) : _, v = (D) => {
      b || f(D), s?.(us(D));
    }, N = (D) => {
      b || f(String(D)), s?.(D);
    }, w = (D) => {
      a || N(Mv(S, D, l, c, u));
    }, $ = (D) => {
      v(Tv(D.target.value));
    }, k = (D) => {
      D.key === "ArrowUp" ? (D.preventDefault(), w(1)) : D.key === "ArrowDown" && (D.preventDefault(), w(-1)), y?.(D);
    }, I = (D) => {
      const P = us(S);
      P === null ? (b || f(""), s?.(null)) : N(Qa(Cv(P, l, u), l, c)), m?.(D);
    };
    return (
      // Size hook for containers (FormField reads it to size the box).
      /* @__PURE__ */ z("div", { className: Zn.wrapper, "data-size": t, children: [
        /* @__PURE__ */ o(
          "input",
          {
            ref: x,
            type: "text",
            inputMode: "decimal",
            autoComplete: "off",
            value: S,
            disabled: a,
            onChange: $,
            onKeyDown: k,
            onBlur: I,
            className: [
              Zn.input,
              Zn[t],
              n ? Zn.invalid : null,
              r
            ].filter(Boolean).join(" "),
            "aria-invalid": n || void 0,
            ...h
          }
        ),
        /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: [Zn.button, Zn.up].join(" "),
            "aria-label": p,
            disabled: a,
            onClick: () => w(1),
            children: /* @__PURE__ */ o(Ce, { icon: "keyboard_arrow_up", size: 14 })
          }
        ),
        /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: [Zn.button, Zn.down].join(" "),
            "aria-label": g,
            disabled: a,
            onClick: () => w(-1),
            children: /* @__PURE__ */ o(Ce, { icon: "keyboard_arrow_down", size: 14 })
          }
        )
      ] })
    );
  }
), Le = {
  "dx-colorpicker": "_dx-colorpicker_1h5y3_1",
  "dx-colorpicker-invalid": "_dx-colorpicker-invalid_1h5y3_8",
  "dx-colorpicker-trigger": "_dx-colorpicker-trigger_1h5y3_8",
  "dx-colorpicker-trigger-xs": "_dx-colorpicker-trigger-xs_1h5y3_41",
  "dx-colorpicker-trigger-sm": "_dx-colorpicker-trigger-sm_1h5y3_47",
  "dx-colorpicker-trigger-lg": "_dx-colorpicker-trigger-lg_1h5y3_53",
  "dx-colorpicker-trigger-xl": "_dx-colorpicker-trigger-xl_1h5y3_59",
  "dx-colorpicker-value": "_dx-colorpicker-value_1h5y3_65",
  "dx-colorpicker-text": "_dx-colorpicker-text_1h5y3_96",
  "dx-colorpicker-chevron": "_dx-colorpicker-chevron_1h5y3_106",
  "dx-colorpicker-open": "_dx-colorpicker-open_1h5y3_115",
  "dx-colorpicker-popup": "_dx-colorpicker-popup_1h5y3_119",
  "dx-colorpicker-panel": "_dx-colorpicker-panel_1h5y3_133",
  "dx-saturation-picker": "_dx-saturation-picker_1h5y3_138",
  "dx-hue-picker": "_dx-hue-picker_1h5y3_149",
  "dx-alpha-picker": "_dx-alpha-picker_1h5y3_150",
  "dx-saturation-indicator": "_dx-saturation-indicator_1h5y3_155",
  "dx-hue-indicator": "_dx-hue-indicator_1h5y3_180",
  "dx-alpha-indicator": "_dx-alpha-indicator_1h5y3_204",
  "dx-colorpicker-rgba": "_dx-colorpicker-rgba_1h5y3_217",
  "dx-colorpicker-rgba-field": "_dx-colorpicker-rgba-field_1h5y3_224",
  "dx-colorpicker-rgba-label": "_dx-colorpicker-rgba-label_1h5y3_231",
  "dx-colorpicker-rgba-input": "_dx-colorpicker-rgba-input_1h5y3_236",
  "dx-colorpicker-palette": "_dx-colorpicker-palette_1h5y3_256",
  "dx-colorpicker-swatch": "_dx-colorpicker-swatch_1h5y3_263",
  "dx-colorpicker-footer": "_dx-colorpicker-footer_1h5y3_291",
  "dx-colorpicker-ok": "_dx-colorpicker-ok_1h5y3_300"
}, Av = [
  "#ff2800",
  "#fe9300",
  "#fefb00",
  "#02f900",
  "#00fdff",
  "#0433ff",
  "#ff40ff",
  "#942292",
  "#aa7942",
  "#ffffff",
  "#000000",
  "#53d5fd",
  "#73a7fe",
  "#874efe",
  "#d357fe",
  "#ed719e",
  "#ff8c82",
  "#ffa57d",
  "#ffc677",
  "#fff995",
  "#ebf38f",
  "#b1dd8c"
];
function an(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function fs(e) {
  const t = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e.trim());
  if (!t) return null;
  let n = t[1];
  return n.length === 3 && (n = n.split("").map((r) => r + r).join("")), {
    r: Number.parseInt(n.slice(0, 2), 16),
    g: Number.parseInt(n.slice(2, 4), 16),
    b: Number.parseInt(n.slice(4, 6), 16),
    a: 1
  };
}
function Dv({ r: e, g: t, b: n }) {
  const r = (a) => Math.round(a).toString(16).padStart(2, "0");
  return `#${r(e)}${r(t)}${r(n)}`;
}
function Iv({ r: e, g: t, b: n }) {
  const r = e / 255, a = t / 255, i = n / 255, d = Math.max(r, a, i), s = Math.min(r, a, i), l = d - s;
  let c = 0;
  return l !== 0 && (d === r ? c = (a - i) / l % 6 : d === a ? c = (i - r) / l + 2 : c = (r - a) / l + 4, c *= 60, c < 0 && (c += 360)), {
    h: c,
    s: d === 0 ? 0 : l / d,
    v: d
  };
}
function vr({ h: e, s: t, v: n }) {
  const r = n * t, a = e / 60, i = r * (1 - Math.abs(a % 2 - 1));
  let d = 0, s = 0, l = 0;
  a < 1 ? (d = r, s = i) : a < 2 ? (d = i, s = r) : a < 3 ? (s = r, l = i) : a < 4 ? (s = i, l = r) : a < 5 ? (d = i, l = r) : (d = r, l = i);
  const c = n - r;
  return {
    r: Math.round((d + c) * 255),
    g: Math.round((s + c) * 255),
    b: Math.round((l + c) * 255),
    a: 1
  };
}
function zv(e) {
  const t = fs(e);
  if (t) return t;
  const n = /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*([\d.]+))?\s*\)$/i.exec(
    e.trim()
  );
  return n ? {
    r: an(Number(n[1]), 0, 255),
    g: an(Number(n[2]), 0, 255),
    b: an(Number(n[3]), 0, 255),
    a: n[4] != null ? an(Number(n[4]), 0, 1) : 1
  } : null;
}
function xa({ r: e, g: t, b: n, a: r }) {
  return r >= 1 ? `rgb(${e}, ${t}, ${n})` : `rgba(${e}, ${t}, ${n}, ${Math.round(r * 100) / 100})`;
}
const sO = ({
  value: e = "#000000",
  showSaturation: t = !0,
  showRgba: n = !0,
  showPalette: r = !0,
  palette: a = Av,
  showButton: i = !1,
  showArrow: d = !0,
  disabled: s = !1,
  invalid: l = !1,
  placeholder: c = "",
  size: u = "md",
  tabIndex: p = 0,
  className: g,
  onChange: m,
  onValueChange: y,
  onOpen: h,
  onClose: x
}) => {
  const _ = oe(null), f = oe(null), b = oe(null), S = oe(null), v = oe(null), N = ft(), w = oe(null), $ = Ee(
    () => zv(e) ?? { r: 0, g: 0, b: 0, a: 1 },
    [e]
  ), [k, I] = V(!1), [D, P] = V(null), L = D ?? $, E = Ee(() => Iv(L), [L]), C = K(
    (se) => {
      const Me = xa(se);
      m?.(Me), y?.(Me);
    },
    [m, y]
  ), M = K(
    (se, Me) => {
      P(se), Me && !i && C(se);
    },
    [i, C]
  ), T = K(() => {
    I(!1), P(null), x?.(), f.current?.focus();
  }, [x]), A = K(() => {
    s || (P($), I(!0), h?.());
  }, [s, $, h]), R = K(() => {
    k ? T() : A();
  }, [k, T, A]), W = K(
    (se, Me) => {
      const Qe = b.current;
      if (!Qe) return E;
      const We = Qe.getBoundingClientRect(), lt = an((se - We.left) / We.width, 0, 1), nt = an(1 - (Me - We.top) / We.height, 0, 1);
      return { h: E.h, s: lt, v: nt };
    },
    [E]
  ), te = K(
    (se, Me) => {
      if (!Me) return 0;
      const Qe = Me.getBoundingClientRect();
      return an((se - Qe.left) / Qe.width, 0, 1);
    },
    []
  ), ne = (se) => {
    if (s) return;
    se.preventDefault(), se.currentTarget.setPointerCapture(se.pointerId), w.current = "sat";
    const Me = W(se.clientX, se.clientY);
    M({ ...vr(Me), a: L.a }, !0);
  }, F = (se) => {
    if (w.current !== "sat") return;
    se.preventDefault();
    const Me = W(se.clientX, se.clientY);
    M({ ...vr(Me), a: L.a }, !0);
  }, U = (se) => {
    if (s) return;
    se.preventDefault(), se.currentTarget.setPointerCapture(se.pointerId), w.current = "hue";
    const Me = te(se.clientX, S.current);
    M(
      { ...vr({ ...E, h: Me * 360 }), a: L.a },
      !0
    );
  }, ie = (se) => {
    if (w.current !== "hue") return;
    se.preventDefault();
    const Me = te(se.clientX, S.current);
    M(
      { ...vr({ ...E, h: Me * 360 }), a: L.a },
      !0
    );
  }, X = (se) => {
    if (s) return;
    se.preventDefault(), se.currentTarget.setPointerCapture(se.pointerId), w.current = "alpha";
    const Me = te(se.clientX, v.current);
    M({ ...L, a: Me }, !0);
  }, j = (se) => {
    if (w.current !== "alpha") return;
    se.preventDefault();
    const Me = te(se.clientX, v.current);
    M({ ...L, a: Me }, !0);
  }, Y = () => {
    w.current = null;
  }, fe = K(
    (se, Me) => {
      const Qe = {
        h: E.h,
        s: an(E.s + se, 0, 1),
        v: an(E.v + Me, 0, 1)
      };
      M({ ...vr(Qe), a: L.a }, !0);
    },
    [E, L.a, M]
  ), re = K(
    (se) => {
      const Me = (E.h + se + 360) % 360;
      M({ ...vr({ ...E, h: Me }), a: L.a }, !0);
    },
    [E, L.a, M]
  ), ge = K(
    (se) => {
      M({ ...L, a: an(L.a + se, 0, 1) }, !0);
    },
    [L, M]
  ), J = (se) => {
    switch (se.key) {
      case "ArrowLeft":
        se.preventDefault(), fe(-0.05, 0);
        break;
      case "ArrowRight":
        se.preventDefault(), fe(0.05, 0);
        break;
      case "ArrowUp":
        se.preventDefault(), fe(0, 0.05);
        break;
      case "ArrowDown":
        se.preventDefault(), fe(0, -0.05);
        break;
      case "Escape":
        se.preventDefault(), T();
        break;
    }
  }, be = (se, Me) => {
    switch (se.key) {
      case "ArrowLeft":
        se.preventDefault(), Me === "hue" ? re(-6) : ge(-0.05);
        break;
      case "ArrowRight":
        se.preventDefault(), Me === "hue" ? re(6) : ge(0.05);
        break;
      case "Escape":
        se.preventDefault(), T();
        break;
    }
  }, ce = (se, Me) => {
    if (se === "hex") {
      const nt = fs(Me);
      nt && M({ ...nt, a: L.a }, !0);
      return;
    }
    const Qe = Me.replace(/[^\d.]/g, ""), We = Number.parseFloat(Qe);
    if (Number.isNaN(We)) return;
    if (se === "a") {
      const nt = Qe.includes(".") ? an(We, 0, 1) : an(We / 100, 0, 1);
      M({ ...L, a: nt }, !0);
      return;
    }
    const lt = { r: 255, g: 255, b: 255 };
    M(
      { ...L, [se]: an(We, 0, lt[se]) },
      !0
    );
  }, Ie = () => {
    D && (C(D), P(null), I(!1), x?.(), f.current?.focus());
  };
  ve(() => {
    if (!k) return;
    const se = (Me) => {
      _.current && !_.current.contains(Me.target) && T();
    };
    return document.addEventListener("mousedown", se), () => document.removeEventListener("mousedown", se);
  }, [k, T]), ve(() => {
    if (!k) return;
    const se = (Me) => {
      Me.key === "Escape" && T();
    };
    return document.addEventListener("keydown", se), () => document.removeEventListener("keydown", se);
  }, [k, T]);
  const Se = u === "xs" ? Le["dx-colorpicker-trigger-xs"] : u === "sm" ? Le["dx-colorpicker-trigger-sm"] : u === "lg" ? Le["dx-colorpicker-trigger-lg"] : u === "xl" ? Le["dx-colorpicker-trigger-xl"] : Le["dx-colorpicker-trigger"], Pe = xa(L), Ve = Dv(L), Re = { x: E.s * 100, y: (1 - E.v) * 100 }, at = E.h / 360 * 100, Ue = L.a * 100, $t = /* @__PURE__ */ z("div", { className: Le["dx-colorpicker-panel"], children: [
    t && /* @__PURE__ */ o(
      "div",
      {
        ref: b,
        role: "slider",
        "aria-roledescription": "2D slider",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(E.s * 100),
        "aria-valuetext": `Saturation ${Math.round(E.s * 100)}%, value ${Math.round(E.v * 100)}%`,
        "aria-label": "Color",
        "aria-disabled": s || void 0,
        tabIndex: s ? -1 : p,
        className: Le["dx-saturation-picker"],
        style: {
          background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), hsl(${E.h}, 100%, 50%)`
        },
        onKeyDown: J,
        onPointerDown: ne,
        onPointerMove: F,
        onPointerUp: Y,
        children: /* @__PURE__ */ o(
          "span",
          {
            className: Le["dx-saturation-indicator"],
            style: { left: `${Re.x}%`, top: `${Re.y}%` },
            "aria-hidden": "true"
          }
        )
      }
    ),
    t && /* @__PURE__ */ o(
      "div",
      {
        ref: S,
        role: "slider",
        "aria-label": "Hue",
        "aria-valuemin": 0,
        "aria-valuemax": 360,
        "aria-valuenow": Math.round(E.h),
        "aria-disabled": s || void 0,
        tabIndex: s ? -1 : p,
        className: Le["dx-hue-picker"],
        onKeyDown: (se) => be(se, "hue"),
        onPointerDown: U,
        onPointerMove: ie,
        onPointerUp: Y,
        children: /* @__PURE__ */ o(
          "span",
          {
            className: Le["dx-hue-indicator"],
            style: { left: `${at}%` },
            "aria-hidden": "true"
          }
        )
      }
    ),
    t && /* @__PURE__ */ o(
      "div",
      {
        ref: v,
        role: "slider",
        "aria-label": "Alpha",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(Ue),
        "aria-disabled": s || void 0,
        tabIndex: s ? -1 : p,
        className: Le["dx-alpha-picker"],
        style: {
          background: `repeating-conic-gradient(var(--dx-border-color) 0% 25%, var(--dx-surface-color) 0% 50%) 0 0 / 12px 12px, linear-gradient(to right, transparent, hsl(${E.h}, 100%, 50%))`
        },
        onKeyDown: (se) => be(se, "alpha"),
        onPointerDown: X,
        onPointerMove: j,
        onPointerUp: Y,
        children: /* @__PURE__ */ o(
          "span",
          {
            className: Le["dx-alpha-indicator"],
            style: { left: `${Ue}%` },
            "aria-hidden": "true"
          }
        )
      }
    ),
    n && /* @__PURE__ */ z("div", { className: Le["dx-colorpicker-rgba"], children: [
      /* @__PURE__ */ z("label", { className: Le["dx-colorpicker-rgba-field"], children: [
        /* @__PURE__ */ o("span", { className: Le["dx-colorpicker-rgba-label"], children: "Hex" }),
        /* @__PURE__ */ o(
          "input",
          {
            type: "text",
            maxLength: 7,
            className: Le["dx-colorpicker-rgba-input"],
            "aria-label": "Hex",
            value: Ve,
            onChange: (se) => ce("hex", se.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ z("label", { className: Le["dx-colorpicker-rgba-field"], children: [
        /* @__PURE__ */ o("span", { className: Le["dx-colorpicker-rgba-label"], children: "R" }),
        /* @__PURE__ */ o(
          "input",
          {
            type: "text",
            inputMode: "numeric",
            maxLength: 3,
            className: Le["dx-colorpicker-rgba-input"],
            "aria-label": "Red",
            value: L.r,
            onChange: (se) => ce("r", se.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ z("label", { className: Le["dx-colorpicker-rgba-field"], children: [
        /* @__PURE__ */ o("span", { className: Le["dx-colorpicker-rgba-label"], children: "G" }),
        /* @__PURE__ */ o(
          "input",
          {
            type: "text",
            inputMode: "numeric",
            maxLength: 3,
            className: Le["dx-colorpicker-rgba-input"],
            "aria-label": "Green",
            value: L.g,
            onChange: (se) => ce("g", se.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ z("label", { className: Le["dx-colorpicker-rgba-field"], children: [
        /* @__PURE__ */ o("span", { className: Le["dx-colorpicker-rgba-label"], children: "B" }),
        /* @__PURE__ */ o(
          "input",
          {
            type: "text",
            inputMode: "numeric",
            maxLength: 3,
            className: Le["dx-colorpicker-rgba-input"],
            "aria-label": "Blue",
            value: L.b,
            onChange: (se) => ce("b", se.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ z("label", { className: Le["dx-colorpicker-rgba-field"], children: [
        /* @__PURE__ */ o("span", { className: Le["dx-colorpicker-rgba-label"], children: "A" }),
        /* @__PURE__ */ o(
          "input",
          {
            type: "text",
            inputMode: "decimal",
            maxLength: 4,
            className: Le["dx-colorpicker-rgba-input"],
            "aria-label": "Alpha",
            value: Math.round(L.a * 100),
            onChange: (se) => ce("a", se.target.value)
          }
        )
      ] })
    ] }),
    r && /* @__PURE__ */ o("div", { className: Le["dx-colorpicker-palette"], children: a.map((se) => /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        className: Le["dx-colorpicker-swatch"],
        "aria-label": se,
        "aria-disabled": s || void 0,
        tabIndex: s ? -1 : p,
        style: { backgroundColor: se },
        onClick: () => {
          const Me = fs(se);
          i ? M({ ...Me, a: L.a }, !1) : (P(null), C({ ...Me, a: L.a }), I(!1), x?.(), f.current?.focus());
        }
      },
      se
    )) }),
    i && /* @__PURE__ */ o("div", { className: Le["dx-colorpicker-footer"], children: /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        className: Le["dx-colorpicker-ok"],
        onClick: Ie,
        children: "OK"
      }
    ) })
  ] });
  return /* @__PURE__ */ z(
    "div",
    {
      ref: _,
      className: [
        Le["dx-colorpicker"],
        k ? Le["dx-colorpicker-open"] : null,
        l ? Le["dx-colorpicker-invalid"] : null,
        g
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ z(
          "button",
          {
            ref: f,
            type: "button",
            className: [Le["dx-colorpicker-trigger"], Se].join(" "),
            "aria-haspopup": "dialog",
            "aria-expanded": k,
            "aria-controls": N,
            "aria-label": "Pick a color",
            "aria-disabled": s || void 0,
            disabled: s,
            tabIndex: p,
            onClick: R,
            onKeyDown: (se) => {
              se.key === "Escape" && k && (se.preventDefault(), T());
            },
            children: [
              /* @__PURE__ */ o(
                "span",
                {
                  className: Le["dx-colorpicker-value"],
                  style: { backgroundColor: Pe },
                  "aria-hidden": "true"
                }
              ),
              c && /* @__PURE__ */ o("span", { className: Le["dx-colorpicker-text"], children: c }),
              d && /* @__PURE__ */ o("span", { className: Le["dx-colorpicker-chevron"], "aria-hidden": "true", children: /* @__PURE__ */ o(Ce, { icon: "keyboard_arrow_down", size: 14 }) })
            ]
          }
        ),
        k && /* @__PURE__ */ o(
          "div",
          {
            id: N,
            role: "dialog",
            "aria-label": "Choose color",
            className: Le["dx-colorpicker-popup"],
            children: $t
          }
        )
      ]
    }
  );
}, Ke = {
  "dx-datepicker": "_dx-datepicker_1srju_1",
  "dx-datepicker-inline": "_dx-datepicker-inline_1srju_9",
  "dx-datepicker-input": "_dx-datepicker-input_1srju_13",
  "dx-datepicker-input-invalid": "_dx-datepicker-input-invalid_1srju_43",
  "dx-datepicker-input--xs": "_dx-datepicker-input--xs_1srju_50",
  "dx-datepicker-input--sm": "_dx-datepicker-input--sm_1srju_56",
  "dx-datepicker-input--md": "_dx-datepicker-input--md_1srju_62",
  "dx-datepicker-input--lg": "_dx-datepicker-input--lg_1srju_68",
  "dx-datepicker-input--xl": "_dx-datepicker-input--xl_1srju_74",
  "dx-datepicker-trigger": "_dx-datepicker-trigger_1srju_80",
  "dx-datepicker-clear": "_dx-datepicker-clear_1srju_115",
  "dx-datepicker-clear--inset": "_dx-datepicker-clear--inset_1srju_145",
  "dx-datepicker-popup": "_dx-datepicker-popup_1srju_149",
  "dx-datepicker-calendar": "_dx-datepicker-calendar_1srju_161",
  "dx-datepicker-header": "_dx-datepicker-header_1srju_167",
  "dx-datepicker-nav": "_dx-datepicker-nav_1srju_175",
  "dx-datepicker-title": "_dx-datepicker-title_1srju_201",
  "dx-datepicker-grid": "_dx-datepicker-grid_1srju_209",
  "dx-datepicker-week-row": "_dx-datepicker-week-row_1srju_214",
  "dx-datepicker-row": "_dx-datepicker-row_1srju_215",
  "dx-datepicker-weekday": "_dx-datepicker-weekday_1srju_220",
  "dx-datepicker-day": "_dx-datepicker-day_1srju_230",
  "dx-datepicker-day--today": "_dx-datepicker-day--today_1srju_258",
  "dx-datepicker-day--selected": "_dx-datepicker-day--selected_1srju_262",
  "dx-datepicker-day--outside": "_dx-datepicker-day--outside_1srju_272",
  "dx-datepicker-day--disabled": "_dx-datepicker-day--disabled_1srju_276",
  "dx-datepicker-time": "_dx-datepicker-time_1srju_282",
  "dx-datepicker-time-field": "_dx-datepicker-time-field_1srju_291",
  "dx-datepicker-time-label": "_dx-datepicker-time-label_1srju_297",
  "dx-datepicker-time-control": "_dx-datepicker-time-control_1srju_302",
  "dx-datepicker-time-input": "_dx-datepicker-time-input_1srju_306",
  "dx-datepicker-time-buttons": "_dx-datepicker-time-buttons_1srju_326",
  "dx-datepicker-ok": "_dx-datepicker-ok_1srju_354"
}, Lv = 42;
function ln(e) {
  return String(e).padStart(2, "0");
}
function Xt(e) {
  return `${e.year}-${ln(e.month)}-${ln(e.day)}`;
}
function Pv(e, t) {
  const n = Xt(e);
  return t ? `${n} ${ln(e.hour)}:${ln(e.minute)}:${ln(e.second)}` : n;
}
function ps(e) {
  const t = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?$/.exec(
    e.trim()
  );
  if (!t) return null;
  const n = Number(t[1]), r = Number(t[2]), a = Number(t[3]), i = t[4] != null ? Number(t[4]) : 0, d = t[5] != null ? Number(t[5]) : 0, s = t[6] != null ? Number(t[6]) : 0;
  if (r < 1 || r > 12 || a < 1 || a > 31) return null;
  const l = new Date(n, r - 1, a, i, d, s);
  return l.getFullYear() !== n || l.getMonth() !== r - 1 || l.getDate() !== a ? null : { year: n, month: r, day: a, hour: i, minute: d, second: s };
}
function Jn() {
  const e = /* @__PURE__ */ new Date();
  return {
    year: e.getFullYear(),
    month: e.getMonth() + 1,
    day: e.getDate(),
    hour: 0,
    minute: 0,
    second: 0
  };
}
function jn(e, t) {
  const n = new Date(
    e.year,
    e.month - 1,
    e.day + t,
    e.hour,
    e.minute,
    e.second
  );
  return {
    year: n.getFullYear(),
    month: n.getMonth() + 1,
    day: n.getDate(),
    hour: e.hour,
    minute: e.minute,
    second: e.second
  };
}
function bo(e, t) {
  const n = new Date(e.year, e.month - 1 + t, 1), r = n.getFullYear(), a = n.getMonth() + 1, i = new Date(r, a, 0).getDate();
  return {
    year: r,
    month: a,
    day: Math.min(e.day, i),
    hour: e.hour,
    minute: e.minute,
    second: e.second
  };
}
function va(e) {
  return new Date(e.year, e.month - 1, e.day).getDay();
}
const wa = {
  yyyy: (e) => String(e.year).padStart(4, "0"),
  yy: (e) => ln(e.year % 100),
  MM: (e) => ln(e.month),
  M: (e) => String(e.month),
  dd: (e) => ln(e.day),
  d: (e) => String(e.day),
  HH: (e) => ln(e.hour),
  H: (e) => String(e.hour),
  mm: (e) => ln(e.minute),
  m: (e) => String(e.minute),
  ss: (e) => ln(e.second),
  s: (e) => String(e.second),
  tt: (e, t, n) => new Intl.DateTimeFormat(n, {
    hour: "numeric",
    hour12: !0
  }).formatToParts(t).find((a) => a.type === "dayPeriod")?.value ?? ""
}, Rv = [
  "yyyy",
  "yy",
  "MM",
  "dd",
  "HH",
  "mm",
  "ss",
  "tt"
], jv = ["y", "M", "d", "H", "m", "s"];
function xo(e, t, n) {
  const r = new Date(
    e.year,
    e.month - 1,
    e.day,
    e.hour,
    e.minute,
    e.second
  );
  let a = "", i = 0;
  for (; i < t.length; ) {
    let d = !1;
    for (const l of Rv)
      if (t.startsWith(l, i)) {
        a += wa[l](e, r, n), i += l.length, d = !0;
        break;
      }
    if (d) continue;
    const s = t[i];
    if (jv.includes(s)) {
      a += wa[s](e, r, n), i += 1;
      continue;
    }
    a += s, i += 1;
  }
  return a;
}
const Bv = [
  "yyyy",
  "yy",
  "MM",
  "dd",
  "HH",
  "mm",
  "ss",
  "y",
  "M",
  "d",
  "H",
  "m",
  "s"
];
function Fv(e, t) {
  const n = {};
  let r = 0, a = 0;
  for (; a < t.length; ) {
    let s = null;
    for (const l of Bv)
      if (t.startsWith(l, a)) {
        s = l;
        break;
      }
    if (s) {
      const l = e.slice(r, r + s.length);
      if (!/^\d+$/.test(l)) return null;
      const c = Number(l);
      switch (s) {
        case "yyyy":
          n.year = c;
          break;
        case "yy":
        case "y":
          n.year = 2e3 + c;
          break;
        case "MM":
        case "M":
          n.month = c;
          break;
        case "dd":
        case "d":
          n.day = c;
          break;
        case "HH":
        case "H":
          n.hour = c;
          break;
        case "mm":
        case "m":
          n.minute = c;
          break;
        case "ss":
        case "s":
          n.second = c;
          break;
      }
      r += s.length, a += s.length;
      continue;
    }
    if (e[r] !== t[a]) return null;
    r += 1, a += 1;
  }
  const i = {
    year: n.year ?? (/* @__PURE__ */ new Date()).getFullYear(),
    month: n.month ?? 1,
    day: n.day ?? 1,
    hour: n.hour ?? 0,
    minute: n.minute ?? 0,
    second: n.second ?? 0
  };
  if (i.month < 1 || i.month > 12 || i.day < 1 || i.day > 31)
    return null;
  const d = new Date(
    i.year,
    i.month - 1,
    i.day,
    i.hour,
    i.minute,
    i.second
  );
  return d.getFullYear() !== i.year || d.getMonth() !== i.month - 1 || d.getDate() !== i.day ? null : i;
}
function qr(e, t) {
  const n = ps(e);
  return n || Fv(e, t);
}
function Hv(e, t, n) {
  return t && Xt(e) < Xt(t) ? t : n && Xt(e) > Xt(n) ? n : e;
}
const Uv = ["hour", "minute", "second"];
function vo(e) {
  switch (e) {
    case "hour":
      return "Hour";
    case "minute":
      return "Minute";
    case "second":
      return "Second";
  }
}
const aO = ct(
  function({
    size: t = "md",
    invalid: n = !1,
    value: r,
    defaultValue: a,
    format: i = "yyyy-MM-dd",
    min: d,
    max: s,
    showTime: l = !1,
    showButton: c = !0,
    allowClear: u = !1,
    inline: p = !1,
    disabledDates: g,
    locale: m = "en-US",
    onChange: y,
    onValueChange: h,
    onOpen: x,
    onClose: _,
    disabled: f,
    readOnly: b,
    placeholder: S,
    ariaLabel: v,
    triggerLabel: N,
    clearLabel: w,
    tabIndex: $,
    className: k,
    onBlur: I,
    onKeyDown: D,
    ...P
  }, L) {
    const E = oe(null), C = oe(null), M = oe(null), T = oe(null), A = ft(), R = r !== void 0, [W, te] = V(
      () => a != null ? xo(
        qr(a, i) ?? Jn(),
        i,
        m
      ) : ""
    ), [ne, F] = V(!1), [U, ie] = V(null), [X, j] = V(() => {
      const q = r !== void 0 ? r ?? "" : a ?? "";
      if (q) {
        const pe = qr(q, i);
        if (pe) return pe;
      }
      return Jn();
    }), Y = Ee(() => d ? ps(d) : null, [d]), fe = Ee(() => s ? ps(s) : null, [s]), re = Ee(
      () => new Set(g ?? []),
      [g]
    ), ge = Ee(() => {
      const q = R ? r ?? "" : W;
      return q ? qr(q, i) : null;
    }, [r, W, R, i]), J = K(
      (q) => {
        const pe = Xt(q);
        return !!(re.has(pe) || Y && pe < Xt(Y) || fe && pe > Xt(fe));
      },
      [re, Y, fe]
    ), be = K(
      (q) => {
        if (!J(q)) return q;
        for (let pe = 1; pe <= 366; pe += 1) {
          const je = jn(q, pe);
          if (!J(je)) return je;
          const De = jn(q, -pe);
          if (!J(De)) return De;
        }
        return q;
      },
      [J]
    ), ce = K(
      (q) => {
        R || te(q ? xo(q, i, m) : "");
        const pe = q ? Pv(q, l) : "";
        y?.(pe), h?.(pe);
      },
      [R, i, m, l, y, h]
    ), Ie = K(
      (q) => {
        C.current = q, typeof L == "function" ? L(q) : L && (L.current = q);
      },
      [L]
    ), Se = K(() => {
      F(!1), ie(null), _?.(), p || M.current?.focus();
    }, [p, _]), Pe = K(() => {
      if (f) return;
      const q = ge ?? Jn();
      ie(q), j(be(q)), F(!0), x?.();
    }, [f, ge, be, x]), Ve = K(() => {
      ne ? Se() : Pe();
    }, [ne, Se, Pe]), Re = K((q) => {
      T.current?.querySelector(
        `[data-date="${Xt(q)}"]`
      )?.focus();
    }, []), at = K(
      (q) => {
        if (J(q)) return;
        const pe = U ?? ge, De = {
          ...l ? {
            hour: pe?.hour ?? 0,
            minute: pe?.minute ?? 0,
            second: pe?.second ?? 0
          } : { hour: 0, minute: 0, second: 0 },
          year: q.year,
          month: q.month,
          day: q.day
        };
        ie(De), l || (ce(De), Se());
      },
      [J, U, ge, l, ce, Se]
    ), Ue = K(
      (q, pe) => {
        ie((je) => {
          const De = je ?? ge ?? Jn(), ht = Math.min(q === "hour" ? 23 : 59, Math.max(0, De[q] + pe));
          return { ...De, [q]: ht };
        });
      },
      [ge]
    ), $t = K(
      (q, pe) => {
        const je = pe.replace(/\D/g, ""), De = je === "" ? 0 : Number(je), Ze = q === "hour" ? 23 : 59;
        ie((ht) => ({ ...ht ?? ge ?? Jn(), [q]: Math.min(Ze, De) }));
      },
      [ge]
    ), se = K(() => {
      U && (ce(U), Se());
    }, [U, ce, Se]), Me = K(() => {
      if (ne) return;
      const q = qr(W, i);
      ce(q ? Hv(q, Y, fe) : null);
    }, [ne, W, i, Y, fe, ce]), Qe = (q) => {
      const pe = q.target.value;
      R || te(pe), ne && ie(null);
    }, We = (q) => {
      q.key === "Enter" ? (q.preventDefault(), ne ? U && (ce(U), Se()) : Me()) : q.key === "Escape" ? ne && (q.preventDefault(), Se()) : q.key === "ArrowDown" && !ne ? (q.preventDefault(), Pe()) : q.key === "Tab" && ne && F(!1), D?.(q);
    }, lt = (q) => {
      Me(), I?.(q);
    }, nt = (q) => {
      let pe = null;
      switch (q.key) {
        case "ArrowLeft":
          pe = jn(X, -1), q.preventDefault();
          break;
        case "ArrowRight":
          pe = jn(X, 1), q.preventDefault();
          break;
        case "ArrowUp":
          pe = jn(X, -7), q.preventDefault();
          break;
        case "ArrowDown":
          pe = jn(X, 7), q.preventDefault();
          break;
        case "Home":
          pe = jn(X, -va(X)), q.preventDefault();
          break;
        case "End":
          pe = jn(X, 6 - va(X)), q.preventDefault();
          break;
        case "PageUp":
          pe = bo(X, q.shiftKey ? -12 : -1), q.preventDefault();
          break;
        case "PageDown":
          pe = bo(X, q.shiftKey ? 12 : 1), q.preventDefault();
          break;
        case "Enter":
        case " ":
          q.preventDefault(), at(X);
          break;
        case "Escape":
          q.preventDefault(), Se();
          break;
        case "Tab":
          F(!1);
          break;
      }
      if (pe) {
        const je = be(pe);
        j(je), setTimeout(() => Re(je), 0);
      }
    };
    ve(() => {
      if (!ne) return;
      const q = (pe) => {
        E.current && !E.current.contains(pe.target) && Se();
      };
      return document.addEventListener("mousedown", q), () => document.removeEventListener("mousedown", q);
    }, [ne, Se]), ve(() => {
      if (!ne) return;
      const q = (pe) => {
        pe.key === "Escape" && Se();
      };
      return document.addEventListener("keydown", q), () => document.removeEventListener("keydown", q);
    }, [ne, Se]);
    const rt = () => {
      R || te(""), y?.(""), h?.(""), C.current?.focus();
    }, wt = ne && U ? xo(U, i, m) : R ? r ? xo(
      qr(r, i) ?? Jn(),
      i,
      m
    ) : "" : W, dt = R ? !!r : W.length > 0, kt = p || ne, et = { year: X.year, month: X.month }, Dt = new Date(et.year, et.month - 1, 1).getDay(), le = {
      year: et.year,
      month: et.month,
      day: 1,
      hour: 0,
      minute: 0,
      second: 0
    }, ze = [];
    for (let q = 0; q < Lv; q += 1)
      ze.push(jn(le, q - Dt));
    const it = U ? Xt(U) : ge ? Xt(ge) : null, Mt = Xt(Jn()), St = `${et.year}-${ln(et.month)}`, B = Ee(
      () => new Intl.DateTimeFormat(m, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      }),
      [m]
    ), Q = new Intl.DateTimeFormat(m, {
      month: "long",
      year: "numeric"
    }).format(new Date(et.year, et.month - 1, 1)), xe = Array.from(
      { length: 7 },
      (q, pe) => new Intl.DateTimeFormat(m, { weekday: "short" }).format(
        new Date(2021, 0, 3 + pe)
      )
    ), Oe = t === "xs" ? Ke["dx-datepicker-input--xs"] : t === "sm" ? Ke["dx-datepicker-input--sm"] : t === "lg" ? Ke["dx-datepicker-input--lg"] : t === "xl" ? Ke["dx-datepicker-input--xl"] : Ke["dx-datepicker-input--md"], ye = /* @__PURE__ */ z(
      "div",
      {
        className: Ke["dx-datepicker-calendar"],
        "aria-label": v ?? "Date picker",
        children: [
          /* @__PURE__ */ z("div", { className: Ke["dx-datepicker-header"], children: [
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: Ke["dx-datepicker-nav"],
                "aria-label": "Previous month",
                onClick: () => {
                  const q = be(bo(X, -1));
                  j(q), setTimeout(() => Re(q), 0);
                },
                children: /* @__PURE__ */ o(Ce, { icon: "chevron_left", size: 16 })
              }
            ),
            /* @__PURE__ */ o("span", { className: Ke["dx-datepicker-title"], children: Q }),
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: Ke["dx-datepicker-nav"],
                "aria-label": "Next month",
                onClick: () => {
                  const q = be(bo(X, 1));
                  j(q), setTimeout(() => Re(q), 0);
                },
                children: /* @__PURE__ */ o(Ce, { icon: "chevron_right", size: 16 })
              }
            )
          ] }),
          /* @__PURE__ */ z(
            "div",
            {
              ref: T,
              role: "grid",
              tabIndex: -1,
              className: Ke["dx-datepicker-grid"],
              onKeyDown: nt,
              children: [
                /* @__PURE__ */ o("div", { role: "row", className: Ke["dx-datepicker-week-row"], children: xe.map((q) => /* @__PURE__ */ o(
                  "div",
                  {
                    role: "columnheader",
                    className: Ke["dx-datepicker-weekday"],
                    children: q
                  },
                  q
                )) }),
                Array.from({ length: 6 }, (q, pe) => /* @__PURE__ */ o(
                  "div",
                  {
                    role: "row",
                    className: Ke["dx-datepicker-row"],
                    children: ze.slice(pe * 7, pe * 7 + 7).map((je) => {
                      const De = Xt(je), Ze = J(je), ht = De.startsWith(St);
                      return /* @__PURE__ */ o(
                        "button",
                        {
                          type: "button",
                          role: "gridcell",
                          "data-date": De,
                          tabIndex: De === Xt(X) ? 0 : -1,
                          "aria-selected": De === it || void 0,
                          "aria-disabled": Ze || void 0,
                          "aria-label": B.format(
                            new Date(je.year, je.month - 1, je.day)
                          ),
                          className: [
                            Ke["dx-datepicker-day"],
                            ht ? null : Ke["dx-datepicker-day--outside"],
                            De === Mt ? Ke["dx-datepicker-day--today"] : null,
                            De === it ? Ke["dx-datepicker-day--selected"] : null,
                            Ze ? Ke["dx-datepicker-day--disabled"] : null
                          ].filter(Boolean).join(" "),
                          onClick: () => at(je),
                          onFocus: () => j(je),
                          children: je.day
                        },
                        De
                      );
                    })
                  },
                  pe
                ))
              ]
            }
          ),
          l && /* @__PURE__ */ z("div", { className: Ke["dx-datepicker-time"], children: [
            Uv.map((q) => /* @__PURE__ */ z("label", { className: Ke["dx-datepicker-time-field"], children: [
              /* @__PURE__ */ o("span", { className: Ke["dx-datepicker-time-label"], children: vo(q) }),
              /* @__PURE__ */ z("div", { className: Ke["dx-datepicker-time-control"], children: [
                /* @__PURE__ */ o(
                  "input",
                  {
                    className: Ke["dx-datepicker-time-input"],
                    inputMode: "numeric",
                    "aria-label": vo(q),
                    value: ln(
                      (U ?? ge ?? Jn())[q]
                    ),
                    onChange: (pe) => $t(q, pe.target.value),
                    onKeyDown: (pe) => {
                      pe.key === "ArrowUp" ? (pe.preventDefault(), Ue(q, 1)) : pe.key === "ArrowDown" ? (pe.preventDefault(), Ue(q, -1)) : pe.key === "Enter" && (pe.preventDefault(), se());
                    }
                  }
                ),
                /* @__PURE__ */ z("span", { className: Ke["dx-datepicker-time-buttons"], children: [
                  /* @__PURE__ */ o(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Increase ${vo(q).toLowerCase()}`,
                      onClick: () => Ue(q, 1),
                      children: /* @__PURE__ */ o(Ce, { icon: "keyboard_arrow_up", size: 11 })
                    }
                  ),
                  /* @__PURE__ */ o(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Decrease ${vo(q).toLowerCase()}`,
                      onClick: () => Ue(q, -1),
                      children: /* @__PURE__ */ o(Ce, { icon: "keyboard_arrow_down", size: 11 })
                    }
                  )
                ] })
              ] })
            ] }, q)),
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: Ke["dx-datepicker-ok"],
                onClick: se,
                children: "OK"
              }
            )
          ] })
        ]
      }
    );
    return /* @__PURE__ */ z(
      "div",
      {
        ref: E,
        className: [
          Ke["dx-datepicker"],
          p ? Ke["dx-datepicker-inline"] : null,
          k
        ].filter(Boolean).join(" "),
        children: [
          !p && /* @__PURE__ */ z(tt, { children: [
            /* @__PURE__ */ o(
              "input",
              {
                ref: Ie,
                type: "text",
                autoComplete: "off",
                value: wt,
                disabled: f,
                readOnly: b,
                placeholder: S,
                tabIndex: $,
                role: c ? void 0 : "combobox",
                "aria-label": v ?? "Date",
                "aria-haspopup": c ? void 0 : "dialog",
                "aria-expanded": c ? void 0 : kt,
                "aria-controls": c ? void 0 : A,
                "aria-invalid": n || void 0,
                className: [
                  Ke["dx-datepicker-input"],
                  Oe,
                  n ? Ke["dx-datepicker-input-invalid"] : null
                ].filter(Boolean).join(" "),
                onChange: Qe,
                onKeyDown: We,
                onBlur: lt,
                onClick: () => {
                  c || Ve();
                },
                ...P
              }
            ),
            u && !f && dt && /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: [
                  Ke["dx-datepicker-clear"],
                  c ? Ke["dx-datepicker-clear--inset"] : null
                ].filter(Boolean).join(" "),
                "aria-label": w ?? "Clear",
                onClick: rt,
                children: /* @__PURE__ */ o(Ce, { icon: "close", size: 14 })
              }
            ),
            c && /* @__PURE__ */ o(
              "button",
              {
                ref: M,
                type: "button",
                className: [Ke["dx-datepicker-trigger"]].filter(Boolean).join(" "),
                "aria-label": N ?? "Open calendar",
                "aria-haspopup": "dialog",
                "aria-expanded": ne,
                "aria-controls": A,
                disabled: f,
                onClick: Ve,
                children: /* @__PURE__ */ o(Ce, { icon: "calendar_month", size: 16 })
              }
            )
          ] }),
          kt && /* @__PURE__ */ o(
            "div",
            {
              id: A,
              role: p ? void 0 : "dialog",
              "aria-label": p ? void 0 : v ?? "Date picker",
              className: p ? void 0 : Ke["dx-datepicker-popup"],
              children: ye
            }
          )
        ]
      }
    );
  }
), Qn = {
  "dx-rating": "_dx-rating_uhqbm_1",
  "dx-rating-item": "_dx-rating-item_uhqbm_8",
  "dx-rating-item-filled": "_dx-rating-item-filled_uhqbm_28",
  "dx-rating-icon-filled": "_dx-rating-icon-filled_uhqbm_43",
  "dx-rating-icon-empty": "_dx-rating-icon-empty_uhqbm_51",
  "dx-rating-clear": "_dx-rating-clear_uhqbm_55",
  "dx-rating-readonly": "_dx-rating-readonly_uhqbm_87",
  "dx-rating-disabled": "_dx-rating-disabled_uhqbm_96"
}, lO = ({
  value: e = 0,
  stars: t = 5,
  readOnly: n = !1,
  disabled: r = !1,
  ariaLabel: a = "Rating",
  clearLabel: i = "Clear",
  rateLabel: d = "Rate",
  tabIndex: s = 0,
  className: l,
  onChange: c,
  onValueChange: u
}) => {
  const [p, g] = V(e), m = K(
    (f) => Math.min(t, Math.max(1, f)),
    [t]
  ), y = K(
    (f) => {
      c?.(f), u?.(f);
    },
    [c, u]
  ), h = K(
    (f) => {
      n || r || (y(f), g(f));
    },
    [n, r, y]
  ), x = (f) => {
    if (n || r) return;
    const b = p > 0 ? p : 1;
    switch (f.key) {
      case "ArrowRight":
      case "ArrowUp":
        f.preventDefault(), h(m(b + 1));
        break;
      case "ArrowLeft":
      case "ArrowDown":
        f.preventDefault(), h(m(b - 1));
        break;
      case "Home":
        f.preventDefault(), h(1);
        break;
      case "End":
        f.preventDefault(), h(t);
        break;
    }
  }, _ = Array.from({ length: t }, (f, b) => b + 1);
  return /* @__PURE__ */ z(
    "div",
    {
      role: "radiogroup",
      tabIndex: -1,
      "aria-label": a,
      "aria-readonly": n || void 0,
      className: [
        Qn["dx-rating"],
        n ? Qn["dx-rating-readonly"] : null,
        r ? Qn["dx-rating-disabled"] : null,
        l
      ].filter(Boolean).join(" "),
      onKeyDown: x,
      children: [
        !n && !r && /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Qn["dx-rating-clear"],
            "aria-label": i,
            tabIndex: e === 0 ? s : -1,
            disabled: r,
            onClick: () => h(0),
            children: /* @__PURE__ */ o(Ce, { icon: "block", size: 16 })
          }
        ),
        _.map((f) => {
          const b = f <= e, S = f === (e > 0 ? e : p);
          return /* @__PURE__ */ z(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": b,
              "aria-posinset": f,
              "aria-setsize": t,
              "aria-label": `${d} ${f}`,
              tabIndex: S ? s : -1,
              "aria-disabled": r || n || void 0,
              disabled: r || n,
              className: [
                Qn["dx-rating-item"],
                b ? Qn["dx-rating-item-filled"] : null
              ].filter(Boolean).join(" "),
              onClick: () => h(f),
              onFocus: () => g(f),
              children: [
                /* @__PURE__ */ o(
                  "span",
                  {
                    className: Qn["dx-rating-icon-filled"],
                    "aria-hidden": "true",
                    children: /* @__PURE__ */ o(Ce, { icon: "star", size: 20 })
                  }
                ),
                /* @__PURE__ */ o("span", { className: Qn["dx-rating-icon-empty"], "aria-hidden": "true", children: /* @__PURE__ */ o(Ce, { icon: "star", size: 20 }) })
              ]
            },
            f
          );
        })
      ]
    }
  );
}, sr = {
  "dx-slider": "_dx-slider_1a3kn_1",
  "dx-slider-track": "_dx-slider-track_1a3kn_9",
  "dx-slider-vertical": "_dx-slider-vertical_1a3kn_18",
  "dx-slider-range": "_dx-slider-range_1a3kn_22",
  "dx-slider-handle": "_dx-slider-handle_1a3kn_31",
  "dx-slider-disabled": "_dx-slider-disabled_1a3kn_94"
};
function En(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
const iO = ({
  value: e = 0,
  valueMin: t = 0,
  valueMax: n = 100,
  min: r = 0,
  max: a = 100,
  step: i = 1,
  range: d = !1,
  orientation: s = "horizontal",
  disabled: l = !1,
  label: c = "Value",
  minLabel: u = "Min",
  maxLabel: p = "Max",
  tabIndex: g = 0,
  className: m,
  onChange: y,
  onInput: h,
  onValueChange: x,
  onInputChange: _
}) => {
  const f = oe(null), b = oe(
    null
  ), [S, v] = V(null), N = S ?? e, w = Ee(
    () => En(N, r, a),
    [N, r, a]
  ), $ = Ee(
    () => En(d ? t : w, r, a),
    [d, t, w, r, a]
  ), k = Ee(
    () => En(d ? Math.max(n, $) : w, r, a),
    [d, n, $, w, r, a]
  ), I = K(
    (X) => {
      const j = a - r;
      return j <= 0 ? 0 : (En(X, r, a) - r) / j * 100;
    },
    [r, a]
  ), D = K(
    (X, j) => {
      const Y = f.current;
      if (!Y) return r;
      const fe = Y.getBoundingClientRect();
      let re;
      s === "vertical" ? re = 1 - (j - fe.top) / fe.height : re = (X - fe.left) / fe.width;
      const ge = r + En(re, 0, 1) * (a - r);
      return i > 0 ? En(Math.round(ge / i) * i, r, a) : En(ge, r, a);
    },
    [r, a, i, s]
  ), P = K(
    (X) => {
      typeof X == "number" && v(X), y?.(X), x?.(X);
    },
    [y, x]
  ), L = K(
    (X) => {
      typeof X == "number" && v(X), h?.(X), _?.(X);
    },
    [h, _]
  ), E = K(
    (X, j, Y) => {
      const fe = D(j, Y);
      let re;
      d ? X === "min" ? re = { min: Math.min(fe, k), max: k } : re = { min: $, max: Math.max(fe, $) } : re = fe, L(re), b.current === null && P(re);
    },
    [d, D, $, k, L, P]
  ), C = K(
    (X, j) => {
      const Y = (i > 0 ? i : 1) * j;
      let fe;
      d ? X === "min" ? fe = {
        min: En($ + Y, r, k),
        max: k
      } : fe = {
        min: $,
        max: En(k + Y, $, a)
      } : fe = En(w + Y, r, a), P(fe);
    },
    [d, i, r, a, $, k, w, P]
  ), M = (X, j) => {
    if (!l)
      switch (j.key) {
        case "ArrowLeft":
        case "ArrowDown":
          j.preventDefault(), C(X, -1);
          break;
        case "ArrowRight":
        case "ArrowUp":
          j.preventDefault(), C(X, 1);
          break;
        case "Home":
          j.preventDefault(), P(d ? X === "min" ? { min: r, max: k } : { min: $, max: $ } : r);
          break;
        case "End":
          j.preventDefault(), P(d ? X === "min" ? { min: k, max: k } : { min: $, max: a } : a);
          break;
      }
  }, T = (X, j) => {
    l || (j.preventDefault(), j.currentTarget.focus(), typeof j.currentTarget.setPointerCapture == "function" && j.currentTarget.setPointerCapture(j.pointerId), b.current = { key: X, pointerId: j.pointerId }, E(X, j.clientX, j.clientY));
  }, A = (X) => {
    !b.current || b.current.pointerId !== X.pointerId || (X.preventDefault(), E(b.current.key, X.clientX, X.clientY));
  }, R = (X) => {
    !b.current || b.current.pointerId !== X.pointerId || (b.current = null, X.preventDefault(), P(d ? { min: $, max: k } : w));
  }, [W, te] = V(null), ne = I($), F = I(k), U = d ? ne : 0, ie = F;
  return /* @__PURE__ */ o(
    "div",
    {
      className: [
        sr["dx-slider"],
        s === "vertical" ? sr["dx-slider-vertical"] : null,
        l ? sr["dx-slider-disabled"] : null,
        m
      ].filter(Boolean).join(" "),
      children: /* @__PURE__ */ z("div", { ref: f, className: sr["dx-slider-track"], children: [
        /* @__PURE__ */ o(
          "div",
          {
            className: sr["dx-slider-range"],
            style: s === "vertical" ? { bottom: `${U}%`, height: `${ie - U}%` } : { left: `${U}%`, width: `${ie - U}%` }
          }
        ),
        /* @__PURE__ */ o(
          "div",
          {
            role: "slider",
            "aria-valuemin": r,
            "aria-valuemax": a,
            "aria-valuenow": Math.round($),
            "aria-orientation": s,
            "aria-label": d ? u : c,
            "aria-disabled": l || void 0,
            tabIndex: l || d && W === "max" ? -1 : g,
            className: sr["dx-slider-handle"],
            style: s === "vertical" ? { bottom: `calc(${ne}% - 8px)` } : { left: `calc(${ne}% - 8px)` },
            onKeyDown: (X) => M("min", X),
            onPointerDown: (X) => T("min", X),
            onPointerMove: A,
            onPointerUp: R,
            onFocus: () => te("min")
          }
        ),
        d && /* @__PURE__ */ o(
          "div",
          {
            role: "slider",
            "aria-valuemin": r,
            "aria-valuemax": a,
            "aria-valuenow": Math.round(k),
            "aria-orientation": s,
            "aria-label": p,
            "aria-disabled": l || void 0,
            tabIndex: l || W === "min" ? -1 : g,
            className: sr["dx-slider-handle"],
            style: s === "vertical" ? { bottom: `calc(${F}% - 8px)` } : { left: `calc(${F}% - 8px)` },
            onKeyDown: (X) => M("max", X),
            onPointerDown: (X) => T("max", X),
            onPointerMove: A,
            onPointerUp: R,
            onFocus: () => te("max")
          }
        )
      ] })
    }
  );
}, _t = {
  "dx-timespanpicker": "_dx-timespanpicker_9lmd1_1",
  "dx-timespanpicker-inline": "_dx-timespanpicker-inline_9lmd1_9",
  "dx-timespanpicker-input": "_dx-timespanpicker-input_9lmd1_13",
  "dx-timespanpicker-input-invalid": "_dx-timespanpicker-input-invalid_9lmd1_43",
  "dx-timespanpicker-input--xs": "_dx-timespanpicker-input--xs_9lmd1_50",
  "dx-timespanpicker-input--sm": "_dx-timespanpicker-input--sm_9lmd1_56",
  "dx-timespanpicker-input--md": "_dx-timespanpicker-input--md_9lmd1_62",
  "dx-timespanpicker-input--lg": "_dx-timespanpicker-input--lg_9lmd1_68",
  "dx-timespanpicker-input--xl": "_dx-timespanpicker-input--xl_9lmd1_74",
  "dx-timespanpicker-trigger": "_dx-timespanpicker-trigger_9lmd1_80",
  "dx-timespanpicker-clear": "_dx-timespanpicker-clear_9lmd1_115",
  "dx-timespanpicker-popup": "_dx-timespanpicker-popup_9lmd1_145",
  "dx-timespanpicker-panel": "_dx-timespanpicker-panel_9lmd1_157",
  "dx-timespanpicker-demos": "_dx-timespanpicker-demos_9lmd1_164",
  "dx-timespanpicker-units": "_dx-timespanpicker-units_9lmd1_173",
  "dx-timespanpicker-unit": "_dx-timespanpicker-unit_9lmd1_173",
  "dx-timespanpicker-unit-label": "_dx-timespanpicker-unit-label_9lmd1_185",
  "dx-timespanpicker-unit-control": "_dx-timespanpicker-unit-control_9lmd1_190",
  "dx-timespanpicker-unit-input": "_dx-timespanpicker-unit-input_9lmd1_194",
  "dx-timespanpicker-unit-buttons": "_dx-timespanpicker-unit-buttons_9lmd1_214",
  "dx-timespanpicker-footer": "_dx-timespanpicker-footer_9lmd1_242",
  "dx-timespanpicker-ok": "_dx-timespanpicker-ok_9lmd1_250"
}, Wv = "-10675199.02:48:05.4775808", qv = "10675199.02:48:05.4775808", Hn = 86400, Un = 3600, vn = 60, ts = {
  days: "Days",
  hours: "Hours",
  minutes: "Minutes",
  seconds: "Seconds"
}, ka = {
  days: Hn,
  hours: Un,
  minutes: vn,
  seconds: 1
}, Kv = {
  day: Hn,
  hour: Un,
  minute: vn,
  second: 1
};
function wr(e) {
  return String(e).padStart(2, "0");
}
function Zr(e) {
  const t = e.trim();
  if (!t) return null;
  let n = 1, r = t;
  r.startsWith("-") ? (n = -1, r = r.slice(1)) : r.startsWith("+") && (r = r.slice(1));
  const a = /^P(?:(\d+(?:\.\d+)?)D)?(?:T(?:(\d+(?:\.\d+)?)H)?(?:(\d+(?:\.\d+)?)M)?(?:(\d+(?:\.\d+)?)S)?)?$/.exec(
    r
  );
  if (a) {
    if (!a.slice(1).some((p) => p != null)) return null;
    const s = a[1] != null ? Number(a[1]) : 0, l = a[2] != null ? Number(a[2]) : 0, c = a[3] != null ? Number(a[3]) : 0, u = a[4] != null ? Number(a[4]) : 0;
    return n * (s * Hn + l * Un + c * vn + u);
  }
  const i = /^(?:(\d+)\.)?(\d{1,2}):(\d{2})(?::(\d{2})(?:\.(\d+))?)?$/.exec(
    r
  );
  if (i) {
    const d = i[1] != null ? Number(i[1]) : 0, s = Number(i[2]), l = Number(i[3]), c = i[4] != null ? Number(i[4]) : 0, u = i[5] != null ? +`0.${i[5]}` : 0;
    return s > 23 || l > 59 || c > 59 ? null : n * (d * Hn + s * Un + l * vn + c + u);
  }
  return null;
}
function Gv(e) {
  return e.days * Hn + e.hours * Un + e.minutes * vn + e.seconds;
}
function Na(e) {
  let t = Math.abs(e);
  const n = Math.floor(t / Hn);
  t %= Hn;
  const r = Math.floor(t / Un);
  t %= Un;
  const a = Math.floor(t / vn), i = Math.round(t % vn * 1e9) / 1e9;
  return { days: n, hours: r, minutes: a, seconds: i };
}
function hs(e, t) {
  const n = e < 0;
  let r = Math.abs(e);
  t === "minute" ? r = Math.round(r / vn) * vn : t === "hour" ? r = Math.round(r / Un) * Un : t === "day" && (r = Math.round(r / Hn) * Hn);
  let a = Math.round(r % vn);
  const i = a === 60 ? 1 : 0;
  a = a === 60 ? 0 : a;
  const d = Math.floor(r / vn) + i, s = d % 60, l = Math.floor(d / 60), c = l % 24, u = Math.floor(l / 24), p = n ? "-" : "", g = u > 0 ? `${u}.` : "";
  switch (t) {
    case "day":
      return `${p}${u} day${u === 1 ? "" : "s"}`;
    case "hour":
      return `${p}${g}${wr(c)}`;
    case "minute":
      return `${p}${g}${wr(c)}:${wr(s)}`;
    default:
      return `${p}${g}${wr(c)}:${wr(s)}:${wr(a)}`;
  }
}
function $a(e, t = "second") {
  const n = Zr(e);
  return n === null ? "" : hs(n, t);
}
function ns(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
const cO = ct(
  function({
    size: t = "md",
    invalid: n = !1,
    value: r,
    defaultValue: a,
    min: i = Wv,
    max: d = qv,
    step: s = "1",
    precision: l = "second",
    showDays: c = !0,
    showHours: u = !0,
    showMinutes: p = !0,
    showSeconds: g = !0,
    allowClear: m = !1,
    inline: y = !1,
    onChange: h,
    onValueChange: x,
    onOpen: _,
    onClose: f,
    disabled: b,
    placeholder: S,
    ariaLabel: v,
    triggerLabel: N,
    clearLabel: w,
    tabIndex: $,
    className: k,
    onBlur: I,
    onKeyDown: D,
    ...P
  }, L) {
    const E = oe(null), C = oe(null), M = oe(null), T = ft(), A = r !== void 0, [R, W] = V(
      () => a != null ? $a(a, l) : ""
    ), [te, ne] = V(!1), [F, U] = V(null), [ie, X] = V(null), j = Ee(
      () => Zr(i) ?? -Number.MAX_SAFE_INTEGER,
      [i]
    ), Y = Ee(
      () => Zr(d) ?? Number.MAX_SAFE_INTEGER,
      [d]
    ), fe = Ee(() => {
      const le = Number.parseFloat(s);
      return Number.isNaN(le) || le <= 0 ? 1 : le;
    }, [s]), re = Ee(() => {
      const le = A ? r ?? "" : R;
      return le ? Zr(le) : null;
    }, [r, R, A]), ge = K(
      (le) => {
        const ze = le === null ? "" : hs(le, l);
        A || W(ze), h?.(ze), x?.(ze);
      },
      [A, l, h, x]
    ), J = K(
      (le) => {
        le && F !== null && ge(F), ne(!1), U(null), X(null), f?.(), y || M.current?.focus();
      },
      [y, F, ge, f]
    ), be = K(() => {
      b || (U(re ?? 0), ne(!0), _?.());
    }, [b, re, _]), ce = K(() => {
      te ? J(!1) : be();
    }, [te, J, be]), Ie = K(
      (le, ze) => {
        U((it) => {
          const St = (it ?? re ?? 0) + ze * fe * ka[le];
          return ns(St, j, Y);
        });
      },
      [re, fe, j, Y]
    ), Se = K(
      (le) => {
        const ze = ie?.[le];
        if (ze == null) return;
        const it = Number.parseFloat(ze), Mt = Number.isNaN(it) ? 0 : it;
        U((St) => {
          const B = St ?? re ?? 0, Q = Na(B);
          Q[le] = Mt;
          const Oe = (B < 0 ? -1 : 1) * Gv(Q);
          return ns(Oe, j, Y);
        }), X(null);
      },
      [ie, re, j, Y]
    ), Pe = (le, ze) => {
      X((it) => ({ ...it ?? {}, [le]: ze }));
    }, Ve = (le, ze) => {
      switch (ze.key) {
        case "ArrowUp":
          ze.preventDefault(), Se(le), Ie(le, 1);
          break;
        case "ArrowDown":
          ze.preventDefault(), Se(le), Ie(le, -1);
          break;
        case "Home":
          ze.preventDefault(), Se(le), U(j);
          break;
        case "End":
          ze.preventDefault(), Se(le), U(Y);
          break;
        case "Enter":
          ze.preventDefault(), Se(le), J(!0);
          break;
      }
    }, Re = K(() => {
      if (te) return;
      const le = Zr(R);
      ge(le !== null ? ns(le, j, Y) : null);
    }, [te, R, j, Y, ge]), at = (le) => {
      A || W(le.target.value);
    }, Ue = (le) => {
      le.key === "Enter" ? (le.preventDefault(), te ? J(!0) : Re()) : le.key === "Escape" && te ? (le.preventDefault(), J(!1)) : le.key === "ArrowDown" && !te ? (le.preventDefault(), be()) : le.key === "Tab" && te && ne(!1), D?.(le);
    }, $t = (le) => {
      Re(), I?.(le);
    }, se = () => {
      A || W(""), h?.(""), x?.(""), C.current?.focus();
    };
    ve(() => {
      if (!te) return;
      const le = (ze) => {
        E.current && !E.current.contains(ze.target) && J(!1);
      };
      return document.addEventListener("mousedown", le), () => document.removeEventListener("mousedown", le);
    }, [te, J]), ve(() => {
      if (!te) return;
      const le = (ze) => {
        ze.key === "Escape" && J(!1);
      };
      return document.addEventListener("keydown", le), () => document.removeEventListener("keydown", le);
    }, [te, J]), ve(() => {
      if (y && F !== null) {
        const le = re;
        (le === null || Math.abs(F - le) > 1e-9) && ge(F);
      }
    }, [y, F, re, ge]);
    const Me = K(
      (le) => {
        C.current = le, typeof L == "function" ? L(le) : L && (L.current = le);
      },
      [L]
    ), Qe = A ? r ? $a(r, l) : "" : R, We = A ? !!r : R.length > 0, lt = y || te, nt = F ?? re ?? 0, rt = Na(nt), wt = Kv[l], kt = ["days", "hours", "minutes", "seconds"].filter(
      (le) => ka[le] >= wt && (le === "days" ? c : le === "hours" ? u : le === "minutes" ? p : g)
    ), et = t === "xs" ? _t["dx-timespanpicker-input--xs"] : t === "sm" ? _t["dx-timespanpicker-input--sm"] : t === "lg" ? _t["dx-timespanpicker-input--lg"] : t === "xl" ? _t["dx-timespanpicker-input--xl"] : _t["dx-timespanpicker-input--md"], Dt = /* @__PURE__ */ z("div", { className: _t["dx-timespanpicker-panel"], children: [
      /* @__PURE__ */ o("div", { className: _t["dx-timespanpicker-demos"], "aria-live": "polite", children: hs(nt, l) }),
      /* @__PURE__ */ o("div", { className: _t["dx-timespanpicker-units"], children: kt.map((le) => /* @__PURE__ */ z("label", { className: _t["dx-timespanpicker-unit"], children: [
        /* @__PURE__ */ o("span", { className: _t["dx-timespanpicker-unit-label"], children: ts[le] }),
        /* @__PURE__ */ z("span", { className: _t["dx-timespanpicker-unit-control"], children: [
          /* @__PURE__ */ o(
            "input",
            {
              className: _t["dx-timespanpicker-unit-input"],
              inputMode: "decimal",
              value: ie?.[le] ?? String(rt[le]),
              onChange: (ze) => Pe(le, ze.target.value),
              onKeyDown: (ze) => Ve(le, ze),
              onBlur: () => Se(le)
            }
          ),
          /* @__PURE__ */ z("span", { className: _t["dx-timespanpicker-unit-buttons"], children: [
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                "aria-label": `Increase ${ts[le].toLowerCase()}`,
                onClick: () => {
                  Se(le), Ie(le, 1);
                },
                children: /* @__PURE__ */ o(Ce, { icon: "keyboard_arrow_up", size: 11 })
              }
            ),
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                "aria-label": `Decrease ${ts[le].toLowerCase()}`,
                onClick: () => {
                  Se(le), Ie(le, -1);
                },
                children: /* @__PURE__ */ o(Ce, { icon: "keyboard_arrow_down", size: 11 })
              }
            )
          ] })
        ] })
      ] }, le)) }),
      /* @__PURE__ */ o("div", { className: _t["dx-timespanpicker-footer"], children: /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          className: _t["dx-timespanpicker-ok"],
          onClick: () => J(!0),
          children: "OK"
        }
      ) })
    ] });
    return /* @__PURE__ */ z(
      "div",
      {
        ref: E,
        className: [
          _t["dx-timespanpicker"],
          y ? _t["dx-timespanpicker-inline"] : null,
          k
        ].filter(Boolean).join(" "),
        children: [
          !y && /* @__PURE__ */ z(tt, { children: [
            /* @__PURE__ */ o(
              "input",
              {
                ref: Me,
                type: "text",
                autoComplete: "off",
                value: Qe,
                disabled: b,
                placeholder: S,
                tabIndex: $,
                role: "combobox",
                "aria-label": v ?? "Time span",
                "aria-haspopup": "dialog",
                "aria-expanded": te,
                "aria-controls": T,
                "aria-invalid": n || void 0,
                className: [
                  _t["dx-timespanpicker-input"],
                  et,
                  n ? _t["dx-timespanpicker-input-invalid"] : null
                ].filter(Boolean).join(" "),
                onChange: at,
                onKeyDown: Ue,
                onBlur: $t,
                ...P
              }
            ),
            m && !b && We && /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: _t["dx-timespanpicker-clear"],
                "aria-label": w ?? "Clear",
                onClick: se,
                children: /* @__PURE__ */ o(Ce, { icon: "close", size: 14 })
              }
            ),
            /* @__PURE__ */ o(
              "button",
              {
                ref: M,
                type: "button",
                className: [_t["dx-timespanpicker-trigger"]].filter(Boolean).join(" "),
                "aria-label": N ?? "Open timespan picker",
                "aria-haspopup": "dialog",
                "aria-expanded": te,
                "aria-controls": T,
                disabled: b,
                onClick: ce,
                children: /* @__PURE__ */ o(Ce, { icon: "schedule", size: 16 })
              }
            )
          ] }),
          lt && /* @__PURE__ */ o(
            "div",
            {
              id: T,
              role: y ? void 0 : "dialog",
              "aria-label": v ?? "Time span picker",
              className: y ? void 0 : _t["dx-timespanpicker-popup"],
              children: Dt
            }
          )
        ]
      }
    );
  }
), Vv = "_wrapper_6bijl_1", Yv = "_cells_6bijl_8", Xv = "_cell_6bijl_8", Zv = "_invalid_6bijl_63", Jv = "_live_6bijl_84", ar = {
  wrapper: Vv,
  cells: Yv,
  cell: Xv,
  "cell-sm": "_cell-sm_6bijl_45",
  "cell-md": "_cell-md_6bijl_51",
  "cell-lg": "_cell-lg_6bijl_57",
  invalid: Zv,
  live: Jv
};
function wo(e, t) {
  const n = e ?? "";
  return t === "numeric" ? n.replace(/\D/g, "") : n.replace(/[^A-Za-z0-9]/g, "");
}
const dO = ct(
  function({
    length: t = 6,
    value: n,
    defaultValue: r,
    onChange: a,
    invalid: i = !1,
    size: d = "md",
    type: s = "numeric",
    masked: l,
    autoFocus: c = !1,
    disabled: u = !1,
    label: p = "Security code",
    liveAnnounce: g = !0,
    className: m,
    "aria-label": y
  }, h) {
    const x = ft(), _ = n !== void 0, f = l ?? s === "password", [b, S] = V(wo(r, s)), v = _ ? wo(n, s) : b, N = oe(s), w = oe(b);
    ve(() => {
      w.current = b;
    }), ve(() => {
      if (_) {
        N.current = s;
        return;
      }
      if (N.current === s) return;
      N.current = s;
      const T = wo(w.current, s);
      S((A) => wo(A, s)), a?.(T);
    }, [s, _, a]);
    const $ = Array.from({ length: t }, (T, A) => v[A] ?? ""), k = oe([]), [I, D] = V(""), P = (T) => {
      _ || S(T), a?.(T);
    }, L = (T) => {
      const A = k.current[T];
      A && !A.disabled && (A.focus(), A.select());
    }, E = (T, A) => {
      const W = (s === "numeric" ? A.replace(/\D/g, "") : A.replace(/[^A-Za-z0-9]/g, "")).slice(-1), te = v.split("");
      if (W) {
        te[T] = W;
        const ne = te.join("").slice(0, t);
        P(ne), ne.length < t ? L(T + 1) : g && D("Code complete");
      }
    }, C = (T, A) => {
      if (A.key === "Backspace") {
        if (A.preventDefault(), v[T]) {
          const R = v.split("");
          R[T] = "", P(R.join(""));
        } else if (T > 0) {
          const R = v.split("");
          R[T - 1] = "", P(R.join("")), L(T - 1);
        }
      } else A.key === "ArrowLeft" && T > 0 ? (A.preventDefault(), L(T - 1)) : A.key === "ArrowRight" && T < t - 1 ? (A.preventDefault(), L(T + 1)) : A.key === "Home" ? (A.preventDefault(), L(0)) : A.key === "End" && (A.preventDefault(), L(t - 1));
    }, M = (T, A) => {
      A.preventDefault();
      const R = A.clipboardData.getData("text").replace(/\D/g, "").slice(0, 12);
      if (!R) return;
      const W = v.split("");
      let te = 0;
      for (let F = 0; F < R.length && T + F < t; F++)
        W[T + F] = R[F] ?? "", te++;
      const ne = W.join("");
      P(ne), ne.length >= t ? g && D("Code complete") : L(T + te);
    };
    return /* @__PURE__ */ z(
      "div",
      {
        className: [ar.wrapper, m].filter(Boolean).join(" "),
        role: "group",
        "aria-label": y ?? p,
        "data-invalid": i || void 0,
        children: [
          /* @__PURE__ */ o("div", { className: [ar.cells, ar[d]].join(" "), children: $.map((T, A) => /* @__PURE__ */ o(
            "input",
            {
              ref: (R) => {
                k.current[A] = R, A === 0 && h && (typeof h == "function" ? h(R) : h.current = R);
              },
              type: f ? "password" : "text",
              inputMode: s === "numeric" ? "numeric" : "text",
              maxLength: 1,
              autoComplete: "one-time-code",
              value: T,
              disabled: u,
              "aria-label": `Digit ${A + 1} of ${t}`,
              "aria-invalid": i && T !== "" ? !0 : void 0,
              autoFocus: c && A === 0,
              className: [
                ar.cell,
                ar[`cell-${d}`],
                i ? ar.invalid : null
              ].filter(Boolean).join(" "),
              onChange: (R) => E(A, R.target.value),
              onKeyDown: (R) => C(A, R),
              onPaste: (R) => M(A, R),
              onFocus: (R) => R.target.select(),
              onBlur: () => {
                g && D("");
              }
            },
            A
          )) }),
          g && /* @__PURE__ */ o(
            "span",
            {
              id: `${x}-live`,
              role: "status",
              "aria-live": "polite",
              className: ar.live,
              children: I
            }
          )
        ]
      }
    );
  }
), Qv = "_wrapper_6lcd5_1", ew = "_header_6lcd5_7", tw = "_label_6lcd5_15", nw = "_clear_6lcd5_22", rw = "_canvas_6lcd5_53", ow = "_disabled_6lcd5_69", kr = {
  wrapper: Qv,
  header: ew,
  label: tw,
  clear: nw,
  canvas: rw,
  disabled: ow
}, uO = ct(
  function({
    value: t,
    defaultValue: n,
    onChange: r,
    penColor: a = "#1c1c1c",
    penWidth: i = 2.5,
    clearLabel: d = "Clear",
    ariaLabel: s = "Signature",
    width: l,
    height: c = 140,
    disabled: u = !1,
    className: p
  }, g) {
    const m = oe(null), y = oe(!1), h = oe(!1), x = oe({ x: 0, y: 0 });
    ve(() => {
      const w = m.current;
      if (!w) return;
      const $ = window.devicePixelRatio || 1, k = Math.round((l ?? w.clientWidth) * $), I = Math.round(c * $);
      (w.width !== k || w.height !== I) && (w.width = k, w.height = I);
      const D = w.getContext("2d");
      if (!D) return;
      D.setTransform($, 0, 0, $, 0, 0), D.lineWidth = i, D.strokeStyle = a, D.lineCap = "round", D.lineJoin = "round";
      const P = t ?? n;
      if (P) {
        const L = new Image();
        L.onload = () => {
          D.drawImage(L, 0, 0, w.clientWidth, c);
        }, L.src = P;
      }
    }, [t, n, a, i, l, c]);
    const _ = () => {
      const w = m.current;
      if (!w) return;
      const $ = w.toDataURL("image/png");
      r?.($);
    }, f = () => {
      const w = m.current;
      if (!w) return;
      const $ = w.getContext("2d");
      $ && $.clearRect(0, 0, w.width, w.height), r?.("");
    };
    Io(g, () => ({
      clear: f,
      toDataURL: (w = "image/png", $) => m.current?.toDataURL(w, $) ?? ""
    }));
    const b = (w) => {
      const $ = w.currentTarget.getBoundingClientRect();
      return { x: w.clientX - $.left, y: w.clientY - $.top };
    }, S = (w) => {
      u || (w.preventDefault(), typeof w.currentTarget.setPointerCapture == "function" && w.currentTarget.setPointerCapture(w.pointerId), y.current = !0, h.current = !1, x.current = b(w));
    }, v = (w) => {
      if (!y.current) return;
      w.preventDefault();
      const $ = w.currentTarget.getContext("2d");
      if (!$) return;
      const k = b(w);
      $.beginPath(), $.moveTo(x.current.x, x.current.y), $.lineTo(k.x, k.y), $.stroke(), x.current = k, h.current = !0;
    }, N = (w) => {
      y.current && (w.preventDefault(), y.current = !1, h.current && _());
    };
    return /* @__PURE__ */ z(
      "div",
      {
        "aria-disabled": u || void 0,
        className: [
          kr.wrapper,
          p,
          u ? kr.disabled : null
        ].filter(Boolean).join(" "),
        children: [
          /* @__PURE__ */ z("div", { className: kr.header, children: [
            /* @__PURE__ */ o("span", { className: kr.label, children: s }),
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: kr.clear,
                onClick: f,
                disabled: u,
                children: d
              }
            )
          ] }),
          /* @__PURE__ */ o(
            "canvas",
            {
              ref: m,
              role: "img",
              "aria-label": s,
              style: {
                width: l ? `${l}px` : void 0,
                height: `${c}px`
              },
              className: kr.canvas,
              onPointerDown: S,
              onPointerMove: v,
              onPointerUp: N,
              onPointerCancel: N
            }
          )
        ]
      }
    );
  }
), sw = "_wrapper_dsvd2_1", aw = "_trigger_dsvd2_7", lw = "_list_dsvd2_35", iw = "_row_dsvd2_44", cw = "_name_dsvd2_59", dw = "_size_dsvd2_68", uw = "_progress_dsvd2_74", fw = "_fill_dsvd2_82", pw = "_status_dsvd2_99", hw = "_remove_dsvd2_106", Tn = {
  wrapper: sw,
  trigger: aw,
  list: lw,
  row: iw,
  name: cw,
  size: dw,
  progress: uw,
  fill: fw,
  status: pw,
  remove: hw
};
function Sa(e) {
  return e < 1024 ? `${e} B` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
const fO = ct(function({
  url: t,
  multiple: n = !1,
  parameterName: r = "files",
  auto: a = !0,
  headers: i,
  accept: d,
  maxFileCount: s = Number.POSITIVE_INFINITY,
  maxFileSize: l,
  chooseText: c = "Upload",
  children: u,
  onProgress: p,
  onComplete: g,
  onError: m
}, y) {
  const h = oe(null), [x, _] = V([]), f = oe(/* @__PURE__ */ new Map()), b = ($, k) => {
    _(
      (I) => I.map((D) => D.file.name === $ ? { ...D, ...k } : D)
    );
  }, S = ($) => {
    if (!t) return;
    const k = new XMLHttpRequest();
    f.current.set($.file.name, k);
    const I = new FormData();
    if (I.append(r, $.file), k.upload.addEventListener("progress", (D) => {
      if (!D.lengthComputable) return;
      const P = Math.round(D.loaded / D.total * 100);
      b($.file.name, { state: "uploading", progress: P }), p?.($.file.name, P);
    }), k.addEventListener("load", () => {
      k.status >= 200 && k.status < 300 ? (b($.file.name, { state: "complete", progress: 100 }), g?.($.file.name)) : (b($.file.name, {
        state: "error",
        message: `HTTP ${k.status}`
      }), m?.($.file.name, `HTTP ${k.status}`));
    }), k.addEventListener("error", () => {
      b($.file.name, { state: "error", message: "Network error" }), m?.($.file.name, "Network error");
    }), i)
      for (const [D, P] of Object.entries(i))
        k.setRequestHeader(D, P);
    k.open("POST", t), k.send(I), b($.file.name, { state: "uploading", progress: 0 });
  }, v = ($) => {
    if (!$) return;
    const k = [...$], I = [];
    let D = Math.max(0, s - x.length);
    for (const L of k) {
      if (l != null && L.size > l) {
        m?.(
          L.name,
          `File too large (maximum ${Sa(l)})`
        );
        continue;
      }
      if (D <= 0) {
        m?.(L.name, `Too many files (maximum ${s})`);
        continue;
      }
      D -= 1, I.push(L);
    }
    const P = I.map((L) => ({
      file: L,
      state: "pending",
      progress: 0
    }));
    _((L) => [...L, ...P]), h.current && (h.current.value = ""), a && P.forEach(S);
  }, N = ($) => {
    f.current.get($)?.abort(), f.current.delete($), _((I) => I.filter((D) => D.file.name !== $));
  }, w = u ?? /* @__PURE__ */ z(
    "button",
    {
      type: "button",
      className: Tn.trigger,
      onClick: () => h.current?.click(),
      children: [
        /* @__PURE__ */ o(Ce, { icon: "upload", size: 14 }),
        c
      ]
    }
  );
  return Io(y, () => ({
    open: () => h.current?.click(),
    upload: () => x.forEach(($) => $.state === "pending" ? S($) : null)
  })), /* @__PURE__ */ z("div", { className: Tn.wrapper, children: [
    w,
    /* @__PURE__ */ o(
      "input",
      {
        ref: h,
        type: "file",
        hidden: !0,
        multiple: n,
        accept: d,
        "data-testid": "upload-input",
        onChange: ($) => v($.target.files)
      }
    ),
    !u && x.length > 0 && /* @__PURE__ */ o("ul", { className: Tn.list, children: x.map(({ file: $, state: k, progress: I, message: D }) => /* @__PURE__ */ z(
      "li",
      {
        className: Tn.row,
        "data-state": k,
        "data-testid": "upload-row",
        children: [
          /* @__PURE__ */ o("span", { className: Tn.name, children: $.name }),
          /* @__PURE__ */ o("span", { className: Tn.size, children: Sa($.size) }),
          /* @__PURE__ */ o(
            "span",
            {
              className: Tn.progress,
              role: "progressbar",
              "aria-label": `${$.name} upload progress`,
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": I,
              children: /* @__PURE__ */ o(
                "span",
                {
                  className: Tn.fill,
                  style: { width: `${I}%` }
                }
              )
            }
          ),
          /* @__PURE__ */ o("span", { className: Tn.status, role: "status", children: k === "uploading" ? "Uploading" : k === "complete" ? "Complete" : k === "error" ? D ?? "Failed" : "Pending" }),
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: Tn.remove,
              "aria-label": `Remove ${$.name}`,
              onClick: () => N($.name),
              children: /* @__PURE__ */ o(Ce, { icon: "close", size: 14 })
            }
          )
        ]
      },
      $.name
    )) })
  ] });
}), mw = "_zone_nl0bz_1", _w = "_dragging_nl0bz_23", gw = "_caption_nl0bz_28", yw = "_browse_nl0bz_40", bw = "_disabled_nl0bz_67", Kr = {
  zone: mw,
  dragging: _w,
  caption: gw,
  browse: yw,
  disabled: bw
};
function xw(e, t) {
  return t ? t.split(",").some((n) => {
    if (n = n.trim(), !n) return !1;
    if (n.startsWith("."))
      return e.name.toLowerCase().endsWith(n.toLowerCase());
    if (n.endsWith("/*")) {
      const r = n.slice(0, -1);
      return e.type.startsWith(r);
    }
    return e.type === n;
  }) : !0;
}
const pO = ct(
  function({
    accept: t,
    multiple: n = !1,
    onDrop: r,
    label: a = "Drop files here or browse",
    dragLabel: i = "Drop to attach",
    browseText: d = "Browse",
    disabled: s = !1,
    className: l
  }, c) {
    const u = oe(null), [p, g] = V(!1), m = (f) => {
      if (!f || f.length === 0) return;
      const b = [...f].filter((S) => xw(S, t ?? ""));
      b.length !== 0 && r?.(b);
    }, y = (f) => {
      s || (f.preventDefault(), g(!0));
    }, h = (f) => {
      s || (f.preventDefault(), f.dataTransfer.dropEffect = "copy", g(!0));
    }, x = (f) => {
      s || f.currentTarget.contains(f.relatedTarget) || g(!1);
    }, _ = (f) => {
      s || (f.preventDefault(), g(!1), m(f.dataTransfer.files));
    };
    return Io(c, () => ({
      open: () => u.current?.click()
    })), // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/role-supports-aria-props -- file-drop target; keyboard users pick files via the browse control; aria-disabled is the only AT-visible disabled signal on a non-form region
    /* @__PURE__ */ z(
      "div",
      {
        role: "region",
        "aria-label": a,
        "aria-disabled": s || void 0,
        className: [
          Kr.zone,
          p ? Kr.dragging : null,
          s ? Kr.disabled : null,
          l
        ].filter(Boolean).join(" "),
        onDragEnter: y,
        onDragOver: h,
        onDragLeave: x,
        onDrop: _,
        children: [
          /* @__PURE__ */ o("p", { className: Kr.caption, children: p ? i : a }),
          !s && /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: Kr.browse,
              onClick: () => u.current?.click(),
              children: d
            }
          ),
          /* @__PURE__ */ o(
            "input",
            {
              ref: u,
              type: "file",
              hidden: !0,
              disabled: s,
              multiple: n,
              accept: t,
              "data-testid": "dropzone-input",
              onChange: (f) => {
                m(f.target.files), f.target.value = "";
              }
            }
          )
        ]
      }
    );
  }
), vw = "_root_1rz3e_1", ww = "_menubar_1rz3e_5", kw = "_horizontal_1rz3e_15", Nw = "_vertical_1rz3e_20", $w = "_itemWrapper_1rz3e_25", Sw = "_item_1rz3e_25", Ow = "_disabled_1rz3e_61", Ew = "_icon_1rz3e_68", Tw = "_text_1rz3e_75", Cw = "_caret_1rz3e_79", Mw = "_hasChildren_1rz3e_85", Aw = "_submenu_1rz3e_91", Dw = "_submenuItem_1rz3e_91", Iw = "_flyout_1rz3e_182", zw = "_hamburger_1rz3e_202", Lw = "_responsive_1rz3e_225", Pw = "_mobileOpen_1rz3e_234", yt = {
  root: vw,
  menubar: ww,
  horizontal: kw,
  vertical: Nw,
  itemWrapper: $w,
  item: Sw,
  disabled: Ow,
  icon: Ew,
  text: Tw,
  caret: Cw,
  hasChildren: Mw,
  submenu: Aw,
  submenuItem: Dw,
  flyout: Iw,
  hamburger: zw,
  responsive: Lw,
  mobileOpen: Pw
}, To = ur(null);
function Rw(e, t) {
  if (!e || typeof window > "u") return !1;
  const n = window.location.hash.replace(/^#\/?/, ""), r = e.replace(/^#?\/?/, "");
  return t === "prefix" ? r === "" ? !1 : n === r || n.startsWith(`${r}/`) : n === r;
}
function jw(e, t, n, r, a) {
  const [i, d] = V(n), s = e ? t ?? !1 : i, l = K(
    (p) => {
      e || d(p), r?.(p);
    },
    [e, r]
  ), [c, u] = V(a);
  return a !== c && (u(a), a > 0 && !e && d(!1)), ve(() => {
    a > 0 && r?.(!1);
  }, [a]), [s, l];
}
function Bw({
  icon: e,
  iconColor: t,
  image: n,
  imageAlt: r
}) {
  return n ? /* @__PURE__ */ o("span", { className: yt.icon, "aria-hidden": "true", children: /* @__PURE__ */ o("img", { src: n, alt: r ?? "", width: 16, height: 16 }) }) : e ? /* @__PURE__ */ o(
    "span",
    {
      className: yt.icon,
      "aria-hidden": "true",
      style: t ? { color: t } : void 0,
      children: /* @__PURE__ */ o(Ce, { icon: e, size: 16 })
    }
  ) : null;
}
function Co(e) {
  return Wt(e) && e.type === el;
}
function ks({
  itemKey: e,
  props: t
}) {
  const n = An(To);
  if (!n) throw new Error("MenuItem must be used inside <Menu>");
  const { text: r, value: a, path: i, disabled: d, template: s } = t, l = Ee(
    () => to.toArray(t.children).filter(Wt),
    [t.children]
  ), c = l.length > 0, u = !!d, p = t.open !== void 0, [g, m] = jw(
    p,
    t.open,
    t.defaultOpen ?? !1,
    t.onOpenChange,
    n.closeSignal
  ), y = n.level === 0, h = oe(0), _ = (y && !p ? n.openKey === e : null) ?? g, f = K(
    (X) => {
      y && !p ? n.setOpenKey(X ? e : null) : (m(X), y && n.setOpenKey(null));
    },
    [y, p, n, e, m]
  ), [, b] = V(0);
  ve(() => {
    if (!i || !n.urlMatching) return;
    const X = () => b((j) => j + 1);
    return window.addEventListener("hashchange", X), window.addEventListener("popstate", X), () => {
      window.removeEventListener("hashchange", X), window.removeEventListener("popstate", X);
    };
  }, [i, n.urlMatching]);
  const S = t.selected !== void 0 || t.onSelectedChange !== void 0, v = t.defaultSelected ?? !1, N = n.urlMatching && !c && !S && i ? Rw(i, t.match) : !1, w = !c && (S ? t.selected ?? v : N || v || n.clickedKey != null && n.clickedKey === e), $ = !u && (n.activeKey === e || n.activeKey == null && n.defaultStopKey === e), k = () => n.setActiveKey(e), I = K(
    (X) => {
      if (u) {
        X.preventDefault();
        return;
      }
      const j = { text: r, value: a, path: i };
      [n.emit(j), t.onClick?.(j)].includes(!1) && X.preventDefault(), S || n.setClickedKey(e), t.onSelectedChange?.(!0), n.closeAll();
    },
    [u, r, a, i, n, t, S, e]
  ), D = K(() => {
    if (!u) {
      if (_ && (Date.now() - h.current < 600 || !n.clickToOpen)) {
        h.current = 0;
        return;
      }
      f(!_);
    }
  }, [u, _, f, n.clickToOpen]), P = K(() => {
    !c || u || n.clickToOpen || (h.current = Date.now(), f(!0));
  }, [c, u, n.clickToOpen, f]), L = K(() => {
    n.clickToOpen || f(!1);
  }, [n.clickToOpen, f]), E = `${n.baseId}-submenu-${e}`, [C, M] = V(null), [T, A] = V(null), R = Ee(() => {
    const X = l.findIndex(
      (j) => Co(j) && !j.props.disabled
    );
    return X >= 0 ? `${e}-${X}` : null;
  }, [l, e]), [W, te] = V(n.closeSignal);
  n.closeSignal !== W && (te(n.closeSignal), n.closeSignal > 0 && M(null));
  const ne = Ee(
    () => ({
      baseId: n.baseId,
      flyout: n.flyout,
      urlMatching: n.urlMatching,
      clickToOpen: n.clickToOpen,
      level: n.level + 1,
      closeSignal: n.closeSignal,
      emit: n.emit,
      closeAll: n.closeAll,
      openKey: C,
      setOpenKey: M,
      activeKey: T,
      setActiveKey: A,
      clickedKey: n.clickedKey,
      setClickedKey: n.setClickedKey,
      defaultStopKey: R
    }),
    [n, C, T, R]
  ), F = c ? /* @__PURE__ */ o("span", { className: yt.caret, "aria-hidden": "true", children: /* @__PURE__ */ o(
    Ce,
    {
      icon: n.flyout && !y ? "chevron_right" : "keyboard_arrow_down",
      size: 10
    }
  ) }) : null, U = s ?? /* @__PURE__ */ z(tt, { children: [
    /* @__PURE__ */ o(
      Bw,
      {
        icon: t.icon,
        iconColor: t.iconColor,
        image: t.image,
        imageAlt: t.imageAlt
      }
    ),
    /* @__PURE__ */ o("span", { className: yt.text, children: r }),
    F
  ] });
  if (c) {
    let X = function(j) {
      const Y = Array.from(j.currentTarget.children).map((ge) => ge.querySelector('[role="menuitem"]')).filter(
        (ge) => ge != null && ge.getAttribute("aria-disabled") !== "true" && !ge.hasAttribute("disabled")
      ), fe = document.activeElement, re = fe ? Y.indexOf(fe) : -1;
      j.key === "ArrowDown" ? (j.preventDefault(), j.stopPropagation(), (re === -1 ? Y[0] : Y[(re + 1) % Y.length])?.focus()) : j.key === "ArrowUp" ? (j.preventDefault(), j.stopPropagation(), (re === -1 ? Y[Y.length - 1] : Y[(re - 1 + Y.length) % Y.length])?.focus()) : j.key === "ArrowRight" ? fe?.getAttribute("aria-haspopup") === "menu" && (j.preventDefault(), j.stopPropagation(), fe.getAttribute("aria-expanded") !== "true" && fe.click(), document.getElementById(
        fe.getAttribute("aria-controls") ?? ""
      )?.querySelector('[role="menuitem"]')?.focus()) : (j.key === "ArrowLeft" || j.key === "Escape") && (j.preventDefault(), j.stopPropagation(), f(!1));
    };
    return /* @__PURE__ */ z(
      "div",
      {
        className: yt.itemWrapper,
        onMouseEnter: n.clickToOpen ? void 0 : P,
        onMouseLeave: n.clickToOpen ? void 0 : L,
        "data-dx-menu-item": "",
        children: [
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              role: "menuitem",
              "data-top": y ? "true" : void 0,
              "data-index": e,
              "data-dx-menu-item": "",
              "aria-disabled": u || void 0,
              "aria-haspopup": "menu",
              "aria-expanded": _,
              "aria-controls": E,
              tabIndex: $ ? 0 : -1,
              disabled: u,
              className: [
                yt.item,
                u ? yt.disabled : null,
                yt.hasChildren
              ].filter(Boolean).join(" "),
              onClick: D,
              onFocus: k,
              children: U
            }
          ),
          _ ? /* @__PURE__ */ o(
            "div",
            {
              id: E,
              role: "menu",
              tabIndex: -1,
              "aria-label": r,
              className: [
                yt.submenu,
                n.flyout && !y ? yt.flyout : null
              ].filter(Boolean).join(" "),
              "data-dx-menu-submenu": "",
              onKeyDown: X,
              children: /* @__PURE__ */ o(To.Provider, { value: ne, children: l.map(
                (j, Y) => Co(j) ? /* @__PURE__ */ o(
                  ks,
                  {
                    itemKey: `${e}-${Y}`,
                    props: j.props
                  },
                  `${e}-${Y}`
                ) : (
                  // Separators / custom content (Radzen `<hr />` parity) render verbatim.
                  /* @__PURE__ */ o(gs, { children: j }, `${e}-custom-${Y}`)
                )
              ) })
            }
          ) : null
        ]
      }
    );
  }
  const ie = {
    role: "menuitem",
    "aria-disabled": u || void 0,
    "aria-current": w ? "page" : void 0,
    tabIndex: $ ? 0 : -1,
    onFocus: k,
    "data-dx-menu-item": "",
    className: [yt.submenuItem, u ? yt.disabled : null].filter(Boolean).join(" "),
    onClick: I
  };
  return i && !u ? /* @__PURE__ */ o("div", { className: yt.itemWrapper, "data-dx-menu-item": "", children: /* @__PURE__ */ o("a", { href: i, target: t.target, ...ie, children: U }) }) : /* @__PURE__ */ o("div", { className: yt.itemWrapper, "data-dx-menu-item": "", children: /* @__PURE__ */ o("button", { type: "button", disabled: u, ...ie, children: U }) });
}
function el(e) {
  if (!An(To)) throw new Error("MenuItem must be used inside <Menu>");
  return /* @__PURE__ */ o(ks, { itemKey: e.text, props: e });
}
function Fw({
  children: e,
  clickToOpen: t = !0,
  flyout: n = !1,
  responsive: r = !0,
  urlMatching: a = !0,
  isContextMenu: i = !1,
  onClick: d,
  onClose: s,
  ariaLabel: l = "Menu",
  toggleAriaLabel: c = "Toggle menu",
  className: u,
  ...p
}) {
  const g = ft(), m = oe(null), y = oe(null), [h, x] = V(null), [_, f] = V(null), [b, S] = V(0), [v, N] = V(!1), [w, $] = V(null), k = oe(null);
  ve(() => {
    if (!a) return;
    const M = () => $(null);
    return window.addEventListener("hashchange", M), window.addEventListener("popstate", M), () => {
      window.removeEventListener("hashchange", M), window.removeEventListener("popstate", M);
    };
  }, [a]);
  const I = K(
    (M) => d?.(M),
    [d]
  ), D = K(() => {
    x(null), S((M) => M + 1);
  }, []);
  ve(() => {
    if (h == null) return;
    const M = (T) => {
      m.current && !m.current.contains(T.target) && D();
    };
    return document.addEventListener("mousedown", M), () => document.removeEventListener("mousedown", M);
  }, [h, D]), ve(() => {
    k.current != null && h === k.current && (document.getElementById(`${g}-submenu-${h}`)?.querySelector(
      '[role="menuitem"]:not([aria-disabled="true"])'
    )?.focus(), k.current = null);
  }, [h, g]);
  const P = Ee(
    () => to.toArray(e).filter(Wt),
    [e]
  ), L = Ee(() => {
    const M = P.findIndex(
      (T) => Co(T) && !T.props.disabled
    );
    return M >= 0 ? String(M) : null;
  }, [P]), E = Ee(
    () => ({
      baseId: g,
      flyout: n,
      urlMatching: a,
      clickToOpen: t,
      level: 0,
      closeSignal: b,
      emit: I,
      closeAll: D,
      openKey: h,
      setOpenKey: x,
      activeKey: _,
      setActiveKey: f,
      clickedKey: w,
      setClickedKey: $,
      defaultStopKey: L
    }),
    [
      g,
      n,
      a,
      t,
      b,
      I,
      D,
      h,
      _,
      w,
      L
    ]
  ), C = (M) => {
    const T = y.current;
    if (!T) return;
    const A = Array.from(T.children).map((te) => te.querySelector('[role="menuitem"]')).filter(
      (te) => te != null && !te.hasAttribute("disabled") && te.getAttribute("aria-disabled") !== "true"
    );
    if (h != null) {
      const te = document.getElementById(`${g}-submenu-${h}`);
      if (te) {
        const ne = Array.from(
          te.querySelectorAll('[role="menuitem"]')
        ).filter(
          (ie) => ie.getAttribute("aria-disabled") !== "true" && !ie.hasAttribute("disabled")
        ), F = document.activeElement, U = F ? ne.indexOf(F) : -1;
        if (M.key === "ArrowDown") {
          M.preventDefault(), (U === -1 ? ne[0] : ne[(U + 1) % ne.length])?.focus();
          return;
        }
        if (M.key === "ArrowUp") {
          M.preventDefault(), (U === -1 ? ne[ne.length - 1] : ne[(U - 1 + ne.length) % ne.length])?.focus();
          return;
        }
        if (M.key === "Escape") {
          M.preventDefault(), D(), s?.(), T.querySelector(`[data-index="${h}"]`)?.focus();
          return;
        }
        if (M.key === "Enter" || M.key === " ") return;
      }
      if (M.key === "Escape") {
        M.preventDefault(), D(), s?.();
        return;
      }
    }
    const R = document.activeElement, W = R ? A.indexOf(R) : -1;
    if (M.key === "ArrowRight") {
      if (M.preventDefault(), A.length === 0) return;
      A[W === -1 ? 0 : (W + 1) % A.length]?.focus();
      return;
    }
    if (M.key === "ArrowLeft") {
      if (M.preventDefault(), A.length === 0) return;
      A[W === -1 ? A.length - 1 : (W - 1 + A.length) % A.length]?.focus();
      return;
    }
    if (i && (M.key === "ArrowDown" || M.key === "ArrowUp")) {
      if (M.preventDefault(), A.length === 0) return;
      (M.key === "ArrowDown" ? A[W === -1 ? 0 : (W + 1) % A.length] : A[W === -1 ? A.length - 1 : (W - 1 + A.length) % A.length])?.focus();
      return;
    }
    if (M.key === "ArrowDown") {
      if (W >= 0) {
        const te = R?.getAttribute("data-index");
        if (te == null) return;
        T.querySelector(
          `[data-index="${te}"]`
        )?.getAttribute("aria-haspopup") === "menu" && (M.preventDefault(), k.current = te, x(te));
      }
      return;
    }
    if (M.key === "Home") {
      M.preventDefault(), A[0]?.focus();
      return;
    }
    if (M.key === "End") {
      M.preventDefault(), A[A.length - 1]?.focus();
      return;
    }
    if (M.key.length === 1 && !M.ctrlKey && !M.metaKey) {
      const te = A.map((F) => F.textContent ?? ""), ne = W === -1 ? 0 : (W + 1) % A.length;
      for (let F = 0; F < A.length; F++) {
        const U = (ne + F) % A.length;
        if (te[U]?.toLowerCase().startsWith(M.key.toLowerCase())) {
          M.preventDefault(), A[U]?.focus();
          break;
        }
      }
    }
  };
  return /* @__PURE__ */ z(
    "nav",
    {
      ref: m,
      "aria-label": l,
      className: [
        yt.root,
        i ? yt.vertical : yt.horizontal,
        r ? yt.responsive : null,
        r && v ? yt.mobileOpen : null,
        n ? yt.flyoutRoot : null,
        u
      ].filter(Boolean).join(" "),
      ...p,
      children: [
        r ? /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            "aria-label": c,
            "aria-expanded": v,
            className: yt.hamburger,
            onClick: () => N((M) => !M),
            children: /* @__PURE__ */ o(Ce, { icon: "menu", size: 20 })
          }
        ) : null,
        /* @__PURE__ */ o(
          "div",
          {
            ref: y,
            role: i ? "menu" : "menubar",
            "aria-label": l,
            className: yt.menubar,
            onKeyDown: C,
            children: /* @__PURE__ */ o(To.Provider, { value: E, children: P.map(
              (M, T) => Co(M) ? /* @__PURE__ */ o(
                ks,
                {
                  itemKey: String(T),
                  props: M.props
                },
                `top-${T}`
              ) : /* @__PURE__ */ o(gs, { children: M }, `top-custom-${T}`)
            ) })
          }
        )
      ]
    }
  );
}
const Hw = "_popup_18kyn_1", Uw = "_menu_18kyn_22", ms = {
  popup: Hw,
  menu: Uw
}, tl = ur(null);
function hO() {
  const e = An(tl);
  if (!e)
    throw new Error("useContextMenu must be used inside <ContextMenuProvider>");
  return e;
}
function nl(e) {
  return e.map((t, n) => {
    const { children: r, ...a } = t;
    return /* @__PURE__ */ o(el, { ...a, children: r ? nl(r) : void 0 }, `${t.text}-${n}`);
  });
}
function Ww({ state: e, onClose: t }) {
  const n = oe(null), [r, a] = V({ left: e.x, top: e.y });
  Jr(() => {
    const d = n.current;
    if (!d) return;
    const s = d.getBoundingClientRect();
    a({
      left: Math.max(0, Math.min(e.x, window.innerWidth - s.width)),
      top: Math.max(0, Math.min(e.y, window.innerHeight - s.height))
    });
  }, [e.x, e.y, e.options]), ve(() => {
    n.current?.querySelector(
      '[role="menuitem"]:not([aria-disabled="true"])'
    )?.focus();
  }, []);
  const i = K(
    (d) => {
      e.options.onClick?.(d);
    },
    [e.options]
  );
  return /* @__PURE__ */ o(
    "div",
    {
      ref: n,
      role: "presentation",
      "data-dx-contextmenu-popup": "",
      className: ms.popup,
      style: { left: r.left, top: r.top },
      children: /* @__PURE__ */ o("div", { className: ms.menu, children: e.options.content ?? /* @__PURE__ */ o(
        Fw,
        {
          isContextMenu: !0,
          responsive: !1,
          ariaLabel: e.options.ariaLabel ?? "Context menu",
          onClick: i,
          onClose: t,
          children: nl(e.options.items ?? [])
        }
      ) })
    }
  );
}
function mO({ children: e }) {
  const [t, n] = V(null), r = K(() => {
    n((d) => (d?.invoker && document.body.contains(d.invoker) && d.invoker.focus({ preventScroll: !0 }), null));
  }, []), a = K(
    (d, s) => {
      d.preventDefault();
      const l = d.currentTarget ?? d.target;
      n({ x: d.clientX, y: d.clientY, invoker: l, options: s });
    },
    []
  );
  ve(() => {
    if (!t) return;
    const d = (u) => {
      const p = document.querySelector(`.${ms.popup}`);
      p && !p.contains(u.target) && r();
    }, s = (u) => {
      u.key === "Escape" && (u.preventDefault(), r());
    }, l = () => r(), c = () => r();
    return document.addEventListener("pointerdown", d, !0), document.addEventListener("keydown", s, !0), window.addEventListener("resize", l), window.addEventListener("hashchange", c), () => {
      document.removeEventListener("pointerdown", d, !0), document.removeEventListener("keydown", s, !0), window.removeEventListener("resize", l), window.removeEventListener("hashchange", c);
    };
  }, [t, r]);
  const i = Ee(
    () => ({ open: a, close: r, isOpen: t != null }),
    [a, r, t]
  );
  return /* @__PURE__ */ z(tl.Provider, { value: i, children: [
    e,
    t ? /* @__PURE__ */ o(Ww, { state: t, onClose: r }) : null
  ] });
}
const qw = "_root_q7ddz_1", Kw = "_list_q7ddz_9", Gw = "_item_q7ddz_17", Vw = "_trigger_q7ddz_21", Yw = "_disabled_q7ddz_51", Xw = "_expanded_q7ddz_58", Zw = "_selected_q7ddz_40", Jw = "_icon_q7ddz_72", Qw = "_text_q7ddz_88", ek = "_caret_q7ddz_95", tk = "_open_q7ddz_102", nk = "_submenu_q7ddz_106", rk = "_iconOnly_q7ddz_190", ok = "_stacked_q7ddz_219", Rt = {
  root: qw,
  list: Kw,
  item: Gw,
  trigger: Vw,
  disabled: Yw,
  expanded: Xw,
  selected: Zw,
  icon: Jw,
  text: Qw,
  caret: ek,
  open: tk,
  submenu: nk,
  iconOnly: rk,
  stacked: ok
}, Mo = ur(null);
function sk() {
  return typeof window > "u" ? "" : window.location.hash.replace(/^#\/?/, "");
}
function ak(e, t) {
  const n = sk(), r = e.replace(/^#?\/?/, "");
  return t === "prefix" ? r === "" ? !1 : r === "/" ? n === "" || n === "/" : n === r || n.startsWith(`${r}/`) : n === r;
}
function lk({
  icon: e,
  iconColor: t,
  image: n
}) {
  return n ? /* @__PURE__ */ o("span", { className: Rt.icon, "aria-hidden": "true", children: /* @__PURE__ */ o("img", { src: n, alt: "", width: 16, height: 16 }) }) : e ? /* @__PURE__ */ o(
    "span",
    {
      className: Rt.icon,
      "aria-hidden": "true",
      style: t ? { color: t } : void 0,
      children: /* @__PURE__ */ o(Ce, { icon: e, size: 16 })
    }
  ) : null;
}
function Ns({
  itemKey: e,
  ancestors: t,
  props: n
}) {
  const r = An(Mo);
  if (!r) throw new Error("PanelMenuItem must be used inside <PanelMenu>");
  const { text: a, value: i, path: d, disabled: s } = n, l = Ee(
    () => to.toArray(n.children).filter(Wt),
    [n.children]
  ), c = l.length > 0, u = !!s, p = n.match ?? r.match, g = n.expanded !== void 0, [m, y] = V(
    n.defaultExpanded ?? !1
  ), h = g ? n.expanded ?? !1 : m, x = K(
    (A) => {
      g || y(A), n.onExpandedChange?.(A);
    },
    [g, n]
  );
  ve(() => {
    r.collapseSignal > 0 && !r.collapseSkipRef.current.has(e) && x(!1);
  }, [r.collapseSignal]);
  const _ = n.onSelectedChange !== void 0 || n.selected !== void 0, f = n.defaultSelected ?? !1, b = !_ && d ? ak(d, p) : !1, S = _ ? n.selected ?? f : b || f || r.clickedKey != null && r.clickedKey === e, [, v] = V(0);
  ve(() => {
    if (!d) return;
    const A = () => v((R) => R + 1);
    return window.addEventListener("hashchange", A), window.addEventListener("popstate", A), () => {
      window.removeEventListener("hashchange", A), window.removeEventListener("popstate", A);
    };
  }, [d]);
  const N = Ee(
    () => ({
      ...r,
      level: r.level + 1,
      openAncestors: () => {
        x(!0), r.openAncestors();
      }
    }),
    [r, x]
  );
  ve(() => {
    b && t.length > 0 && N.openAncestors();
  }, []);
  const w = K(
    (A) => {
      if (u) {
        A.preventDefault();
        return;
      }
      const R = { text: a, value: i, path: d };
      [r.emit(R), n.onClick?.(R)].includes(!1) && A.preventDefault(), _ || r.setClickedKey(e), n.onSelectedChange?.(!0);
    },
    [u, a, i, d, r, n, _, e]
  ), $ = K(() => {
    u || (h || r.notifyOpened(e, t), x(!h));
  }, [u, h, r, e, t, x]), k = K(
    (A) => {
      A.key === "Enter" || A.key === " " ? (A.preventDefault(), c ? $() : A.target.click()) : A.key === "Escape" && h ? (A.preventDefault(), x(!1)) : A.key === "ArrowRight" && c && !h ? (A.preventDefault(), r.notifyOpened(e, t), x(!0)) : A.key === "ArrowLeft" && h && (A.preventDefault(), x(!1));
    },
    [c, $, h, x, r, e, t]
  ), I = c && r.showArrow ? /* @__PURE__ */ o(
    "span",
    {
      className: [Rt.caret, h ? Rt.open : null].filter(Boolean).join(" "),
      "aria-hidden": "true",
      children: /* @__PURE__ */ o(Ce, { icon: "keyboard_arrow_down", size: 16 })
    }
  ) : null, D = n.template ?? /* @__PURE__ */ z(tt, { children: [
    /* @__PURE__ */ o(
      lk,
      {
        icon: n.icon,
        iconColor: n.iconColor,
        image: n.image,
        imageAlt: n.imageAlt
      }
    ),
    r.displayStyle === "icon" ? /* @__PURE__ */ o("span", { className: Rt.text, "aria-label": a, children: n.icon || n.image ? null : a.slice(0, 1) }) : /* @__PURE__ */ o("span", { className: Rt.text, children: a }),
    I
  ] }), P = `${r.baseId}-panel-${e}`, L = `${r.baseId}-trigger-${e}`, E = [
    Rt.trigger,
    u ? Rt.disabled : null,
    h ? Rt.expanded : null,
    S ? Rt.selected : null
  ].filter(Boolean).join(" "), C = r.level > 0 ? "menuitem" : void 0, M = c ? /* @__PURE__ */ o(
    "button",
    {
      type: "button",
      id: L,
      role: C,
      "aria-expanded": h,
      "aria-controls": P,
      "aria-disabled": u || void 0,
      disabled: u,
      tabIndex: u ? -1 : 0,
      className: E,
      onClick: $,
      onKeyDown: k,
      children: D
    }
  ) : d && !u ? /* @__PURE__ */ o(
    "a",
    {
      id: L,
      role: C,
      href: d,
      target: n.target,
      "aria-disabled": void 0,
      "aria-current": S ? "page" : void 0,
      tabIndex: 0,
      className: E,
      onClick: w,
      onKeyDown: k,
      children: D
    }
  ) : /* @__PURE__ */ o(
    "button",
    {
      type: "button",
      id: L,
      role: C,
      "aria-current": S ? "page" : void 0,
      "aria-disabled": u || void 0,
      disabled: u,
      tabIndex: u ? -1 : 0,
      className: E,
      onClick: w,
      onKeyDown: k,
      children: D
    }
  ), T = c ? r.renderMode === "server" && !h ? null : /* @__PURE__ */ o(
    "ul",
    {
      id: P,
      role: "menu",
      "aria-labelledby": L,
      className: Rt.submenu,
      hidden: r.renderMode === "client" && !h ? !0 : void 0,
      children: /* @__PURE__ */ o(Mo.Provider, { value: N, children: l.map((A, R) => /* @__PURE__ */ o(
        Ns,
        {
          itemKey: `${e}-${R}`,
          ancestors: [...t, e],
          props: A.props
        },
        `${e}-${R}`
      )) })
    }
  ) : null;
  return /* @__PURE__ */ z(
    "li",
    {
      className: Rt.item,
      style: { "--dx-panelmenu-level": r.level },
      "data-dx-panelmenu-item": "",
      "data-level": r.level,
      role: "none",
      children: [
        M,
        T
      ]
    }
  );
}
function _O(e) {
  if (!An(Mo)) throw new Error("PanelMenuItem must be used inside <PanelMenu>");
  return /* @__PURE__ */ o(Ns, { itemKey: e.text, ancestors: [], props: e });
}
function gO({
  children: e,
  multiple: t = !0,
  displayStyle: n = "iconAndText",
  showArrow: r = !0,
  match: a = "prefix",
  renderMode: i = "client",
  onClick: d,
  ariaLabel: s = "Panel menu",
  className: l,
  ...c
}) {
  const u = ft(), [p, g] = V(0), m = oe(/* @__PURE__ */ new Set()), [y, h] = V(null);
  ve(() => {
    const N = () => h(null);
    return window.addEventListener("hashchange", N), window.addEventListener("popstate", N), () => {
      window.removeEventListener("hashchange", N), window.removeEventListener("popstate", N);
    };
  }, []);
  const x = K(
    (N) => d?.(N),
    [d]
  ), _ = K(
    (N, w) => {
      t || (m.current = /* @__PURE__ */ new Set([N, ...w]), g(($) => $ + 1));
    },
    [t]
  ), f = (N) => Array.from(
    N.querySelectorAll('button, a[href], [role="menuitem"]')
  ).filter(
    (w) => !w.hasAttribute("disabled") && w.getAttribute("aria-disabled") !== "true" && w.closest("[hidden]") == null
  ), b = (N) => {
    if (!(N.key === "Enter" || N.key === " ")) {
      if (N.key === "ArrowDown" || N.key === "ArrowUp") {
        const w = N.target, $ = f(N.currentTarget), k = $.indexOf(w);
        if (k === -1) return;
        N.preventDefault();
        const I = N.key === "ArrowDown" ? 1 : -1;
        $[(k + I + $.length) % $.length]?.focus();
      } else if (N.key === "Home" || N.key === "End") {
        const w = f(N.currentTarget);
        N.preventDefault(), (N.key === "Home" ? w[0] : w[w.length - 1])?.focus();
      }
    }
  }, S = Ee(
    () => ({
      baseId: u,
      multiple: t,
      displayStyle: n,
      showArrow: r,
      renderMode: i,
      match: a,
      level: 0,
      collapseSignal: p,
      collapseSkipRef: m,
      emit: x,
      notifyOpened: _,
      openAncestors: () => {
      },
      clickedKey: y,
      setClickedKey: h
    }),
    [
      u,
      t,
      n,
      r,
      i,
      a,
      p,
      x,
      _,
      y
    ]
  ), v = Ee(
    () => to.toArray(e).filter(Wt),
    [e]
  );
  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- arrow-key navigation is delegated from child links to this nav's keydown handler
    /* @__PURE__ */ o(
      "nav",
      {
        "aria-label": s,
        className: [
          Rt.root,
          n === "icon" ? Rt.iconOnly : null,
          n === "stacked" ? Rt.stacked : null,
          l
        ].filter(Boolean).join(" "),
        onKeyDown: b,
        ...c,
        children: /* @__PURE__ */ o("ul", { className: Rt.list, role: "presentation", children: /* @__PURE__ */ o(Mo.Provider, { value: S, children: v.map((N, w) => /* @__PURE__ */ o(
          Ns,
          {
            itemKey: String(w),
            ancestors: [],
            props: N.props
          },
          `top-${w}`
        )) }) })
      }
    )
  );
}
const ik = "_root_5numg_1", ck = "_trigger_5numg_7", dk = "_defaultTrigger_5numg_40", uk = "_avatar_5numg_46", fk = "_menu_5numg_58", pk = "_item_5numg_74", hk = "_disabled_5numg_88", mk = "_active_5numg_97", _k = "_icon_5numg_107", gk = "_text_5numg_114", Cn = {
  root: ik,
  trigger: ck,
  defaultTrigger: dk,
  avatar: uk,
  menu: fk,
  item: pk,
  disabled: hk,
  active: mk,
  icon: _k,
  text: gk
};
function yO({
  items: e,
  trigger: t,
  onClick: n,
  ariaLabel: r = "Profile menu",
  className: a
}) {
  const i = ft(), d = `${i}-menu`, s = oe(null), l = oe(null), [c, u] = V(!1), [p, g] = V(-1), m = t, y = e.map((v, N) => v.disabled ? -1 : N).filter((v) => v >= 0), h = K(
    (v) => {
      if (v.disabled) return;
      const N = {
        text: v.text,
        path: v.path
      };
      n?.(N), u(!1), l.current?.focus();
    },
    [n]
  ), x = K(() => {
    g(y[0] ?? -1), u(!0);
  }, [y]), _ = K(() => {
    u(!1), g(-1), l.current?.focus();
  }, []);
  ve(() => {
    if (!c) return;
    const v = (N) => {
      s.current && !s.current.contains(N.target) && (u(!1), g(-1));
    };
    return document.addEventListener("mousedown", v), () => document.removeEventListener("mousedown", v);
  }, [c]), ve(() => {
    if (!c) return;
    const v = (N) => {
      N.key === "Escape" && (N.preventDefault(), _());
    };
    return document.addEventListener("keydown", v), () => document.removeEventListener("keydown", v);
  }, [c, _]);
  const f = (v) => {
    if (y.length === 0) return;
    const N = y.indexOf(p), w = N === -1 ? 0 : (N + v + y.length) % y.length, $ = y[w];
    $ != null && g($);
  }, b = (v) => {
    if (!c) {
      (v.key === "ArrowDown" || v.key === "Enter" || v.key === " ") && (v.preventDefault(), x());
      return;
    }
    switch (v.key) {
      case "Escape":
        v.preventDefault(), _();
        break;
      case "ArrowDown":
        v.preventDefault(), f(1);
        break;
      case "ArrowUp":
        v.preventDefault(), f(-1);
        break;
      case "Home":
        v.preventDefault(), y[0] != null && g(y[0]);
        break;
      case "End":
        v.preventDefault(), y[y.length - 1] != null && g(y[y.length - 1]);
        break;
      case "Enter":
      case " ":
        if (v.preventDefault(), p >= 0) {
          const N = e[p];
          N && !N.disabled && h(N);
        }
        break;
      case "Tab":
        u(!1), g(-1);
        break;
    }
  }, S = (v) => {
    switch (v.key) {
      case "ArrowDown":
        v.preventDefault(), f(1);
        break;
      case "ArrowUp":
        v.preventDefault(), f(-1);
        break;
      case "Home":
        v.preventDefault(), y[0] != null && g(y[0]);
        break;
      case "End":
        v.preventDefault(), y[y.length - 1] != null && g(y[y.length - 1]);
        break;
      case "Enter":
      case " ":
        if (v.preventDefault(), p >= 0) {
          const N = e[p];
          N && !N.disabled && h(N);
        }
        break;
      case "Escape":
        v.preventDefault(), _();
        break;
      case "Tab":
        u(!1), g(-1);
        break;
    }
  };
  return /* @__PURE__ */ o(
    "div",
    {
      ref: s,
      className: [Cn.root, a].filter(Boolean).join(" "),
      "data-testid": "profile-menu-root",
      children: /* @__PURE__ */ z("nav", { "aria-label": r, children: [
        /* @__PURE__ */ o(
          "button",
          {
            ref: l,
            type: "button",
            "aria-haspopup": "menu",
            "aria-expanded": c,
            "aria-controls": d,
            "aria-label": r,
            className: Cn.trigger,
            onClick: () => c ? _() : x(),
            onKeyDown: b,
            children: m ?? /* @__PURE__ */ z("span", { className: Cn.defaultTrigger, children: [
              /* @__PURE__ */ o("span", { className: Cn.avatar, "aria-hidden": "true", children: "●" }),
              /* @__PURE__ */ o("span", { children: "Profile" })
            ] })
          }
        ),
        c ? /* @__PURE__ */ o(
          "div",
          {
            id: d,
            role: "menu",
            "aria-label": r,
            "aria-activedescendant": p >= 0 ? `${i}-item-${p}` : void 0,
            className: Cn.menu,
            onKeyDown: S,
            tabIndex: -1,
            children: e.map((v, N) => {
              const w = !!v.disabled, $ = N === p;
              return (
                // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- Enter/Space handled by handleMenuKeyDown on the menu container
                /* @__PURE__ */ z(
                  "div",
                  {
                    id: `${i}-item-${N}`,
                    role: "menuitem",
                    "aria-disabled": w || void 0,
                    tabIndex: w ? -1 : 0,
                    className: [
                      Cn.item,
                      $ ? Cn.active : null,
                      w ? Cn.disabled : null
                    ].filter(Boolean).join(" "),
                    onClick: () => {
                      w || h(v);
                    },
                    onMouseEnter: () => {
                      w || g(N);
                    },
                    children: [
                      v.icon ? /* @__PURE__ */ o("span", { className: Cn.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Ce, { icon: v.icon, size: "sm" }) }) : null,
                      /* @__PURE__ */ o("span", { className: Cn.text, children: v.text })
                    ]
                  },
                  `${v.text}-${N}`
                )
              );
            })
          }
        ) : null
      ] })
    }
  );
}
const yk = "_root_1o8i4_1", bk = "_bottomRight_1o8i4_11", xk = "_bottomLeft_1o8i4_16", vk = "_topRight_1o8i4_21", wk = "_topLeft_1o8i4_26", kk = "_menu_1o8i4_50", Nk = "_itemWrapper_1o8i4_93", $k = "_tooltip_1o8i4_99", Sk = "_main_1o8i4_121", Ok = "_mainIcon_1o8i4_149", Ek = "_mainOpen_1o8i4_154", Tk = "_item_1o8i4_93", Ck = "_disabled_1o8i4_186", Mk = "_itemIcon_1o8i4_193", Kt = {
  root: yk,
  bottomRight: bk,
  bottomLeft: xk,
  topRight: vk,
  topLeft: wk,
  menu: kk,
  itemWrapper: Nk,
  tooltip: $k,
  main: Sk,
  mainIcon: Ok,
  mainOpen: Ek,
  item: Tk,
  disabled: Ck,
  itemIcon: Mk
};
function bO({
  items: e,
  position: t,
  icon: n = "add",
  onClick: r,
  ariaLabel: a = "Open menu",
  className: i
}) {
  const d = t ?? "bottom-right", l = `${ft()}-menu`, c = oe(null), u = oe(null), [p, g] = V(!1), m = K(
    (_) => {
      if (_.disabled) return;
      const f = { text: _.text, value: _.value };
      r?.(f), g(!1), u.current?.focus();
    },
    [r]
  );
  ve(() => {
    if (!p) return;
    const _ = (f) => {
      c.current && !c.current.contains(f.target) && g(!1);
    };
    return document.addEventListener("mousedown", _), () => document.removeEventListener("mousedown", _);
  }, [p]), ve(() => {
    if (!p) return;
    const _ = (f) => {
      f.key === "Escape" && (g(!1), u.current?.focus());
    };
    return document.addEventListener("keydown", _), () => document.removeEventListener("keydown", _);
  }, [p]);
  const y = d === "bottom-right" ? Kt.bottomRight : d === "bottom-left" ? Kt.bottomLeft : d === "top-right" ? Kt.topRight : Kt.topLeft, h = (_) => {
    !p && (_.key === "Enter" || _.key === " " || _.key === "ArrowDown" || _.key === "ArrowUp") ? (_.preventDefault(), g(!0)) : p && _.key === "Escape" && (_.preventDefault(), g(!1));
  }, x = (_) => {
    _.key === "Escape" && (_.preventDefault(), g(!1), u.current?.focus());
  };
  return /* @__PURE__ */ z(
    "div",
    {
      ref: c,
      className: [Kt.root, y, i].filter(Boolean).join(" "),
      "data-testid": "fab-menu",
      children: [
        p ? /* @__PURE__ */ o(
          "div",
          {
            id: l,
            role: "menu",
            tabIndex: -1,
            "aria-label": a,
            className: Kt.menu,
            onKeyDown: x,
            children: e.map((_, f) => {
              const b = !!_.disabled;
              return /* @__PURE__ */ z("div", { className: Kt.itemWrapper, children: [
                /* @__PURE__ */ o("span", { className: Kt.tooltip, "aria-hidden": "true", children: _.text }),
                /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    role: "menuitem",
                    "aria-label": _.text,
                    "aria-disabled": b || void 0,
                    title: _.text,
                    disabled: b,
                    tabIndex: b ? -1 : 0,
                    className: [Kt.item, b ? Kt.disabled : null].filter(Boolean).join(" "),
                    onClick: () => m(_),
                    children: /* @__PURE__ */ o("span", { className: Kt.itemIcon, "aria-hidden": "true", children: _.icon ? /* @__PURE__ */ o(Ce, { icon: _.icon, size: 18 }) : /* @__PURE__ */ o("span", { children: "•" }) })
                  }
                )
              ] }, `${_.text}-${f}`);
            })
          }
        ) : null,
        /* @__PURE__ */ o(
          "button",
          {
            ref: u,
            type: "button",
            className: Kt.main,
            "aria-haspopup": "menu",
            "aria-expanded": p,
            "aria-controls": l,
            "aria-label": a,
            onClick: () => g((_) => !_),
            onKeyDown: h,
            children: /* @__PURE__ */ o(
              "span",
              {
                "aria-hidden": "true",
                className: [Kt.mainIcon, p ? Kt.mainOpen : null].filter(Boolean).join(" "),
                children: /* @__PURE__ */ o(Ce, { icon: n, size: 24 })
              }
            )
          }
        )
      ]
    }
  );
}
const Ak = "_root_1eyur_1", Dk = "_list_1eyur_5", Ik = "_item_1eyur_15", zk = "_link_1eyur_22", Lk = "_linkButton_1eyur_23", Pk = "_current_1eyur_24", Rk = "_disabled_1eyur_68", jk = "_icon_1eyur_74", Bk = "_text_1eyur_81", Fk = "_separator_1eyur_85", gt = {
  root: Ak,
  list: Dk,
  item: Ik,
  link: zk,
  linkButton: Lk,
  current: Pk,
  disabled: Rk,
  icon: jk,
  text: Bk,
  separator: Fk
};
function xO({
  items: e,
  onClick: t,
  ariaLabel: n = "Breadcrumb",
  className: r
}) {
  const a = t, i = (d) => {
    d.disabled || a?.({ text: d.text, path: d.path });
  };
  return /* @__PURE__ */ o(
    "nav",
    {
      "aria-label": n,
      className: [gt.root, r].filter(Boolean).join(" "),
      children: /* @__PURE__ */ o("ol", { className: gt.list, children: e.map((d, s) => {
        const l = s === e.length - 1, c = !!d.disabled;
        return /* @__PURE__ */ z("li", { className: gt.item, children: [
          l ? c ? /* @__PURE__ */ z(
            "span",
            {
              className: [gt.current, gt.disabled].filter(Boolean).join(" "),
              "aria-current": "page",
              "aria-disabled": "true",
              tabIndex: -1,
              children: [
                d.icon ? /* @__PURE__ */ o("span", { className: gt.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Ce, { icon: d.icon, size: "sm" }) }) : null,
                d.text
              ]
            }
          ) : d.path ? /* @__PURE__ */ z(
            "a",
            {
              href: d.path,
              className: gt.link,
              "aria-current": "page",
              onClick: (u) => {
                u.preventDefault(), i(d);
              },
              children: [
                d.icon ? /* @__PURE__ */ o("span", { className: gt.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Ce, { icon: d.icon, size: "sm" }) }) : null,
                /* @__PURE__ */ o("span", { className: gt.text, children: d.text })
              ]
            }
          ) : /* @__PURE__ */ z("span", { className: gt.current, "aria-current": "page", children: [
            d.icon ? /* @__PURE__ */ o("span", { className: gt.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Ce, { icon: d.icon, size: "sm" }) }) : null,
            d.text
          ] }) : c ? /* @__PURE__ */ z(
            "span",
            {
              className: [gt.link, gt.disabled].filter(Boolean).join(" "),
              "aria-disabled": "true",
              tabIndex: -1,
              children: [
                d.icon ? /* @__PURE__ */ o("span", { className: gt.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Ce, { icon: d.icon, size: "sm" }) }) : null,
                /* @__PURE__ */ o("span", { className: gt.text, children: d.text })
              ]
            }
          ) : d.path ? /* @__PURE__ */ z(
            "a",
            {
              href: d.path,
              className: gt.link,
              onClick: (u) => {
                u.preventDefault(), i(d);
              },
              children: [
                d.icon ? /* @__PURE__ */ o("span", { className: gt.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Ce, { icon: d.icon, size: "sm" }) }) : null,
                /* @__PURE__ */ o("span", { className: gt.text, children: d.text })
              ]
            }
          ) : /* @__PURE__ */ z(
            "button",
            {
              type: "button",
              className: gt.linkButton,
              tabIndex: 0,
              onClick: () => i(d),
              children: [
                d.icon ? /* @__PURE__ */ o("span", { className: gt.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Ce, { icon: d.icon, size: "sm" }) }) : null,
                /* @__PURE__ */ o("span", { className: gt.text, children: d.text })
              ]
            }
          ),
          l ? null : /* @__PURE__ */ o("span", { className: gt.separator, "aria-hidden": "true", children: "/" })
        ] }, `${d.text}-${s}`);
      }) })
    }
  );
}
const Hk = "_link_tmy3k_1", Uk = {
  link: Hk
}, vO = ct(function({ children: t, icon: n, visible: r = !0, className: a, ...i }, d) {
  if (r === !1) return null;
  const s = /* @__PURE__ */ z(tt, { children: [
    n != null && /* @__PURE__ */ o(Ce, { icon: n, "aria-hidden": "true" }),
    t
  ] }), l = [Uk.link, a].filter(Boolean).join(" ");
  if (i.href != null) {
    const { href: u, ...p } = i;
    return /* @__PURE__ */ o(
      "a",
      {
        ref: d,
        className: l,
        href: u,
        ...p,
        children: s
      }
    );
  }
  return /* @__PURE__ */ o(
    "button",
    {
      ref: d,
      type: "button",
      className: l,
      ...i,
      children: s
    }
  );
}), Wk = "_root_dnkuu_1", qk = "_list_dnkuu_5", Kk = "_item_dnkuu_15", Gk = "_connector_dnkuu_21", Vk = "_connectorCompleted_dnkuu_30", Yk = "_step_dnkuu_34", Xk = "_active_dnkuu_69", Zk = "_completed_dnkuu_75", Jk = "_circle_dnkuu_79", Qk = "_check_dnkuu_109", e2 = "_icon_dnkuu_114", t2 = "_number_dnkuu_119", n2 = "_text_dnkuu_124", Gt = {
  root: Wk,
  list: qk,
  item: Kk,
  connector: Gk,
  connectorCompleted: Vk,
  step: Yk,
  active: Xk,
  completed: Zk,
  circle: Jk,
  check: Qk,
  icon: e2,
  number: t2,
  text: n2
};
function wO({
  items: e,
  selectedIndex: t,
  SelectedIndex: n,
  defaultIndex: r = 0,
  linear: a,
  Linear: i,
  onChange: d,
  Change: s,
  onSelectedIndexChange: l,
  ariaLabel: c = "Steps",
  className: u
}) {
  const p = a ?? i ?? !1, g = t ?? n, m = g !== void 0, [y, h] = V(() => Math.min(Math.max(0, g ?? r), Math.max(0, e.length - 1))), _ = Math.min(
    Math.max(0, m ? g : y),
    Math.max(0, e.length - 1)
  ), f = oe(null), b = K(
    (N) => {
      const w = Math.min(
        Math.max(0, N),
        Math.max(0, e.length - 1)
      );
      m || h(w), (d ?? s ?? l)?.(w);
    },
    [m, d, s, l, e.length]
  ), S = K(
    (N, w) => !!(w.disabled || p && N > _ + 1),
    [p, _]
  ), v = (N) => {
    const w = Array.from(
      N.currentTarget.querySelectorAll("button[data-step]")
    ).filter((I) => I.getAttribute("aria-disabled") !== "true" && !I.disabled), $ = document.activeElement, k = $ ? w.indexOf($) : -1;
    if (N.key === "ArrowRight" || N.key === "ArrowDown") {
      if (N.preventDefault(), w.length === 0) return;
      const I = k === -1 ? 0 : (k + 1) % w.length, D = w[I];
      D && D.focus();
    } else if (N.key === "ArrowLeft" || N.key === "ArrowUp") {
      if (N.preventDefault(), w.length === 0) return;
      const I = k === -1 ? w.length - 1 : (k - 1 + w.length) % w.length, D = w[I];
      D && D.focus();
    } else N.key === "Home" ? (N.preventDefault(), w[0]?.focus()) : N.key === "End" && (N.preventDefault(), w[w.length - 1]?.focus());
  };
  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- Home/End and arrow keys are delegated to the step buttons inside this nav
    /* @__PURE__ */ o(
      "nav",
      {
        "aria-label": c,
        className: [Gt.root, u].filter(Boolean).join(" "),
        onKeyDown: v,
        children: /* @__PURE__ */ o("ol", { ref: f, className: Gt.list, children: e.map((N, w) => {
          const $ = w === _, k = w < _, I = S(w, N);
          return /* @__PURE__ */ z("li", { className: Gt.item, children: [
            w > 0 ? /* @__PURE__ */ o(
              "span",
              {
                className: [
                  Gt.connector,
                  k ? Gt.connectorCompleted : null
                ].filter(Boolean).join(" "),
                "aria-hidden": "true"
              }
            ) : null,
            /* @__PURE__ */ z(
              "button",
              {
                type: "button",
                "data-step": w,
                "aria-current": $ ? "step" : void 0,
                "aria-disabled": I ? "true" : void 0,
                disabled: I,
                tabIndex: I ? -1 : 0,
                className: [
                  Gt.step,
                  $ ? Gt.active : null,
                  k ? Gt.completed : null,
                  I ? Gt.disabled : null
                ].filter(Boolean).join(" "),
                onClick: () => {
                  I || b(w);
                },
                children: [
                  /* @__PURE__ */ o("span", { className: Gt.circle, "aria-hidden": "true", children: k ? /* @__PURE__ */ o("span", { className: Gt.check, "aria-hidden": "true", children: /* @__PURE__ */ o(Ce, { icon: "check", size: "sm" }) }) : N.icon ? /* @__PURE__ */ o("span", { className: Gt.icon, children: /* @__PURE__ */ o(Ce, { icon: N.icon, size: 14 }) }) : /* @__PURE__ */ o("span", { className: Gt.number, children: w + 1 }) }),
                  /* @__PURE__ */ o("span", { className: Gt.text, children: N.text })
                ]
              }
            )
          ] }, `${N.text}-${w}`);
        }) })
      }
    )
  );
}
const r2 = "_root_12hod_1", o2 = "_horizontal_12hod_13", s2 = "_vertical_12hod_17", a2 = "_pane_12hod_21", l2 = "_handle_12hod_31", i2 = "_handleHorizontal_12hod_51", c2 = "_handleVertical_12hod_57", d2 = "_handleGrip_12hod_63", u2 = "_handleCollapseHint_12hod_75", f2 = "_collapseBtn_12hod_79", p2 = "_collapseBtnCollapsed_12hod_109", pn = {
  root: r2,
  horizontal: o2,
  vertical: s2,
  pane: a2,
  handle: l2,
  handleHorizontal: i2,
  handleVertical: c2,
  handleGrip: d2,
  handleCollapseHint: u2,
  collapseBtn: f2,
  collapseBtnCollapsed: p2
};
function Gr(e, t) {
  if (!e) return t;
  const n = e.trim();
  if (n.endsWith("%")) {
    const a = parseFloat(n.slice(0, -1));
    return Number.isNaN(a) ? t : a;
  }
  if (n.endsWith("px")) {
    const a = parseFloat(n.slice(0, -2));
    return Number.isNaN(a) ? t : a;
  }
  const r = parseFloat(n);
  return Number.isNaN(r) ? t : r;
}
function Bn(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function kO({
  orientation: e,
  Orientation: t,
  panes: n,
  onResize: r,
  Resize: a,
  onCollapse: i,
  Collapse: d,
  ariaLabel: s = "Splitter",
  className: l
}) {
  const c = e ?? t ?? "horizontal", u = c === "horizontal", p = oe(null), g = K(() => {
    const C = n.length;
    if (C === 0) return [];
    const M = n.map((A) => A.size ? Gr(A.size, 100 / C) : 100 / C), T = M.reduce((A, R) => A + R, 0);
    return Math.abs(T - 100) > 0.01 && T > 0 ? M.map((A) => A / T * 100) : M;
  }, [n]), [m, y] = V(() => g()), [h, x] = V(
    () => n.map((C) => !!C.collapsed)
  ), _ = oe(m), [f, b] = V(n);
  n !== f && (b(n), x(n.map((C) => !!C.collapsed)));
  const S = K(
    () => n.map((C) => Gr(C.min, 0)),
    [n]
  ), v = K(
    () => n.map((C) => Gr(C.max, 100)),
    [n]
  ), N = K(
    (C, M) => {
      const T = { paneIndex: C, newSize: M, cancel: !1 };
      return (r ?? a)?.(T), !T.cancel;
    },
    [r, a]
  ), w = K(
    (C, M) => {
      const T = { paneIndex: C, collapse: M, cancel: !1 };
      return (i ?? d)?.(T), !T.cancel;
    },
    [i, d]
  ), $ = K(
    (C) => {
      const M = !h[C];
      w(C, M) && (M ? (_.current = [...m], x((T) => {
        const A = [...T];
        return A[C] !== void 0 && (A[C] = !0), A;
      }), y((T) => {
        const A = [...T], R = A[C] ?? 0, W = C < A.length - 1 ? C + 1 : C - 1;
        if (W >= 0 && W < A.length) {
          const te = A[W] ?? 0;
          A[W] = te + R, A[C] = 0;
        } else
          A[C] = 0;
        return A;
      })) : (x((T) => {
        const A = [...T];
        return A[C] !== void 0 && (A[C] = !1), A;
      }), y(() => {
        const T = [..._.current];
        return T.length !== n.length ? n.map(() => 100 / n.length) : T;
      })));
    },
    [h, m, n, w]
  ), k = oe(
    null
  ), I = K(
    (C, M, T) => {
      const A = p.current;
      if (!A) return null;
      const R = A.getBoundingClientRect();
      let W;
      if (u) {
        if (R.width === 0) return null;
        W = (M - R.left) / R.width * 100;
      } else {
        if (R.height === 0) return null;
        W = (T - R.top) / R.height * 100;
      }
      let te = 0;
      for (let F = 0; F < C; F++) {
        const U = m[F];
        U !== void 0 && (te += U);
      }
      return W - te;
    },
    [u, m]
  ), D = (C, M) => {
    M.preventDefault();
    const T = M.currentTarget;
    T.focus(), typeof T.setPointerCapture == "function" && T.setPointerCapture(M.pointerId), k.current = { handleIndex: C, pointerId: M.pointerId };
  }, P = (C) => {
    if (!k.current || k.current.pointerId !== C.pointerId)
      return;
    C.preventDefault();
    const M = k.current.handleIndex, T = I(M, C.clientX, C.clientY);
    if (T == null) return;
    const A = S(), R = v(), W = A[M] ?? 0, te = R[M] ?? 100, ne = M + 1, F = A[ne] ?? 0, U = R[ne] ?? 100, ie = m[M] ?? 0, X = m[ne] ?? 0, j = ie + X;
    if (j <= 0) return;
    let Y = Bn(T, W, te), fe = j - Y;
    if (fe < F) {
      if (fe = F, Y = j - fe, Y < W || Y > te) return;
    } else if (fe > U && (fe = U, Y = j - fe, Y < W || Y > te))
      return;
    Y = Bn(Y, W, te), fe = j - Y, N(M, Y) && y((re) => {
      const ge = [...re];
      return ge[M] = Y, ge[ne] = fe, ge;
    });
  }, L = (C) => {
    !k.current || k.current.pointerId !== C.pointerId || (k.current = null);
  }, E = (C, M) => {
    const T = S(), A = v(), R = C, W = C + 1, te = m[R] ?? 0, ne = m[W] ?? 0, F = te + ne;
    let U = 0;
    const ie = !!n[R]?.collapsible, X = !!n[W]?.collapsible;
    if (u ? M.key === "ArrowLeft" ? U = -5 : M.key === "ArrowRight" && (U = 5) : M.key === "ArrowUp" ? U = -5 : M.key === "ArrowDown" && (U = 5), M.key === "Home") {
      M.preventDefault();
      let j = T[R] ?? 0, Y = F - j;
      if (Y = Bn(
        Y,
        T[W] ?? 0,
        A[W] ?? 100
      ), j = F - Y, j = Bn(j, T[R] ?? 0, A[R] ?? 100), !N(R, j)) return;
      y((fe) => {
        const re = [...fe];
        return re[R] = j, re[W] = Y, re;
      });
      return;
    }
    if (M.key === "End") {
      M.preventDefault();
      let j = A[R] ?? 100;
      j = Math.min(j, F - (T[W] ?? 0));
      let Y = F - j;
      if (Y = Bn(
        Y,
        T[W] ?? 0,
        A[W] ?? 100
      ), j = F - Y, j = Bn(j, T[R] ?? 0, A[R] ?? 100), !N(R, j)) return;
      y((fe) => {
        const re = [...fe];
        return re[R] = j, re[W] = Y, re;
      });
      return;
    }
    if ((M.key === "Enter" || M.key === " ") && (ie || X)) {
      M.preventDefault(), $(ie ? R : W);
      return;
    }
    if (U !== 0) {
      M.preventDefault();
      let j = te + U, Y = F - j;
      const fe = T[R] ?? 0, re = A[R] ?? 100, ge = T[W] ?? 0, J = A[W] ?? 100;
      if (j = Bn(j, fe, re), Y = F - j, (Y < ge || Y > J) && (Y = Bn(Y, ge, J), j = F - Y, j = Bn(j, fe, re), Y = F - j), !N(R, j)) return;
      y((be) => {
        const ce = [...be];
        return ce[R] = j, ce[W] = Y, ce;
      });
    }
  };
  return /* @__PURE__ */ o(
    "div",
    {
      ref: p,
      className: [
        pn.root,
        u ? pn.horizontal : pn.vertical,
        l
      ].filter(Boolean).join(" "),
      "aria-label": s,
      children: n.map((C, M) => {
        const T = !!h[M], A = T ? 0 : m[M] ?? 100 / n.length, R = T ? { display: "none" } : u ? {
          flexBasis: `${A}%`,
          flexGrow: 0,
          flexShrink: 0,
          overflow: "auto"
        } : {
          flexBasis: `${A}%`,
          flexGrow: 0,
          flexShrink: 0,
          overflow: "auto"
        }, W = Gr(C.min, 0), te = Gr(C.max, 100), ne = M < n.length - 1, F = !!n[M + 1]?.collapsible;
        return /* @__PURE__ */ z("div", { style: { display: "contents" }, children: [
          /* @__PURE__ */ z(
            "div",
            {
              role: "group",
              "aria-label": C.label ?? `Pane ${M + 1}`,
              className: pn.pane,
              style: R,
              "data-collapsed": T ? "true" : void 0,
              children: [
                T ? null : C.children,
                C.collapsible && !T ? /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    className: pn.collapseBtn,
                    "aria-label": `Collapse pane ${M + 1}`,
                    "aria-expanded": !T,
                    onClick: () => $(M),
                    children: u ? "◀" : "▲"
                  }
                ) : null,
                C.collapsible && T ? /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    className: pn.collapseBtn,
                    "aria-label": `Expand pane ${M + 1}`,
                    "aria-expanded": !T,
                    onClick: () => $(M),
                    children: u ? "▶" : "▼"
                  }
                ) : null
              ]
            }
          ),
          T && C.collapsible ? (
            // when collapsed we already rendered expand button inside pane, but pane is display none, so render expand button outside?
            // Actually we hide pane with display none, need visible expand button
            // So render alternative expand button adjacent
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: pn.collapseBtnCollapsed,
                "aria-label": `Expand pane ${M + 1}`,
                "aria-expanded": "false",
                onClick: () => $(M),
                children: u ? "▶" : "▼"
              }
            )
          ) : null,
          ne ? (
            // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- focusable separator with arrow-key resize (handleSeparatorKeyDown); pointer drag is the mouse equivalent
            /* @__PURE__ */ z(
              "div",
              {
                role: "separator",
                "aria-orientation": c,
                "aria-valuemin": W,
                "aria-valuemax": te,
                "aria-valuenow": Math.round(A),
                "aria-label": `Resize handle ${M + 1}`,
                tabIndex: T || h[M + 1] ? -1 : 0,
                className: [
                  pn.handle,
                  u ? pn.handleHorizontal : pn.handleVertical
                ].filter(Boolean).join(" "),
                onPointerDown: (U) => D(M, U),
                onPointerMove: P,
                onPointerUp: L,
                onKeyDown: (U) => E(M, U),
                children: [
                  /* @__PURE__ */ o("span", { className: pn.handleGrip, "aria-hidden": "true" }),
                  (C.collapsible || F) && /* @__PURE__ */ o(
                    "span",
                    {
                      className: pn.handleCollapseHint,
                      "aria-hidden": "true"
                    }
                  )
                ]
              }
            )
          ) : null
        ] }, M);
      })
    }
  );
}
const h2 = "_root_1w3wd_1", m2 = "_list_1w3wd_5", _2 = "_vertical_1w3wd_14", g2 = "_horizontal_1w3wd_20", y2 = "_item_1w3wd_28", b2 = "_link_1w3wd_32", x2 = "_active_1w3wd_57", Nr = {
  root: h2,
  list: m2,
  vertical: _2,
  horizontal: g2,
  item: y2,
  link: b2,
  active: x2
};
function NO({
  items: e,
  selector: t,
  Selector: n,
  orientation: r,
  Orientation: a,
  onClick: i,
  Click: d,
  ariaLabel: s = "Table of contents",
  className: l
}) {
  const c = t ?? n, u = r ?? a ?? "vertical", [p, g] = V(
    () => e[0]?.selector ?? null
  ), m = oe(p);
  ve(() => {
    m.current = p;
  });
  const y = K(
    (h, x) => {
      if (g(h.selector), (i ?? d)?.({ text: h.text, selector: h.selector }), x) {
        try {
          x.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        } catch {
          x.scrollIntoView();
        }
        const f = x;
        f.getAttribute("tabindex") == null && f.tabIndex === -1 || f.tabIndex < 0 ? (f.getAttribute("tabindex"), f.setAttribute("tabindex", "-1"), f.focus({ preventScroll: !0 })) : f.focus({ preventScroll: !0 });
      }
    },
    [i, d]
  );
  return ve(() => {
    if (e.length === 0) return;
    const x = (() => {
      if (c) {
        const v = document.querySelector(c);
        if (v) return v;
      }
      return window;
    })();
    let _ = null;
    const f = /* @__PURE__ */ new Map(), b = () => {
      let v = null, N = null;
      for (const $ of e) {
        const k = document.querySelector($.selector);
        if (!k) continue;
        f.set($.selector, k);
        const I = k.getBoundingClientRect();
        let D = I.top;
        if (x !== window) {
          const P = x.getBoundingClientRect();
          D = I.top - P.top;
        }
        D <= 80 ? (!N || D > N.el.getBoundingClientRect().top - (x !== window ? x.getBoundingClientRect().top : 0)) && (N = { sel: $.selector, el: k }) : (!v || D < v.top) && (v = { sel: $.selector, top: D });
      }
      const w = N?.sel ?? v?.sel ?? e[0]?.selector ?? null;
      w && w !== m.current && g(w);
    }, S = () => {
      b();
    };
    if (typeof IntersectionObserver < "u") {
      const v = x === window ? { root: null, rootMargin: "-20% 0px -70% 0px", threshold: 0 } : {
        root: x,
        rootMargin: "-20% 0px -70% 0px",
        threshold: 0
      };
      _ = new IntersectionObserver((N) => {
        const w = N.filter(($) => $.isIntersecting).sort(($, k) => $.boundingClientRect.top - k.boundingClientRect.top);
        if (w[0]) {
          const $ = w[0].target;
          for (const k of e) {
            if (document.querySelector(k.selector) === $) {
              g(k.selector);
              break;
            }
            if (k.selector.startsWith("#") && $.id === k.selector.slice(1)) {
              g(k.selector);
              break;
            }
          }
        } else
          b();
      }, v);
      for (const N of e) {
        const w = document.querySelector(N.selector);
        w && (_.observe(w), f.set(N.selector, w));
      }
    }
    return x === window ? (window.addEventListener("scroll", S, { passive: !0 }), b(), () => {
      window.removeEventListener("scroll", S), _?.disconnect();
    }) : (x.addEventListener("scroll", S, {
      passive: !0
    }), b(), () => {
      x.removeEventListener("scroll", S), _?.disconnect();
    });
  }, [e, c]), /* @__PURE__ */ o(
    "nav",
    {
      "aria-label": s,
      className: [Nr.root, Nr[u], l].filter(Boolean).join(" "),
      children: /* @__PURE__ */ o("ol", { className: Nr.list, children: e.map((h) => {
        const x = h.selector === p;
        return /* @__PURE__ */ o("li", { className: Nr.item, children: /* @__PURE__ */ o(
          "a",
          {
            href: h.selector.startsWith("#") || h.selector.startsWith(".") ? h.selector : `#${h.selector}`,
            className: [Nr.link, x ? Nr.active : null].filter(Boolean).join(" "),
            "aria-current": x ? "location" : void 0,
            onClick: (_) => {
              _.preventDefault();
              const f = document.querySelector(h.selector);
              y(h, f);
            },
            children: h.text
          }
        ) }, `${h.text}-${h.selector}`);
      }) })
    }
  );
}
const v2 = "_root_1bfit_1", w2 = "_viewport_1bfit_17", k2 = "_slide_1bfit_24", N2 = "_active_1bfit_33", $2 = "_arrow_1bfit_37", S2 = "_prev_1bfit_71", O2 = "_next_1bfit_75", E2 = "_pauseBtn_1bfit_79", T2 = "_indicators_1bfit_110", C2 = "_indicator_1bfit_110", M2 = "_indicatorActive_1bfit_145", hn = {
  root: v2,
  viewport: w2,
  slide: k2,
  active: N2,
  arrow: $2,
  prev: S2,
  next: O2,
  pauseBtn: E2,
  indicators: T2,
  indicator: C2,
  indicatorActive: M2
};
function $O({
  items: e,
  selectedIndex: t,
  SelectedIndex: n,
  defaultIndex: r = 0,
  auto: a,
  Auto: i,
  interval: d,
  Interval: s,
  pauseOnHover: l,
  PauseOnHover: c,
  showArrows: u,
  ShowArrows: p,
  showIndicators: g,
  ShowIndicators: m,
  onChange: y,
  Change: h,
  ariaLabel: x = "Carousel",
  className: _
}) {
  const f = t ?? n, b = f !== void 0, [S, v] = V(() => Math.min(Math.max(0, f ?? r), Math.max(0, e.length - 1))), N = b ? f : S, w = e.length === 0 ? 0 : Math.min(Math.max(0, N), e.length - 1), $ = a ?? i ?? !1, k = d ?? s ?? 3e3, I = l ?? c ?? !0, D = u ?? p ?? !0, P = g ?? m ?? !0, [L, E] = V(!1), [C, M] = V(!1), T = L || C, A = oe(null), R = ft(), W = K(
    (re) => {
      const ge = e.length === 0 ? 0 : (re % e.length + e.length) % e.length;
      b || v(ge), (y ?? h)?.(ge);
    },
    [b, y, h, e.length]
  ), te = K(() => {
    W(w - 1);
  }, [W, w]), ne = K(() => {
    W(w + 1);
  }, [W, w]), F = K(
    (re) => {
      W(re);
    },
    [W]
  ), U = Lo("(prefers-reduced-motion: reduce)");
  ve(() => {
    if (!$ || T || U || e.length <= 1) return;
    const re = setInterval(() => {
      W(w + 1);
    }, k);
    return () => clearInterval(re);
  }, [
    $,
    T,
    U,
    k,
    w,
    W,
    e.length
  ]);
  const ie = (re) => {
    e.length !== 0 && (re.key === "ArrowLeft" ? (re.preventDefault(), te()) : re.key === "ArrowRight" ? (re.preventDefault(), ne()) : re.key === "Home" ? (re.preventDefault(), F(0)) : re.key === "End" && (re.preventDefault(), F(e.length - 1)));
  }, X = () => {
    I && $ && M(!0);
  }, j = () => {
    I && $ && M(!1);
  }, Y = () => {
    I && $ && M(!0);
  }, fe = () => {
    I && $ && M(!1);
  };
  return e.length === 0 ? null : (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- hover pause/play plus arrow-key handlers; this region is the carousel's keyboard control surface
    /* @__PURE__ */ z(
      "div",
      {
        ref: A,
        role: "region",
        "aria-roledescription": "carousel",
        "aria-label": x,
        tabIndex: 0,
        className: [hn.root, _].filter(Boolean).join(" "),
        onKeyDown: ie,
        onMouseEnter: X,
        onMouseLeave: j,
        onFocusCapture: Y,
        onBlurCapture: fe,
        children: [
          /* @__PURE__ */ o("div", { id: R, className: hn.viewport, children: e.map((re, ge) => {
            const J = ge === w;
            return /* @__PURE__ */ o(
              "div",
              {
                role: "group",
                "aria-roledescription": "slide",
                "aria-label": `Slide ${ge + 1} of ${e.length}`,
                "aria-hidden": J ? void 0 : !0,
                hidden: !J,
                className: [hn.slide, J ? hn.active : null].filter(Boolean).join(" "),
                children: re
              },
              ge
            );
          }) }),
          D && e.length > 1 ? /* @__PURE__ */ z(tt, { children: [
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: [hn.arrow, hn.prev].filter(Boolean).join(" "),
                "aria-label": "Previous slide",
                "aria-controls": R,
                onClick: te,
                children: "‹"
              }
            ),
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: [hn.arrow, hn.next].filter(Boolean).join(" "),
                "aria-label": "Next slide",
                "aria-controls": R,
                onClick: ne,
                children: "›"
              }
            )
          ] }) : null,
          $ ? /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: hn.pauseBtn,
              "aria-label": L ? "Resume" : "Pause",
              "aria-pressed": L,
              onClick: () => E((re) => !re),
              children: L ? "▶" : "⏸"
            }
          ) : null,
          P && e.length > 1 ? /* @__PURE__ */ o(
            "div",
            {
              className: hn.indicators,
              role: "group",
              "aria-label": "Slide indicators",
              children: e.map((re, ge) => {
                const J = ge === w;
                return /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    className: [
                      hn.indicator,
                      J ? hn.indicatorActive : null
                    ].filter(Boolean).join(" "),
                    "aria-label": `Go to slide ${ge + 1}`,
                    "aria-current": J ? "true" : void 0,
                    "aria-controls": R,
                    onClick: () => F(ge)
                  },
                  ge
                );
              })
            }
          ) : null
        ]
      }
    )
  );
}
const A2 = "_root_1aa5u_1", D2 = "_group_1aa5u_20", I2 = "_itemWrapper_1aa5u_30", z2 = "_treeitem_1aa5u_34", L2 = "_disabled_1aa5u_50", P2 = "_selected_1aa5u_60", R2 = "_caret_1aa5u_66", j2 = "_caretIcon_1aa5u_113", B2 = "_caretOpen_1aa5u_120", F2 = "_caretPlaceholder_1aa5u_124", H2 = "_label_1aa5u_130", U2 = "_loading_1aa5u_137", W2 = "_loadingRow_1aa5u_143", q2 = "_empty_1aa5u_149", K2 = "_checkbox_1aa5u_155", zt = {
  root: A2,
  group: D2,
  itemWrapper: I2,
  treeitem: z2,
  disabled: L2,
  selected: P2,
  caret: R2,
  caretIcon: j2,
  caretOpen: B2,
  caretPlaceholder: F2,
  label: H2,
  loading: U2,
  loadingRow: W2,
  empty: q2,
  checkbox: K2
};
function G2({
  indeterminate: e,
  ...t
}) {
  const n = oe(null);
  return ve(() => {
    n.current && (n.current.indeterminate = e ?? !1);
  }, [e]), /* @__PURE__ */ o("input", { ref: n, type: "checkbox", ...t });
}
function SO({
  data: e,
  Data: t,
  children: n,
  Children: r,
  textProperty: a,
  TextProperty: i,
  keyProperty: d,
  KeyProperty: s,
  selectionMode: l,
  SelectionMode: c,
  selectedItem: u,
  SelectedItem: p,
  selectedItems: g,
  SelectedItems: m,
  defaultSelectedItem: y,
  defaultSelectedItems: h,
  onChange: x,
  Change: _,
  onExpand: f,
  Expand: b,
  onCollapse: S,
  Collapse: v,
  loadChildData: N,
  LoadChildData: w,
  template: $,
  Template: k,
  itemTemplate: I,
  ItemTemplate: D,
  ariaLabel: P,
  AriaLabel: L,
  allowCheckBoxes: E = !1,
  checkedKeys: C,
  defaultCheckedKeys: M,
  onCheckedChange: T,
  allowCheckChildren: A = !0,
  className: R
}) {
  const W = Ee(() => e ?? t ?? [], [e, t]), te = n ?? r, ne = a ?? i ?? "text", F = d ?? s ?? "id", U = l ?? c ?? "single", ie = P ?? L ?? "Tree", X = N ?? w, j = $ ?? k ?? I ?? D, Y = K(
    (ee) => {
      const de = ee[F];
      return de != null ? String(de) : String(ee.id ?? "");
    },
    [F]
  ), fe = K(
    (ee) => {
      const de = ee[ne];
      if (de != null) return String(de);
      const _e = ee.text;
      return _e != null ? String(_e) : "";
    },
    [ne]
  ), re = K(
    (ee) => {
      if (te) {
        const _e = te(ee);
        if (_e !== void 0) return _e;
      }
      const de = ee.children;
      if (Array.isArray(de)) return de;
    },
    [te]
  ), ge = K(
    (ee) => {
      const de = /* @__PURE__ */ new Set(), _e = (we) => {
        for (const $e of we) {
          const Te = Y($e);
          $e.expanded && de.add(Te);
          const Ye = re($e);
          Ye && Ye.length > 0 && _e(Ye);
        }
      };
      return _e(ee), de;
    },
    [Y, re]
  ), [J, be] = V(
    () => ge(W)
  ), [ce, Ie] = V(
    () => /* @__PURE__ */ new Map()
  ), [Se, Pe] = V(() => /* @__PURE__ */ new Set()), Ve = u ?? p, Re = g ?? m, $t = U === "multiple" ? Re !== void 0 : Ve !== void 0, se = K(() => {
    if (U === "multiple") {
      if (h && h.length > 0)
        return new Set(h.map((_e) => Y(_e)));
      const ee = /* @__PURE__ */ new Set(), de = (_e) => {
        for (const we of _e) {
          we.selected && ee.add(Y(we));
          const $e = re(we);
          $e && de($e);
        }
      };
      return de(W), ee;
    } else {
      if (y) return /* @__PURE__ */ new Set([Y(y)]);
      let ee = null;
      const de = (_e) => {
        for (const we of _e) {
          if (we.selected)
            return ee = Y(we), !0;
          const $e = re(we);
          if ($e && de($e)) return !0;
        }
        return !1;
      };
      return de(W), ee ? /* @__PURE__ */ new Set([ee]) : /* @__PURE__ */ new Set();
    }
  }, [
    U,
    y,
    h,
    Y,
    re,
    W
  ]), [Me, Qe] = V(
    () => se()
  ), We = Ee(() => {
    if (U === "multiple") {
      if (Re !== void 0) {
        const ee = Re;
        return ee ? new Set(ee.map((de) => Y(de))) : /* @__PURE__ */ new Set();
      }
      return Me;
    } else {
      if (Ve !== void 0) {
        const ee = Ve;
        return ee ? /* @__PURE__ */ new Set([Y(ee)]) : /* @__PURE__ */ new Set();
      }
      return Me;
    }
  }, [
    U,
    Re,
    Ve,
    Me,
    Y
  ]), lt = K(
    (ee) => {
      let de;
      const _e = (we) => {
        for (const $e of we) {
          if (Y($e) === ee)
            return de = $e, !0;
          const Ye = ce.get(Y($e)) ?? re($e);
          if (Ye && _e(Ye)) return !0;
        }
        return !1;
      };
      if (_e(W), !de) {
        for (const we of ce.values())
          if (_e(we)) break;
      }
      return de;
    },
    [W, ce, Y, re]
  ), nt = K(() => {
    const ee = /* @__PURE__ */ new Map(), de = (_e) => {
      for (const we of _e) {
        const $e = Y(we);
        ee.set($e, we);
        const Ye = ce.get($e) ?? re(we);
        Ye && de(Ye);
      }
    };
    return de(W), ee;
  }, [W, ce, Y, re]), rt = K(
    (ee) => {
      const de = Y(ee);
      if (!ee.disabled)
        if (U === "multiple") {
          const we = new Set(We);
          we.has(de) ? we.delete(de) : we.add(de), $t || Qe(we);
          const $e = x ?? _;
          if ($e) {
            const Te = nt(), Ye = [];
            for (const Be of we) {
              const ut = Te.get(Be) ?? lt(Be);
              ut && Ye.push(ut);
            }
            $e({ item: ee, selectedItems: Ye });
          }
        } else if (!We.has(de) || We.size !== 1 || !We.has(de)) {
          $t || Qe(/* @__PURE__ */ new Set([de]));
          const $e = x ?? _;
          $e && $e({ item: ee, selectedItem: ee });
        } else {
          const $e = x ?? _;
          $e && $e({ item: ee, selectedItem: ee });
        }
    },
    [
      Y,
      U,
      We,
      $t,
      x,
      _,
      nt,
      lt
    ]
  ), wt = K(
    async (ee) => {
      const de = Y(ee);
      if (!!ee.disabled) return;
      const we = J.has(de), $e = f ?? b, Te = S ?? v, Ye = re(ee), ut = ce.get(de) ?? Ye, Fe = !(ut !== void 0 && ut.length > 0) && X != null;
      if (we) {
        be((ot) => {
          const pt = new Set(ot);
          return pt.delete(de), pt;
        }), Te?.({ item: ee });
        return;
      }
      if (Fe) {
        if (Se.has(de)) return;
        Pe((ot) => {
          const pt = new Set(ot);
          return pt.add(de), pt;
        });
        try {
          const pt = await X(ee);
          Ie((qt) => {
            const Bt = new Map(qt);
            return Bt.set(de, pt), Bt;
          }), be((qt) => {
            const Bt = new Set(qt);
            return Bt.add(de), Bt;
          }), $e?.({ item: ee });
        } catch {
        } finally {
          Pe((ot) => {
            const pt = new Set(ot);
            return pt.delete(de), pt;
          });
        }
        return;
      }
      be((ot) => {
        const pt = new Set(ot);
        return pt.add(de), pt;
      }), $e?.({ item: ee });
    },
    [
      Y,
      J,
      re,
      ce,
      X,
      Se,
      f,
      b,
      S,
      v
    ]
  ), dt = Ee(() => {
    const ee = /* @__PURE__ */ new Map(), de = /* @__PURE__ */ new Map(), _e = /* @__PURE__ */ new Set(), we = ($e, Te) => {
      for (const Ye of $e) {
        const Be = Y(Ye);
        ee.has(Be) || ee.set(Be, []), de.set(Be, Te), Ye.disabled && _e.add(Be);
        const bt = ce.get(Be) ?? re(Ye);
        bt && bt.length > 0 && (ee.set(
          Be,
          bt.map((Fe) => Y(Fe))
        ), we(bt, Be));
      }
    };
    return we(W, null), { childrenOf: ee, parentOf: de, disabledKeys: _e };
  }, [W, ce, Y, re]), kt = K(
    (ee) => {
      const de = [], _e = [...dt.childrenOf.get(ee) ?? []];
      for (; _e.length > 0; ) {
        const we = _e.pop();
        de.push(we), _e.push(...dt.childrenOf.get(we) ?? []);
      }
      return de;
    },
    [dt]
  ), [et, Dt] = V(
    () => new Set(M ?? [])
  ), le = Ee(
    () => C !== void 0 ? new Set(C) : et,
    [C, et]
  ), ze = K(
    (ee) => {
      const de = dt.disabledKeys;
      return kt(ee).filter((_e) => !de.has(_e));
    },
    [kt, dt]
  ), it = K(
    (ee) => {
      if (le.has(ee)) return !0;
      if (!E || !A) return !1;
      const de = ze(ee);
      return de.length > 0 && de.every((_e) => le.has(_e));
    },
    [le, E, A, ze]
  ), Mt = K(
    (ee) => {
      if (!E || !A || le.has(ee))
        return !1;
      const de = ze(ee);
      if (de.length === 0) return !1;
      const _e = de.filter((we) => le.has(we)).length;
      return _e > 0 && _e < de.length;
    },
    [le, E, A, ze]
  ), St = K(
    (ee) => {
      if (!E || ee.disabled) return;
      const de = Y(ee), _e = new Set(le);
      if (_e.has(de) || it(de)) {
        if (_e.delete(de), A)
          for (const we of ze(de)) _e.delete(we);
      } else if (_e.add(de), A)
        for (const we of ze(de)) _e.add(we);
      C === void 0 && Dt(_e), T?.([..._e]);
    },
    [
      E,
      A,
      C,
      le,
      ze,
      Y,
      it,
      T
    ]
  ), B = Ee(() => {
    const ee = [], de = (_e, we, $e) => {
      _e.forEach((Te, Ye) => {
        const Be = Y(Te), ut = fe(Te), bt = ce.get(Be) ?? re(Te);
        let Fe;
        ce.has(Be) ? Fe = ce.get(Be).length > 0 : bt !== void 0 ? Fe = bt.length > 0 : X ? Fe = !0 : Fe = !1;
        const ot = J.has(Be), pt = !!Te.disabled, qt = _e.length, Bt = Ye + 1;
        if (ee.push({
          item: Te,
          key: Be,
          text: ut,
          level: we,
          posInSet: Bt,
          setSize: qt,
          hasChildren: Fe,
          expanded: ot,
          parentKey: $e,
          disabled: pt
        }), Fe && ot) {
          const _n = ce.get(Be) ?? bt;
          _n && _n.length > 0 && de(_n, we + 1, Be);
        }
      });
    };
    return de(W, 1, null), ee;
  }, [
    W,
    Y,
    fe,
    re,
    ce,
    J,
    X
  ]), [Q, xe] = V(
    () => B[0]?.key ?? null
  ), Oe = oe(""), ye = oe(null), q = oe(null), [pe, je] = V({
    key: Q,
    nodes: B
  });
  if (pe.key !== Q || pe.nodes !== B) {
    if (je({ key: Q, nodes: B }), !Q && B.length > 0) {
      const ee = B[0];
      ee && xe(ee.key);
    } else if (Q && !B.some((ee) => ee.key === Q)) {
      const ee = B[0];
      xe(ee ? ee.key : null);
    }
  }
  ve(() => {
    if (Q) {
      const ee = q.current?.querySelector(
        `[data-key="${CSS.escape(Q)}"]`
      );
      let de = null;
      ee || (de = q.current?.querySelector(
        `[data-key="${Q}"]`
      ) ?? null);
      const _e = ee ?? de;
      _e && document.activeElement !== _e && q.current?.contains(document.activeElement) && _e.focus();
    }
  }, [Q]);
  const De = K((ee) => {
    xe(ee), requestAnimationFrame(() => {
      const de = typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(ee) : ee;
      let _e = q.current?.querySelector(
        `[data-key="${de}"]`
      );
      _e || (_e = q.current?.querySelector(`[data-key="${ee}"]`) ?? null), _e?.focus();
    });
  }, []), Ze = K(
    (ee) => B.find((_e) => _e.key === ee)?.parentKey ?? null,
    [B]
  ), ht = K(
    (ee) => {
      if (B.length === 0) return;
      const de = Q ? B.findIndex(($e) => $e.key === Q) : -1, _e = de >= 0 ? B[de] : void 0;
      let we = null;
      if (ee.key === "ArrowDown") {
        if (ee.preventDefault(), de === -1)
          we = B[0]?.key ?? null;
        else {
          const $e = (de + 1) % B.length, Te = B[$e];
          Te && (we = Te.key);
        }
        we && De(we);
        return;
      }
      if (ee.key === "ArrowUp") {
        if (ee.preventDefault(), de === -1) {
          const $e = B[B.length - 1];
          $e && (we = $e.key);
        } else {
          const $e = (de - 1 + B.length) % B.length, Te = B[$e];
          Te && (we = Te.key);
        }
        we && De(we);
        return;
      }
      if (ee.key === "ArrowRight") {
        if (ee.preventDefault(), !_e) return;
        if (_e.hasChildren && !_e.expanded)
          wt(_e.item);
        else if (_e.hasChildren && _e.expanded) {
          const $e = de + 1, Te = B[$e];
          Te && Te.parentKey === _e.key && De(Te.key);
        }
        return;
      }
      if (ee.key === "ArrowLeft") {
        if (ee.preventDefault(), !_e) return;
        if (_e.hasChildren && _e.expanded)
          wt(_e.item);
        else {
          const $e = Ze(_e.key);
          $e && De($e);
        }
        return;
      }
      if (ee.key === "Home") {
        ee.preventDefault();
        const $e = B[0];
        $e && De($e.key);
        return;
      }
      if (ee.key === "End") {
        ee.preventDefault();
        const $e = B[B.length - 1];
        $e && De($e.key);
        return;
      }
      if (ee.key === "Enter" || ee.key === " ") {
        if (ee.key === " " && ee.target?.tagName === "INPUT" || (ee.preventDefault(), !_e)) return;
        if (ee.key === " " && E) {
          const $e = lt(_e.key);
          $e && St($e);
          return;
        }
        rt(_e.item);
        return;
      }
      if (ee.key.length === 1 && /^[a-zA-Z0-9]$/.test(ee.key)) {
        ee.preventDefault();
        const $e = (Oe.current + ee.key).toLowerCase();
        Oe.current = $e, ye.current && clearTimeout(ye.current), ye.current = setTimeout(() => {
          Oe.current = "";
        }, 500);
        const Te = de >= 0 ? de + 1 : 0, ut = [...B, ...B].slice(Te, Te + B.length).find((bt) => bt.text.toLowerCase().startsWith($e));
        ut && De(ut.key);
        return;
      }
    },
    [
      B,
      Q,
      De,
      wt,
      rt,
      Ze,
      E,
      St,
      lt
    ]
  ), dn = K(() => {
    if (!Q && B.length > 0) {
      const ee = B[0];
      ee && xe(ee.key);
    }
  }, [Q, B]), kn = (ee, de, _e) => /* @__PURE__ */ o("ul", { role: "group", className: zt.group, children: ee.map((we, $e) => {
    const Te = Y(we), Ye = fe(we), Be = ce.get(Te) ?? re(we);
    let ut;
    ce.has(Te) ? ut = ce.get(Te).length > 0 : Be !== void 0 ? ut = Be.length > 0 : X ? ut = !0 : ut = !1;
    const bt = J.has(Te), Fe = We.has(Te), ot = !!we.disabled, pt = Se.has(Te), qt = Q === Te, Bt = ee.length, _n = $e + 1, pr = j ? j(we) : Ye, hr = E ? {
      checked: it(Te),
      indeterminate: Mt(Te)
    } : null;
    return /* @__PURE__ */ z("li", { role: "none", className: zt.itemWrapper, children: [
      /* @__PURE__ */ z(
        "div",
        {
          role: "treeitem",
          "data-key": Te,
          tabIndex: qt ? 0 : -1,
          "aria-expanded": ut ? bt : void 0,
          "aria-selected": Fe,
          "aria-level": de,
          "aria-setsize": Bt,
          "aria-posinset": _n,
          "aria-disabled": ot || void 0,
          "aria-busy": pt || void 0,
          className: [
            zt.treeitem,
            Fe ? zt.selected : null,
            ot ? zt.disabled : null,
            qt ? zt.focused : null
          ].filter(Boolean).join(" "),
          onClick: () => {
            De(Te), ot || rt(we);
          },
          onFocus: () => xe(Te),
          children: [
            E ? /* @__PURE__ */ o(
              G2,
              {
                className: zt.checkbox,
                checked: hr?.checked ?? !1,
                indeterminate: hr?.indeterminate ?? !1,
                disabled: ot,
                "aria-label": `Select ${Ye}`,
                onClick: (Wn) => Wn.stopPropagation(),
                onChange: () => St(we)
              }
            ) : null,
            ut ? /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: zt.caret,
                "aria-label": `${bt ? "Collapse" : "Expand"} ${Ye}`,
                "aria-expanded": bt,
                tabIndex: -1,
                disabled: ot,
                onClick: (Wn) => {
                  Wn.stopPropagation(), De(Te), wt(we);
                },
                children: /* @__PURE__ */ o(
                  "span",
                  {
                    "aria-hidden": "true",
                    className: [
                      zt.caretIcon,
                      bt ? zt.caretOpen : null
                    ].filter(Boolean).join(" "),
                    children: /* @__PURE__ */ o(Ce, { icon: "chevron_right", size: 10 })
                  }
                )
              }
            ) : /* @__PURE__ */ o(
              "span",
              {
                className: zt.caretPlaceholder,
                "aria-hidden": "true"
              }
            ),
            /* @__PURE__ */ o("span", { className: zt.label, children: pr }),
            pt ? /* @__PURE__ */ o("span", { className: zt.loading, "aria-hidden": "true", children: "…" }) : null
          ]
        }
      ),
      ut && bt ? pt ? /* @__PURE__ */ o("div", { className: zt.loadingRow, "aria-busy": "true", children: "Loading…" }) : Be && Be.length > 0 ? kn(Be, de + 1) : ce.has(Te) && ce.get(Te).length > 0 ? kn(
        ce.get(Te),
        de + 1
      ) : (Be && Be.length === 0, null) : null
    ] }, Te);
  }) });
  return /* @__PURE__ */ o(
    "div",
    {
      ref: q,
      role: "tree",
      "aria-label": ie,
      "aria-multiselectable": U === "multiple" || void 0,
      tabIndex: 0,
      className: [zt.root, R].filter(Boolean).join(" "),
      onKeyDown: ht,
      onFocus: dn,
      children: W.length === 0 ? /* @__PURE__ */ o("div", { className: zt.empty, children: "No items" }) : kn(W, 1)
    }
  );
}
const V2 = "_root_10fdq_1", Y2 = "_panel_10fdq_8", X2 = "_header_10fdq_19", Z2 = "_listbox_10fdq_28", J2 = "_option_10fdq_42", Q2 = "_disabled_10fdq_57", eN = "_active_10fdq_66", tN = "_selected_10fdq_70", nN = "_empty_10fdq_86", rN = "_controls_10fdq_93", oN = "_reorder_10fdq_102", sN = "_btn_10fdq_110", st = {
  root: V2,
  panel: Y2,
  header: X2,
  listbox: Z2,
  option: J2,
  disabled: Q2,
  active: eN,
  selected: tN,
  empty: nN,
  controls: rN,
  reorder: oN,
  btn: sN
};
function Lt(e, t) {
  const n = e[t];
  return n != null ? String(n) : String(e.id ?? "");
}
function ko(e) {
  const t = e.text;
  return t != null ? String(t) : String(e.id ?? "");
}
function OO({
  source: e,
  Source: t,
  target: n,
  Target: r,
  value: a,
  Value: i,
  targetValue: d,
  TargetValue: s,
  data: l,
  Data: c,
  onSourceChange: u,
  SourceChange: p,
  onTargetChange: g,
  TargetChange: m,
  keyProperty: y,
  KeyProperty: h,
  onMove: x,
  Move: _,
  ariaLabel: f,
  AriaLabel: b,
  className: S
}) {
  const v = y ?? h ?? "id", N = f ?? b ?? "PickList", w = e ?? t ?? a ?? i ?? l ?? c ?? [], $ = n ?? r ?? d ?? s ?? [], [k, I] = V(() => [
    ...w
  ]), [D, P] = V(() => [
    ...$
  ]), L = e ?? t ?? a ?? i ?? l ?? c, [E, C] = V(L);
  L !== E && (C(L), L !== void 0 && I([...L]));
  const M = n ?? r ?? d ?? s, [T, A] = V(M);
  M !== T && (A(M), M !== void 0 && P([...M]));
  const [R, W] = V(
    () => /* @__PURE__ */ new Set()
  ), [te, ne] = V(
    () => /* @__PURE__ */ new Set()
  ), [F, U] = V(() => {
    const B = w.findIndex((Q) => !Q.disabled);
    return B >= 0 ? B : 0;
  }), [ie, X] = V(() => {
    const B = $.findIndex((Q) => !Q.disabled);
    return B >= 0 ? B : 0;
  }), j = Ee(
    () => k.map((B, Q) => B.disabled ? -1 : Q).filter((B) => B >= 0),
    [k]
  ), Y = Ee(
    () => D.map((B, Q) => B.disabled ? -1 : Q).filter((B) => B >= 0),
    [D]
  ), fe = {
    active: F,
    len: k.length,
    idxs: j
  }, [re, ge] = V(fe);
  if (re.active !== fe.active || re.len !== fe.len || re.idxs !== fe.idxs) {
    if (ge(fe), F >= k.length) {
      const B = j[j.length - 1];
      U(B ?? 0);
    } else if (k.length > 0 && j.length > 0 && !j.includes(F)) {
      const B = j[0];
      B !== void 0 && U(B);
    }
  }
  const J = {
    active: ie,
    len: D.length,
    idxs: Y
  }, [be, ce] = V(J);
  if (be.active !== J.active || be.len !== J.len || be.idxs !== J.idxs) {
    if (ce(J), ie >= D.length) {
      const B = Y[Y.length - 1];
      X(B ?? 0);
    } else if (D.length > 0 && Y.length > 0 && !Y.includes(ie)) {
      const B = Y[0];
      B !== void 0 && X(B);
    }
  }
  const [Ie, Se] = V({
    items: k,
    key: v
  });
  (Ie.items !== k || Ie.key !== v) && (Se({ items: k, key: v }), W((B) => {
    const Q = /* @__PURE__ */ new Set();
    for (const xe of B)
      k.some(
        (ye) => Lt(ye, v) === xe && !ye.disabled
      ) && Q.add(xe);
    return Q.size === B.size ? B : Q;
  }));
  const [Pe, Ve] = V({
    items: D,
    key: v
  });
  (Pe.items !== D || Pe.key !== v) && (Ve({ items: D, key: v }), ne((B) => {
    const Q = /* @__PURE__ */ new Set();
    for (const xe of B)
      D.some(
        (ye) => Lt(ye, v) === xe && !ye.disabled
      ) && Q.add(xe);
    return Q.size === B.size ? B : Q;
  }));
  const Re = K(
    (B) => {
      (u ?? p)?.(B);
    },
    [u, p]
  ), at = K(
    (B) => {
      (g ?? m)?.(B);
    },
    [g, m]
  ), Ue = K(
    (B) => {
      (x ?? _)?.(B);
    },
    [x, _]
  ), $t = K(
    (B) => {
      const Q = k[B];
      if (!Q || Q.disabled) return;
      const xe = Lt(Q, v);
      W((Oe) => {
        const ye = new Set(Oe);
        return ye.has(xe) ? ye.delete(xe) : ye.add(xe), ye;
      }), U(B);
    },
    [k, v]
  ), se = K(
    (B) => {
      const Q = D[B];
      if (!Q || Q.disabled) return;
      const xe = Lt(Q, v);
      ne((Oe) => {
        const ye = new Set(Oe);
        return ye.has(xe) ? ye.delete(xe) : ye.add(xe), ye;
      }), X(B);
    },
    [D, v]
  ), Me = K(() => {
    const B = [], Q = [];
    for (const q of k) {
      const pe = Lt(q, v);
      R.has(pe) && !q.disabled ? B.push(q) : Q.push(q);
    }
    if (B.length === 0) return;
    const xe = Q, Oe = [...D, ...B];
    I(xe), P(Oe), W(/* @__PURE__ */ new Set());
    const ye = new Set(B.map((q) => Lt(q, v)));
    ne(ye), Re(xe), at(Oe), Ue({
      source: xe,
      target: Oe,
      moved: B,
      direction: "toTarget"
    });
  }, [
    k,
    D,
    R,
    v,
    Re,
    at,
    Ue
  ]), Qe = K(() => {
    const B = [], Q = [];
    for (const q of D) {
      const pe = Lt(q, v);
      te.has(pe) && !q.disabled ? B.push(q) : Q.push(q);
    }
    if (B.length === 0) return;
    const xe = Q, Oe = [...k, ...B];
    P(xe), I(Oe), ne(/* @__PURE__ */ new Set());
    const ye = new Set(B.map((q) => Lt(q, v)));
    W(ye), Re(Oe), at(xe), Ue({
      source: Oe,
      target: xe,
      moved: B,
      direction: "toSource"
    });
  }, [
    k,
    D,
    te,
    v,
    Re,
    at,
    Ue
  ]), We = K(() => {
    const B = k.filter((Oe) => !Oe.disabled);
    if (B.length === 0) return;
    const Q = k.filter((Oe) => !!Oe.disabled), xe = [...D, ...B];
    I(Q), P(xe), W(/* @__PURE__ */ new Set()), Re(Q), at(xe), Ue({
      source: Q,
      target: xe,
      moved: B,
      direction: "allToTarget"
    });
  }, [k, D, Re, at, Ue]), lt = K(() => {
    const B = D.filter((Oe) => !Oe.disabled);
    if (B.length === 0) return;
    const Q = D.filter((Oe) => !!Oe.disabled), xe = [...k, ...B];
    P(Q), I(xe), ne(/* @__PURE__ */ new Set()), Re(xe), at(Q), Ue({
      source: xe,
      target: Q,
      moved: B,
      direction: "allToSource"
    });
  }, [k, D, Re, at, Ue]), nt = K(() => {
    if (te.size === 0) return;
    const B = [...D], Q = te, xe = [];
    for (let ye = 1; ye < B.length; ye++) {
      const q = B[ye], pe = B[ye - 1];
      if (!q || !pe) continue;
      const je = Lt(q, v), De = Lt(pe, v);
      Q.has(je) && !Q.has(De) && !q.disabled && !pe.disabled && (B[ye - 1] = q, B[ye] = pe, xe.push(q));
    }
    if (xe.length === 0) return;
    P(B), at(B), Ue({ source: k, target: B, moved: xe, direction: "up" });
    const Oe = Array.from(Q)[0];
    if (Oe) {
      const ye = B.findIndex(
        (q) => Lt(q, v) === Oe
      );
      ye >= 0 && X(ye);
    }
  }, [
    D,
    te,
    v,
    k,
    at,
    Ue
  ]), rt = K(() => {
    if (te.size === 0) return;
    const B = [...D], Q = te, xe = [];
    for (let ye = B.length - 2; ye >= 0; ye--) {
      const q = B[ye], pe = B[ye + 1];
      if (!q || !pe) continue;
      const je = Lt(q, v), De = Lt(pe, v);
      Q.has(je) && !Q.has(De) && !q.disabled && !pe.disabled && (B[ye] = pe, B[ye + 1] = q, xe.push(q));
    }
    if (xe.length === 0) return;
    P(B), at(B), Ue({ source: k, target: B, moved: xe, direction: "down" });
    const Oe = Array.from(Q)[0];
    if (Oe) {
      const ye = B.findIndex(
        (q) => Lt(q, v) === Oe
      );
      ye >= 0 && X(ye);
    }
  }, [
    D,
    te,
    v,
    k,
    at,
    Ue
  ]), wt = R.size > 0, dt = te.size > 0, kt = oe(""), et = oe(
    null
  ), Dt = oe(""), le = oe(
    null
  ), ze = K(
    (B) => {
      if (k.length === 0) return;
      const Q = j;
      if (Q.length === 0) return;
      const xe = Q.includes(F) ? F : Q[0] ?? 0;
      let Oe = -1;
      if (B.key === "ArrowDown") {
        B.preventDefault();
        const ye = Q.indexOf(xe);
        Oe = Q[(ye + 1) % Q.length] ?? Q[0] ?? 0;
      } else if (B.key === "ArrowUp") {
        B.preventDefault();
        const ye = Q.indexOf(xe);
        Oe = Q[(ye - 1 + Q.length) % Q.length] ?? Q[0] ?? 0;
      } else if (B.key === "Home")
        B.preventDefault(), Oe = Q[0] ?? 0;
      else if (B.key === "End")
        B.preventDefault(), Oe = Q[Q.length - 1] ?? 0;
      else if (B.key === "Enter" || B.key === " ") {
        B.preventDefault(), $t(xe);
        return;
      } else if (/^[a-zA-Z0-9]$/.test(B.key)) {
        B.preventDefault();
        const ye = (kt.current + B.key).toLowerCase();
        kt.current = ye, et.current && clearTimeout(et.current), et.current = setTimeout(() => {
          kt.current = "";
        }, 500);
        const q = [...Q, ...Q], pe = Q.indexOf(xe) + 1, je = q.slice(pe).find(
          (De) => ko(k[De]).toLowerCase().startsWith(ye)
        );
        je != null && U(je);
        return;
      }
      Oe >= 0 && U(Oe);
    },
    [k, j, F, $t]
  ), it = K(
    (B) => {
      if (D.length === 0) return;
      const Q = Y;
      if (Q.length === 0) return;
      const xe = Q.includes(ie) ? ie : Q[0] ?? 0;
      let Oe = -1;
      if (B.key === "ArrowDown") {
        B.preventDefault();
        const ye = Q.indexOf(xe);
        Oe = Q[(ye + 1) % Q.length] ?? Q[0] ?? 0;
      } else if (B.key === "ArrowUp") {
        B.preventDefault();
        const ye = Q.indexOf(xe);
        Oe = Q[(ye - 1 + Q.length) % Q.length] ?? Q[0] ?? 0;
      } else if (B.key === "Home")
        B.preventDefault(), Oe = Q[0] ?? 0;
      else if (B.key === "End")
        B.preventDefault(), Oe = Q[Q.length - 1] ?? 0;
      else if (B.key === "Enter" || B.key === " ") {
        B.preventDefault(), se(xe);
        return;
      } else if (/^[a-zA-Z0-9]$/.test(B.key)) {
        B.preventDefault();
        const ye = (Dt.current + B.key).toLowerCase();
        Dt.current = ye, le.current && clearTimeout(le.current), le.current = setTimeout(() => {
          Dt.current = "";
        }, 500);
        const q = [...Q, ...Q], pe = Q.indexOf(xe) + 1, je = q.slice(pe).find(
          (De) => ko(D[De]).toLowerCase().startsWith(ye)
        );
        je != null && X(je);
        return;
      }
      Oe >= 0 && X(Oe);
    },
    [D, Y, ie, se]
  ), Mt = oe(null), St = oe(null);
  return /* @__PURE__ */ z(
    "div",
    {
      className: [st.root, S].filter(Boolean).join(" "),
      "aria-label": N,
      children: [
        /* @__PURE__ */ z("div", { className: st.panel, children: [
          /* @__PURE__ */ o("div", { className: st.header, children: "Source" }),
          /* @__PURE__ */ o(
            "div",
            {
              ref: Mt,
              role: "listbox",
              "aria-label": "Source",
              "aria-multiselectable": "true",
              tabIndex: 0,
              className: st.listbox,
              onKeyDown: ze,
              children: k.length === 0 ? (
                // Disabled option, not static text: a bare placeholder inside
                // role="listbox" fails aria-required-children, while hiding it
                // (aria-hidden) strands AT users without an empty-state hint.
                /* @__PURE__ */ o(
                  "div",
                  {
                    className: st.empty,
                    role: "option",
                    "aria-selected": !1,
                    "aria-disabled": !0,
                    children: "No items"
                  }
                )
              ) : k.map((B, Q) => {
                const xe = Lt(B, v), Oe = R.has(xe), ye = Q === F, q = !!B.disabled;
                return (
                  // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- Enter/Space handled by handleSourceKeyDown on the list container
                  /* @__PURE__ */ o(
                    "div",
                    {
                      role: "option",
                      "aria-selected": Oe,
                      "aria-disabled": q || void 0,
                      tabIndex: -1,
                      "data-active": ye || void 0,
                      className: [
                        st.option,
                        Oe ? st.selected : null,
                        ye ? st.active : null,
                        q ? st.disabled : null
                      ].filter(Boolean).join(" "),
                      onClick: () => $t(Q),
                      children: ko(B)
                    },
                    xe
                  )
                );
              })
            }
          )
        ] }),
        /* @__PURE__ */ z("div", { className: st.controls, children: [
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: st.btn,
              "aria-label": "Move selected to target",
              "aria-disabled": !wt || void 0,
              disabled: !wt,
              onClick: Me,
              children: "›"
            }
          ),
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: st.btn,
              "aria-label": "Move all to target",
              "aria-disabled": k.filter((B) => !B.disabled).length === 0 || void 0,
              disabled: k.filter((B) => !B.disabled).length === 0,
              onClick: We,
              children: "»"
            }
          ),
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: st.btn,
              "aria-label": "Move all",
              "aria-disabled": k.filter((B) => !B.disabled).length === 0 || void 0,
              disabled: k.filter((B) => !B.disabled).length === 0,
              onClick: We,
              children: "»"
            }
          ),
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: st.btn,
              "aria-label": "Move selected to source",
              "aria-disabled": !dt || void 0,
              disabled: !dt,
              onClick: Qe,
              children: "‹"
            }
          ),
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: st.btn,
              "aria-label": "Move all to source",
              "aria-disabled": D.filter((B) => !B.disabled).length === 0 || void 0,
              disabled: D.filter((B) => !B.disabled).length === 0,
              onClick: lt,
              children: "«"
            }
          )
        ] }),
        /* @__PURE__ */ z("div", { className: st.panel, children: [
          /* @__PURE__ */ o("div", { className: st.header, children: "Target" }),
          /* @__PURE__ */ o(
            "div",
            {
              ref: St,
              role: "listbox",
              "aria-label": "Target",
              "aria-multiselectable": "true",
              tabIndex: 0,
              className: st.listbox,
              onKeyDown: it,
              children: D.length === 0 ? (
                // Disabled option, not static text: a bare placeholder inside
                // role="listbox" fails aria-required-children, while hiding it
                // (aria-hidden) strands AT users without an empty-state hint.
                /* @__PURE__ */ o(
                  "div",
                  {
                    className: st.empty,
                    role: "option",
                    "aria-selected": !1,
                    "aria-disabled": !0,
                    children: "No items"
                  }
                )
              ) : D.map((B, Q) => {
                const xe = Lt(B, v), Oe = te.has(xe), ye = Q === ie, q = !!B.disabled;
                return (
                  // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- Enter/Space handled by handleTargetKeyDown on the list container
                  /* @__PURE__ */ o(
                    "div",
                    {
                      role: "option",
                      "aria-selected": Oe,
                      "aria-disabled": q || void 0,
                      tabIndex: -1,
                      "data-active": ye || void 0,
                      className: [
                        st.option,
                        Oe ? st.selected : null,
                        ye ? st.active : null,
                        q ? st.disabled : null
                      ].filter(Boolean).join(" "),
                      onClick: () => se(Q),
                      children: ko(B)
                    },
                    xe
                  )
                );
              })
            }
          ),
          /* @__PURE__ */ z("div", { className: st.reorder, children: [
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: st.btn,
                "aria-label": "Move up",
                "aria-disabled": !dt || void 0,
                disabled: !dt,
                onClick: nt,
                children: /* @__PURE__ */ o(Ce, { icon: "keyboard_arrow_up", size: "sm" })
              }
            ),
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: st.btn,
                "aria-label": "Move down",
                "aria-disabled": !dt || void 0,
                disabled: !dt,
                onClick: rt,
                children: /* @__PURE__ */ o(Ce, { icon: "keyboard_arrow_down", size: "sm" })
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const aN = "_root_1qxsp_1", lN = "_header_1qxsp_8", iN = "_title_1qxsp_15", cN = "_navBtn_1qxsp_20", dN = "_resources_1qxsp_39", uN = "_resource_1qxsp_39", fN = "_grid_1qxsp_50", pN = "_timeCol_1qxsp_55", hN = "_timeCell_1qxsp_61", mN = "_dayCol_1qxsp_66", _N = "_dayHeader_1qxsp_73", gN = "_slot_1qxsp_81", yN = "_event_1qxsp_91", Vt = {
  root: aN,
  header: lN,
  title: iN,
  navBtn: cN,
  resources: dN,
  resource: uN,
  grid: fN,
  timeCol: pN,
  timeCell: hN,
  dayCol: mN,
  dayHeader: _N,
  slot: gN,
  event: yN
};
function Oa(e) {
  return e.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
function EO({
  data: e,
  view: t = "week",
  date: n,
  onDateChange: r,
  resources: a,
  onEventClick: i,
  onSlotClick: d,
  ariaLabel: s = "Scheduler",
  className: l
}) {
  const [c, u] = V(
    n ?? /* @__PURE__ */ new Date()
  ), p = n ?? c, g = (h) => {
    n || u(h), r?.(h);
  }, m = t === "day" ? [p] : t === "week" ? Array.from({ length: 7 }, (h, x) => {
    const _ = new Date(p);
    return _.setDate(p.getDate() - p.getDay() + x), _;
  }) : Array.from({ length: 30 }, (h, x) => {
    const _ = new Date(p);
    return _.setDate(1 + x), _;
  }), y = Array.from({ length: 12 }, (h, x) => 8 + x);
  return /* @__PURE__ */ z(
    "div",
    {
      className: [Vt.root, l].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      children: [
        /* @__PURE__ */ z("div", { className: Vt.header, children: [
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: Vt.navBtn,
              "aria-label": "Previous",
              onClick: () => {
                const h = new Date(p);
                h.setDate(h.getDate() - 7), g(h);
              },
              children: "‹"
            }
          ),
          /* @__PURE__ */ o("span", { className: Vt.title, children: p.toLocaleDateString() }),
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: Vt.navBtn,
              "aria-label": "Next",
              onClick: () => {
                const h = new Date(p);
                h.setDate(h.getDate() + 7), g(h);
              },
              children: "›"
            }
          )
        ] }),
        a && /* @__PURE__ */ o("div", { className: Vt.resources, children: a.map((h) => /* @__PURE__ */ o("div", { className: Vt.resource, children: h.name }, h.id)) }),
        /* @__PURE__ */ z("div", { className: Vt.grid, role: "presentation", children: [
          /* @__PURE__ */ o("div", { className: Vt.timeCol, role: "presentation", children: y.map((h) => /* @__PURE__ */ z("div", { className: Vt.timeCell, children: [
            h,
            ":00"
          ] }, h)) }),
          m.map((h) => (
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- day-level create affordance for the pointer; hour slots refine it and event buttons inside are the keyboard path
            /* @__PURE__ */ z(
              "div",
              {
                className: Vt.dayCol,
                role: "group",
                title: h.toLocaleDateString(),
                onClick: () => d?.({ date: h }),
                "aria-label": h.toLocaleDateString(),
                children: [
                  /* @__PURE__ */ o("div", { className: Vt.dayHeader, children: h.toLocaleDateString(void 0, {
                    weekday: "short",
                    month: "short",
                    day: "numeric"
                  }) }),
                  y.map((x) => (
                    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- hour slots refine the day-column click for the mouse; event buttons inside are native buttons
                    /* @__PURE__ */ o(
                      "div",
                      {
                        className: Vt.slot,
                        tabIndex: -1,
                        onClick: (_) => {
                          _.stopPropagation();
                          const f = new Date(h);
                          f.setHours(x), d?.({ date: f });
                        }
                      },
                      x
                    )
                  )),
                  e.filter((x) => x.start.toDateString() === h.toDateString()).map((x) => /* @__PURE__ */ o(
                    "button",
                    {
                      type: "button",
                      className: Vt.event,
                      "aria-label": `${x.title} ${Oa(x.start)} - ${Oa(x.end)}`,
                      "aria-pressed": !1,
                      onClick: () => i?.({ event: x }),
                      children: x.title
                    },
                    x.id
                  ))
                ]
              },
              h.toISOString()
            )
          ))
        ] })
      ]
    }
  );
}
const bN = "_root_dj5ne_1", xN = "_header_dj5ne_8", vN = "_headerCell_dj5ne_15", wN = "_timeline_dj5ne_21", kN = "_row_dj5ne_26", NN = "_taskName_dj5ne_32", $N = "_timelineCell_dj5ne_37", SN = "_bar_dj5ne_43", ON = "_progress_dj5ne_56", EN = "_dep_dj5ne_61", Mn = {
  root: bN,
  header: xN,
  headerCell: vN,
  timeline: wN,
  row: kN,
  taskName: NN,
  timelineCell: $N,
  bar: SN,
  progress: ON,
  dep: EN
};
function TO({
  tasks: e,
  view: t = "week",
  onTaskClick: n,
  ariaLabel: r = "Gantt",
  className: a
}) {
  const [i, d] = V(null);
  return /* @__PURE__ */ z(
    "div",
    {
      className: [Mn.root, a].filter(Boolean).join(" "),
      role: "grid",
      "aria-label": r,
      "aria-rowcount": e.length,
      children: [
        /* @__PURE__ */ z("div", { className: Mn.header, role: "row", children: [
          /* @__PURE__ */ o("div", { className: Mn.headerCell, role: "columnheader", children: "Task" }),
          /* @__PURE__ */ z("div", { className: Mn.timeline, role: "columnheader", children: [
            "Timeline (",
            t,
            ")"
          ] })
        ] }),
        e.map((s) => /* @__PURE__ */ z(
          "div",
          {
            className: Mn.row,
            role: "row",
            "aria-selected": i === s.id,
            children: [
              /* @__PURE__ */ o("div", { className: Mn.taskName, role: "gridcell", children: s.name }),
              /* @__PURE__ */ z("div", { className: Mn.timelineCell, role: "gridcell", children: [
                /* @__PURE__ */ o(
                  "div",
                  {
                    className: Mn.bar,
                    role: "button",
                    "aria-label": `${s.name} ${s.start.toLocaleDateString()} - ${s.end.toLocaleDateString()}${s.progress !== void 0 ? `, ${s.progress}% complete` : ""}`,
                    "aria-pressed": i === s.id,
                    tabIndex: 0,
                    onClick: () => {
                      d(s.id), n?.({ task: s });
                    },
                    onKeyDown: (l) => {
                      (l.key === "Enter" || l.key === " ") && (l.preventDefault(), d(s.id), n?.({ task: s }));
                    },
                    children: /* @__PURE__ */ o(
                      "div",
                      {
                        className: Mn.progress,
                        style: { width: `${s.progress ?? 0}%` }
                      }
                    )
                  }
                ),
                s.dependencies?.map((l) => /* @__PURE__ */ o("svg", { className: Mn.dep, "aria-hidden": "true", children: /* @__PURE__ */ o(
                  "line",
                  {
                    x1: "0",
                    y1: "10",
                    x2: "20",
                    y2: "10",
                    stroke: "var(--dx-border-color)"
                  }
                ) }, l))
              ] })
            ]
          },
          s.id
        ))
      ]
    }
  );
}
const TN = "_root_4b64f_1", CN = "_fields_4b64f_6", MN = "_chip_4b64f_13", AN = "_table_4b64f_35", DN = "_totalRow_4b64f_55", IN = "_total_4b64f_55", $r = {
  root: TN,
  fields: CN,
  chip: MN,
  table: AN,
  totalRow: DN,
  total: IN
}, zN = {
  Sum: (e) => e.reduce((t, n) => t + n, 0),
  Average: (e) => e.length ? e.reduce((t, n) => t + n, 0) / e.length : 0,
  Count: (e) => e.length,
  Min: (e) => Math.min(...e),
  Max: (e) => Math.max(...e),
  First: (e) => e[0] ?? 0,
  Last: (e) => e[e.length - 1] ?? 0
};
function LN(e) {
  return Number.isInteger(e) ? String(e) : e.toFixed(2);
}
function CO({
  data: e,
  rowFields: t = [],
  columnFields: n = [],
  aggregateFields: r = [],
  onFieldsChange: a,
  ariaLabel: i = "Pivot table",
  className: d
}) {
  const s = t, l = n, c = r, u = (f, b, S) => {
    const v = f === "row" ? s.filter(($) => $.property !== b) : s, N = f === "col" ? l.filter(($) => $.property !== b) : l, w = f === "agg" ? c.filter(($) => !($.property === b && $.aggregate === S)) : c;
    a?.({
      rowFields: v,
      columnFields: N,
      aggregateFields: w
    });
  }, p = (f, b) => b.length === 0 ? "" : b.length === 1 ? String(f[b[0].property]) : b.map(
    (S) => String(f[S.property]).replace(/\\/g, "\\\\").split("").join("\\x01")
  ).join(""), g = [
    ...new Set(s.length ? e.map((f) => p(f, s)) : [""])
  ].sort(), m = [
    ...new Set(l.length ? e.map((f) => p(f, l)) : [""])
  ].sort(), y = (f, b) => e.filter(
    (S) => (f == null || p(S, s) === f) && (b == null || p(S, l) === b)
  ), h = (f, b) => {
    if (b.aggregate === "Count") return f.length;
    const S = f.map((v) => Number(v[b.property])).filter((v) => !Number.isNaN(v));
    return S.length ? zN[b.aggregate](S) : 0;
  }, x = (f) => {
    const b = c.length > 1;
    return c.map((S) => {
      const v = LN(h(f, S));
      return b ? `${v} (${S.aggregate})` : v;
    }).join(", ");
  }, _ = (f, b, S, v) => /* @__PURE__ */ z(
    "button",
    {
      type: "button",
      className: $r.chip,
      "aria-label": `Remove ${f} field ${S}`,
      onClick: () => u(f, b, v),
      children: [
        S,
        v ? ` (${v})` : ""
      ]
    },
    `${f}-${S}-${v ?? ""}`
  );
  return /* @__PURE__ */ z("div", { className: [$r.root, d].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ z("div", { className: $r.fields, children: [
      s.map((f) => _("row", f.property, f.title ?? f.property)),
      l.map((f) => _("col", f.property, f.title ?? f.property)),
      c.map(
        (f) => _("agg", f.property, f.title ?? f.property, f.aggregate)
      )
    ] }),
    /* @__PURE__ */ z("table", { className: $r.table, role: "grid", "aria-label": i, children: [
      /* @__PURE__ */ o("thead", { children: /* @__PURE__ */ z("tr", { children: [
        /* @__PURE__ */ o("th", { scope: "col", children: s.map((f) => f.title ?? f.property).join(" / ") || "Total" }),
        m.map((f) => /* @__PURE__ */ o("th", { scope: "col", children: f || "—" }, f)),
        /* @__PURE__ */ o("th", { scope: "col", children: "Total" })
      ] }) }),
      /* @__PURE__ */ z("tbody", { children: [
        g.map((f) => /* @__PURE__ */ z("tr", { children: [
          /* @__PURE__ */ o("th", { scope: "row", children: f || "—" }),
          m.map((b) => /* @__PURE__ */ o(
            "td",
            {
              title: c.length ? x(y(f, b)) : void 0,
              children: c.length ? x(y(f, b)) : ""
            },
            b
          )),
          /* @__PURE__ */ o("td", { className: $r.total, children: c.length ? x(y(f)) : "" })
        ] }, f)),
        /* @__PURE__ */ z("tr", { className: $r.totalRow, children: [
          /* @__PURE__ */ o("th", { scope: "row", children: "Total" }),
          m.map((f) => /* @__PURE__ */ o("td", { children: c.length ? x(y(void 0, f)) : "" }, f)),
          /* @__PURE__ */ o("td", { children: c.length ? x(e) : "" })
        ] })
      ] })
    ] })
  ] });
}
const PN = "_root_1r7co_1", RN = "_reverse_1r7co_10", jN = "_item_1r7co_14", BN = "_marker_1r7co_35", FN = "_body_1r7co_46", HN = "_label_1r7co_50", UN = "_content_1r7co_56", lr = {
  root: PN,
  reverse: RN,
  item: jN,
  marker: BN,
  body: FN,
  label: HN,
  content: UN
};
function MO({
  items: e,
  reverse: t = !1,
  ariaLabel: n = "Timeline",
  className: r
}) {
  const a = t ? [...e].reverse() : e;
  return /* @__PURE__ */ o(
    "ol",
    {
      className: [lr.root, t ? lr.reverse : "", r].filter(Boolean).join(" "),
      "aria-label": n,
      children: a.map((i, d) => /* @__PURE__ */ z("li", { className: lr.item, children: [
        /* @__PURE__ */ o("span", { className: lr.marker, "aria-hidden": "true" }),
        /* @__PURE__ */ z("div", { className: lr.body, children: [
          /* @__PURE__ */ o("div", { className: lr.label, children: i.label }),
          i.content !== void 0 && /* @__PURE__ */ o("div", { className: lr.content, children: i.content })
        ] })
      ] }, d))
    }
  );
}
const WN = "_root_rm4d8_1", qN = "_header_rm4d8_13", KN = "_headCell_rm4d8_22", GN = "_row_rm4d8_32", VN = "_cell_rm4d8_37", Vr = {
  root: WN,
  header: qN,
  headCell: KN,
  row: GN,
  cell: VN
};
function AO({
  count: e,
  rowHeight: t = 40,
  height: n = 320,
  loadData: r,
  columns: a = [],
  ariaLabel: i = "Virtual grid",
  className: d
}) {
  const [s, l] = V(
    /* @__PURE__ */ new Map()
  ), [c, u] = V(0), p = oe(/* @__PURE__ */ new Set()), g = Math.ceil(n / t), m = Math.max(0, Math.floor(c / t) - 3), y = Math.min(e, m + g + 6), h = K(
    (_, f) => {
      let b = !1;
      for (let S = _; S < f; S++)
        !s.has(S) && !p.current.has(S) && (b = !0);
      if (b) {
        for (let S = _; S < f; S++) p.current.add(S);
        r({ skip: _, top: f }).then((S) => {
          l((v) => {
            const N = new Map(v);
            return S.forEach((w, $) => N.set(_ + $, w)), N;
          });
          for (let v = _; v < f; v++) p.current.delete(v);
        });
      }
    },
    [s, r]
  );
  ve(() => {
    h(m, y);
  }, [m, y, h]);
  const x = [];
  for (let _ = m; _ < y; _++) {
    const f = s.get(_) ?? {};
    x.push(
      /* @__PURE__ */ o(
        "div",
        {
          className: Vr.row,
          role: "row",
          style: { height: t },
          children: a.map((b) => /* @__PURE__ */ o(
            "div",
            {
              role: "gridcell",
              className: Vr.cell,
              style: b.width ? { width: b.width } : void 0,
              children: String(f[b.property] ?? "")
            },
            b.property
          ))
        },
        _
      )
    );
  }
  return /* @__PURE__ */ z(
    "div",
    {
      className: [Vr.root, d].filter(Boolean).join(" "),
      role: "grid",
      "aria-label": i,
      "aria-rowcount": e,
      tabIndex: 0,
      style: { height: n },
      onScroll: (_) => u(_.target.scrollTop),
      onKeyDown: (_) => {
        const f = _.currentTarget;
        _.key === "ArrowDown" ? (_.preventDefault(), f.scrollTop += t) : _.key === "ArrowUp" ? (_.preventDefault(), f.scrollTop -= t) : _.key === "PageDown" ? (_.preventDefault(), f.scrollTop += n) : _.key === "PageUp" && (_.preventDefault(), f.scrollTop -= n);
      },
      children: [
        /* @__PURE__ */ o("div", { style: { height: m * t }, "aria-hidden": "true" }),
        /* @__PURE__ */ o("div", { className: Vr.header, role: "row", children: a.map((_) => /* @__PURE__ */ o(
          "div",
          {
            role: "columnheader",
            className: Vr.headCell,
            style: {
              height: t,
              ..._.width ? { width: _.width } : {}
            },
            children: _.title ?? _.property
          },
          _.property
        )) }),
        x,
        /* @__PURE__ */ o(
          "div",
          {
            style: { height: Math.max(0, (e - y) * t) },
            "aria-hidden": "true"
          }
        )
      ]
    }
  );
}
var wn;
((e) => {
  class t {
    /*-- Constructor (low level) and fields --*/
    // Creates a new QR Code with the given version number,
    // error correction level, data codeword bytes, and mask number.
    // This is a low-level API that most users should not use directly.
    // A mid-level API is the encodeSegments() function.
    constructor(s, l, c, u) {
      if (this.version = s, this.errorCorrectionLevel = l, s < t.MIN_VERSION || s > t.MAX_VERSION)
        throw new RangeError("Version value out of range");
      if (u < -1 || u > 7) throw new RangeError("Mask value out of range");
      this.size = s * 4 + 17;
      let p = [];
      for (let m = 0; m < this.size; m++) p.push(!1);
      for (let m = 0; m < this.size; m++)
        this.modules.push(p.slice()), this.isFunction.push(p.slice());
      this.drawFunctionPatterns();
      const g = this.addEccAndInterleave(c);
      if (this.drawCodewords(g), u == -1) {
        let m = 1e9;
        for (let y = 0; y < 8; y++) {
          this.applyMask(y), this.drawFormatBits(y);
          const h = this.getPenaltyScore();
          h < m && (u = y, m = h), this.applyMask(y);
        }
      }
      a(0 <= u && u <= 7), this.mask = u, this.applyMask(u), this.drawFormatBits(u), this.isFunction = [];
    }
    version;
    errorCorrectionLevel;
    /*-- Static factory functions (high level) --*/
    // Returns a QR Code representing the given Unicode text string at the given error correction level.
    // As a conservative upper bound, this function is guaranteed to succeed for strings that have 738 or fewer
    // Unicode code points (not UTF-16 code units) if the low error correction level is used. The smallest possible
    // QR Code version is automatically chosen for the output. The ECC level of the result may be higher than the
    // ecl argument if it can be done without increasing the version.
    static encodeText(s, l) {
      const c = e.QrSegment.makeSegments(s);
      return t.encodeSegments(c, l);
    }
    // Returns a QR Code representing the given binary data at the given error correction level.
    // This function always encodes using the binary segment mode, not any text mode. The maximum number of
    // bytes allowed is 2953. The smallest possible QR Code version is automatically chosen for the output.
    // The ECC level of the result may be higher than the ecl argument if it can be done without increasing the version.
    static encodeBinary(s, l) {
      const c = e.QrSegment.makeBytes(s);
      return t.encodeSegments([c], l);
    }
    /*-- Static factory functions (mid level) --*/
    // Returns a QR Code representing the given segments with the given encoding parameters.
    // The smallest possible QR Code version within the given range is automatically
    // chosen for the output. Iff boostEcl is true, then the ECC level of the result
    // may be higher than the ecl argument if it can be done without increasing the
    // version. The mask number is either between 0 to 7 (inclusive) to force that
    // mask, or -1 to automatically choose an appropriate mask (which may be slow).
    // This function allows the user to create a custom sequence of segments that switches
    // between modes (such as alphanumeric and byte) to encode text in less space.
    // This is a mid-level API; the high-level API is encodeText() and encodeBinary().
    static encodeSegments(s, l, c = 1, u = 40, p = -1, g = !0) {
      if (!(t.MIN_VERSION <= c && c <= u && u <= t.MAX_VERSION) || p < -1 || p > 7)
        throw new RangeError("Invalid value");
      let m, y;
      for (m = c; ; m++) {
        const f = t.getNumDataCodewords(m, l) * 8, b = i.getTotalBits(s, m);
        if (b <= f) {
          y = b;
          break;
        }
        if (m >= u)
          throw new RangeError("Data too long");
      }
      for (const f of [
        t.Ecc.MEDIUM,
        t.Ecc.QUARTILE,
        t.Ecc.HIGH
      ])
        g && y <= t.getNumDataCodewords(m, f) * 8 && (l = f);
      let h = [];
      for (const f of s) {
        n(f.mode.modeBits, 4, h), n(f.numChars, f.mode.numCharCountBits(m), h);
        for (const b of f.getData()) h.push(b);
      }
      a(h.length == y);
      const x = t.getNumDataCodewords(m, l) * 8;
      a(h.length <= x), n(0, Math.min(4, x - h.length), h), n(0, (8 - h.length % 8) % 8, h), a(h.length % 8 == 0);
      for (let f = 236; h.length < x; f ^= 253)
        n(f, 8, h);
      let _ = [];
      for (; _.length * 8 < h.length; ) _.push(0);
      return h.forEach(
        (f, b) => _[b >>> 3] |= f << 7 - (b & 7)
      ), new t(m, l, _, p);
    }
    /*-- Fields --*/
    // The width and height of this QR Code, measured in modules, between
    // 21 and 177 (inclusive). This is equal to version * 4 + 17.
    size;
    // The index of the mask pattern used in this QR Code, which is between 0 and 7 (inclusive).
    // Even if a QR Code is created with automatic masking requested (mask = -1),
    // the resulting object still has a mask value between 0 and 7.
    mask;
    // The modules of this QR Code (false = light, true = dark).
    // Immutable after constructor finishes. Accessed through getModule().
    modules = [];
    // Indicates function modules that are not subjected to masking. Discarded when constructor finishes.
    isFunction = [];
    /*-- Accessor methods --*/
    // Returns the color of the module (pixel) at the given coordinates, which is false
    // for light or true for dark. The top left corner has the coordinates (x=0, y=0).
    // If the given coordinates are out of bounds, then false (light) is returned.
    getModule(s, l) {
      return 0 <= s && s < this.size && 0 <= l && l < this.size && this.modules[l][s];
    }
    /*-- Private helper methods for constructor: Drawing function modules --*/
    // Reads this object's version field, and draws and marks all function modules.
    drawFunctionPatterns() {
      for (let c = 0; c < this.size; c++)
        this.setFunctionModule(6, c, c % 2 == 0), this.setFunctionModule(c, 6, c % 2 == 0);
      this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
      const s = this.getAlignmentPatternPositions(), l = s.length;
      for (let c = 0; c < l; c++)
        for (let u = 0; u < l; u++)
          c == 0 && u == 0 || c == 0 && u == l - 1 || c == l - 1 && u == 0 || this.drawAlignmentPattern(s[c], s[u]);
      this.drawFormatBits(0), this.drawVersion();
    }
    // Draws two copies of the format bits (with its own error correction code)
    // based on the given mask and this object's error correction level field.
    drawFormatBits(s) {
      const l = this.errorCorrectionLevel.formatBits << 3 | s;
      let c = l;
      for (let p = 0; p < 10; p++) c = c << 1 ^ (c >>> 9) * 1335;
      const u = (l << 10 | c) ^ 21522;
      a(u >>> 15 == 0);
      for (let p = 0; p <= 5; p++)
        this.setFunctionModule(8, p, r(u, p));
      this.setFunctionModule(8, 7, r(u, 6)), this.setFunctionModule(8, 8, r(u, 7)), this.setFunctionModule(7, 8, r(u, 8));
      for (let p = 9; p < 15; p++)
        this.setFunctionModule(14 - p, 8, r(u, p));
      for (let p = 0; p < 8; p++)
        this.setFunctionModule(this.size - 1 - p, 8, r(u, p));
      for (let p = 8; p < 15; p++)
        this.setFunctionModule(8, this.size - 15 + p, r(u, p));
      this.setFunctionModule(8, this.size - 8, !0);
    }
    // Draws two copies of the version bits (with its own error correction code),
    // based on this object's version field, iff 7 <= version <= 40.
    drawVersion() {
      if (this.version < 7) return;
      let s = this.version;
      for (let c = 0; c < 12; c++) s = s << 1 ^ (s >>> 11) * 7973;
      const l = this.version << 12 | s;
      a(l >>> 18 == 0);
      for (let c = 0; c < 18; c++) {
        const u = r(l, c), p = this.size - 11 + c % 3, g = Math.floor(c / 3);
        this.setFunctionModule(p, g, u), this.setFunctionModule(g, p, u);
      }
    }
    // Draws a 9*9 finder pattern including the border separator,
    // with the center module at (x, y). Modules can be out of bounds.
    drawFinderPattern(s, l) {
      for (let c = -4; c <= 4; c++)
        for (let u = -4; u <= 4; u++) {
          const p = Math.max(Math.abs(u), Math.abs(c)), g = s + u, m = l + c;
          0 <= g && g < this.size && 0 <= m && m < this.size && this.setFunctionModule(g, m, p != 2 && p != 4);
        }
    }
    // Draws a 5*5 alignment pattern, with the center module
    // at (x, y). All modules must be in bounds.
    drawAlignmentPattern(s, l) {
      for (let c = -2; c <= 2; c++)
        for (let u = -2; u <= 2; u++)
          this.setFunctionModule(
            s + u,
            l + c,
            Math.max(Math.abs(u), Math.abs(c)) != 1
          );
    }
    // Sets the color of a module and marks it as a function module.
    // Only used by the constructor. Coordinates must be in bounds.
    setFunctionModule(s, l, c) {
      this.modules[l][s] = c, this.isFunction[l][s] = !0;
    }
    /*-- Private helper methods for constructor: Codewords and masking --*/
    // Returns a new byte string representing the given data with the appropriate error correction
    // codewords appended to it, based on this object's version and error correction level.
    addEccAndInterleave(s) {
      const l = this.version, c = this.errorCorrectionLevel;
      if (s.length != t.getNumDataCodewords(l, c))
        throw new RangeError("Invalid argument");
      const u = t.NUM_ERROR_CORRECTION_BLOCKS[c.ordinal][l], p = t.ECC_CODEWORDS_PER_BLOCK[c.ordinal][l], g = Math.floor(
        t.getNumRawDataModules(l) / 8
      ), m = u - g % u, y = Math.floor(g / u);
      let h = [];
      const x = t.reedSolomonComputeDivisor(p);
      for (let f = 0, b = 0; f < u; f++) {
        let S = s.slice(
          b,
          b + y - p + (f < m ? 0 : 1)
        );
        b += S.length;
        const v = t.reedSolomonComputeRemainder(S, x);
        f < m && S.push(0), h.push(S.concat(v));
      }
      let _ = [];
      for (let f = 0; f < h[0].length; f++)
        h.forEach((b, S) => {
          (f != y - p || S >= m) && _.push(b[f]);
        });
      return a(_.length == g), _;
    }
    // Draws the given sequence of 8-bit codewords (data and error correction) onto the entire
    // data area of this QR Code. Function modules need to be marked off before this is called.
    drawCodewords(s) {
      if (s.length != Math.floor(t.getNumRawDataModules(this.version) / 8))
        throw new RangeError("Invalid argument");
      let l = 0;
      for (let c = this.size - 1; c >= 1; c -= 2) {
        c == 6 && (c = 5);
        for (let u = 0; u < this.size; u++)
          for (let p = 0; p < 2; p++) {
            const g = c - p, y = (c + 1 & 2) == 0 ? this.size - 1 - u : u;
            !this.isFunction[y][g] && l < s.length * 8 && (this.modules[y][g] = r(s[l >>> 3], 7 - (l & 7)), l++);
          }
      }
      a(l == s.length * 8);
    }
    // XORs the codeword modules in this QR Code with the given mask pattern.
    // The function modules must be marked and the codeword bits must be drawn
    // before masking. Due to the arithmetic of XOR, calling applyMask() with
    // the same mask value a second time will undo the mask. A final well-formed
    // QR Code needs exactly one (not zero, two, etc.) mask applied.
    applyMask(s) {
      if (s < 0 || s > 7) throw new RangeError("Mask value out of range");
      for (let l = 0; l < this.size; l++)
        for (let c = 0; c < this.size; c++) {
          let u;
          switch (s) {
            case 0:
              u = (c + l) % 2 == 0;
              break;
            case 1:
              u = l % 2 == 0;
              break;
            case 2:
              u = c % 3 == 0;
              break;
            case 3:
              u = (c + l) % 3 == 0;
              break;
            case 4:
              u = (Math.floor(c / 3) + Math.floor(l / 2)) % 2 == 0;
              break;
            case 5:
              u = c * l % 2 + c * l % 3 == 0;
              break;
            case 6:
              u = (c * l % 2 + c * l % 3) % 2 == 0;
              break;
            case 7:
              u = ((c + l) % 2 + c * l % 3) % 2 == 0;
              break;
            default:
              throw new Error("Unreachable");
          }
          !this.isFunction[l][c] && u && (this.modules[l][c] = !this.modules[l][c]);
        }
    }
    // Calculates and returns the penalty score based on state of this QR Code's current modules.
    // This is used by the automatic mask choice algorithm to find the mask pattern that yields the lowest score.
    getPenaltyScore() {
      let s = 0;
      for (let p = 0; p < this.size; p++) {
        let g = !1, m = 0, y = [0, 0, 0, 0, 0, 0, 0];
        for (let h = 0; h < this.size; h++)
          this.modules[p][h] == g ? (m++, m == 5 ? s += t.PENALTY_N1 : m > 5 && s++) : (this.finderPenaltyAddHistory(m, y), g || (s += this.finderPenaltyCountPatterns(y) * t.PENALTY_N3), g = this.modules[p][h], m = 1);
        s += this.finderPenaltyTerminateAndCount(g, m, y) * t.PENALTY_N3;
      }
      for (let p = 0; p < this.size; p++) {
        let g = !1, m = 0, y = [0, 0, 0, 0, 0, 0, 0];
        for (let h = 0; h < this.size; h++)
          this.modules[h][p] == g ? (m++, m == 5 ? s += t.PENALTY_N1 : m > 5 && s++) : (this.finderPenaltyAddHistory(m, y), g || (s += this.finderPenaltyCountPatterns(y) * t.PENALTY_N3), g = this.modules[h][p], m = 1);
        s += this.finderPenaltyTerminateAndCount(g, m, y) * t.PENALTY_N3;
      }
      for (let p = 0; p < this.size - 1; p++)
        for (let g = 0; g < this.size - 1; g++) {
          const m = this.modules[p][g];
          m == this.modules[p][g + 1] && m == this.modules[p + 1][g] && m == this.modules[p + 1][g + 1] && (s += t.PENALTY_N2);
        }
      let l = 0;
      for (const p of this.modules)
        l = p.reduce((g, m) => g + (m ? 1 : 0), l);
      const c = this.size * this.size, u = Math.ceil(Math.abs(l * 20 - c * 10) / c) - 1;
      return a(0 <= u && u <= 9), s += u * t.PENALTY_N4, a(0 <= s && s <= 2568888), s;
    }
    /*-- Private helper functions --*/
    // Returns an ascending list of positions of alignment patterns for this version number.
    // Each position is in the range [0,177), and are used on both the x and y axes.
    // This could be implemented as lookup table of 40 variable-length lists of integers.
    getAlignmentPatternPositions() {
      if (this.version == 1) return [];
      {
        const s = Math.floor(this.version / 7) + 2, l = Math.floor(
          (this.version * 8 + s * 3 + 5) / (s * 4 - 4)
        ) * 2;
        let c = [6];
        for (let u = this.size - 7; c.length < s; u -= l)
          c.splice(1, 0, u);
        return c;
      }
    }
    // Returns the number of data bits that can be stored in a QR Code of the given version number, after
    // all function modules are excluded. This includes remainder bits, so it might not be a multiple of 8.
    // The result is in the range [208, 29648]. This could be implemented as a 40-entry lookup table.
    static getNumRawDataModules(s) {
      if (s < t.MIN_VERSION || s > t.MAX_VERSION)
        throw new RangeError("Version number out of range");
      let l = (16 * s + 128) * s + 64;
      if (s >= 2) {
        const c = Math.floor(s / 7) + 2;
        l -= (25 * c - 10) * c - 55, s >= 7 && (l -= 36);
      }
      return a(208 <= l && l <= 29648), l;
    }
    // Returns the number of 8-bit data (i.e. not error correction) codewords contained in any
    // QR Code of the given version number and error correction level, with remainder bits discarded.
    // This stateless pure function could be implemented as a (40*4)-cell lookup table.
    static getNumDataCodewords(s, l) {
      return Math.floor(t.getNumRawDataModules(s) / 8) - t.ECC_CODEWORDS_PER_BLOCK[l.ordinal][s] * t.NUM_ERROR_CORRECTION_BLOCKS[l.ordinal][s];
    }
    // Returns a Reed-Solomon ECC generator polynomial for the given degree. This could be
    // implemented as a lookup table over all possible parameter values, instead of as an algorithm.
    static reedSolomonComputeDivisor(s) {
      if (s < 1 || s > 255)
        throw new RangeError("Degree out of range");
      let l = [];
      for (let u = 0; u < s - 1; u++) l.push(0);
      l.push(1);
      let c = 1;
      for (let u = 0; u < s; u++) {
        for (let p = 0; p < l.length; p++)
          l[p] = t.reedSolomonMultiply(l[p], c), p + 1 < l.length && (l[p] ^= l[p + 1]);
        c = t.reedSolomonMultiply(c, 2);
      }
      return l;
    }
    // Returns the Reed-Solomon error correction codeword for the given data and divisor polynomials.
    static reedSolomonComputeRemainder(s, l) {
      let c = l.map((u) => 0);
      for (const u of s) {
        const p = u ^ c.shift();
        c.push(0), l.forEach(
          (g, m) => c[m] ^= t.reedSolomonMultiply(g, p)
        );
      }
      return c;
    }
    // Returns the product of the two given field elements modulo GF(2^8/0x11D). The arguments and result
    // are unsigned 8-bit integers. This could be implemented as a lookup table of 256*256 entries of uint8.
    static reedSolomonMultiply(s, l) {
      if (s >>> 8 || l >>> 8)
        throw new RangeError("Byte out of range");
      let c = 0;
      for (let u = 7; u >= 0; u--)
        c = c << 1 ^ (c >>> 7) * 285, c ^= (l >>> u & 1) * s;
      return a(c >>> 8 == 0), c;
    }
    // Can only be called immediately after a light run is added, and
    // returns either 0, 1, or 2. A helper function for getPenaltyScore().
    finderPenaltyCountPatterns(s) {
      const l = s[1];
      a(l <= this.size * 3);
      const c = l > 0 && s[2] == l && s[3] == l * 3 && s[4] == l && s[5] == l;
      return (c && s[0] >= l * 4 && s[6] >= l ? 1 : 0) + (c && s[6] >= l * 4 && s[0] >= l ? 1 : 0);
    }
    // Must be called at the end of a line (row or column) of modules. A helper function for getPenaltyScore().
    finderPenaltyTerminateAndCount(s, l, c) {
      return s && (this.finderPenaltyAddHistory(l, c), l = 0), l += this.size, this.finderPenaltyAddHistory(l, c), this.finderPenaltyCountPatterns(c);
    }
    // Pushes the given value to the front and drops the last value. A helper function for getPenaltyScore().
    finderPenaltyAddHistory(s, l) {
      l[0] == 0 && (s += this.size), l.pop(), l.unshift(s);
    }
    /*-- Constants and tables --*/
    // The minimum version number supported in the QR Code Model 2 standard.
    static MIN_VERSION = 1;
    // The maximum version number supported in the QR Code Model 2 standard.
    static MAX_VERSION = 40;
    // For use in getPenaltyScore(), when evaluating which mask is best.
    static PENALTY_N1 = 3;
    static PENALTY_N2 = 3;
    static PENALTY_N3 = 40;
    static PENALTY_N4 = 10;
    static ECC_CODEWORDS_PER_BLOCK = [
      // Version: (note that index 0 is for padding, and is set to an illegal value)
      //0,  1,  2,  3,  4,  5,  6,  7,  8,  9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40    Error correction level
      [
        -1,
        7,
        10,
        15,
        20,
        26,
        18,
        20,
        24,
        30,
        18,
        20,
        24,
        26,
        30,
        22,
        24,
        28,
        30,
        28,
        28,
        28,
        28,
        30,
        30,
        26,
        28,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30
      ],
      // Low
      [
        -1,
        10,
        16,
        26,
        18,
        24,
        16,
        18,
        22,
        22,
        26,
        30,
        22,
        22,
        24,
        24,
        28,
        28,
        26,
        26,
        26,
        26,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28,
        28
      ],
      // Medium
      [
        -1,
        13,
        22,
        18,
        26,
        18,
        24,
        18,
        22,
        20,
        24,
        28,
        26,
        24,
        20,
        30,
        24,
        28,
        28,
        26,
        30,
        28,
        30,
        30,
        30,
        30,
        28,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30
      ],
      // Quartile
      [
        -1,
        17,
        28,
        22,
        16,
        22,
        28,
        26,
        26,
        24,
        28,
        24,
        28,
        22,
        24,
        24,
        30,
        28,
        28,
        26,
        28,
        30,
        24,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        30
      ]
      // High
    ];
    static NUM_ERROR_CORRECTION_BLOCKS = [
      // Version: (note that index 0 is for padding, and is set to an illegal value)
      //0, 1, 2, 3, 4, 5, 6, 7, 8, 9,10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40    Error correction level
      [
        -1,
        1,
        1,
        1,
        1,
        1,
        2,
        2,
        2,
        2,
        4,
        4,
        4,
        4,
        4,
        6,
        6,
        6,
        6,
        7,
        8,
        8,
        9,
        9,
        10,
        12,
        12,
        12,
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        19,
        20,
        21,
        22,
        24,
        25
      ],
      // Low
      [
        -1,
        1,
        1,
        1,
        2,
        2,
        4,
        4,
        4,
        5,
        5,
        5,
        8,
        9,
        9,
        10,
        10,
        11,
        13,
        14,
        16,
        17,
        17,
        18,
        20,
        21,
        23,
        25,
        26,
        28,
        29,
        31,
        33,
        35,
        37,
        38,
        40,
        43,
        45,
        47,
        49
      ],
      // Medium
      [
        -1,
        1,
        1,
        2,
        2,
        4,
        4,
        6,
        6,
        8,
        8,
        8,
        10,
        12,
        16,
        12,
        17,
        16,
        18,
        21,
        20,
        23,
        23,
        25,
        27,
        29,
        34,
        34,
        35,
        38,
        40,
        43,
        45,
        48,
        51,
        53,
        56,
        59,
        62,
        65,
        68
      ],
      // Quartile
      [
        -1,
        1,
        1,
        2,
        4,
        4,
        4,
        5,
        6,
        8,
        8,
        11,
        11,
        16,
        16,
        18,
        16,
        19,
        21,
        25,
        25,
        25,
        34,
        30,
        32,
        35,
        37,
        40,
        42,
        45,
        48,
        51,
        54,
        57,
        60,
        63,
        66,
        70,
        74,
        77,
        81
      ]
      // High
    ];
  }
  e.QrCode = t;
  function n(d, s, l) {
    if (s < 0 || s > 31 || d >>> s)
      throw new RangeError("Value out of range");
    for (let c = s - 1; c >= 0; c--)
      l.push(d >>> c & 1);
  }
  function r(d, s) {
    return (d >>> s & 1) != 0;
  }
  function a(d) {
    if (!d) throw new Error("Assertion error");
  }
  class i {
    /*-- Constructor (low level) and fields --*/
    // Creates a new QR Code segment with the given attributes and data.
    // The character count (numChars) must agree with the mode and the bit buffer length,
    // but the constraint isn't checked. The given bit buffer is cloned and stored.
    constructor(s, l, c) {
      if (this.mode = s, this.numChars = l, this.bitData = c, l < 0) throw new RangeError("Invalid argument");
      this.bitData = c.slice();
    }
    mode;
    numChars;
    bitData;
    /*-- Static factory functions (mid level) --*/
    // Returns a segment representing the given binary data encoded in
    // byte mode. All input byte arrays are acceptable. Any text string
    // can be converted to UTF-8 bytes and encoded as a byte mode segment.
    static makeBytes(s) {
      let l = [];
      for (const c of s) n(c, 8, l);
      return new i(i.Mode.BYTE, s.length, l);
    }
    // Returns a segment representing the given string of decimal digits encoded in numeric mode.
    static makeNumeric(s) {
      if (!i.isNumeric(s))
        throw new RangeError("String contains non-numeric characters");
      let l = [];
      for (let c = 0; c < s.length; ) {
        const u = Math.min(s.length - c, 3);
        n(parseInt(s.substring(c, c + u), 10), u * 3 + 1, l), c += u;
      }
      return new i(i.Mode.NUMERIC, s.length, l);
    }
    // Returns a segment representing the given text string encoded in alphanumeric mode.
    // The characters allowed are: 0 to 9, A to Z (uppercase only), space,
    // dollar, percent, asterisk, plus, hyphen, period, slash, colon.
    static makeAlphanumeric(s) {
      if (!i.isAlphanumeric(s))
        throw new RangeError(
          "String contains unencodable characters in alphanumeric mode"
        );
      let l = [], c;
      for (c = 0; c + 2 <= s.length; c += 2) {
        let u = i.ALPHANUMERIC_CHARSET.indexOf(s.charAt(c)) * 45;
        u += i.ALPHANUMERIC_CHARSET.indexOf(s.charAt(c + 1)), n(u, 11, l);
      }
      return c < s.length && n(
        i.ALPHANUMERIC_CHARSET.indexOf(s.charAt(c)),
        6,
        l
      ), new i(i.Mode.ALPHANUMERIC, s.length, l);
    }
    // Returns a new mutable list of zero or more segments to represent the given Unicode text string.
    // The result may use various segment modes and switch modes to optimize the length of the bit stream.
    static makeSegments(s) {
      return s == "" ? [] : i.isNumeric(s) ? [i.makeNumeric(s)] : i.isAlphanumeric(s) ? [i.makeAlphanumeric(s)] : [i.makeBytes(i.toUtf8ByteArray(s))];
    }
    // Returns a segment representing an Extended Channel Interpretation
    // (ECI) designator with the given assignment value.
    static makeEci(s) {
      let l = [];
      if (s < 0)
        throw new RangeError("ECI assignment value out of range");
      if (s < 128) n(s, 8, l);
      else if (s < 16384)
        n(2, 2, l), n(s, 14, l);
      else if (s < 1e6)
        n(6, 3, l), n(s, 21, l);
      else throw new RangeError("ECI assignment value out of range");
      return new i(i.Mode.ECI, 0, l);
    }
    // Tests whether the given string can be encoded as a segment in numeric mode.
    // A string is encodable iff each character is in the range 0 to 9.
    static isNumeric(s) {
      return i.NUMERIC_REGEX.test(s);
    }
    // Tests whether the given string can be encoded as a segment in alphanumeric mode.
    // A string is encodable iff each character is in the following set: 0 to 9, A to Z
    // (uppercase only), space, dollar, percent, asterisk, plus, hyphen, period, slash, colon.
    static isAlphanumeric(s) {
      return i.ALPHANUMERIC_REGEX.test(s);
    }
    /*-- Methods --*/
    // Returns a new copy of the data bits of this segment.
    getData() {
      return this.bitData.slice();
    }
    // (Package-private) Calculates and returns the number of bits needed to encode the given segments at
    // the given version. The result is infinity if a segment has too many characters to fit its length field.
    static getTotalBits(s, l) {
      let c = 0;
      for (const u of s) {
        const p = u.mode.numCharCountBits(l);
        if (u.numChars >= 1 << p) return 1 / 0;
        c += 4 + p + u.bitData.length;
      }
      return c;
    }
    // Returns a new array of bytes representing the given string encoded in UTF-8.
    static toUtf8ByteArray(s) {
      s = encodeURI(s);
      let l = [];
      for (let c = 0; c < s.length; c++)
        s.charAt(c) != "%" ? l.push(s.charCodeAt(c)) : (l.push(parseInt(s.substring(c + 1, c + 3), 16)), c += 2);
      return l;
    }
    /*-- Constants --*/
    // Describes precisely all strings that are encodable in numeric mode.
    static NUMERIC_REGEX = /^[0-9]*$/;
    // Describes precisely all strings that are encodable in alphanumeric mode.
    static ALPHANUMERIC_REGEX = /^[A-Z0-9 $%*+.\/:-]*$/;
    // The set of all legal characters in alphanumeric mode,
    // where each character value maps to the index in the string.
    static ALPHANUMERIC_CHARSET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";
  }
  e.QrSegment = i;
})(wn || (wn = {}));
((e) => {
  ((t) => {
    class n {
      // The QR Code can tolerate about 30% erroneous codewords
      /*-- Constructor and fields --*/
      constructor(a, i) {
        this.ordinal = a, this.formatBits = i;
      }
      ordinal;
      formatBits;
      /*-- Constants --*/
      static LOW = new n(0, 1);
      // The QR Code can tolerate about  7% erroneous codewords
      static MEDIUM = new n(1, 0);
      // The QR Code can tolerate about 15% erroneous codewords
      static QUARTILE = new n(2, 3);
      // The QR Code can tolerate about 25% erroneous codewords
      static HIGH = new n(3, 2);
    }
    t.Ecc = n;
  })(e.QrCode || (e.QrCode = {}));
})(wn || (wn = {}));
((e) => {
  ((t) => {
    class n {
      /*-- Constructor and fields --*/
      constructor(a, i) {
        this.modeBits = a, this.numBitsCharCount = i;
      }
      modeBits;
      numBitsCharCount;
      /*-- Constants --*/
      static NUMERIC = new n(1, [10, 12, 14]);
      static ALPHANUMERIC = new n(2, [9, 11, 13]);
      static BYTE = new n(4, [8, 16, 16]);
      static KANJI = new n(8, [8, 10, 12]);
      static ECI = new n(7, [0, 0, 0]);
      /*-- Method --*/
      // (Package-private) Returns the bit width of the character count field for a segment in
      // this mode in a QR Code at the given version number. The result is in the range [0, 16].
      numCharCountBits(a) {
        return this.numBitsCharCount[Math.floor((a + 7) / 17)];
      }
    }
    t.Mode = n;
  })(e.QrSegment || (e.QrSegment = {}));
})(wn || (wn = {}));
const YN = "_root_1leml_1", XN = {
  root: YN
}, ZN = {
  low: wn.QrCode.Ecc.LOW,
  medium: wn.QrCode.Ecc.MEDIUM,
  quartile: wn.QrCode.Ecc.QUARTILE,
  high: wn.QrCode.Ecc.HIGH
};
function DO({
  value: e,
  size: t = 128,
  render: n = "svg",
  errorCorrection: r = "medium",
  margin: a = 4,
  ariaLabel: i,
  className: d,
  onError: s
}) {
  const l = i ?? `QR code for ${e}`, c = oe(null), u = Lo("(prefers-color-scheme: dark)"), [p, g] = V(
    () => document.documentElement.dataset.theme ?? null
  );
  ve(() => {
    const S = document.documentElement, v = new MutationObserver(() => {
      g(S.dataset.theme ?? null);
    });
    return v.observe(S, {
      attributes: !0,
      attributeFilter: ["data-theme"]
    }), () => v.disconnect();
  }, []);
  const m = Ee(() => {
    try {
      return wn.QrCode.encodeText(e, ZN[r]);
    } catch {
      return null;
    }
  }, [e, r]), y = oe(null);
  ve(() => {
    if (m !== null) {
      y.current = null;
      return;
    }
    const S = `[QRCode] value too long to encode (${e.length} chars)`;
    (y.current?.value !== e || y.current?.onError !== s) && (y.current = { value: e, onError: s }, s?.(S));
  }, [m, e, s]);
  const h = Math.max(0, Math.floor(a)), x = [XN.root, d].filter(Boolean).join(" ");
  if (ve(() => {
    if (n !== "canvas" || m === null) return;
    const S = c.current, v = S?.getContext("2d");
    if (!S || !v) return;
    const N = getComputedStyle(S), w = N.getPropertyValue("--dx-text-color").trim() || "#000", $ = N.getPropertyValue("--dx-surface-color").trim() || "#fff";
    JN(v, m, t, h, w, $);
  }, [n, m, t, h, u, p]), m === null)
    return /* @__PURE__ */ o("div", { className: x, role: "img", "aria-label": l, "data-qr-error": "true" });
  const _ = m.size + h * 2, f = t / _;
  if (n === "canvas")
    return /* @__PURE__ */ o(
      "canvas",
      {
        ref: c,
        className: x,
        width: t,
        height: t,
        role: "img",
        "aria-label": l,
        "data-value": e
      }
    );
  const b = [];
  for (let S = 0; S < m.size; S++)
    for (let v = 0; v < m.size; v++)
      m.getModule(v, S) && b.push(
        /* @__PURE__ */ o(
          "rect",
          {
            x: (v + h) * f,
            y: (S + h) * f,
            width: f + 0.5,
            height: f + 0.5
          },
          `${v}-${S}`
        )
      );
  return /* @__PURE__ */ z(
    "svg",
    {
      className: x,
      width: t,
      height: t,
      viewBox: `0 0 ${t} ${t}`,
      role: "img",
      "aria-label": l,
      "data-value": e,
      children: [
        /* @__PURE__ */ o("rect", { width: t, height: t, fill: "var(--dx-surface-color)" }),
        /* @__PURE__ */ o("g", { fill: "var(--dx-text-color)", children: b })
      ]
    }
  );
}
function JN(e, t, n, r, a, i) {
  const d = n / (t.size + r * 2);
  e.fillStyle = i, e.fillRect(0, 0, n, n), e.fillStyle = a;
  for (let s = 0; s < t.size; s++)
    for (let l = 0; l < t.size; l++)
      t.getModule(l, s) && e.fillRect((l + r) * d, (s + r) * d, d + 0.5, d + 0.5);
}
const QN = "_root_1v9la_1", e$ = "_value_1v9la_9", Ea = {
  root: QN,
  value: e$
}, Ta = [
  "212222",
  "222122",
  "222221",
  "121223",
  "121322",
  "131222",
  "122213",
  "122312",
  "132212",
  "221213",
  "221312",
  "231212",
  "112232",
  "122132",
  "122231",
  "113222",
  "123122",
  "123221",
  "223211",
  "221132",
  "221231",
  "213212",
  "223112",
  "312131",
  "311222",
  "321122",
  "321221",
  "312212",
  "322112",
  "322211",
  "212123",
  "212321",
  "232121",
  "111323",
  "131123",
  "131321",
  "112313",
  "132113",
  "132311",
  "211313",
  "231113",
  "231311",
  "112133",
  "112331",
  "132131",
  "113123",
  "113321",
  "133121",
  "313121",
  "211331",
  "231131",
  "213113",
  "213311",
  "213131",
  "311123",
  "311321",
  "331121",
  "312113",
  "312311",
  "332111",
  "314111",
  "221411",
  "431111",
  "111224",
  "111422",
  "121124",
  "121421",
  "141122",
  "141221",
  "112214",
  "112412",
  "122114",
  "122411",
  "142112",
  "142211",
  "241211",
  "221114",
  "413111",
  "241112",
  "134111",
  "111242",
  "121142",
  "121241",
  "114212",
  "124112",
  "124211",
  "411212",
  "421112",
  "421211",
  "212141",
  "214121",
  "412121",
  "111143",
  "111341",
  "131141",
  "114113",
  "114311",
  "411113",
  "411311",
  "113141",
  "114131",
  "311141",
  "411131",
  "211412",
  "211214",
  "211232",
  "2331112"
], Ca = 104, t$ = 106;
function n$(e) {
  const t = [Ca];
  for (let r = 0; r < e.length; r++) {
    const a = e.charCodeAt(r);
    t.push(a >= 32 && a <= 126 ? a - 32 : 0);
  }
  let n = Ca;
  for (let r = 1; r < t.length; r++) n += r * t[r];
  return t.push(n % 103, t$), t;
}
function IO({
  value: e,
  format: t = "Code128",
  height: n = 60,
  showValue: r = !1,
  ariaLabel: a,
  className: i
}) {
  const d = a ?? `Barcode ${e}`, s = Ee(() => {
    const l = [];
    let c = 0;
    for (const u of n$(e)) {
      const p = Ta[u] ?? Ta[0];
      for (let g = 0; g < p.length; g++) {
        const m = Number(p[g]);
        g % 2 === 0 && l.push({ x: c, w: m }), c += m;
      }
    }
    return { modules: l, total: c };
  }, [e]);
  return /* @__PURE__ */ z("span", { className: [Ea.root, i].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ z(
      "svg",
      {
        width: "100%",
        height: n,
        viewBox: `0 0 ${s.total} ${n}`,
        preserveAspectRatio: "none",
        role: "img",
        "aria-label": d,
        "data-value": e,
        children: [
          /* @__PURE__ */ o(
            "rect",
            {
              width: s.total,
              height: n,
              fill: "var(--dx-surface-color)"
            }
          ),
          s.modules.map((l, c) => /* @__PURE__ */ o(
            "rect",
            {
              x: l.x,
              y: 0,
              width: l.w,
              height: n,
              fill: "var(--dx-text-color)"
            },
            c
          ))
        ]
      }
    ),
    r && /* @__PURE__ */ o("span", { className: Ea.value, children: e })
  ] });
}
const r$ = "_root_16i43_1", o$ = "_svg_16i43_10", s$ = "_gridline_16i43_15", a$ = "_tickLabel_16i43_21", l$ = "_axisTitle_16i43_27", i$ = "_dataLabel_16i43_34", c$ = "_gaugeValue_16i43_40", d$ = "_legend_16i43_47", u$ = "_legendItem_16i43_55", f$ = "_swatch_16i43_63", p$ = "_tooltip_16i43_70", h$ = "_visuallyHidden_16i43_84", Je = {
  root: r$,
  svg: o$,
  gridline: s$,
  tickLabel: a$,
  axisTitle: l$,
  dataLabel: i$,
  gaugeValue: c$,
  legend: d$,
  legendItem: u$,
  swatch: f$,
  tooltip: p$,
  visuallyHidden: h$
}, Ao = [
  "var(--dx-palette-0-color)",
  "var(--dx-palette-1-color)",
  "var(--dx-palette-2-color)",
  "var(--dx-palette-3-color)",
  "var(--dx-palette-4-color)",
  "var(--dx-palette-5-color)"
];
function rl(e, t) {
  return e.color ?? Ao[t % Ao.length];
}
const ol = /* @__PURE__ */ new Set([
  "line",
  "area",
  "bar",
  "column",
  "scatter",
  "bubble",
  "candlestick",
  "ohlc",
  "highlow",
  "trendline",
  "movingaverage"
]), m$ = /* @__PURE__ */ new Set([...ol, "heatmap"]), _$ = /* @__PURE__ */ new Set(["bar", "column", "area"]);
function g$(e) {
  const t = Math.pow(10, Math.floor(Math.log10(e))), n = e / t;
  return (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * t;
}
const y$ = 100, b$ = (e) => Math.max(1, Math.ceil(Math.abs(e) / y$));
function x$(e, t, n, r = 4) {
  const a = t - e || 1, i = n ?? g$(a / Math.max(1, r)), d = Math.floor(e / i) * i, s = Math.ceil(t / i) * i, l = Math.round((s - d) / i), c = [];
  for (let u = 0; u <= l; u++)
    c.push(Number((d + u * i).toFixed(6)));
  return { min: d, max: s, step: i, ticks: c };
}
function Do(e) {
  const t = (n, r) => n != null ? Number(r[n]) : void 0;
  return e.data.map((n) => ({
    cat: String(n[e.categoryProperty] ?? ""),
    val: Number(n[e.valueProperty]),
    open: t(e.openProperty, n),
    high: t(e.highProperty, n),
    low: t(e.lowProperty, n),
    close: t(e.closeProperty, n),
    min: e.minProperty != null ? Number(n[e.minProperty]) : void 0,
    max: e.maxProperty != null ? Number(n[e.maxProperty]) : void 0,
    size: e.sizeProperty ? Number(n[e.sizeProperty]) : void 0,
    item: n
  }));
}
function Zt(e, t, n) {
  return /* @__PURE__ */ z(
    "g",
    {
      "data-chart-type": t.type,
      role: "list",
      "aria-label": t.title ?? `Series ${e + 1}`,
      children: [
        /* @__PURE__ */ o("title", { children: t.title ?? `Series ${e + 1}` }),
        n
      ]
    },
    e
  );
}
const Ut = (e) => e * Math.PI / 180;
function Po(e, t, n, r, a) {
  const i = r.markers ?? {};
  if (i.visible === !1) return null;
  const d = i.shape ?? "circle", s = i.size ?? a, l = "var(--dx-surface-color)";
  return d === "square" ? /* @__PURE__ */ o(
    "rect",
    {
      x: e - s,
      y: t - s,
      width: s * 2,
      height: s * 2,
      fill: n,
      stroke: l,
      strokeWidth: 1.5
    }
  ) : d === "diamond" ? /* @__PURE__ */ o(
    "path",
    {
      d: `M ${e} ${t - s} L ${e + s} ${t} L ${e} ${t + s} L ${e - s} ${t} Z`,
      fill: n,
      stroke: l,
      strokeWidth: 1.5
    }
  ) : d === "triangle" ? /* @__PURE__ */ o(
    "path",
    {
      d: `M ${e} ${t - s} L ${e + s} ${t + s} L ${e - s} ${t + s} Z`,
      fill: n,
      stroke: l,
      strokeWidth: 1.5
    }
  ) : /* @__PURE__ */ o(
    "circle",
    {
      cx: e,
      cy: t,
      r: s,
      fill: n,
      stroke: l,
      strokeWidth: 1.5
    }
  );
}
function sl(e) {
  if (e != null)
    return typeof e == "string" ? e : e.join(" ");
}
function jt(e, t) {
  return e.percent ? `${e.fmt(t)}%` : e.fmt(t);
}
const v$ = /* @__PURE__ */ new Set([
  "line",
  "area",
  "bar",
  "column",
  "scatter",
  "bubble"
]);
function w$(e, t, n) {
  if (t.source)
    return e.series.find(
      (a, i) => i !== n && a.title === t.source
    ) ?? null;
  for (let r = n - 1; r >= 0; r--) {
    const a = e.series[r];
    if (a && v$.has(a.type)) return a;
  }
  return null;
}
function k$(e, t, n, r) {
  const a = w$(e, t, n);
  if (!a) return null;
  const i = Do(a).filter((u) => !Number.isNaN(u.val));
  if (i.length === 0) return null;
  const d = i.map((u) => u.cat);
  let s;
  if (t.type === "trendline") {
    const u = i.length, p = i.map((f, b) => b), g = i.map((f) => f.val), m = p.reduce((f, b) => f + b, 0) / u, y = g.reduce((f, b) => f + b, 0) / u;
    let h = 0, x = 0;
    for (let f = 0; f < u; f++)
      h += (p[f] - m) * (g[f] - y), x += (p[f] - m) * (p[f] - m);
    const _ = x === 0 ? 0 : h / x;
    s = d.map((f, b) => ({
      cat: f,
      val: y + _ * (b - m)
    }));
  } else {
    const u = Math.max(1, Math.floor(t.period ?? 3));
    s = i.map((p, g) => {
      if (g + 1 < u) return null;
      const m = i.slice(g + 1 - u, g + 1);
      return {
        cat: p.cat,
        val: m.reduce((y, h) => y + h.val, 0) / u
      };
    }).filter((p) => p != null);
  }
  if (s.length === 0) return null;
  const l = {
    ...t,
    stack: void 0,
    categoryProperty: "__cat",
    valueProperty: "__val",
    data: s.map((u, p) => ({
      __cat: u.cat,
      __val: u.val,
      __item: i[p + (i.length - s.length)]?.item
    })),
    markers: { ...t.markers ?? {}, visible: t.markers?.visible ?? !1 }
  }, c = Do(l).map((u) => ({
    ...u,
    item: u.item.__item ?? u.item
  }));
  return al(e, l, n, c, r);
}
function N$(e, t, n) {
  if (n.length === 0) return null;
  const { xFor: r, yFor: a, categories: i } = e, d = new Map(i.map((p, g) => [p, g])), s = n.map((p) => {
    const g = d.get(p.cat) ?? 0, m = p.min, y = p.max;
    return typeof m != "number" || Number.isNaN(m) || typeof y != "number" || Number.isNaN(y) ? null : { x: r(g), lo: a(m), hi: a(y) };
  });
  if (s.some((p) => p == null)) return null;
  const l = s.map((p) => `L ${p.x} ${p.hi}`).join(" "), c = [...s].reverse().map((p) => `L ${p.x} ${p.lo}`).join(" "), u = s[0];
  return /* @__PURE__ */ o(
    "path",
    {
      d: `M ${u.x} ${u.hi} ${l} ${c} Z`,
      fill: e.colorFor(0, t),
      fillOpacity: 0.35,
      stroke: "none"
    }
  );
}
function $$(e, t, n, r) {
  const { pad: a, plotW: i, plotH: d } = e, s = a.l + i / 2, l = a.t + d / 2, c = Math.min(i, d) / 3, u = t.type === "donut" ? t.innerRadius ?? c * 0.5 : 0, p = r.reduce((m, y) => m + (Number(y.val) || 0), 0);
  let g = -90;
  return Zt(
    n,
    t,
    r.map((m, y) => {
      const h = p ? m.val / p * 360 : 0, x = g, _ = g + h;
      g = _;
      const f = h > 180 ? 1 : 0, b = s + c * Math.cos(Ut(x)), S = l + c * Math.sin(Ut(x)), v = s + c * Math.cos(Ut(_)), N = l + c * Math.sin(Ut(_)), w = s + u * Math.cos(Ut(_)), $ = l + u * Math.sin(Ut(_)), k = s + u * Math.cos(Ut(x)), I = l + u * Math.sin(Ut(x)), D = u ? `M ${b} ${S} A ${c} ${c} 0 ${f} 1 ${v} ${N} L ${w} ${$} A ${u} ${u} 0 ${f} 0 ${k} ${I} Z` : `M ${s} ${l} L ${b} ${S} A ${c} ${c} 0 ${f} 1 ${v} ${N} Z`, P = (x + _) / 2, L = s + (c + 12) * Math.cos(Ut(P)), E = l + (c + 12) * Math.sin(Ut(P)), C = rl(t, y);
      return /* @__PURE__ */ z("g", { role: "listitem", children: [
        /* @__PURE__ */ o(
          "path",
          {
            d: D,
            fill: C,
            stroke: "var(--dx-surface-color)",
            strokeWidth: 1,
            onMouseEnter: () => e.tooltipVisible && e.showTip(
              L,
              E,
              `${t.title ?? m.cat}: ${jt(e, m.val)}`
            ),
            onMouseLeave: () => e.hideTip(),
            onClick: () => e.handleClick(t, m.cat, m.val, m.item),
            style: { cursor: "pointer" }
          }
        ),
        t.labels?.visible && /* @__PURE__ */ o(
          "text",
          {
            x: L,
            y: E,
            textAnchor: "middle",
            className: Je.dataLabel,
            children: jt(e, m.val)
          }
        )
      ] }, y);
    })
  );
}
function S$(e, t, n, r, a) {
  const { pad: i, plotW: d, scale: s, xFor: l, yFor: c, categories: u } = e, p = new Map(u.map((g, m) => [g, m]));
  return Zt(
    n,
    t,
    r.map((g, m) => {
      const y = p.get(g.cat) ?? 0, h = Number(r[m].cat), x = Number.isNaN(h) ? l(y) : i.l + (h - s.min) / (s.max - s.min || 1) * d, _ = c(g.val), f = t.type === "bubble" && g.size !== void 0 ? Math.max(4, Math.min(12, g.size / 10)) : 4;
      return /* @__PURE__ */ z("g", { role: "listitem", children: [
        Po(x, _, a, t, f),
        /* @__PURE__ */ o(
          "circle",
          {
            cx: x,
            cy: _,
            r: 12,
            fill: "transparent",
            onMouseEnter: () => e.tooltipVisible && e.showTip(x, _, `${t.title ?? g.cat}: ${jt(e, g.val)}`),
            onMouseLeave: () => e.hideTip(),
            onClick: () => e.handleClick(t, g.cat, g.val, g.item),
            style: { cursor: "pointer" }
          }
        )
      ] }, m);
    })
  );
}
function al(e, t, n, r, a) {
  const { scale: i, xFor: d, yFor: s, categories: l, series: c } = e, u = new Map(l.map((y, h) => [y, h])), p = (y) => {
    if (!t.stack) return i.min;
    let h = 0;
    for (let x = 0; x < n; x++) {
      const _ = c[x];
      if (_?.stack !== t.stack) continue;
      const f = _.data.find(
        (b) => String(b[_.categoryProperty] ?? "") === y
      );
      f && (h += Number(f[_.valueProperty]) || 0);
    }
    return h;
  }, g = r.map((y, h) => {
    const x = u.get(y.cat) ?? 0, _ = p(y.cat);
    return `${h === 0 ? "M" : "L"} ${d(x)} ${s(_ + y.val)}`;
  }).join(" "), m = r.map((y, h) => {
    const x = u.get(y.cat) ?? 0, _ = p(y.cat);
    return `${h === 0 ? "M" : "L"} ${d(x)} ${s(_)}`;
  }).join(" ");
  return Zt(
    n,
    t,
    /* @__PURE__ */ z(tt, { children: [
      t.type === "area" && /* @__PURE__ */ o(
        "path",
        {
          d: `${g} L ${d(r.length - 1)} ${s(p(r[r.length - 1].cat))} L ${d(0)} ${s(p(r[0].cat))} Z`,
          fill: a,
          fillOpacity: 0.25,
          stroke: "none"
        }
      ),
      N$(e, t, r),
      /* @__PURE__ */ o(
        "path",
        {
          d: g,
          fill: "none",
          stroke: a,
          strokeWidth: t.lineWidth ?? 2,
          strokeDasharray: sl(t.dash)
        }
      ),
      t.stack && /* @__PURE__ */ o("path", { d: m, fill: "none", stroke: "transparent" }),
      r.map((y, h) => {
        const x = u.get(y.cat) ?? 0, _ = p(y.cat), f = d(x), b = s(_ + y.val);
        return /* @__PURE__ */ z("g", { role: "listitem", children: [
          Po(f, b, a, t, 4),
          /* @__PURE__ */ o(
            "rect",
            {
              x: f - 12,
              y: b - 12,
              width: 24,
              height: 24,
              fill: "transparent",
              onMouseEnter: () => e.tooltipVisible && e.showTip(
                f,
                b,
                `${t.title ?? y.cat}: ${jt(e, y.val)}`
              ),
              onMouseLeave: () => e.hideTip(),
              onClick: () => e.handleClick(t, y.cat, y.val, y.item),
              style: { cursor: "pointer" }
            }
          ),
          t.labels?.visible && /* @__PURE__ */ o(
            "text",
            {
              x: f,
              y: b - 8,
              textAnchor: "middle",
              className: Je.dataLabel,
              children: jt(e, y.val)
            }
          )
        ] }, h);
      })
    ] })
  );
}
function O$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, scale: l, xFor: c, yFor: u, categories: p, series: g } = e, m = new Map(p.map((h, x) => [h, x])), y = t.type === "bar";
  return Zt(
    n,
    t,
    r.map((h, x) => {
      const _ = m.get(h.cat) ?? 0;
      let f = 0;
      if (t.stack)
        for (let M = 0; M < n; M++) {
          const T = g[M];
          if (T?.stack !== t.stack) continue;
          const A = T.data.find(
            (R) => String(R[T.categoryProperty] ?? "") === h.cat
          );
          A && (f += Number(A[T.valueProperty]) || 0);
        }
      const b = f + h.val, S = typeof h.min == "number" && !Number.isNaN(h.min) && typeof h.max == "number" && !Number.isNaN(h.max), v = g.filter(
        (M) => !M.stack || M.stack === t.stack
      ).length, N = d / Math.max(1, p.length), w = y ? 18 : Math.max(12, N / (t.stack ? 1 : v)), $ = Math.max(1, w - 4), k = t.stack ? 1 : v, I = y ? i.l + f / (l.max - l.min || 1) * d : (
        // Grouped columns are centred as a block in the band: anchoring on the
        // first bar's left edge pushed the whole group right of its category.
        c(_) - k * w / 2 + n % k * w + (w - $) / 2
      ), D = y ? i.t + _ * s / Math.max(1, p.length) + 4 : u(S ? f + h.max : b), P = y ? S ? (h.max - h.min) / (l.max - l.min || 1) * d : h.val / (l.max - l.min || 1) * d : $, L = y ? 16 : S ? u(f + h.min) - u(f + h.max) : u(f) - u(b), E = y ? i.l + (f + (S ? h.min : 0)) / (l.max - l.min || 1) * d : I, C = y ? i.t + _ * s / Math.max(1, p.length) + 4 : D;
      return /* @__PURE__ */ z("g", { role: "listitem", children: [
        /* @__PURE__ */ o(
          "rect",
          {
            x: E,
            y: C,
            width: P,
            height: L,
            fill: a,
            rx: 2,
            onMouseEnter: () => e.tooltipVisible && e.showTip(
              E + P / 2,
              C,
              `${t.title ?? h.cat}: ${jt(e, h.val)}`
            ),
            onMouseLeave: () => e.hideTip(),
            onClick: () => e.handleClick(t, h.cat, h.val, h.item),
            style: { cursor: "pointer" }
          }
        ),
        t.labels?.visible && /* @__PURE__ */ o(
          "text",
          {
            x: E + P / 2,
            y: C - 4,
            textAnchor: "middle",
            className: Je.dataLabel,
            children: jt(e, h.val)
          }
        )
      ] }, x);
    })
  );
}
function E$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, scale: l, tooltipVisible: c, showTip: u, hideTip: p } = e, g = i.l + d / 2, m = i.t + s * 0.78, y = Math.min(d, s) * 0.36, h = 135, x = 270, _ = r.reduce((N, w) => N + (Number(w.val) || 0), 0), f = l.max - l.min || 1, b = Math.min(1, Math.max(0, (_ - l.min) / f)), S = (N, w) => {
    const [$, k] = [
      g + y * Math.cos(Ut(N)),
      m + y * Math.sin(Ut(N))
    ], [I, D] = [
      g + y * Math.cos(Ut(w)),
      m + y * Math.sin(Ut(w))
    ], P = w - N > 180 ? 1 : 0;
    return `M ${$} ${k} A ${y} ${y} 0 ${P} 1 ${I} ${D}`;
  }, v = Number(_.toFixed(2));
  return Zt(
    n,
    t,
    // One listitem per series value (parity with the point renderers):
    // the series <g role="list"> requires owned listitem children or
    // aria-required-children fails.
    /* @__PURE__ */ z("g", { role: "listitem", children: [
      /* @__PURE__ */ o(
        "path",
        {
          d: S(h, h + x),
          fill: "none",
          stroke: "var(--dx-border-color)",
          strokeWidth: 14,
          strokeLinecap: "round"
        }
      ),
      b > 0 && /* @__PURE__ */ o(
        "path",
        {
          d: S(h, h + x * b),
          fill: "none",
          stroke: a,
          strokeWidth: 14,
          strokeLinecap: "round"
        }
      ),
      /* @__PURE__ */ o("text", { x: g, y: m - 4, textAnchor: "middle", className: Je.gaugeValue, children: v }),
      /* @__PURE__ */ o(
        "path",
        {
          d: S(h, h + x),
          fill: "none",
          stroke: "transparent",
          strokeWidth: 22,
          onMouseEnter: () => c && u(g, m - y, `${t.title ?? "Value"}: ${v}`),
          onMouseLeave: () => p(),
          onClick: () => e.handleClick(t, r[0]?.cat ?? "", _, r[0]?.item ?? {}),
          style: { cursor: "pointer" }
        }
      ),
      t.labels?.visible && /* @__PURE__ */ o(
        "text",
        {
          x: g,
          y: m + y + 18,
          textAnchor: "middle",
          className: Je.dataLabel,
          children: t.title ?? ""
        }
      )
    ] })
  );
}
function $s(e) {
  const { pad: t, plotW: n, plotH: r, categories: a } = e, i = t.l + n / 2, d = t.t + r / 2, s = Math.min(n, r) / 2 - 24, l = Math.max(3, a.length), c = (p) => Ut(-90 + 360 * p / l);
  return { cx: i, cy: d, radius: s, angleFor: c, vertexFor: (p, g) => {
    const m = c(p);
    return [
      i + s * g * Math.cos(m),
      d + s * g * Math.sin(m)
    ];
  } };
}
function T$(e) {
  const { categories: t } = e, { cx: n, cy: r, vertexFor: a } = $s(e);
  return /* @__PURE__ */ z("g", { "data-chart-type": "radar-grid", "aria-hidden": "true", children: [
    [0.25, 0.5, 0.75, 1].map((d) => /* @__PURE__ */ o(
      "polygon",
      {
        points: t.map((s, l) => a(l, d).join(",")).join(" "),
        fill: "none",
        stroke: "var(--dx-border-color)",
        strokeWidth: 1
      },
      d
    )),
    t.map((d, s) => {
      const [l, c] = a(s, 1);
      return /* @__PURE__ */ o(
        "line",
        {
          x1: n,
          y1: r,
          x2: l,
          y2: c,
          stroke: "var(--dx-border-color)",
          strokeWidth: 1
        },
        d
      );
    })
  ] });
}
function C$(e, t, n, r, a) {
  const { categories: i, tooltipVisible: d, showTip: s, hideTip: l } = e, { cx: c, cy: u, radius: p, angleFor: g, vertexFor: m } = $s(e), y = e.scale.max || 1, h = (_) => r.find((f) => f.cat === _)?.val ?? 0, x = i.map((_, f) => {
    const b = Math.min(1, Math.max(0, h(_) / y)), [S, v] = m(f, b);
    return `${S},${v}`;
  }).join(" ");
  return Zt(
    n,
    t,
    /* @__PURE__ */ z(tt, { children: [
      /* @__PURE__ */ o(
        "polygon",
        {
          points: x,
          fill: a,
          fillOpacity: 0.25,
          stroke: a,
          strokeWidth: 2
        }
      ),
      i.map((_, f) => {
        const b = Math.min(1, Math.max(0, h(_) / y)), [S, v] = m(f, b), [N, w] = m(f, 1);
        return /* @__PURE__ */ z("g", { role: "listitem", children: [
          /* @__PURE__ */ o(
            "circle",
            {
              cx: S,
              cy: v,
              r: 3.5,
              fill: a,
              stroke: "var(--dx-surface-color)",
              strokeWidth: 1
            }
          ),
          /* @__PURE__ */ o(
            "circle",
            {
              cx: S,
              cy: v,
              r: 12,
              fill: "transparent",
              onMouseEnter: () => d && s(N, w, `${t.title ?? _}: ${h(_)}`),
              onMouseLeave: () => l(),
              onClick: () => {
                const $ = r.find((k) => k.cat === _);
                $ && e.handleClick(t, $.cat, $.val, $.item);
              },
              style: { cursor: "pointer" }
            }
          ),
          /* @__PURE__ */ o(
            "text",
            {
              x: c + (p + 14) * Math.cos(g(f)),
              y: u + (p + 14) * Math.sin(g(f)) + 4,
              textAnchor: "middle",
              className: Je.tickLabel,
              children: _
            }
          )
        ] }, _);
      })
    ] })
  );
}
function M$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, tooltipVisible: l, showTip: c, hideTip: u } = e, p = r, g = Math.max(1, ...p.map((h) => Number(h.val) || 0)), m = s / Math.max(1, p.length), y = i.l + d / 2;
  return Zt(
    n,
    t,
    p.map((h, x) => {
      const f = Math.max(0, Number(h.val) || 0) / g * d, b = p[x + 1], S = b ? Math.max(0, Number(b.val) || 0) / g * d : f * 0.7, v = i.t + x * m + 2, N = Math.max(4, m - 6), w = 1 - x * (0.45 / Math.max(1, p.length));
      return /* @__PURE__ */ z("g", { role: "listitem", children: [
        /* @__PURE__ */ o(
          "path",
          {
            d: `M ${y - f / 2} ${v} L ${y + f / 2} ${v} L ${y + S / 2} ${v + N} L ${y - S / 2} ${v + N} Z`,
            fill: a,
            fillOpacity: w,
            stroke: "var(--dx-surface-color)",
            strokeWidth: 1,
            onMouseEnter: () => l && c(y, v, `${t.title ?? h.cat}: ${jt(e, h.val)}`),
            onMouseLeave: () => u(),
            onClick: () => e.handleClick(t, h.cat, h.val, h.item),
            style: { cursor: "pointer" }
          }
        ),
        /* @__PURE__ */ z(
          "text",
          {
            x: y,
            y: v + N / 2 + 4,
            textAnchor: "middle",
            className: Je.dataLabel,
            children: [
              h.cat,
              " · ",
              jt(e, h.val)
            ]
          }
        )
      ] }, x);
    })
  );
}
function A$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, categories: l, tooltipVisible: c, showTip: u, hideTip: p } = e, g = [];
  t.data.forEach((b) => {
    const S = t.rowProperty ? String(b[t.rowProperty] ?? "") : "All";
    g.includes(S) || g.push(S);
  });
  const m = r.map((b) => b.val).filter((b) => Number.isFinite(b)), y = m.length ? Math.min(...m) : 0, h = m.length ? Math.max(...m) : 1, x = d / Math.max(1, l.length), _ = s / Math.max(1, g.length), f = (b) => Number.isFinite(b) ? h === y ? 0.6 : 0.15 + 0.85 * ((b - y) / (h - y)) : 0.06;
  return Zt(
    n,
    t,
    /* @__PURE__ */ z(tt, { children: [
      g.map((b, S) => /* @__PURE__ */ o(
        "text",
        {
          x: i.l - 8,
          y: i.t + S * _ + _ / 2 + 4,
          textAnchor: "end",
          className: Je.tickLabel,
          children: b
        },
        b
      )),
      r.map((b, S) => {
        const v = t.data[S], N = l.indexOf(b.cat), w = g.indexOf(
          t.rowProperty && v ? String(v[t.rowProperty] ?? "") : "All"
        );
        if (N < 0 || w < 0) return null;
        const $ = i.l + N * x, k = i.t + w * _;
        return /* @__PURE__ */ z("g", { role: "listitem", children: [
          /* @__PURE__ */ o(
            "rect",
            {
              x: $ + 1,
              y: k + 1,
              width: Math.max(1, x - 2),
              height: Math.max(1, _ - 2),
              fill: a,
              fillOpacity: f(b.val),
              onMouseEnter: () => c && u(
                $ + x / 2,
                k,
                `${t.title ?? b.cat}: ${jt(e, b.val)}`
              ),
              onMouseLeave: () => p(),
              onClick: () => e.handleClick(t, b.cat, b.val, b.item),
              style: { cursor: "pointer" }
            }
          ),
          t.labels?.visible && Number.isFinite(b.val) && /* @__PURE__ */ o(
            "text",
            {
              x: $ + x / 2,
              y: k + _ / 2 + 4,
              textAnchor: "middle",
              className: Je.dataLabel,
              children: jt(e, b.val)
            }
          )
        ] }, S);
      })
    ] })
  );
}
function D$(e, t, n, r, a) {
  const { xFor: i, yFor: d, categories: s } = e, l = new Map(s.map((m, y) => [m, y])), c = e.plotW / Math.max(1, s.length), u = Math.max(8, Math.min(28, c / 2 - 4)), p = t.upColor ?? a, g = t.downColor ?? "var(--dx-danger-color)";
  return Zt(
    n,
    t,
    r.map((m, y) => {
      const h = l.get(m.cat) ?? 0, x = i(h), _ = m.close ?? m.val, f = typeof m.open == "number" && !Number.isNaN(m.open) && typeof m.high == "number" && !Number.isNaN(m.high) && typeof m.low == "number" && !Number.isNaN(m.low) && typeof _ == "number" && !Number.isNaN(_), b = f && _ >= m.open, S = `${t.title ?? m.cat}: O ${m.open ?? "–"} H ${m.high ?? "–"} L ${m.low ?? "–"} C ${_}`;
      return /* @__PURE__ */ z("g", { role: "listitem", children: [
        f && t.type === "candlestick" && /* @__PURE__ */ z(tt, { children: [
          /* @__PURE__ */ o(
            "line",
            {
              x1: x,
              y1: d(m.high),
              x2: x,
              y2: d(m.low),
              stroke: b ? p : g,
              strokeWidth: 1.5
            }
          ),
          /* @__PURE__ */ o(
            "rect",
            {
              x: x - u / 2,
              y: d(Math.max(m.open, _)),
              width: u,
              height: Math.max(
                2,
                d(Math.min(m.open, _)) - d(Math.max(m.open, _))
              ),
              fill: b ? p : "none",
              stroke: b ? p : g,
              strokeWidth: 1.5
            }
          )
        ] }),
        f && t.type === "ohlc" && /* @__PURE__ */ z(tt, { children: [
          /* @__PURE__ */ o(
            "line",
            {
              x1: x,
              y1: d(m.high),
              x2: x,
              y2: d(m.low),
              stroke: a,
              strokeWidth: 1.5
            }
          ),
          /* @__PURE__ */ o(
            "line",
            {
              x1: x - u / 2,
              y1: d(m.open),
              x2: x,
              y2: d(m.open),
              stroke: a,
              strokeWidth: 1.5
            }
          ),
          /* @__PURE__ */ o(
            "line",
            {
              x1: x,
              y1: d(_),
              x2: x + u / 2,
              y2: d(_),
              stroke: a,
              strokeWidth: 1.5
            }
          )
        ] }),
        f && t.type === "highlow" && /* @__PURE__ */ o(
          "line",
          {
            x1: x,
            y1: d(m.high),
            x2: x,
            y2: d(m.low),
            stroke: a,
            strokeWidth: 2
          }
        ),
        !f && Po(x, d(_), a, t, 4),
        /* @__PURE__ */ o(
          "rect",
          {
            x: x - 14,
            y: d(_) - 14,
            width: 28,
            height: 28,
            fill: "transparent",
            onMouseEnter: () => e.tooltipVisible && e.showTip(x, d(_), S),
            onMouseLeave: () => e.hideTip(),
            onClick: () => e.handleClick(t, m.cat, _, m.item),
            style: { cursor: "pointer" }
          }
        ),
        t.labels?.visible && /* @__PURE__ */ o(
          "text",
          {
            x,
            y: d(_) - 8,
            textAnchor: "middle",
            className: Je.dataLabel,
            children: jt(e, _)
          }
        )
      ] }, y);
    })
  );
}
function I$(e, t, n, r, a) {
  const i = e.reduce((y, h) => y + Math.max(0, h.val), 0);
  if (e.length === 0 || i <= 0 || r <= 0 || a <= 0)
    return e.map(() => ({ x: t, y: n, w: 0, h: 0 }));
  const d = r * a / i, s = [], l = e.map((y, h) => ({ ...y, i: h }));
  let c = t, u = n, p = r, g = a;
  const m = (y, h) => {
    const x = y.reduce((b, S) => b + Math.max(0, S.val), 0) * d;
    if (x <= 0) return Number.POSITIVE_INFINITY;
    const _ = Math.max(...y.map((b) => Math.max(0, b.val))) * d, f = Math.min(...y.map((b) => Math.max(0, b.val))) * d;
    return Math.max(
      h * h * _ / (x * x),
      x * x / (h * h * (f || 1e-9))
    );
  };
  for (; l.length > 0; ) {
    const y = Math.min(p, g), h = [];
    let x = Number.POSITIVE_INFINITY;
    for (; l.length > 0; ) {
      const f = [...h, l[0]], b = m(f, y);
      if (b <= x)
        x = b, h.push(l.shift());
      else break;
    }
    h.length === 0 && h.push(l.shift());
    const _ = h.reduce((f, b) => f + Math.max(0, b.val), 0) * d;
    if (p >= g) {
      const f = _ / g;
      let b = u;
      for (const S of h) {
        const v = Math.max(0, S.val) * d / f;
        s[S.i] = { x: c, y: b, w: f, h: v }, b += v;
      }
      c += f, p -= f;
    } else {
      const f = _ / p;
      let b = c;
      for (const S of h) {
        const v = Math.max(0, S.val) * d / f;
        s[S.i] = { x: b, y: u, w: v, h: f }, b += v;
      }
      u += f, g -= f;
    }
  }
  return s;
}
function ll(e, t, n, r, a, i, d, s, l, c, u) {
  const p = e.colorFor, g = s.map((h) => ({
    cat: String(h[t.categoryProperty] ?? ""),
    val: Number(h[t.valueProperty]),
    item: h
  })), m = I$(g, r, a, i, d), y = t.childrenProperty ?? "children";
  g.forEach((h, x) => {
    const _ = m[x], f = s[x]?.[y], b = Array.isArray(f) ? f : [];
    if (b.length > 0 && l < 8) {
      ll(
        e,
        t,
        n,
        _.x,
        _.y,
        _.w,
        _.h,
        b,
        l + 1,
        c,
        u
      );
      return;
    }
    const S = c.n++;
    u.push({
      ...h,
      color: p(n + S, t),
      x: _.x,
      y: _.y,
      w: _.w,
      h: _.h
    });
  });
}
function z$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, tooltipVisible: l, showTip: c, hideTip: u } = e, p = { n: 0 }, g = [];
  return ll(
    e,
    t,
    n,
    i.l,
    i.t,
    d,
    s,
    t.data,
    0,
    p,
    g
  ), Zt(
    n,
    t,
    g.map(
      (m, y) => (
        // A zero or negative leaf still carries a stroke, so it painted as a
        // full-height line at the right edge of the grid rather than nothing.
        m.w < 1 || m.h < 1 ? null : /* @__PURE__ */ z("g", { role: "listitem", children: [
          /* @__PURE__ */ o(
            "rect",
            {
              x: m.x,
              y: m.y,
              width: Math.max(0, m.w),
              height: Math.max(0, m.h),
              fill: m.color,
              stroke: "var(--dx-surface-color)",
              strokeWidth: 1,
              onMouseEnter: () => l && c(
                m.x + m.w / 2,
                m.y,
                `${t.title ?? m.cat}: ${jt(e, m.val)}`
              ),
              onMouseLeave: () => u(),
              onClick: () => e.handleClick(t, m.cat, m.val, m.item),
              style: { cursor: "pointer" }
            }
          ),
          m.w > 28 && m.h > 18 && /* @__PURE__ */ o(
            "text",
            {
              x: m.x + m.w / 2,
              y: m.y + m.h / 2 + 4,
              textAnchor: "middle",
              className: Je.dataLabel,
              children: m.cat
            }
          )
        ] }, y)
      )
    )
  );
}
function L$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, tooltipVisible: l, showTip: c, hideTip: u } = e, p = r, g = (x) => Number.isFinite(x) ? Math.max(0, x) : 0, m = Math.max(1, ...p.map((x) => g(x.val))), y = s / Math.max(1, p.length), h = i.l + d / 2;
  return Zt(
    n,
    t,
    p.map((x, _) => {
      const f = g(x.val), b = f / m * d, S = p[_ + 1], v = S ? g(S.val) / m * d : b, N = i.t + _ * y + 2, w = Math.max(4, y - 6);
      return /* @__PURE__ */ z("g", { role: "listitem", children: [
        /* @__PURE__ */ o(
          "path",
          {
            d: `M ${h - b / 2} ${N} L ${h + b / 2} ${N} L ${h + v / 2} ${N + w} L ${h - v / 2} ${N + w} Z`,
            fill: a,
            fillOpacity: 0.9,
            stroke: "var(--dx-surface-color)",
            strokeWidth: 1,
            onMouseEnter: () => l && c(h, N, `${t.title ?? x.cat}: ${jt(e, f)}`),
            onMouseLeave: () => u(),
            onClick: () => e.handleClick(t, x.cat, x.val, x.item),
            style: { cursor: "pointer" }
          }
        ),
        /* @__PURE__ */ z(
          "text",
          {
            x: h,
            y: N + w / 2 + 4,
            textAnchor: "middle",
            className: Je.dataLabel,
            children: [
              x.cat,
              " · ",
              jt(e, f)
            ]
          }
        )
      ] }, _);
    })
  );
}
function P$(e, t, n, r, a) {
  const { categories: i, tooltipVisible: d, showTip: s, hideTip: l, series: c } = e, { vertexFor: u } = $s(e), p = (y) => {
    let h = 0;
    for (const x of c)
      if (x.type === "spider") {
        for (const _ of x.data)
          if (String(_[x.categoryProperty] ?? "") === y) {
            const f = Number(_[x.valueProperty]);
            Number.isNaN(f) || (h = Math.max(h, f));
          }
      }
    return h || 1;
  }, g = (y) => r.find((h) => h.cat === y)?.val ?? 0, m = i.map((y, h) => {
    const x = Math.min(1, Math.max(0, g(y) / p(y))), [_, f] = u(h, x);
    return `${_},${f}`;
  }).join(" ");
  return Zt(
    n,
    t,
    /* @__PURE__ */ z(tt, { children: [
      /* @__PURE__ */ o(
        "polygon",
        {
          points: m,
          fill: a,
          fillOpacity: 0.25,
          stroke: a,
          strokeWidth: t.lineWidth ?? 2,
          strokeDasharray: sl(t.dash)
        }
      ),
      i.map((y, h) => {
        const x = Math.min(1, Math.max(0, g(y) / p(y))), [_, f] = u(h, x), [b, S] = u(h, 1);
        return /* @__PURE__ */ z("g", { role: "listitem", children: [
          Po(_, f, a, t, 3.5),
          /* @__PURE__ */ o(
            "circle",
            {
              cx: _,
              cy: f,
              r: 12,
              fill: "transparent",
              onMouseEnter: () => d && s(b, S, `${t.title ?? y}: ${g(y)}`),
              onMouseLeave: () => l(),
              onClick: () => {
                const v = r.find((N) => N.cat === y);
                v && e.handleClick(t, v.cat, v.val, v.item);
              },
              style: { cursor: "pointer" }
            }
          ),
          t.labels?.visible && /* @__PURE__ */ o(
            "text",
            {
              x: b,
              y: S + 16,
              textAnchor: "middle",
              className: Je.dataLabel,
              children: jt(e, g(y))
            }
          ),
          /* @__PURE__ */ o(
            "text",
            {
              x: b,
              y: S + 4,
              textAnchor: "middle",
              className: Je.tickLabel,
              children: y
            }
          )
        ] }, y);
      })
    ] })
  );
}
function R$(e, t, n) {
  const { pad: r, plotW: a, plotH: i } = e, d = t.sourceProperty ?? "source", s = t.targetProperty ?? "target", l = t.data.map((E) => ({
    source: String(E[d] ?? ""),
    target: String(E[s] ?? ""),
    value: Number(E[t.valueProperty]),
    item: E
  })).filter(
    (E) => E.source && E.target && E.source !== E.target && E.value > 0
  ), c = [];
  for (const E of l)
    c.includes(E.source) || c.push(E.source), c.includes(E.target) || c.push(E.target);
  const u = /* @__PURE__ */ new Map();
  for (const E of l)
    u.has(E.target) || u.set(E.target, []), u.get(E.target).push(E.source);
  const p = /* @__PURE__ */ new Map(), g = (E, C) => {
    if (p.has(E)) return p.get(E);
    if (C.has(E)) return 0;
    C.add(E);
    const M = u.get(E) ?? [], T = M.length === 0 ? 0 : 1 + Math.max(...M.map((A) => g(A, C)));
    return C.delete(E), p.set(E, T), T;
  }, m = /* @__PURE__ */ new Map();
  for (const E of c) m.set(E, g(E, /* @__PURE__ */ new Set()));
  const y = Math.max(0, ...m.values()), h = Math.max(
    12,
    Math.min(28, a / Math.max(1, (y + 1) * 8))
  ), x = 10, _ = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  for (const E of l)
    f.set(E.source, (f.get(E.source) ?? 0) + E.value), _.set(E.target, (_.get(E.target) ?? 0) + E.value);
  const b = (E) => Math.max(_.get(E) ?? 0, f.get(E) ?? 0), S = /* @__PURE__ */ new Map();
  for (const E of c) {
    const C = m.get(E);
    S.set(C, (S.get(C) ?? 0) + b(E));
  }
  const v = Math.max(1, ...S.values()), N = (i - x * Math.max(0, c.length - 1)) / v, w = (E) => y === 0 ? r.l : r.l + E / y * (a - h), $ = [], k = /* @__PURE__ */ new Map(), I = /* @__PURE__ */ new Map();
  for (const E of c) {
    const C = m.get(E);
    I.has(C) || I.set(C, []), I.get(C).push(E);
  }
  for (const [E, C] of [...I.entries()].sort(
    (M, T) => M[0] - T[0]
  )) {
    let M = r.t;
    for (const T of C) {
      const A = Math.max(4, b(T) * N), R = {
        id: T,
        depth: E,
        total: b(T),
        x: w(E),
        w: h,
        y: M,
        h: A,
        color: e.colorFor(n + $.length, t)
      };
      $.push(R), k.set(T, R), M += A + x;
    }
  }
  const D = /* @__PURE__ */ new Map(), P = /* @__PURE__ */ new Map(), L = [];
  for (const E of l) {
    const C = k.get(E.source), M = k.get(E.target), T = Math.max(1, E.value * N), A = C.y + (D.get(E.source) ?? 0), R = M.y + (P.get(E.target) ?? 0);
    D.set(E.source, (D.get(E.source) ?? 0) + T), P.set(E.target, (P.get(E.target) ?? 0) + T), L.push({ source: C, target: M, value: E.value, y0: A, y1: R, h: T });
  }
  return { nodes: $, links: L };
}
function j$(e) {
  const t = e.source.x + e.source.w, n = e.target.x, r = (t + n) / 2;
  return `M ${t} ${e.y0} C ${r} ${e.y0}, ${r} ${e.y1}, ${n} ${e.y1} L ${n} ${e.y1 + e.h} C ${r} ${e.y1 + e.h}, ${r} ${e.y0 + e.h}, ${t} ${e.y0 + e.h} Z`;
}
function B$(e, t, n, r, a) {
  const { tooltipVisible: i, showTip: d, hideTip: s } = e, { nodes: l, links: c } = R$(e, t, n);
  return Zt(
    n,
    t,
    /* @__PURE__ */ z(tt, { children: [
      c.map((u, p) => /* @__PURE__ */ o(
        "path",
        {
          d: j$(u),
          fill: u.source.color,
          fillOpacity: 0.45,
          stroke: "none",
          onMouseEnter: () => i && d(
            (u.source.x + u.source.w + u.target.x) / 2,
            (u.y0 + u.y1) / 2,
            `${u.source.id} → ${u.target.id}: ${u.value}`
          ),
          onMouseLeave: () => s(),
          onClick: () => e.handleClick(
            t,
            `${u.source.id} → ${u.target.id}`,
            u.value,
            {
              source: u.source.id,
              target: u.target.id,
              value: u.value
            }
          ),
          style: { cursor: "pointer" }
        },
        `link-${p}`
      )),
      l.map((u) => /* @__PURE__ */ z("g", { role: "listitem", children: [
        /* @__PURE__ */ o(
          "rect",
          {
            x: u.x,
            y: u.y,
            width: u.w,
            height: u.h,
            fill: u.color,
            onMouseEnter: () => i && d(u.x + u.w / 2, u.y, `${u.id}: ${u.total}`),
            onMouseLeave: () => s(),
            onClick: () => e.handleClick(t, u.id, u.total, { id: u.id }),
            style: { cursor: "pointer" }
          }
        ),
        /* @__PURE__ */ o(
          "text",
          {
            x: u.depth === 0 ? u.x - 6 : u.x + u.w + 6,
            y: u.y + u.h / 2 + 4,
            textAnchor: u.depth === 0 ? "end" : "start",
            className: Je.dataLabel,
            children: u.id
          }
        )
      ] }, u.id))
    ] })
  );
}
function F$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, tooltipVisible: l, showTip: c, hideTip: u } = e, p = r.map((I) => ({ x: Number(I.cat), y: I.val })).filter((I) => !Number.isNaN(I.x) && !Number.isNaN(I.y));
  if (p.length === 0) return null;
  let g = Math.min(...p.map((I) => I.x)), m = Math.max(...p.map((I) => I.x)), y = Math.min(...p.map((I) => I.y)), h = Math.max(...p.map((I) => I.y));
  g === m && (g -= 0.5, m += 0.5), y === h && (y -= 0.5, h += 0.5);
  const x = Math.max(4, Math.floor(t.resolution ?? 28)), _ = Array.from(
    { length: x + 1 },
    () => Array.from({ length: x + 1 }, () => 0)
  );
  for (const I of p) {
    const D = Math.max(
      0,
      Math.min(x, Math.round((I.x - g) / (m - g) * x))
    ), P = Math.max(
      0,
      Math.min(x, Math.round((I.y - y) / (h - y) * x))
    );
    _[P][D] += 1;
  }
  let f = 0;
  for (const I of _) for (const D of I) f = Math.max(f, D);
  if (f <= 0) return null;
  const b = Math.max(1, Math.floor(t.levels ?? 5)), S = Array.from(
    { length: b },
    (I, D) => f * (D + 1) / (b + 1)
  ), v = d / x, N = s / x, w = i.l, $ = i.t, k = (I) => {
    const D = [], P = (E, C) => _[C]?.[E] ?? 0, L = (E, C, M, T) => T === M ? (E + C) / 2 : E + (I - M) / (T - M) * (C - E);
    for (let E = 0; E < x; E++)
      for (let C = 0; C < x; C++) {
        const M = P(C, E), T = P(C + 1, E), A = P(C, E + 1), R = P(C + 1, E + 1), W = w + C * v, te = $ + E * N, ne = L(W, W + v, M, T), F = L(W, W + v, A, R), U = L(te, te + N, M, A), ie = L(te, te + N, T, R), X = (M >= I ? 8 : 0) | (T >= I ? 4 : 0) | (R >= I ? 2 : 0) | (A >= I ? 1 : 0), j = [ne, te], Y = [F, te + N], fe = [W, U], re = [W + v, ie], ge = (J, be) => {
          D.push([J[0], J[1], be[0], be[1]]);
        };
        switch (X) {
          case 1:
          case 14:
            ge(fe, Y);
            break;
          case 2:
          case 13:
            ge(Y, re);
            break;
          case 3:
          case 12:
            ge(fe, re);
            break;
          case 4:
          case 11:
            ge(j, re);
            break;
          case 6:
          case 9:
            ge(j, Y);
            break;
          case 7:
          case 8:
            ge(j, fe);
            break;
          case 5: {
            (M + T + A + R) / 4 >= I ? (ge(j, fe), ge(Y, re)) : (ge(j, re), ge(fe, Y));
            break;
          }
          case 10: {
            (M + T + A + R) / 4 >= I ? (ge(j, re), ge(fe, Y)) : (ge(j, fe), ge(Y, re));
            break;
          }
        }
      }
    return D;
  };
  return Zt(
    n,
    t,
    S.map((I, D) => {
      const P = k(I);
      if (P.length === 0) return null;
      const L = P.map(([C, M, T, A]) => `M ${C} ${M} L ${T} ${A}`).join(" "), E = e.colorFor(n + D, t);
      return /* @__PURE__ */ z("g", { role: "listitem", children: [
        /* @__PURE__ */ o("path", { d: L, fill: "none", stroke: E, strokeWidth: 1.5 }),
        /* @__PURE__ */ o(
          "path",
          {
            d: L,
            fill: "none",
            stroke: "transparent",
            strokeWidth: 12,
            onMouseEnter: () => l && c(
              w + d / 2,
              $ + 8,
              `${t.title ?? "Density"} ≥ ${Math.round(I * 100) / 100}`
            ),
            onMouseLeave: () => u(),
            onClick: () => e.handleClick(t, `level ${D + 1}`, I, { threshold: I }),
            style: { cursor: "pointer" }
          }
        )
      ] }, D);
    })
  );
}
function H$(e, t, n) {
  const r = Do(t), a = e.colorFor(n, t);
  switch (t.type) {
    case "pie":
    case "donut":
      return $$(e, t, n, r);
    case "scatter":
    case "bubble":
      return S$(e, t, n, r, a);
    case "line":
    case "area":
      return al(e, t, n, r, a);
    case "gauge":
      return E$(e, t, n, r, a);
    case "radar":
      return C$(e, t, n, r, a);
    case "funnel":
      return M$(e, t, n, r, a);
    case "heatmap":
      return A$(e, t, n, r, a);
    case "candlestick":
    case "ohlc":
    case "highlow":
      return D$(e, t, n, r, a);
    case "trendline":
    case "movingaverage":
      return k$(e, t, n, a);
    case "treemap":
      return z$(e, t, n);
    case "pyramid":
      return L$(e, t, n, r, a);
    case "spider":
      return P$(e, t, n, r, a);
    case "sankey":
      return B$(e, t, n);
    case "contour":
      return F$(e, t, n, r);
    default:
      return O$(e, t, n, r, a);
  }
}
function zO({
  series: e,
  width: t = 600,
  height: n = 400,
  valueAxis: r,
  categoryAxis: a,
  showLegend: i = !0,
  stacked100Percent: d = !1,
  tooltipVisible: s = !0,
  onSeriesClick: l,
  ariaLabel: c = "Chart",
  className: u
}) {
  const [p, g] = V(
    null
  ), m = oe(null), y = typeof t == "string" || typeof n == "string", [h, x] = V({
    w: typeof t == "number" ? t : 600,
    h: typeof n == "number" ? n : 400
  });
  ve(() => {
    if (!y || !m.current) return;
    const F = m.current, U = () => {
      const X = F.clientWidth || 600, j = F.clientHeight || 400;
      x({ w: X, h: j });
    };
    U();
    const ie = new ResizeObserver(U);
    return ie.observe(F), () => ie.disconnect();
  }, [y]);
  const _ = typeof t == "number" ? t : h.w, f = typeof n == "number" ? n : h.h, b = Ee(() => {
    const F = /* @__PURE__ */ new Set();
    for (const U of e)
      for (const ie of U.data) F.add(String(ie[U.categoryProperty] ?? ""));
    return [...F];
  }, [e]), S = Ee(() => {
    if (!d) return e;
    const F = /* @__PURE__ */ new Map();
    for (const U of e)
      if (U.stack)
        for (const ie of U.data) {
          const X = `${U.stack}\0${String(ie[U.categoryProperty] ?? "")}`, j = Number(ie[U.valueProperty]);
          Number.isNaN(j) || F.set(X, (F.get(X) ?? 0) + j);
        }
    return e.map((U) => U.stack ? {
      ...U,
      data: U.data.map((ie) => {
        const X = `${U.stack}\0${String(ie[U.categoryProperty] ?? "")}`, j = F.get(X) ?? 0, Y = Number(ie[U.valueProperty]);
        return {
          ...ie,
          [U.valueProperty]: j > 0 && !Number.isNaN(Y) ? Y / j * 100 : 0
        };
      })
    } : U);
  }, [e, d]), v = Ee(() => {
    const F = S.flatMap(
      (ie) => ie.data.flatMap((X) => [
        Number(X[ie.valueProperty]),
        ...ie.openProperty ? [Number(X[ie.openProperty])] : [],
        ...ie.highProperty ? [Number(X[ie.highProperty])] : [],
        ...ie.lowProperty ? [Number(X[ie.lowProperty])] : [],
        ...ie.closeProperty ? [Number(X[ie.closeProperty])] : [],
        // A range series is drawn between min and max, so both ends belong to
        // the domain — Radzen merges them (`RadzenRangeColumnSeries.razor.cs`).
        ...ie.minProperty ? [Number(X[ie.minProperty])] : [],
        ...ie.maxProperty ? [Number(X[ie.maxProperty])] : []
      ])
    ).filter((ie) => !Number.isNaN(ie)), U = /* @__PURE__ */ new Map();
    for (const ie of S) {
      if (!ie.stack) continue;
      let X = U.get(ie.stack);
      X || U.set(ie.stack, X = /* @__PURE__ */ new Map());
      for (const j of ie.data) {
        const Y = String(j[ie.categoryProperty] ?? ""), fe = Number(j[ie.valueProperty]);
        Number.isNaN(fe) || X.set(Y, (X.get(Y) ?? 0) + fe);
      }
    }
    for (const ie of U.values()) F.push(...ie.values());
    return F;
  }, [S]), N = { t: 16, r: 16, b: 40, l: 56 }, w = _ - N.l - N.r, $ = f - N.t - N.b, k = S.some((F) => F.stack ? !0 : F.minProperty && F.maxProperty ? !1 : _$.has(F.type)), I = r?.min ?? (v.length ? k ? Math.min(0, ...v) : Math.min(...v) : 0), D = r?.max ?? (v.length ? Math.max(...v) : 10), P = Ee(
    () => x$(I, D, r?.step, b$($)),
    [I, D, r?.step, $]
  ), L = w / Math.max(1, b.length), E = (F) => N.l + (F + 0.5) * L, C = (F) => N.t + (1 - (F - P.min) / (P.max - P.min || 1)) * $, M = (F, U) => U.color ?? Ao[F % Ao.length], T = r?.format ?? Oo, A = a?.format ?? ((F) => F), R = e.flatMap(
    (F, U) => F.type === "pie" || F.type === "donut" ? Do(F).map((ie, X) => ({
      key: `${U}-${X}`,
      label: ie.cat,
      color: rl(F, X)
    })) : [
      {
        key: `${U}`,
        label: F.title ?? `Series ${U + 1}`,
        color: M(U, F)
      }
    ]
  ), W = e.some((F) => ol.has(F.type)), te = e.some((F) => m$.has(F.type)), ne = {
    categories: b,
    scale: P,
    pad: N,
    plotW: w,
    plotH: $,
    xFor: E,
    yFor: C,
    fmt: T,
    colorFor: M,
    tooltipVisible: s,
    percent: d,
    showTip: (F, U, ie) => g({ x: F, y: U, text: ie }),
    hideTip: () => g(null),
    handleClick: (F, U, ie, X) => l?.({
      seriesTitle: F.title ?? "",
      category: U,
      value: ie,
      item: X
    }),
    series: S
  };
  return /* @__PURE__ */ o(
    "div",
    {
      ref: m,
      style: {
        width: typeof t == "string" ? t : void 0,
        height: typeof n == "string" ? n : void 0
      },
      children: /* @__PURE__ */ z(
        "figure",
        {
          className: [Je.root, u].filter(Boolean).join(" "),
          role: "img",
          "aria-label": c,
          "aria-describedby": `${c.replace(/\s+/g, "-")}-table`,
          children: [
            /* @__PURE__ */ z(
              "svg",
              {
                width: _,
                height: f,
                className: Je.svg,
                role: "presentation",
                children: [
                  W && r?.gridlines !== !1 && P.ticks.map((F) => /* @__PURE__ */ o(
                    "line",
                    {
                      x1: N.l,
                      x2: N.l + w,
                      y1: C(F),
                      y2: C(F),
                      className: Je.gridline
                    },
                    F
                  )),
                  te && a?.gridlines && b.map((F, U) => /* @__PURE__ */ o(
                    "line",
                    {
                      x1: E(U),
                      x2: E(U),
                      y1: N.t,
                      y2: N.t + $,
                      className: Je.gridline
                    },
                    U
                  )),
                  W && P.ticks.map((F) => /* @__PURE__ */ o(
                    "text",
                    {
                      x: N.l - 8,
                      y: C(F) + 4,
                      textAnchor: "end",
                      className: Je.tickLabel,
                      children: d ? `${T(F)}%` : T(F)
                    },
                    F
                  )),
                  te && b.map((F, U) => /* @__PURE__ */ o(
                    "text",
                    {
                      x: E(U),
                      y: N.t + $ + 16,
                      textAnchor: "middle",
                      className: Je.tickLabel,
                      children: A(F)
                    },
                    F
                  )),
                  W && r?.title && /* @__PURE__ */ o(
                    "text",
                    {
                      x: 12,
                      y: N.t + $ / 2,
                      textAnchor: "middle",
                      transform: `rotate(-90,12,${N.t + $ / 2})`,
                      className: Je.axisTitle,
                      children: r.title
                    }
                  ),
                  te && a?.title && /* @__PURE__ */ o(
                    "text",
                    {
                      x: N.l + w / 2,
                      y: f - 4,
                      textAnchor: "middle",
                      className: Je.axisTitle,
                      children: a.title
                    }
                  ),
                  (e.some((F) => F.type === "radar") || e.some((F) => F.type === "spider")) && T$(ne),
                  S.map((F, U) => H$(ne, F, U))
                ]
              }
            ),
            p && /* @__PURE__ */ o(
              "div",
              {
                className: Je.tooltip,
                style: { left: p.x, top: p.y - 28 },
                children: p.text
              }
            ),
            i && /* @__PURE__ */ o("div", { className: Je.legend, children: R.map((F) => /* @__PURE__ */ z("span", { className: Je.legendItem, children: [
              /* @__PURE__ */ o(
                "span",
                {
                  className: Je.swatch,
                  style: { backgroundColor: F.color },
                  "aria-hidden": "true"
                }
              ),
              F.label
            ] }, F.key)) }),
            /* @__PURE__ */ z(
              "table",
              {
                className: Je.visuallyHidden,
                id: `${c.replace(/\s+/g, "-")}-table`,
                children: [
                  /* @__PURE__ */ o("caption", { children: c }),
                  /* @__PURE__ */ o("thead", { children: /* @__PURE__ */ z("tr", { children: [
                    /* @__PURE__ */ o("th", { children: "Series" }),
                    /* @__PURE__ */ o("th", { children: "Category" }),
                    /* @__PURE__ */ o("th", { children: "Value" })
                  ] }) }),
                  /* @__PURE__ */ o("tbody", { children: e.map(
                    (F) => F.data.map((U, ie) => /* @__PURE__ */ z("tr", { children: [
                      /* @__PURE__ */ o("td", { children: F.title ?? "" }),
                      /* @__PURE__ */ o("td", { children: F.rowProperty ? `${String(U[F.rowProperty] ?? "")} / ${String(U[F.categoryProperty] ?? "")}` : String(U[F.categoryProperty] ?? "") }),
                      /* @__PURE__ */ o("td", { children: String(U[F.valueProperty] ?? "") })
                    ] }, `${F.title}-${ie}`))
                  ) })
                ]
              }
            )
          ]
        }
      )
    }
  );
}
function LO({ query: e, children: t }) {
  return Lo(e) ? /* @__PURE__ */ o(tt, { children: t }) : null;
}
function PO({ children: e, className: t }) {
  return /* @__PURE__ */ o("div", { role: "status", "aria-live": "polite", className: t, children: e });
}
function RO() {
  const e = oe(null);
  return ve(() => {
    const t = document.createElement("div");
    return t.setAttribute("role", "status"), t.setAttribute("aria-live", "polite"), Object.assign(t.style, {
      position: "absolute",
      width: "1px",
      height: "1px",
      padding: "0",
      margin: "-1px",
      overflow: "hidden",
      clip: "rect(0, 0, 0, 0)",
      whiteSpace: "nowrap",
      border: "0"
    }), document.body.appendChild(t), e.current = t, () => {
      t.remove(), e.current = null;
    };
  }, []), K((t) => {
    const n = e.current;
    n && (n.textContent = t);
  }, []);
}
export {
  SS as AIChat,
  $h as ALERT_ICON,
  VS as Accordion,
  AS as Alert,
  kS as ArcGauge,
  ZS as AutoComplete,
  PS as AutoGrid,
  KS as Avatar,
  K$ as Badge,
  IO as Barcode,
  jS as Body,
  xO as Breadcrumb,
  cn as Button,
  q$ as Card,
  $O as Carousel,
  zO as Chart,
  yu as CheckBox,
  QS as CheckBoxList,
  V$ as Chip,
  sO as ColorPicker,
  zS as Column,
  mO as ContextMenuProvider,
  Lr as DEFAULT_OPERATOR_BY_TYPE,
  Av as DEFAULT_PALETTE,
  fS as DataFilter,
  pS as DataGrid,
  hS as DataList,
  aO as DatePicker,
  La as Dialog,
  bS as DialogProvider,
  XS as DropDown,
  pO as DropZone,
  Z$ as EmptyState,
  Aa as FILTER_OPERATORS,
  bO as FabMenu,
  dr as Field,
  Q$ as Fieldset,
  hy as Footer,
  tS as Form,
  J$ as FormField,
  TO as Gantt,
  gy as Header,
  TS as HtmlEditor,
  Ce as Icon,
  co as Input,
  mS as Label,
  RS as Layout,
  $S as LinearGauge,
  vO as Link,
  JS as ListBox,
  PO as LiveRegion,
  OS as Login,
  ES as Markdown,
  rO as Mask,
  LO as MediaQuery,
  Fw as Menu,
  el as MenuItem,
  oO as Numeric,
  Xc as Pager,
  gO as PanelMenu,
  _O as PanelMenuItem,
  Gf as Password,
  OO as PickList,
  CO as Pivot,
  MS as PopupProvider,
  yO as ProfileMenu,
  FS as Progress,
  DO as QRCode,
  NS as RadialGauge,
  eO as RadioButtonList,
  wS as RangeNavigator,
  lO as Rating,
  IS as Row,
  EO as Scheduler,
  dO as SecurityCode,
  Or as Select,
  tO as SelectBar,
  Ty as Sidebar,
  BS as SidebarToggle,
  uO as SignaturePad,
  DS as Skeleton,
  iO as Slider,
  nO as SplitButton,
  kO as Splitter,
  LS as Stack,
  Y$ as Stat,
  wO as Steps,
  _S as Switch,
  X$ as Table,
  GS as Tabs,
  Pa as Text,
  YS as TextArea,
  xs as TextBox,
  HS as ThemeToggle,
  cO as TimeSpanPicker,
  MO as Timeline,
  vS as ToastProvider,
  NO as Toc,
  Ky as ToggleButton,
  gS as Tooltip,
  SO as Tree,
  fO as Upload,
  AO as VirtualGrid,
  od as aggregateValue,
  Ia as applyFilters,
  rd as applyGridState,
  Ls as collectGroupKeys,
  ir as columnValue,
  iS as compare,
  dS as custom,
  ed as cycleSort,
  Rs as defaultOperatorForType,
  rS as email,
  ba as formatMasked,
  So as formatValue,
  WS as getAppearance,
  $o as getByPath,
  US as getTheme,
  Zc as groupItems,
  G$ as iconNames,
  Da as matchesFilters,
  aS as maxLength,
  sS as minLength,
  nd as paginate,
  oS as pattern,
  lS as range,
  Lp as renderMarkdown,
  nS as required,
  cS as requiredTrue,
  Ma as resolveVariant,
  Ts as runValidators,
  Zy as setAppearance,
  Xy as setTheme,
  eo as shadeClass,
  xc as sortItems,
  td as sortedItems,
  ga as subscribe,
  sd as toCsv,
  mc as toFilterString,
  bc as toODataFilterString,
  hO as useContextMenu,
  yS as useDialog,
  eS as useFormContext,
  uS as useFormField,
  RO as useLiveRegion,
  Lo as useMediaQuery,
  CS as usePopup,
  qS as useThemeService,
  xS as useToast
};
