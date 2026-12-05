import { jsx as o, jsxs as z, Fragment as tt } from "react/jsx-runtime";
import { forwardRef as ct, useId as ft, isValidElement as qt, cloneElement as hs, useState as K, useRef as ae, useEffect as we, useCallback as q, useMemo as Ee, useContext as An, createContext as dr, Fragment as ms, useLayoutEffect as Jr, useImperativeHandle as Do, Children as to } from "react";
function eo(e) {
  return e == null || e === "default" || e === "medium" ? null : `shade-${e}`;
}
const cl = "_button_1lck5_1", dl = "_filled_1lck5_36", ul = "_flat_1lck5_55", fl = "_outlined_1lck5_58", pl = "_text_1lck5_63", hl = "_loading_1lck5_506", ml = "_spinner_1lck5_509", _l = "_xs_1lck5_525", gl = "_sm_1lck5_531", yl = "_md_1lck5_537", bl = "_lg_1lck5_543", xl = "_xl_1lck5_549", vl = "_iconOnly_1lck5_555", wl = "_fullWidth_1lck5_585", In = {
  button: cl,
  filled: dl,
  flat: ul,
  outlined: fl,
  text: pl,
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
  loading: hl,
  spinner: ml,
  "dx-spin": "_dx-spin_1lck5_1",
  xs: _l,
  sm: gl,
  md: yl,
  lg: bl,
  xl,
  iconOnly: vl,
  fullWidth: wl
};
function kl(e, t) {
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
      visible: f = !0,
      className: p,
      disabled: g,
      children: h,
      ...y
    } = t;
    if (f === !1) return null;
    const m = kl(r, a), _ = m.style === "light" || m.style === "dark" ? null : eo(i), u = [
      In.button,
      In[m.variant],
      In[`style-${m.style}`],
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
      h
    ] }), E = t.href;
    if (E != null) {
      const { onClick: w, ...$ } = y, k = g || c;
      return /* @__PURE__ */ o(
        "a",
        {
          ref: n,
          href: E,
          className: u,
          "aria-disabled": k || void 0,
          "aria-busy": c || void 0,
          onClick: (P) => {
            if (k) {
              P.preventDefault();
              return;
            }
            w?.(P);
          },
          ...$,
          children: b
        }
      );
    }
    const { type: x = "button", ...N } = y;
    return /* @__PURE__ */ o(
      "button",
      {
        ref: n,
        type: x,
        className: u,
        disabled: g || c,
        "aria-busy": c || void 0,
        ...N,
        children: b
      }
    );
  }
), Nl = "_card_d1fpm_1", $l = "_elevated_d1fpm_8", Sl = "_filled_d1fpm_12", Ol = "_outlined_d1fpm_17", El = "_interactive_d1fpm_21", Cl = "_text_d1fpm_29", Tl = "_header_d1fpm_45", Ml = "_body_d1fpm_52", Al = "_footer_d1fpm_62", Mr = {
  card: Nl,
  elevated: $l,
  filled: Sl,
  outlined: Ol,
  interactive: El,
  text: Cl,
  header: Tl,
  body: Ml,
  footer: Al
}, B$ = ct(function({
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
  const f = t === "interactive";
  return (
    // Interactivity is conditional on variant="interactive" (role + tabIndex
    // travel together); static analysis cannot see that.
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    /* @__PURE__ */ z(
      "div",
      {
        ref: c,
        role: f ? "button" : void 0,
        tabIndex: f ? 0 : void 0,
        onKeyDown: (p) => {
          s?.(p), !(!f || p.key !== "Enter" && p.key !== " ") && (p.preventDefault(), p.currentTarget.click());
        },
        className: [Mr.card, Mr[t], a].filter(Boolean).join(" "),
        ...l,
        children: [
          n != null && /* @__PURE__ */ o("div", { className: Mr.header, children: n }),
          /* @__PURE__ */ o("div", { className: Mr.body, children: d }),
          r != null && /* @__PURE__ */ o("div", { className: Mr.footer, children: r })
        ]
      }
    )
  );
});
function Ta(e, t = "filled") {
  return e === "filled" || e === "flat" || e === "outlined" || e === "text" ? e : t;
}
const Dl = "_badge_1t0as_1", Il = "_xs_1t0as_21", zl = "_sm_1t0as_26", Ll = "_md_1t0as_31", Pl = "_lg_1t0as_36", Rl = "_xl_1t0as_41", jl = "_neutral_1t0as_47", Bl = "_primary_1t0as_52", Fl = "_secondary_1t0as_61", Hl = "_light_1t0as_66", Ul = "_base_1t0as_71", ql = "_dark_1t0as_76", Wl = "_info_1t0as_81", Kl = "_success_1t0as_86", Gl = "_warning_1t0as_95", Vl = "_danger_1t0as_104", Yl = "_filled_1t0as_111", Xl = "_outlined_1t0as_161", Zl = "_text_1t0as_213", Ar = {
  badge: Dl,
  xs: Il,
  sm: zl,
  md: Ll,
  lg: Pl,
  xl: Rl,
  neutral: jl,
  primary: Bl,
  secondary: Fl,
  light: Hl,
  base: Ul,
  dark: ql,
  info: Wl,
  success: Kl,
  warning: Gl,
  danger: Vl,
  filled: Yl,
  outlined: Xl,
  text: Zl,
  "shade-lighter": "_shade-lighter_1t0as_486",
  "shade-light": "_shade-light_1t0as_486",
  "shade-dark": "_shade-dark_1t0as_494",
  "shade-darker": "_shade-darker_1t0as_498"
}, F$ = ct(function({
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
  const f = t, p = Ta(n, "filled"), g = eo(r);
  return /* @__PURE__ */ o(
    "span",
    {
      ref: c,
      className: [
        Ar.badge,
        Ar[a],
        Ar[f],
        Ar[p],
        g ? Ar[g] : null,
        i
      ].filter(Boolean).join(" "),
      ...l,
      children: s
    }
  );
}), Jl = "_icon_vn4jx_5", Ql = "_xs_vn4jx_24", ei = "_sm_vn4jx_28", ti = "_md_vn4jx_23", ni = "_lg_vn4jx_36", ri = "_xl_vn4jx_40", Ss = {
  icon: Jl,
  xs: Ql,
  sm: ei,
  md: ti,
  lg: ni,
  xl: ri
}, H$ = [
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
], Te = ct(function({ icon: t, size: n, color: r, className: a, style: i, ...d }, s) {
  const l = typeof n == "string";
  return /* @__PURE__ */ o(
    "span",
    {
      ref: s,
      className: [Ss.icon, l ? Ss[n] : null, a].filter(Boolean).join(" "),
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
}), oi = "_chip_pwkl6_1", si = "_disabled_pwkl6_16", ai = "_remove_pwkl6_20", Ho = {
  chip: oi,
  disabled: si,
  remove: ai
};
function U$({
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
      className: [Ho.chip, r ? Ho.disabled : null, a].filter(Boolean).join(" "),
      children: [
        t ? /* @__PURE__ */ o(Te, { icon: t, size: 14 }) : null,
        /* @__PURE__ */ o("span", { children: e }),
        n ? /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Ho.remove,
            "aria-label": "Remove",
            disabled: r,
            onClick: n,
            children: /* @__PURE__ */ o(Te, { icon: "close", size: 12 })
          }
        ) : null
      ]
    }
  );
}
const li = "_stat_sjin9_1", ii = "_label_sjin9_8", ci = "_row_sjin9_16", di = "_value_sjin9_22", ui = "_delta_sjin9_28", fi = "_success_sjin9_33", pi = "_danger_sjin9_37", hi = "_neutral_sjin9_41", mi = "_hint_sjin9_45", er = {
  stat: li,
  label: ii,
  row: ci,
  value: di,
  delta: ui,
  success: fi,
  danger: pi,
  neutral: hi,
  hint: mi
}, q$ = ct(function({ label: t, value: n, delta: r, deltaTone: a = "neutral", hint: i, className: d, ...s }, l) {
  return /* @__PURE__ */ z(
    "div",
    {
      ref: l,
      className: [er.stat, d].filter(Boolean).join(" "),
      ...s,
      children: [
        /* @__PURE__ */ o("div", { className: er.label, children: t }),
        /* @__PURE__ */ z("div", { className: er.row, children: [
          /* @__PURE__ */ o("div", { className: er.value, children: n }),
          r != null && /* @__PURE__ */ o("div", { className: [er.delta, er[a]].join(" "), children: r })
        ] }),
        i != null && /* @__PURE__ */ o("div", { className: er.hint, children: i })
      ]
    }
  );
}), _i = "_wrap_1s5ww_1", gi = "_table_1s5ww_8", yi = "_caption_1s5ww_14", bi = "_selected_1s5ww_51", xi = "_none_1s5ww_55", vi = "_horizontal_1s5ww_61", wi = "_vertical_1s5ww_71", ki = "_alternating_1s5ww_89", Ni = "_start_1s5ww_93", $i = "_center_1s5ww_97", Si = "_end_1s5ww_101", Oi = "_empty_1s5ww_105", zn = {
  wrap: _i,
  table: gi,
  caption: yi,
  selected: bi,
  none: xi,
  horizontal: vi,
  vertical: wi,
  alternating: ki,
  start: Ni,
  center: $i,
  end: Si,
  empty: Oi
};
function W$({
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
  visible: f = !0
}) {
  if (f === !1) return null;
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
              children: e.map((h) => /* @__PURE__ */ o(
                "td",
                {
                  className: h.align != null ? zn[h.align] : void 0,
                  children: h.render != null ? h.render(g) : g[h.key]
                },
                h.key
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
const Ei = "_emptyState_1swxw_1", Ci = "_icon_1swxw_13", Ti = "_title_1swxw_18", Mi = "_description_1swxw_24", Ai = "_action_1swxw_30", Dr = {
  emptyState: Ei,
  icon: Ci,
  title: Ti,
  description: Mi,
  action: Ai
};
function K$({
  icon: e,
  title: t,
  description: n,
  action: r,
  className: a,
  visible: i = !0
}) {
  return i === !1 ? null : /* @__PURE__ */ z("div", { className: [Dr.emptyState, a].filter(Boolean).join(" "), children: [
    e != null && /* @__PURE__ */ o("div", { className: Dr.icon, children: e }),
    /* @__PURE__ */ o("div", { className: Dr.title, children: t }),
    n != null && /* @__PURE__ */ o("div", { className: Dr.description, children: n }),
    r != null && /* @__PURE__ */ o("div", { className: Dr.action, children: r })
  ] });
}
const Di = "_field_149oz_1", Ii = "_label_149oz_8", zi = "_required_149oz_14", Li = "_hint_149oz_19", Pi = "_error_149oz_24", Ir = {
  field: Di,
  label: Ii,
  required: zi,
  hint: Li,
  error: Pi
};
function cr({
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
  const c = r ?? a, f = ft(), p = ft(), g = ft();
  if (l === !1) return null;
  const h = i != null ? p : c != null ? g : null, y = typeof d == "function" ? d({ inputId: f, hintId: g, errorId: p }) : d, m = qt(y) && typeof y.props.id == "string" ? y.props.id : void 0, v = m ?? t ?? f, _ = qt(y) && (h != null || m == null && typeof y.type == "string"), u = m != null || t != null || _, b = _ && qt(y) ? hs(y, {
    id: v,
    "aria-describedby": h != null ? [
      y.props["aria-describedby"],
      h
    ].filter((E) => typeof E == "string").join(" ") || void 0 : y.props["aria-describedby"],
    "aria-invalid": i != null ? !0 : y.props["aria-invalid"]
  }) : y;
  return /* @__PURE__ */ z("div", { className: [Ir.field, s].filter(Boolean).join(" "), children: [
    e != null && /* @__PURE__ */ z(
      "label",
      {
        className: Ir.label,
        htmlFor: u ? v : void 0,
        children: [
          e,
          n === !0 && /* @__PURE__ */ o("span", { className: Ir.required, "aria-hidden": "true", children: "*" })
        ]
      }
    ),
    b,
    i != null ? /* @__PURE__ */ o("div", { id: p, className: Ir.error, "aria-live": "polite", children: i }) : c != null ? /* @__PURE__ */ o("div", { id: g, className: Ir.hint, children: c }) : null
  ] });
}
const Ri = "_formfield_1s44e_1", ji = "_content_1s44e_8", Bi = "_floating_1s44e_43", Fi = "_label_1s44e_111", Hi = "_start_1s44e_132", Ui = "_required_1s44e_169", qi = "_end_1s44e_175", Wi = "_filled_1s44e_192", Ki = "_flat_1s44e_199", Gi = "_helper_1s44e_206", Vi = "_invalid_1s44e_211", Sn = {
  formfield: Ri,
  content: ji,
  floating: Bi,
  label: Fi,
  start: Hi,
  required: Ui,
  end: qi,
  filled: Wi,
  flat: Ki,
  helper: Gi,
  invalid: Vi
};
function G$({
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
  className: f,
  visible: p = !0
}) {
  const g = ft(), h = ft();
  if (p === !1) return null;
  const y = a ?? g, m = typeof c == "function" ? c({
    inputId: y
  }) : c, v = qt(m) ? m.type : null, _ = typeof v == "string", u = qt(m) && typeof v != "symbol", b = qt(m) ? m.props : null, E = typeof b?.id == "string" ? b.id : void 0, x = _ && qt(m) ? m.type.toLowerCase() : null, N = x != null && (x === "input" ? typeof b?.type != "string" || b.type.toLowerCase() !== "hidden" : x === "button" || x === "meter" || x === "output" || x === "progress" || x === "select" || x === "textarea"), w = u && (r != null || s || E == null && N), $ = E != null || a != null || w, k = x === "input" && typeof b?.type == "string" ? b.type.toLowerCase() : null, P = x === "textarea" || x === "input" && (k == null || [
    "text",
    "search",
    "url",
    "tel",
    "email",
    "password",
    "number"
  ].includes(k)), A = w && qt(m) ? hs(
    m,
    {
      id: E ?? y,
      ...i && P && b?.placeholder == null ? { placeholder: " " } : {},
      ...r != null ? {
        "aria-describedby": [
          b?.["aria-describedby"],
          h
        ].filter((D) => typeof D == "string").join(" ")
      } : {},
      ...s ? {
        "aria-invalid": !0
      } : {}
    }
  ) : m, L = e != null ? /* @__PURE__ */ z(
    "label",
    {
      className: Sn.label,
      htmlFor: $ ? E ?? y : void 0,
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
        f
      ].filter(Boolean).join(" "),
      children: [
        i ? null : L,
        /* @__PURE__ */ z("div", { className: Sn.content, children: [
          t != null && /* @__PURE__ */ o("div", { className: Sn.start, children: t }),
          A,
          i ? L : null,
          n != null && /* @__PURE__ */ o("div", { className: Sn.end, children: n })
        ] }),
        r != null && /* @__PURE__ */ o("div", { id: h, className: Sn.helper, children: r })
      ]
    }
  );
}
const Yi = "_fieldset_8x01p_1", Xi = "_legend_8x01p_11", Zi = "_legendText_8x01p_20", Ji = "_toggle_8x01p_24", Qi = "_content_8x01p_45", ec = "_summary_8x01p_49", tr = {
  fieldset: Yi,
  legend: Xi,
  legendText: Zi,
  toggle: Ji,
  content: Qi,
  summary: ec
};
function V$({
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
  expandAriaLabel: f,
  collapseAriaLabel: p,
  onExpand: g,
  onCollapse: h,
  children: y,
  className: m,
  visible: v = !0
}) {
  const _ = ft(), [u, b] = K(d);
  if (v === !1) return null;
  const E = i ?? u, x = a ? `${_}-content` : void 0, N = () => {
    const L = !E;
    i === void 0 && b(L), L ? h?.() : g?.();
  }, w = a || e != null || n != null || t != null, $ = a ? E : !1, k = a && E && s != null, P = $ ? l ?? "Expand" : c ?? "Collapse", A = $ ? f ?? "Expand" : p ?? "Collapse";
  return /* @__PURE__ */ z(
    "fieldset",
    {
      className: [tr.fieldset, m].filter(Boolean).join(" "),
      children: [
        w ? /* @__PURE__ */ o("legend", { className: tr.legend, children: a ? /* @__PURE__ */ z(tt, { children: [
          /* @__PURE__ */ z(
            "button",
            {
              type: "button",
              className: tr.toggle,
              title: P,
              "aria-label": e == null ? A : void 0,
              "aria-expanded": !$,
              "aria-controls": x,
              onClick: N,
              children: [
                /* @__PURE__ */ o(
                  Te,
                  {
                    icon: $ ? "add" : "remove",
                    size: 16,
                    "aria-hidden": "true"
                  }
                ),
                n != null && /* @__PURE__ */ o(Te, { icon: n, color: r, "aria-hidden": "true" }),
                e != null && /* @__PURE__ */ o("span", { className: tr.legendText, children: e })
              ]
            }
          ),
          t
        ] }) : /* @__PURE__ */ z(tt, { children: [
          n != null && /* @__PURE__ */ o(Te, { icon: n, color: r, "aria-hidden": "true" }),
          e != null && /* @__PURE__ */ o("span", { className: tr.legendText, children: e }),
          t
        ] }) }) : null,
        /* @__PURE__ */ o(
          "div",
          {
            className: tr.content,
            id: x,
            hidden: $,
            children: y
          }
        ),
        k ? /* @__PURE__ */ o("div", { className: tr.summary, children: s }) : null
      ]
    }
  );
}
const tc = "_form_abp5n_1", nc = {
  form: tc
}, _s = dr(null);
function Y$() {
  const e = An(_s);
  if (e == null)
    throw new Error("useFormContext must be used within a <Form>");
  return e;
}
function X$({
  model: e,
  onSubmit: t,
  onInvalidSubmit: n,
  action: r,
  method: a,
  children: i,
  className: d
}) {
  const [s, l] = K({}), [c, f] = K(0), [p, g] = K(0), h = ae(s);
  we(() => {
    h.current = s;
  });
  const y = q((N) => {
    l(
      (w) => w[N.name] === N ? w : { ...w, [N.name]: N }
    );
  }, []), m = q((N) => {
    l((w) => {
      if (!(N in w)) return w;
      const $ = { ...w };
      return delete $[N], $;
    });
  }, []), v = q(() => {
    const N = {};
    for (const w of Object.values(h.current)) {
      const $ = w.validate();
      $.length > 0 && (N[w.name] = $);
    }
    return N;
  }, []), _ = q(() => {
    const N = v();
    f((w) => w + 1), Object.keys(N).length === 0 ? t?.(e) : n?.(N);
  }, [v, e, t, n]), u = (N) => {
    r != null && a != null || (N.preventDefault(), _());
  }, b = q(() => {
    g((N) => N + 1), f(0);
  }, []), E = Ee(
    () => ({
      registerField: y,
      unregisterField: m,
      submit: _,
      submitCount: c,
      reset: b,
      resetCount: p
    }),
    [y, m, _, c, b, p]
  ), x = [nc.form, d].filter(Boolean).join(" ");
  return /* @__PURE__ */ o(_s.Provider, { value: E, children: /* @__PURE__ */ o(
    "form",
    {
      className: x,
      onSubmit: u,
      action: r,
      method: a,
      noValidate: !0,
      children: i
    }
  ) });
}
const ur = (e) => e == null || e === "" || typeof e == "string" && e.trim() === "", Z$ = (e = "Required") => (t) => ur(t) ? e : null, J$ = (e = "Invalid email") => (t) => ur(t) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(t)) ? null : e, Q$ = (e, t = "Invalid format") => (n) => {
  if (ur(n)) return null;
  const r = e.lastIndex;
  e.lastIndex = 0;
  const a = e.test(String(n));
  return e.lastIndex = r, a ? null : t;
}, eS = (e, t = `Minimum ${e} characters`) => (n) => ur(n) || String(n).length >= e ? null : t, tS = (e, t = `Maximum ${e} characters`) => (n) => ur(n) || String(n).length <= e ? null : t, nS = (e, t, n = `Between ${e} and ${t}`) => (r) => {
  if (ur(r)) return null;
  const a = Number(r);
  return !Number.isNaN(a) && a >= e && a <= t ? null : n;
}, rS = (e, t = "Values do not match") => (n, r) => {
  if (ur(n)) return null;
  const a = typeof e == "function" ? e(r) : e;
  return n === a ? null : t;
}, oS = (e = "Required") => (t) => t === !0 ? null : e, sS = (e) => (t, n) => e(t, n);
function Os(e, t, n) {
  return e.map((r) => r(t, n)).filter((r) => r != null);
}
function aS(e, t) {
  const n = An(_s), r = n?.registerField, a = n?.unregisterField, i = n?.submitCount ?? 0, d = n?.resetCount ?? 0, [s, l] = K(t?.initialValue), [c, f] = K(!1), [p, g] = K(!1), h = ae(() => []);
  we(() => {
    h.current = () => Os(t?.validate ?? [], s);
  }), we(() => {
    if (!(!r || !a))
      return r({ name: e, validate: () => h.current() }), () => a(e);
  }, [e, r, a]);
  const [y, m] = K(d), [v, _] = K(i);
  d !== y && (m(d), l(t?.initialValue), f(!1), g(!1)), i !== v && (_(i), i > 0 && (f(!0), g(!1)));
  const u = c && !p ? Os(t?.validate ?? [], s) : [];
  return { value: s, setValue: (E) => {
    l(E), g(!0);
  }, errors: u };
}
const rc = "_select_78g0u_1", oc = "_invalid_78g0u_33", sc = "_xs_78g0u_54", ac = "_sm_78g0u_62", lc = "_md_78g0u_70", ic = "_lg_78g0u_76", cc = "_xl_78g0u_82", Uo = {
  select: rc,
  invalid: oc,
  xs: sc,
  sm: ac,
  md: lc,
  lg: ic,
  xl: cc
}, Sr = ct(
  function({ size: t = "md", invalid: n = !1, options: r, children: a, className: i, ...d }, s) {
    return /* @__PURE__ */ o(
      "select",
      {
        ref: s,
        "data-size": t,
        className: [
          Uo.select,
          Uo[t],
          n ? Uo.invalid : null,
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
), Ma = [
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
], zr = {
  string: "Contains",
  number: "Equals",
  boolean: "Equals",
  date: "Equals",
  enum: "Equals"
}, dc = [
  "IsNull",
  "IsEmpty",
  "IsNotNull",
  "IsNotEmpty"
];
function uc(e) {
  return dc.includes(e);
}
function No(e, t) {
  return t.split(".").reduce((n, r) => {
    if (n != null)
      return n[r];
  }, e);
}
function Es(e) {
  return e instanceof Date ? e.getTime() : typeof e == "string" && !Number.isNaN(Date.parse(e)) && /^\d{4}-\d{2}-\d{2}/.test(e) ? Date.parse(e) : e;
}
function Yr(e, t) {
  const n = Es(e), r = Es(t);
  if (typeof n == "number" && typeof r == "number") return n - r;
  const a = String(n ?? ""), i = String(r ?? "");
  return a < i ? -1 : a > i ? 1 : 0;
}
function Io(e) {
  if (e.secondOperator == null) return !1;
  if (uc(e.secondOperator)) return !0;
  const t = e.secondValue;
  return t != null && t !== "";
}
function Cs(e, t, n) {
  const r = No(t, e.property), a = Ts(
    r,
    e.value,
    e.operator,
    n
  );
  if (!Io(e)) return a;
  const i = Ts(
    r,
    e.secondValue,
    e.secondOperator,
    n
  );
  return (e.logicalOperator ?? "And") === "And" ? a && i : a || i;
}
function Ts(e, t, n, r) {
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
function gs(e) {
  return "filters" in e;
}
function Aa(e, t, n = {}) {
  const r = n.logicalOperator ?? "And", a = n.caseSensitivity ?? "CaseInsensitive";
  if (gs(t)) {
    if (t.filters.length === 0) return !0;
    const i = t.operator ?? r;
    return t.filters[i === "Or" ? "some" : "every"](
      (d) => Aa(e, d, { logicalOperator: i, caseSensitivity: a })
    );
  }
  return t.operator === "Custom", Cs(t, e, a);
}
function Da(e, t, n = {}) {
  return e.filter((r) => Aa(r, t, n));
}
function fc(e) {
  return e.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}
function on(e) {
  return typeof e == "string" ? `"${fc(e)}"` : typeof e == "number" || typeof e == "boolean" ? String(e) : e instanceof Date ? `"${e.toISOString()}"` : Array.isArray(e) ? `[${e.map(on).join(", ")}]` : `"${String(e)}"`;
}
function pc(e) {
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
  if (!Io(e))
    return t(e.operator, e.value);
  const n = e.logicalOperator ?? "And", r = e.secondOperator;
  return `(${t(e.operator, e.value)} ${n} ${t(
    r,
    e.secondValue
  )})`;
}
function hc(e) {
  return gs(e) ? e.filters.length === 0 ? "" : `(${e.filters.map(hc).filter(Boolean).join(` ${e.operator} `)})` : pc(e);
}
function mc(e) {
  return e.replace(/'/g, "''");
}
const _c = {
  Equals: "eq",
  NotEquals: "ne",
  LessThan: "lt",
  LessThanOrEquals: "le",
  GreaterThan: "gt",
  GreaterThanOrEquals: "ge"
};
function gc(e, t) {
  const n = e.property, r = t === "CaseInsensitive", a = (c) => r ? `tolower(${c})` : c, i = (c) => typeof c == "string" ? `'${mc(c)}'` : c instanceof Date ? `'${c.toISOString()}'` : String(c ?? ""), d = (c, f) => {
    const p = typeof f == "string", g = p && r ? a(n) : n;
    switch (c) {
      case "Equals":
      case "NotEquals":
      case "LessThan":
      case "LessThanOrEquals":
      case "GreaterThan":
      case "GreaterThanOrEquals":
        return `${g} ${_c[c]} ${p && r ? a(i(f)) : i(f)}`;
      case "Contains":
        return `contains(${a(n)}, ${a(i(f))})`;
      case "StartsWith":
        return `startswith(${a(n)}, ${a(i(f))})`;
      case "EndsWith":
        return `endswith(${a(n)}, ${a(i(f))})`;
      case "DoesNotContain":
        return `not(contains(${a(n)}, ${a(i(f))}))`;
      case "In":
        return Array.isArray(f) ? `${g} in (${f.map((h) => i(h)).join(", ")})` : `${g} in (${i(f)})`;
      case "NotIn":
        return Array.isArray(f) ? `not(${g} in (${f.map((h) => i(h)).join(", ")}))` : `not(${g} in (${i(f)}))`;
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
  if (!Io(e))
    return d(e.operator, e.value);
  const s = (e.logicalOperator ?? "And") === "And" ? "and" : "or", l = e.secondOperator;
  return `(${d(e.operator, e.value)} ${s} ${d(
    l,
    e.secondValue
  )})`;
}
function yc(e, t = {}) {
  const n = t.caseSensitivity ?? "CaseInsensitive";
  if (gs(e)) {
    if (e.filters.length === 0) return "";
    const r = e.operator === "Or" ? "or" : "and";
    return `(${e.filters.map((a) => yc(a, { caseSensitivity: n })).filter(Boolean).join(` ${r} `)})`;
  }
  return gc(e, n);
}
function bc(e, t) {
  return t.length === 0 ? [...e] : [...e].sort((n, r) => {
    for (const a of t) {
      const i = a.sortOrder === "Ascending" ? 1 : -1, d = Yr(
        No(n, a.property),
        No(r, a.property)
      );
      if (d !== 0) return d * i;
    }
    return 0;
  });
}
const xc = "_filter_1dvqt_1", vc = "_rows_1dvqt_9", wc = "_row_1dvqt_9", kc = "_join_1dvqt_21", Nc = "_property_1dvqt_30", $c = "_operator_1dvqt_34", Sc = "_value_1dvqt_38", Oc = "_remove_1dvqt_42", Ec = "_bar_1dvqt_58", Cc = "_add_1dvqt_64", Tc = "_custom_1dvqt_78", Mc = "_summary_1dvqt_82", Ac = "_second_1dvqt_87", Dc = "_secondAdd_1dvqt_91", Ic = "_addSecond_1dvqt_95", zc = "_joinSelect_1dvqt_109", xt = {
  filter: xc,
  rows: vc,
  row: wc,
  join: kc,
  property: Nc,
  operator: $c,
  value: Sc,
  remove: Oc,
  bar: Ec,
  add: Cc,
  custom: Tc,
  summary: Mc,
  second: Ac,
  secondAdd: Dc,
  addSecond: Ic,
  joinSelect: zc
}, Lr = [
  "IsNull",
  "IsEmpty",
  "IsNotNull",
  "IsNotEmpty"
], Ms = {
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
function As({
  property: e,
  value: t,
  onChange: n
}) {
  if (e.editor != null)
    return /* @__PURE__ */ o(tt, { children: e.editor({ value: t, onChange: n }) });
  const r = e.type ?? "string";
  if (r === "enum" && e.values != null)
    return /* @__PURE__ */ o(
      Sr,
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
      Sr,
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
function lS({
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
  const [c, f] = K(
    () => r != null && r.length > 0 ? r.map((_, u) => ({ id: u, ..._ })) : [
      {
        id: 0,
        property: e[0]?.name ?? "",
        operator: zr[e[0]?.type ?? "string"],
        value: void 0
      }
    ]
  ), p = (_, u) => {
    f(
      (b) => b.map((E) => E.id === _ ? { ...E, ...u } : E)
    );
  }, g = () => {
    const _ = c[c.length - 1], u = Math.max(0, ...c.map((E) => E.id)) + 1, b = e[0];
    f((E) => [
      ...E,
      {
        id: u,
        property: _?.property ?? b?.name ?? "",
        operator: zr[e.find(
          (x) => x.name === (_?.property ?? b?.name)
        )?.type ?? "string"],
        value: void 0
      }
    ]);
  }, h = (_) => {
    f(
      (u) => u.length > 1 ? u.filter((b) => b.id !== _) : u
    );
  }, y = Ee(() => {
    const _ = [];
    for (const u of c) {
      if (u.property === "" || (u.value == null || u.value === "") && !Lr.includes(u.operator)) continue;
      const E = {
        property: u.property,
        operator: u.operator,
        value: u.value
      }, { secondOperator: x } = u;
      x != null && Io(u) && (E.secondOperator = x, E.secondValue = u.secondValue, E.logicalOperator = u.logicalOperator ?? "And"), _.push(E);
    }
    return _;
  }, [c]), m = Ee(() => s == null || y.length === 0 ? s : Da(s, {
    operator: t,
    filters: y
  }, {
    caseSensitivity: n
  }), [s, y, t, n]);
  we(() => {
    d != null && s != null && d(m ?? []);
  }, [m]);
  const v = (_) => e.find((u) => u.name === _) ?? { name: _, type: "string" };
  return /* @__PURE__ */ z("div", { className: [xt.filter, i].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ o("div", { className: xt.rows, role: "group", "aria-label": "Filter conditions", children: c.map((_, u) => {
      const b = v(_.property), E = a ? [zr[b.type ?? "string"]] : Ma, x = !Lr.includes(_.operator), N = _.secondOperator != null;
      return /* @__PURE__ */ z(ms, { children: [
        /* @__PURE__ */ z("div", { className: xt.row, children: [
          u > 0 ? /* @__PURE__ */ o("span", { className: xt.join, "aria-hidden": "true", children: t }) : null,
          /* @__PURE__ */ o(
            Sr,
            {
              "aria-label": `Condition ${u + 1} property`,
              className: xt.property,
              value: _.property,
              onChange: (w) => {
                const $ = e.find(
                  (k) => k.name === w.target.value
                );
                p(_.id, {
                  property: w.target.value,
                  operator: zr[$?.type ?? "string"],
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
            Sr,
            {
              "aria-label": `Condition ${u + 1} operator`,
              className: xt.operator,
              value: _.operator,
              onChange: (w) => {
                const $ = w.target.value;
                p(
                  _.id,
                  Lr.includes($) ? {
                    operator: $,
                    secondOperator: void 0,
                    secondValue: void 0,
                    logicalOperator: void 0
                  } : { operator: $ }
                );
              },
              options: E.map((w) => ({
                value: w,
                label: Ms[w]
              }))
            }
          ),
          x ? /* @__PURE__ */ o(
            As,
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
              "aria-label": `Remove condition ${u + 1}`,
              onClick: () => h(_.id),
              children: /* @__PURE__ */ o(Te, { icon: "close", size: "sm" })
            }
          )
        ] }),
        x ? N ? /* @__PURE__ */ z(
          "div",
          {
            className: [xt.row, xt.second].filter(Boolean).join(" "),
            children: [
              /* @__PURE__ */ o(
                Sr,
                {
                  "aria-label": `Condition ${u + 1} second-operator logic`,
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
                Sr,
                {
                  "aria-label": `Condition ${u + 1} second operator`,
                  className: xt.operator,
                  value: _.secondOperator,
                  onChange: (w) => {
                    const $ = w.target.value;
                    p(
                      _.id,
                      Lr.includes($) ? { secondOperator: $, secondValue: void 0 } : { secondOperator: $ }
                    );
                  },
                  options: E.map((w) => ({
                    value: w,
                    label: Ms[w]
                  }))
                }
              ),
              _.secondOperator == null || !Lr.includes(_.secondOperator) ? /* @__PURE__ */ o(
                As,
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
                  "aria-label": `Remove second condition ${u + 1}`,
                  onClick: () => p(_.id, {
                    secondOperator: void 0,
                    secondValue: void 0,
                    logicalOperator: void 0
                  }),
                  children: /* @__PURE__ */ o(Te, { icon: "close", size: "sm" })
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
              secondOperator: zr[b.type ?? "string"],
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
        m?.length ?? 0,
        " of ",
        s.length
      ] }) : null
    ] })
  ] });
}
const Lc = "_pager_1du31_1", Pc = "_alignLeft_1du31_10", Rc = "_alignCenter_1du31_14", jc = "_alignRight_1du31_18", Bc = "_alignJustify_1du31_22", Fc = "_summary_1du31_26", Hc = "_controls_1du31_31", Uc = "_button_1du31_37", qc = "_active_1du31_73", Wc = "_ellipsis_1du31_85", Kc = "_size_1du31_91", Ht = {
  pager: Lc,
  alignLeft: Pc,
  alignCenter: Rc,
  alignRight: jc,
  alignJustify: Bc,
  summary: Fc,
  controls: Hc,
  button: Uc,
  active: qc,
  ellipsis: Wc,
  size: Kc
};
function Gc(e, t, n, r) {
  return e.replace("{0}", String(t)).replace("{1}", String(n)).replace("{2}", String(r));
}
function Ds(e, t) {
  return e.replace("{0}", String(t));
}
function Vc(e, t, n) {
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
function Yc({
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
  pagingSummaryFormat: f = "Page {0} of {1} ({2} items)",
  pagingSummaryTemplate: p,
  pageSizeText: g = "Items per page",
  firstPageTitle: h = "First page",
  prevPageTitle: y = "Previous page",
  nextPageTitle: m = "Next page",
  lastPageTitle: v = "Last page",
  pageTitleFormat: _ = "Page {0}",
  pageAriaLabelFormat: u = "Page {0}",
  onPageChange: b,
  onPageSizeChange: E,
  ariaLabel: x = "Pagination",
  className: N,
  visible: w = !0
}) {
  const $ = n ?? r, [k, P] = K($), A = n !== void 0, L = A ? $ : k, D = Math.max(1, Math.ceil(e / t)), S = Math.min(Math.max(1, L), D), T = l ?? !0, M = d || D > 1, C = Vc(S, D, i), I = q(
    (ne) => {
      const F = Math.min(Math.max(1, ne), D);
      A || P(F);
      const H = (F - 1) * t;
      b?.({
        page: F,
        skip: H,
        top: t,
        pageCount: D,
        pageSize: t
      });
    },
    [A, b, D, t]
  ), R = s === "center" ? Ht.alignCenter : s === "right" ? Ht.alignRight : s === "justify" ? Ht.alignJustify : Ht.alignLeft, G = {
    count: e,
    pageNumber: S,
    pageSize: t,
    pageCount: D
  }, te = (ne) => {
    const F = Array.from(
      ne.currentTarget.querySelectorAll(
        "button[data-pager-page]"
      )
    ), H = F.indexOf(document.activeElement);
    H !== -1 && (ne.key === "ArrowRight" || ne.key === "ArrowDown" ? (ne.preventDefault(), (F[H + 1] ?? F[0])?.focus()) : ne.key === "ArrowLeft" || ne.key === "ArrowUp" ? (ne.preventDefault(), (F[H - 1] ?? F[F.length - 1])?.focus()) : ne.key === "Home" ? (ne.preventDefault(), F[0]?.focus()) : ne.key === "End" && (ne.preventDefault(), F[F.length - 1]?.focus()));
  };
  return w === !1 || !M ? null : /* @__PURE__ */ z(
    "nav",
    {
      className: [Ht.pager, R, N].filter(Boolean).join(" "),
      "aria-label": x,
      children: [
        T && /* @__PURE__ */ o("span", { className: Ht.summary, "aria-live": "polite", children: p ? p(G) : Gc(f, S, D, e) }),
        /* @__PURE__ */ z(
          "div",
          {
            className: Ht.controls,
            role: "group",
            "aria-label": x,
            onKeyDown: te,
            children: [
              /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: Ht.button,
                  disabled: S <= 1,
                  onClick: () => I(1),
                  "aria-label": h,
                  title: h,
                  children: "«"
                }
              ),
              /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: Ht.button,
                  disabled: S <= 1,
                  onClick: () => I(S - 1),
                  "aria-label": y,
                  title: y,
                  children: "‹"
                }
              ),
              C.map(
                (ne, F) => ne === "ellipsis" ? /* @__PURE__ */ o("span", { className: Ht.ellipsis, "aria-hidden": "true", children: "…" }, `e${F}`) : /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    "data-pager-page": ne,
                    className: [Ht.button, ne === S ? Ht.active : ""].filter(Boolean).join(" "),
                    "aria-current": ne === S ? "page" : void 0,
                    "aria-label": Ds(u, ne),
                    title: Ds(_, ne),
                    onClick: () => I(ne),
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
                  disabled: S >= D,
                  onClick: () => I(S + 1),
                  "aria-label": m,
                  title: m,
                  children: "›"
                }
              ),
              /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: Ht.button,
                  disabled: S >= D,
                  onClick: () => I(D),
                  "aria-label": v,
                  title: v,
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
              onChange: (ne) => E?.(Number(ne.target.value)),
              "aria-label": g,
              children: a.map((ne) => /* @__PURE__ */ o("option", { value: ne, children: ne }, ne))
            }
          )
        ] })
      ]
    }
  );
}
function ns(e) {
  const { pageNumber: t, onPageChange: n, summaryTemplate: r, showSummary: a, ...i } = e;
  return /* @__PURE__ */ o(
    Yc,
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
const Ia = "";
function Xc(e, t, n, r, a) {
  if (t.length === 0) return e.map((s) => ({ type: "row", row: s }));
  const i = (s) => n.find((l) => l.property === s), d = (s, l, c) => {
    const f = t[l];
    if (f === void 0)
      return s.map((m) => ({ type: "row", row: m }));
    const p = i(f), g = /* @__PURE__ */ new Map(), h = [];
    s.forEach((m) => {
      const v = String(a(m, f) ?? ""), _ = g.get(v);
      _ ? _.push(m) : (g.set(v, [m]), h.push(v));
    });
    const y = [];
    return h.forEach((m) => {
      const v = g.get(m), _ = [...c, m].join(Ia), u = v[0], b = u !== void 0 ? a(u, f) : void 0;
      y.push({
        type: "group",
        group: {
          key: _,
          display: $o(b, p?.format),
          property: f,
          title: p?.title ?? f,
          count: v.length,
          level: l
        }
      }), r.has(_) && y.push(...d(v, l + 1, [...c, m]));
    }), y;
  };
  return d(e, 0, []);
}
function Is(e, t, n) {
  const r = /* @__PURE__ */ new Set(), a = (i, d, s) => {
    const l = t[d];
    if (l === void 0 || i.length === 0) return;
    const c = /* @__PURE__ */ new Map(), f = [];
    i.forEach((p) => {
      const g = String(n(p, l) ?? ""), h = c.get(g);
      h ? h.push(p) : (c.set(g, [p]), f.push(g));
    }), f.forEach((p) => {
      const g = [...s, p].join(Ia);
      r.add(g), a(c.get(p), d + 1, [...s, p]);
    });
  };
  return a(e, 0, []), r;
}
function io(e, t) {
  return e.property ?? `col-${t}`;
}
function Zc(e, t) {
  const n = {};
  let r = 0;
  return e.forEach(({ key: a, column: i }) => {
    if (!i.frozen) return;
    n[a] = r === 0 ? "0px" : `${r}px`;
    const d = t[a] ?? i.width ?? "8rem";
    r += parseFloat(d);
  }), n;
}
function Jc(e, t) {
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
function lr(e, t) {
  if (t != null)
    return No(e, t);
}
function $o(e, t) {
  if (t == null || t === "") return String(e ?? "");
  const n = /^N(\d+)$/i.exec(t);
  if (n && typeof e == "number") return e.toFixed(Number(n[1]));
  if (t === "d" || t === "D") {
    const r = e instanceof Date ? e : typeof e == "string" ? new Date(e) : null;
    return r != null && !Number.isNaN(r.getTime()) ? r.toLocaleDateString() : String(e ?? "");
  }
  return String(e ?? "");
}
const zs = [
  "Ascending",
  "Descending",
  null
];
function Qc(e, t, n = {}) {
  const r = e.find((i) => i.property === t), a = zs[(r ? zs.indexOf(r.sortOrder) : -1) + 1] ?? null;
  return a == null ? e.filter((i) => i.property !== t) : n.multi ? [
    ...e.filter((i) => i.property !== t),
    { property: t, sortOrder: a }
  ] : [{ property: t, sortOrder: a }];
}
function ed(e, t) {
  return bc(e, t);
}
function td(e, t, n) {
  const r = Math.max(1, Math.ceil(e.length / n)), a = Math.min(Math.max(1, t), r), i = (a - 1) * n;
  return {
    items: e.slice(i, i + n),
    pageCount: r,
    pageNumber: a,
    total: e.length
  };
}
function nd(e, t, n = {}) {
  const r = [...t.filters.entries()].filter(([, s]) => s.value !== "" && s.value !== void 0).map(
    ([s, l]) => ({
      property: s,
      operator: l.operator ?? "Contains",
      value: Jc(
        l.value,
        n.types?.[s] ?? "string"
      )
    })
  ), a = r.length > 0 ? Da(
    e,
    { operator: n.logicalOperator ?? "And", filters: r },
    {
      logicalOperator: n.logicalOperator ?? "And",
      caseSensitivity: n.caseSensitivity ?? "CaseInsensitive"
    }
  ) : e, i = ed(a, t.sorts);
  return {
    ...td(i, t.pageNumber, t.pageSize),
    filtered: i,
    sorts: t.sorts,
    filters: t.filters,
    pageSize: t.pageSize
  };
}
function Ls(e) {
  return e === "number" || e === "date" ? "Equals" : "Contains";
}
function rd(e, t, n) {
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
function od(e, t, n = lr) {
  const r = (i) => /["\r\n,]/.test(i) ? `"${i.replace(/"/g, '""')}"` : i, a = [
    t.map((i) => r(i.title ?? i.property ?? "")).join(",")
  ];
  return e.forEach((i) => {
    a.push(
      t.map((d) => r($o(n(i, d.property), d.format))).join(",")
    );
  }), `${a.join(`\r
`)}\r
`;
}
const sd = "_grid_1m1io_1", ad = "_toolbar_1m1io_8", ld = "_picker_1m1io_13", id = "_pickerButton_1m1io_17", cd = "_pickerPanel_1m1io_31", dd = "_pickerItem_1m1io_46", ud = "_groupPanel_1m1io_55", fd = "_groupPanelActive_1m1io_66", pd = "_groupPanelText_1m1io_70", hd = "_groupChip_1m1io_74", md = "_groupRemove_1m1io_85", _d = "_groupRow_1m1io_94", gd = "_groupCell_1m1io_98", yd = "_groupToggle_1m1io_104", bd = "_editRow_1m1io_117", xd = "_editCell_1m1io_121", vd = "_editInput_1m1io_127", wd = "_commandCell_1m1io_137", kd = "_commandButton_1m1io_144", Nd = "_data_1m1io_159", $d = "_table_1m1io_166", Sd = "_header_1m1io_172", Od = "_center_1m1io_185", Ed = "_right_1m1io_189", Cd = "_sortButton_1m1io_193", Td = "_sortIndicator_1m1io_211", Md = "_sortIndex_1m1io_215", Ad = "_cell_1m1io_226", Dd = "_clickable_1m1io_241", Id = "_frozen_1m1io_249", zd = "_selected_1m1io_255", Ld = "_resizeHandle_1m1io_263", Pd = "_filterCell_1m1io_281", Rd = "_filterSelect_1m1io_292", jd = "_filterInput_1m1io_303", Bd = "_empty_1m1io_314", Fd = "_loading_1m1io_320", Hd = "_visuallyHidden_1m1io_334", Ud = "_virtualScroller_1m1io_343", qd = "_spacerRow_1m1io_348", Wd = "_footerRow_1m1io_353", Kd = "_footerCell_1m1io_357", Gd = "_footerValue_1m1io_364", Vd = "_expandCell_1m1io_368", Yd = "_expandToggle_1m1io_373", Xd = "_detailRow_1m1io_386", Zd = "_detailCell_1m1io_390", Ne = {
  grid: sd,
  toolbar: ad,
  picker: ld,
  pickerButton: id,
  pickerPanel: cd,
  pickerItem: dd,
  groupPanel: ud,
  groupPanelActive: fd,
  groupPanelText: pd,
  groupChip: hd,
  groupRemove: md,
  groupRow: _d,
  groupCell: gd,
  groupToggle: yd,
  editRow: bd,
  editCell: xd,
  editInput: vd,
  commandCell: wd,
  commandButton: kd,
  data: Nd,
  table: $d,
  header: Sd,
  center: Od,
  right: Ed,
  sortButton: Cd,
  sortIndicator: Td,
  sortIndex: Md,
  cell: Ad,
  clickable: Dd,
  frozen: Id,
  selected: zd,
  resizeHandle: Ld,
  filterCell: Pd,
  filterSelect: Rd,
  filterInput: jd,
  empty: Bd,
  loading: Fd,
  visuallyHidden: Hd,
  virtualScroller: Ud,
  spacerRow: qd,
  footerRow: Wd,
  footerCell: Kd,
  footerValue: Gd,
  expandCell: Vd,
  expandToggle: Yd,
  detailRow: Xd,
  detailCell: Zd
}, Jd = {
  Ascending: "ascending",
  Descending: "descending"
};
function Ps(e, t) {
  return e.filterable ?? t;
}
function Qd(e, t) {
  return e.sortable ?? t;
}
function eu(e) {
  return e instanceof HTMLElement && !!e.closest("button, select, input, a, label, [data-dx-grid-resize]");
}
function iS({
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
  pageSize: f = 10,
  pageSizeOptions: p,
  pageNumbersCount: g = 5,
  pagerPosition: h = "Bottom",
  showPagingSummary: y = !0,
  showPageSizeSelector: m = !0,
  selectionMode: v = "None",
  selectedKeys: _,
  onSelectionChange: u,
  showColumnPicker: b = !1,
  columnPickerText: E = "Columns",
  allowColumnResize: x = !1,
  allowColumnReorder: N = !1,
  allowGrouping: w = !1,
  groupPanelText: $ = "Drag a column header here to group",
  groupExpanded: k = !0,
  aggregates: P,
  showExportButton: A = !1,
  exportFileName: L = "grid-data",
  serverMode: D = !1,
  totalCount: S,
  onRangeChange: T,
  virtualize: M = !1,
  virtualRowHeight: C = 40,
  virtualHeight: I = 480,
  editMode: R = "None",
  allowRowCreate: G = !1,
  onRowUpdate: te,
  onRowCreate: ne,
  onRowDelete: F,
  isLoading: H = !1,
  empty: ie = "No records found",
  ariaLabel: Y,
  className: V,
  onRowClick: Z,
  renderRowDetail: _e,
  expandedRowKeys: oe,
  onExpandedRowKeysChange: ge
}) {
  const J = Y != null ? `${Y} ` : "", [xe, ue] = K([]), [Ie, Se] = K(
    /* @__PURE__ */ new Map()
  ), [Pe, Ve] = K(1), [Re, at] = K(f), [Ue, $t] = K(
    () => e.map((W, X) => io(W, X))
  ), [re, Me] = K(
    () => new Set(
      e.map((W, X) => W.visible !== !1 ? io(W, X) : "").filter(Boolean)
    )
  ), [Qe, qe] = K({}), [lt, nt] = K(!1), [rt, wt] = K([]), [dt, kt] = K(
    null
  ), [et, Dt] = K(/* @__PURE__ */ new Set()), [le, ze] = K(null), [it, Mt] = K({}), [St, j] = K(0), [Q, be] = K(I), Oe = ae(null), ye = ae(null), U = Ee(() => {
    const W = /* @__PURE__ */ new Map();
    return e.forEach((X, he) => W.set(io(X, he), X)), W;
  }, [e]), fe = Ee(
    () => Ue.filter((W) => re.has(W)).map((W) => ({ key: W, column: U.get(W) })).filter(
      (W) => W.column != null
    ),
    [Ue, re, U]
  ), je = Ee(
    () => Zc(fe, Qe),
    [fe, Qe]
  ), De = R !== "None" || F != null || G, Ze = Ee(() => {
    if (D) {
      const W = S ?? t.length, X = Math.max(1, Math.ceil(W / Re));
      return {
        items: [...t],
        filtered: [...t],
        total: W,
        pageCount: X,
        pageNumber: Pe,
        pageSize: Re,
        sorts: xe,
        filters: Ie
      };
    }
    return nd(
      t,
      {
        sorts: xe,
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
          e.filter((W) => W.type != null && W.property != null).map((W) => [
            W.property,
            W.type
          ])
        )
      }
    );
  }, [
    t,
    xe,
    Ie,
    Pe,
    Re,
    l,
    s,
    e,
    D,
    S,
    c
  ]), ht = ae(T);
  we(() => {
    ht.current = T;
  });
  const dn = Ee(
    () => [...Ie.entries()].filter(([, W]) => W.value !== "" && W.value !== void 0).map(([W, X]) => ({
      property: W,
      operator: X.operator ?? Ls(
        e.find((he) => he.property === W)?.type ?? "string"
      ),
      value: X.value ?? ""
    })),
    [Ie, e]
  );
  we(() => {
    !D || ht.current == null || ht.current({
      start: (Pe - 1) * Re,
      count: Re,
      pageNumber: Pe,
      pageSize: Re,
      sorts: xe,
      filters: dn,
      logicalOperator: l
    });
  }, [
    D,
    Pe,
    Re,
    xe,
    dn,
    l
  ]);
  const kn = Ee(() => new Set(rt), [rt]), ee = Ee(() => dt || (k ? Is(Ze.items, rt, lr) : /* @__PURE__ */ new Set()), [dt, k, Ze.items, rt]), ce = Ee(
    () => Xc(Ze.items, rt, e, ee, lr),
    [Ze.items, rt, e, ee]
  ), me = !!_e, ve = (W) => oe != null ? oe.includes(W) : et.has(W), $e = (W) => {
    const X = oe ?? et, he = new Set(X);
    he.has(W) ? he.delete(W) : he.add(W), oe != null ? ge?.([...he]) : Dt(he);
  }, Ce = Ee(
    () => rt.length > 0 ? fe.filter(
      (W) => W.column.property == null || !kn.has(W.column.property)
    ) : fe,
    [fe, rt, kn]
  ), Ye = (W) => {
    W !== "" && ue(Qc(xe, W, { multi: a }));
  }, Be = (W, X) => {
    Se((he) => {
      const ke = new Map(he);
      return ke.set(W, X), ke;
    }), Ve(1);
  }, ut = (W) => {
    at(W), Ve(1);
  }, bt = (W) => {
    if (v === "None") return;
    const X = n(W), he = _ ?? [];
    let ke;
    v === "Single" ? ke = he.length === 1 && he[0] === X ? [] : [X] : ke = he.includes(X) ? he.filter((Xe) => Xe !== X) : [...he, X], u?.(ke);
  }, Fe = (W) => {
    Z?.(W);
  }, ot = (W, X, he) => {
    Oe.current = { key: W, startX: X, startWidth: he };
  }, pt = (W) => {
    const X = Oe.current;
    if (!X) return;
    const he = W - X.startX, ke = Math.max(48, X.startWidth + he);
    qe((Xe) => ({ ...Xe, [X.key]: `${ke}px` }));
  }, Wt = () => {
    Oe.current = null;
  }, Bt = (W) => {
    ye.current = W;
  }, _n = (W) => {
    const X = ye.current;
    ye.current = null, !(!X || X === W) && $t((he) => {
      const ke = [...he], Xe = ke.indexOf(X), Ot = ke.indexOf(W);
      return Xe < 0 || Ot < 0 ? he : (ke.splice(Xe, 1), ke.splice(Ot, 0, X), ke);
    });
  }, fr = (W) => {
    Me((X) => {
      const he = new Set(X);
      return he.has(W) ? he.delete(W) : he.add(W), he;
    });
  }, pr = () => {
    const W = ye.current;
    if (ye.current = null, !W || !w) return;
    const he = U.get(W)?.property;
    he && (wt(
      (ke) => ke.includes(he) ? ke : [...ke, he]
    ), kt(null));
  }, qn = (W) => {
    wt((X) => X.filter((he) => he !== W)), kt(null);
  }, Po = (W) => {
    kt((X) => {
      const he = X ?? (k ? Is(Ze.items, rt, lr) : /* @__PURE__ */ new Set()), ke = new Set(he);
      return ke.has(W) ? ke.delete(W) : ke.add(W), ke;
    });
  }, Ro = (W) => {
    const X = {};
    e.forEach((he) => {
      he.property && (X[he.property] = lr(W, he.property));
    }), Mt(X), ze(String(n(W)));
  }, Nn = () => {
    const W = {};
    e.forEach((X) => {
      X.property && X.type === "boolean" && (W[X.property] = !1);
    }), Mt(W), ze("__new__");
  }, hr = () => {
    ze(null), Mt({});
  }, Qn = (W) => {
    if (le === "__new__") {
      const X = Object.fromEntries(
        e.filter((he) => he.property).map((he) => [he.property, it[he.property]])
      );
      ne?.(X);
    } else if (W != null) {
      const X = { ...W, ...it };
      te?.(W, X);
    }
    hr();
  }, $n = c && (h === "Top" || h === "TopAndBottom"), no = c && (h === "Bottom" || h === "TopAndBottom"), mr = d && e.some((W) => Ps(W, d)), ro = (W, X, he) => W.render ? W.render(X, { index: 0 }) : $o(lr(X, W.property), W.format), jo = (W) => {
    const X = [Ne.cell];
    return W.align === "center" && X.push(Ne.center), W.align === "right" && X.push(Ne.right), W.frozen && X.push(Ne.frozen), X.join(" ");
  }, Tr = D ? t : Ze.filtered, oo = () => {
    const W = od(
      Tr,
      Ce.map((Xe) => Xe.column)
    ), X = new Blob([`\uFEFF${W}`], {
      type: "text/csv;charset=utf-8"
    }), he = URL.createObjectURL(X), ke = document.createElement("a");
    ke.href = he, ke.download = `${L}.csv`, document.body.appendChild(ke), ke.click(), ke.remove(), URL.revokeObjectURL(he);
  }, gn = ce.length, yn = Ee(() => {
    if (!M || gn === 0)
      return { start: 0, end: gn, top: 0, bottom: 0 };
    const W = 5, X = Math.max(
      0,
      Math.floor(St / C) - W
    ), he = Math.ceil(Q / C) + W * 2, ke = Math.min(gn, X + he), Xe = X * C, Ot = Math.max(0, (gn - ke) * C);
    return { start: X, end: ke, top: Xe, bottom: Ot };
  }, [M, gn, St, C, Q]), Dn = Ce.length + (De ? 1 : 0) + (me ? 1 : 0);
  return /* @__PURE__ */ z("div", { className: [Ne.grid, V].filter(Boolean).join(" "), children: [
    $n && /* @__PURE__ */ o(
      ns,
      {
        pageNumber: Ze.pageNumber,
        pageSize: Ze.pageSize,
        count: Ze.total,
        pageSizeOptions: p,
        pageNumbersCount: g,
        showSummary: y,
        showPageSizeSelector: m,
        ariaLabel: `${J}${no ? "Pagination (top)" : "Pagination"}`,
        onPageChange: Ve,
        onPageSizeChange: ut
      }
    ),
    (w || G || b || A) && /* @__PURE__ */ z("div", { className: Ne.toolbar, children: [
      w && // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- drop target for drag-to-group (pointer affordance)
      /* @__PURE__ */ o(
        "div",
        {
          className: [
            Ne.groupPanel,
            rt.length > 0 ? Ne.groupPanelActive : ""
          ].filter(Boolean).join(" "),
          "data-dx-grid-group-panel": !0,
          onDragOver: w ? (W) => W.preventDefault() : void 0,
          onDrop: w ? pr : void 0,
          children: rt.length > 0 ? rt.map((W) => {
            const X = e.find((he) => he.property === W)?.title ?? W;
            return /* @__PURE__ */ z("span", { className: Ne.groupChip, children: [
              X,
              ":",
              " ",
              /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: Ne.groupRemove,
                  onClick: () => qn(W),
                  "aria-label": `Remove group by ${X}`,
                  children: /* @__PURE__ */ o(Te, { icon: "close", size: "sm" })
                }
              )
            ] }, W);
          }) : /* @__PURE__ */ o("span", { className: Ne.groupPanelText, children: $ })
        }
      ),
      G && /* @__PURE__ */ o(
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
            onClick: () => nt((W) => !W),
            children: E
          }
        ),
        lt && /* @__PURE__ */ o(
          "div",
          {
            className: Ne.pickerPanel,
            role: "menu",
            "aria-label": E,
            children: e.map((W, X) => {
              const he = io(W, X);
              return /* @__PURE__ */ z("label", { className: Ne.pickerItem, children: [
                /* @__PURE__ */ o(
                  "input",
                  {
                    type: "checkbox",
                    checked: re.has(he),
                    onChange: () => fr(he)
                  }
                ),
                W.title ?? W.property
              ] }, he);
            })
          }
        )
      ] }),
      A && /* @__PURE__ */ o(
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
        style: M ? { maxHeight: I } : void 0,
        onScroll: M ? (W) => {
          j(W.currentTarget.scrollTop), be(W.currentTarget.clientHeight);
        } : void 0,
        children: [
          /* @__PURE__ */ z(
            "table",
            {
              className: Ne.table,
              role: "grid",
              "aria-rowcount": (M ? gn : Ze.total) + 1,
              "aria-label": Y,
              "aria-busy": H || void 0,
              children: [
                /* @__PURE__ */ z("colgroup", { children: [
                  Ce.map(({ key: W, column: X }) => /* @__PURE__ */ o(
                    "col",
                    {
                      style: {
                        width: Qe[W] ?? X.width,
                        minWidth: X.minWidth,
                        maxWidth: X.maxWidth
                      }
                    },
                    W
                  )),
                  De && /* @__PURE__ */ o("col", { style: { width: "8rem" } })
                ] }),
                /* @__PURE__ */ z("thead", { children: [
                  /* @__PURE__ */ z("tr", { children: [
                    Ce.map(({ key: W, column: X }) => {
                      const he = Qd(X, r), ke = xe.find((Et) => Et.property === X.property), Xe = ke ? xe.indexOf(ke) + 1 : 0, Ot = X.align ?? "left";
                      return /* @__PURE__ */ z(
                        "th",
                        {
                          "aria-sort": he && ke ? Jd[ke.sortOrder] : "none",
                          className: [
                            Ne.header,
                            Ot === "center" ? Ne.center : "",
                            Ot === "right" ? Ne.right : "",
                            X.frozen ? Ne.frozen : ""
                          ].filter(Boolean).join(" "),
                          style: X.frozen ? { left: je[W] } : void 0,
                          scope: "col",
                          draggable: N || w || void 0,
                          onDragStart: N || w ? (Et) => {
                            Et.dataTransfer && (Et.dataTransfer.effectAllowed = "move"), Bt(W);
                          } : void 0,
                          onDragOver: N ? (Et) => Et.preventDefault() : void 0,
                          onDrop: N ? () => _n(W) : void 0,
                          children: [
                            he ? /* @__PURE__ */ z(
                              "button",
                              {
                                type: "button",
                                className: Ne.sortButton,
                                onClick: () => X.property != null && Ye(X.property),
                                "aria-label": ke ? ke.sortOrder === "Ascending" ? `Sort ${X.title ?? X.property} descending` : `Sort ${X.title ?? X.property} ascending` : `Sort ${X.title ?? X.property} ascending`,
                                children: [
                                  X.title ?? X.property,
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
                            ) : X.title ?? X.property,
                            x && // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- pointer-drag column resize; keyboard column resize is not implemented
                            /* @__PURE__ */ o(
                              "span",
                              {
                                className: Ne.resizeHandle,
                                "data-dx-grid-resize": !0,
                                role: "separator",
                                "aria-orientation": "vertical",
                                "aria-label": `Resize ${X.title ?? X.property}`,
                                onMouseDown: (Et) => {
                                  Et.preventDefault(), Et.stopPropagation();
                                  const Jt = Qe[W] ?? X.width, Qt = Jt ? parseFloat(Jt) : 96;
                                  ot(
                                    W,
                                    Et.clientX,
                                    Number.isFinite(Qt) ? Qt : 96
                                  );
                                },
                                onMouseMove: (Et) => {
                                  Oe.current?.key === W && pt(Et.clientX);
                                },
                                onMouseUp: Wt,
                                onMouseLeave: () => {
                                  Oe.current?.key === W && Wt();
                                }
                              }
                            )
                          ]
                        },
                        W
                      );
                    }),
                    me && /* @__PURE__ */ o("th", { className: Ne.header, scope: "col", children: "Expand" }),
                    De && /* @__PURE__ */ o("th", { className: Ne.header, scope: "col", children: "Actions" })
                  ] }),
                  mr && /* @__PURE__ */ o("tr", { children: Ce.map(({ key: W, column: X }) => {
                    if (!Ps(X, d))
                      return /* @__PURE__ */ o("td", { className: Ne.filterCell }, W);
                    const he = Ie.get(X.property ?? "");
                    return /* @__PURE__ */ z("td", { className: Ne.filterCell, children: [
                      /* @__PURE__ */ z(
                        "label",
                        {
                          className: Ne.visuallyHidden,
                          htmlFor: `df-${X.property}`,
                          children: [
                            "Filter ",
                            X.title ?? X.property
                          ]
                        }
                      ),
                      /* @__PURE__ */ o(
                        "select",
                        {
                          id: `df-${X.property}`,
                          className: Ne.filterSelect,
                          value: he?.operator ?? Ls(X.type ?? "string"),
                          onChange: (ke) => Be(X.property ?? "", {
                            ...he,
                            operator: ke.target.value
                          }),
                          "aria-label": `${X.title ?? X.property} operator`,
                          children: Ma.filter((ke) => ke !== "Custom").map(
                            (ke) => /* @__PURE__ */ o("option", { value: ke, children: ke }, ke)
                          )
                        }
                      ),
                      /* @__PURE__ */ o(
                        "input",
                        {
                          className: Ne.filterInput,
                          value: he?.value ?? "",
                          onChange: (ke) => Be(X.property ?? "", {
                            ...he,
                            value: ke.target.value
                          }),
                          placeholder: `Filter ${X.title ?? X.property}`,
                          "aria-label": `${X.title ?? X.property} value`
                        }
                      )
                    ] }, W);
                  }) })
                ] }),
                /* @__PURE__ */ z("tbody", { children: [
                  le === "__new__" && /* @__PURE__ */ z("tr", { className: Ne.editRow, children: [
                    Ce.map(({ key: W, column: X }) => /* @__PURE__ */ o("td", { className: Ne.editCell, children: X.property && /* @__PURE__ */ o(
                      "input",
                      {
                        className: Ne.editInput,
                        type: X.type === "number" ? "number" : X.type === "boolean" ? "checkbox" : "text",
                        checked: X.type === "boolean" ? !!it[X.property] : void 0,
                        value: X.type === "boolean" ? void 0 : String(it[X.property] ?? ""),
                        onChange: (he) => Mt((ke) => ({
                          ...ke,
                          [X.property]: X.type === "boolean" ? he.target.checked : he.target.value
                        })),
                        "aria-label": `${X.title ?? X.property} (new)`
                      }
                    ) }, W)),
                    De && /* @__PURE__ */ z("td", { className: Ne.editCell, children: [
                      /* @__PURE__ */ o(
                        "button",
                        {
                          type: "button",
                          className: Ne.commandButton,
                          onClick: () => Qn(),
                          children: "Save"
                        }
                      ),
                      /* @__PURE__ */ o(
                        "button",
                        {
                          type: "button",
                          className: Ne.commandButton,
                          onClick: hr,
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
                  ce.slice(yn.start, yn.end).map((W, X) => {
                    const he = yn.start + X, ke = M ? he + 2 : void 0;
                    if (W.type === "group" && W.group) {
                      const Qt = ee.has(W.group.key);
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
                                paddingInlineStart: `${W.group.level * 16}px`
                              },
                              onClick: () => Po(W.group.key),
                              children: [
                                /* @__PURE__ */ o("span", { "aria-hidden": "true", children: Qt ? "▼" : "▶" }),
                                W.group.title,
                                ": ",
                                W.group.display,
                                " (",
                                W.group.count,
                                ")"
                              ]
                            }
                          ) })
                        },
                        `group-${W.group.key}`
                      );
                    }
                    const Xe = W.row, Ot = n(Xe), Et = (_ ?? []).includes(Ot), Jt = le != null && le === String(Ot);
                    return /* @__PURE__ */ z(tt, { children: [
                      /* @__PURE__ */ z(
                        "tr",
                        {
                          "aria-rowindex": ke,
                          className: [
                            Z || v !== "None" ? Ne.clickable : "",
                            Et ? Ne.selected : "",
                            Jt ? Ne.editRow : ""
                          ].filter(Boolean).join(" "),
                          "aria-selected": v !== "None" ? Et : void 0,
                          onClick: Z || v !== "None" ? (Qt) => {
                            eu(Qt.target) || (Fe(Xe), bt(Xe));
                          } : void 0,
                          children: [
                            Ce.map(({ key: Qt, column: At }) => /* @__PURE__ */ o(
                              "td",
                              {
                                className: jo(At),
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
                            me && /* @__PURE__ */ o("td", { className: Ne.expandCell, children: /* @__PURE__ */ o(
                              "button",
                              {
                                type: "button",
                                className: Ne.expandToggle,
                                "aria-expanded": ve(Ot),
                                "aria-label": ve(Ot) ? "Collapse row" : "Expand row",
                                onClick: () => $e(Ot),
                                children: ve(Ot) ? "▼" : "▶"
                              }
                            ) }),
                            De && /* @__PURE__ */ o("td", { className: Ne.commandCell, children: Jt ? /* @__PURE__ */ z(tt, { children: [
                              /* @__PURE__ */ o(
                                "button",
                                {
                                  type: "button",
                                  className: Ne.commandButton,
                                  onClick: () => Qn(Xe),
                                  children: "Save"
                                }
                              ),
                              /* @__PURE__ */ o(
                                "button",
                                {
                                  type: "button",
                                  className: Ne.commandButton,
                                  onClick: hr,
                                  children: "Cancel"
                                }
                              )
                            ] }) : /* @__PURE__ */ z(tt, { children: [
                              R !== "None" && /* @__PURE__ */ o(
                                "button",
                                {
                                  type: "button",
                                  className: Ne.commandButton,
                                  onClick: () => Ro(Xe),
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
                      me && ve(Ot) && _e && /* @__PURE__ */ o("tr", { className: Ne.detailRow, children: /* @__PURE__ */ o(
                        "td",
                        {
                          colSpan: Dn,
                          className: Ne.detailCell,
                          children: _e(Xe)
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
                P && P.length > 0 && /* @__PURE__ */ o("tfoot", { children: /* @__PURE__ */ z("tr", { className: Ne.footerRow, children: [
                  Ce.map(({ key: W, column: X }) => {
                    const he = P.filter(
                      (ke) => ke.property === X.property
                    );
                    return /* @__PURE__ */ o(
                      "td",
                      {
                        className: [
                          Ne.footerCell,
                          X.align === "right" ? Ne.right : "",
                          X.align === "center" ? Ne.center : ""
                        ].filter(Boolean).join(" "),
                        children: he.map((ke, Xe) => /* @__PURE__ */ z(
                          "div",
                          {
                            className: Ne.footerValue,
                            children: [
                              ke.title ? `${ke.title}: ` : "",
                              $o(
                                rd(Tr, ke, lr),
                                ke.format
                              )
                            ]
                          },
                          `${ke.property}-${ke.type}-${Xe}`
                        ))
                      },
                      W
                    );
                  }),
                  De && /* @__PURE__ */ o("td", { className: Ne.footerCell })
                ] }) })
              ]
            }
          ),
          Ze.items.length === 0 && !H && /* @__PURE__ */ o("div", { className: Ne.empty, children: ie }),
          H && /* @__PURE__ */ o("div", { className: Ne.loading, role: "status", children: "Loading…" })
        ]
      }
    ),
    no && /* @__PURE__ */ o(
      ns,
      {
        pageNumber: Ze.pageNumber,
        pageSize: Ze.pageSize,
        count: Ze.total,
        pageSizeOptions: p,
        pageNumbersCount: g,
        showSummary: y,
        showPageSizeSelector: m,
        ariaLabel: `${J}${$n ? "Pagination (bottom)" : "Pagination"}`,
        onPageChange: Ve,
        onPageSizeChange: ut
      }
    )
  ] });
}
const tu = "_wrap_avqds_1", nu = "_grid_avqds_7", ru = "_stacked_avqds_13", ou = "_item_avqds_19", su = "_empty_avqds_25", Pr = {
  wrap: tu,
  grid: nu,
  stacked: ru,
  item: ou,
  empty: su
};
function cS({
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
  className: f,
  ariaLabel: p = "Data list"
}) {
  const [g, h] = K(1), [y, m] = K(t), v = e.length, _ = Math.max(1, Math.ceil(v / y)), u = Math.min(Math.max(1, g), _), b = Ee(() => {
    const x = (u - 1) * y;
    return e.slice(x, x + y);
  }, [e, u, y]), E = r ? Pr.grid : Pr.stacked;
  return /* @__PURE__ */ z(
    "div",
    {
      className: [Pr.wrap, f].filter(Boolean).join(" "),
      "aria-label": p,
      children: [
        l && s != null ? s : v === 0 ? d ?? /* @__PURE__ */ o("div", { className: Pr.empty, children: i }) : /* @__PURE__ */ o("div", { className: E, children: b.map((x, N) => /* @__PURE__ */ o("div", { className: Pr.item, children: a ? a(x, N) : String(x) }, N)) }),
        /* @__PURE__ */ o(
          ns,
          {
            ariaLabel: `${p} Pagination`,
            pageNumber: u,
            pageSize: y,
            count: v,
            pageSizeOptions: n,
            showPageSizeSelector: c,
            onPageChange: h,
            onPageSizeChange: (x) => {
              m(x), h(1);
            }
          }
        )
      ]
    }
  );
}
const au = "_label_1qfpw_1", lu = {
  label: au
}, dS = ct(function({ className: t, children: n, ...r }, a) {
  return /* @__PURE__ */ o(
    "label",
    {
      ref: a,
      className: [lu.label, t].filter(Boolean).join(" "),
      ...r,
      children: n
    }
  );
}), iu = "_textbox_162vt_1", cu = "_invalid_162vt_37", du = "_xs_162vt_58", uu = "_sm_162vt_64", fu = "_md_162vt_70", pu = "_lg_162vt_76", hu = "_xl_162vt_82", qo = {
  textbox: iu,
  invalid: cu,
  xs: du,
  sm: uu,
  md: fu,
  lg: pu,
  xl: hu
}, ys = ct(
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
), co = ys, mu = "_checkbox_1bb6c_1", _u = {
  checkbox: mu
}, gu = ct(
  function({ className: t, indeterminate: n = !1, ...r }, a) {
    const i = ae(null);
    return we(() => {
      i.current && (i.current.indeterminate = n);
    }, [n]), /* @__PURE__ */ o(
      "input",
      {
        ref: (d) => {
          i.current = d, typeof a == "function" ? a(d) : a && (a.current = d);
        },
        type: "checkbox",
        className: [_u.checkbox, t].filter(Boolean).join(" "),
        ...r
      }
    );
  }
), yu = {
  switch: "_switch_19gf1_1"
}, uS = ct(function({ className: t, ...n }, r) {
  const [a, i] = K(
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
      className: [yu.switch, t].filter(Boolean).join(" "),
      ...n,
      onChange: (s) => {
        n.checked === void 0 && i(s.target.checked), n.onChange?.(s);
      }
    }
  );
}), bu = "_trigger_1degz_1", xu = "_tooltip_1degz_7", vu = "_top_1degz_37", wu = "_right_1degz_43", ku = "_bottom_1degz_49", Nu = "_left_1degz_55", $u = "_arrow_1degz_61", Su = "_floating_1degz_73", Wn = {
  trigger: bu,
  tooltip: xu,
  "se-tooltip-in": "_se-tooltip-in_1degz_1",
  top: vu,
  right: wu,
  bottom: ku,
  left: Nu,
  arrow: $u,
  floating: Su,
  "se-floating-tooltip-in": "_se-floating-tooltip-in_1degz_1"
}, uo = 8;
function Ou(e, t) {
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
function fS({
  content: e,
  children: t,
  placement: n = "top",
  delayMs: r = 300,
  durationMs: a,
  targetSelector: i,
  className: d
}) {
  const s = ft(), l = ae(null), c = ae(null), f = ae(null), p = ae(!1), g = ae(() => {
  }), [h, y] = K(!1), [m, v] = K(n), [_, u] = K(n);
  n !== _ && (u(n), v(n));
  const [b, E] = K(null), x = () => {
    l.current !== null && (window.clearTimeout(l.current), l.current = null);
  }, N = () => {
    x(), l.current = window.setTimeout(() => {
      l.current = null, y(!0);
    }, r);
  }, w = () => {
    x(), y(!1);
  };
  if (we(() => () => x(), []), we(() => {
    if (i || !h || !f.current) return;
    const k = f.current.getBoundingClientRect(), P = k.top, A = window.innerHeight - k.bottom, L = k.left, D = window.innerWidth - k.right;
    let S = n;
    n === "top" && P < 64 && A > P ? S = "bottom" : n === "bottom" && A < 64 && P > A ? S = "top" : n === "left" && L < 64 && D > L ? S = "right" : n === "right" && D < 64 && L > D && (S = "left"), v(S);
  }, [i, h, n]), Jr(() => {
    if (i || !h) return;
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
  }, [i, h]), we(() => {
    if (!h || a == null) return;
    const k = window.setTimeout(() => y(!1), a);
    return () => window.clearTimeout(k);
  }, [h, a]), we(() => {
    if (i || !h) return;
    const k = (P) => {
      P.key === "Escape" && w();
    };
    return window.addEventListener("keydown", k), () => window.removeEventListener("keydown", k);
  }, [i, h]), we(() => {
    if (!i) return;
    let k = null, P = null;
    const A = () => {
      k !== null && (window.clearTimeout(k), k = null);
    }, L = () => {
      A(), P = null, E(null);
    };
    g.current = L;
    const D = (R) => {
      A(), P = R, k = window.setTimeout(() => {
        k = null, E(R);
      }, r);
    }, S = (R) => R instanceof Element ? R.closest(i) : null, T = (R) => {
      const G = S(R.target);
      !G || G === P || D(G);
    }, M = (R) => {
      const G = S(R.target);
      if (!G || G !== P) return;
      const te = R.relatedTarget;
      te instanceof Element && G.contains(te) || L();
    }, C = (R) => {
      R.key === "Escape" && L();
    }, I = () => L();
    return document.addEventListener("mouseover", T), document.addEventListener("mouseout", M), document.addEventListener("focusin", T), document.addEventListener("focusout", M), document.addEventListener("keydown", C), document.addEventListener("scroll", I, !0), window.addEventListener("resize", I), () => {
      A(), document.removeEventListener("mouseover", T), document.removeEventListener("mouseout", M), document.removeEventListener("focusin", T), document.removeEventListener("focusout", M), document.removeEventListener("keydown", C), document.removeEventListener("scroll", I, !0), window.removeEventListener("resize", I), P = null, E(null);
    };
  }, [i, r]), we(() => {
    if (!i || b === null || a == null) return;
    const k = window.setTimeout(() => g.current(), a);
    return () => window.clearTimeout(k);
  }, [i, b, a]), Jr(() => {
    const k = b;
    if (!k) return;
    const P = k.getAttribute("aria-describedby");
    return k.setAttribute(
      "aria-describedby",
      [P, s].filter(Boolean).join(" ")
    ), () => {
      P == null ? k.removeAttribute("aria-describedby") : k.setAttribute("aria-describedby", P);
    };
  }, [b, s]), Jr(() => {
    const k = c.current, P = b;
    if (!k || !P) return;
    if (p.current = !1, typeof k.showPopover == "function")
      try {
        k.showPopover();
      } catch {
      }
    const A = P.getBoundingClientRect(), L = k.getBoundingClientRect(), D = A.top, S = window.innerHeight - A.bottom, T = A.left, M = window.innerWidth - A.right;
    let C = n;
    return n === "top" && D < L.height + 8 && S > D ? C = "bottom" : n === "bottom" && S < L.height + 8 && D > S ? C = "top" : n === "left" && T < L.width + 8 && M > T ? C = "right" : n === "right" && M < L.width + 8 && T > M && (C = "left"), v(C), Object.assign(k.style, Ou(A, C)), () => {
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
          Wn.tooltip,
          Wn[m],
          Wn.floating,
          d
        ].filter(Boolean).join(" "),
        children: [
          e,
          /* @__PURE__ */ o("span", { className: Wn.arrow, "aria-hidden": "true" })
        ]
      }
    ) : null;
  const $ = qt(t) ? hs(t, {
    "aria-describedby": [
      t.props["aria-describedby"],
      h ? s : null
    ].filter((k) => typeof k == "string").join(" ") || void 0
  }) : t;
  return (
    // Presentational hit-area: hover/focus handlers here, semantics and
    // keyboard interaction live on the child trigger.
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    /* @__PURE__ */ z(
      "span",
      {
        ref: f,
        className: [Wn.trigger, d].filter(Boolean).join(" "),
        onMouseEnter: N,
        onMouseLeave: w,
        onFocus: N,
        onBlur: w,
        children: [
          $,
          h && /* @__PURE__ */ z(
            "span",
            {
              ref: c,
              popover: typeof HTMLElement < "u" && "showPopover" in HTMLElement.prototype ? "auto" : void 0,
              onToggle: (k) => {
                k.newState === "closed" && !p.current && w();
              },
              role: "tooltip",
              id: s,
              className: [Wn.tooltip, Wn[m]].filter(Boolean).join(" "),
              children: [
                e,
                /* @__PURE__ */ o("span", { className: Wn.arrow, "aria-hidden": "true" })
              ]
            }
          )
        ]
      }
    )
  );
}
const Eu = "_dialog_1t7pw_1", Cu = "_sm_1t7pw_104", Tu = "_resizable_1t7pw_110", Mu = "_md_1t7pw_113", Au = "_lg_1t7pw_117", Du = "_header_1t7pw_121", Iu = "_title_1t7pw_132", zu = "_description_1t7pw_139", Lu = "_close_1t7pw_146", Pu = "_body_1t7pw_176", Ru = "_footer_1t7pw_188", bn = {
  dialog: Eu,
  "se-dialog-in": "_se-dialog-in_1t7pw_1",
  "side-right": "_side-right_1t7pw_63",
  "side-left": "_side-left_1t7pw_69",
  "side-top": "_side-top_1t7pw_75",
  "side-bottom": "_side-bottom_1t7pw_81",
  "no-mask": "_no-mask_1t7pw_89",
  sm: Cu,
  resizable: Tu,
  md: Mu,
  lg: Au,
  header: Du,
  title: Iu,
  description: zu,
  close: Lu,
  body: Pu,
  footer: Ru
};
function za({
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
  closeOnEsc: f = !0,
  resizable: p = !1,
  side: g = null,
  showCloseButton: h = !0,
  showMask: y = !0,
  canClose: m,
  className: v
}) {
  const _ = ae(null), u = ft(), b = ft(), E = ae(t);
  we(() => {
    E.current = t;
  });
  const x = ae(m);
  we(() => {
    x.current = m;
  });
  const N = ae(f);
  we(() => {
    N.current = f;
  });
  const w = ae(!1), $ = ae(!1), k = q(() => {
    if (w.current) return;
    const L = x.current?.();
    if (L instanceof Promise) {
      L.then((D) => {
        D && !w.current && (w.current = !0, E.current());
      });
      return;
    }
    L !== !1 && (w.current = !0, E.current());
  }, []), P = q(() => {
    if ($.current) {
      $.current = !1;
      return;
    }
    E.current();
  }, []), A = q(
    (L) => {
      if (L.key !== "Tab" || !_.current) return;
      const D = Array.from(
        _.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(
        (T) => T.offsetWidth > 0 || T.offsetHeight > 0 || T === document.activeElement
      );
      if (D.length === 0) {
        L.preventDefault();
        return;
      }
      const S = D.indexOf(document.activeElement);
      if (L.shiftKey) {
        if (S <= 0) {
          L.preventDefault();
          const T = D[D.length - 1];
          T && T.focus();
        }
      } else if (S === -1 || S === D.length - 1) {
        L.preventDefault();
        const T = D[0];
        T && T.focus();
      }
    },
    []
  );
  return we(() => {
    const L = _.current;
    if (L)
      if (e && !L.open) {
        const D = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        L.showModal(), (L.querySelector(
          'button[aria-label="Close dialog"]'
        ) ?? L.querySelector("button"))?.focus();
        const T = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const M = (C) => {
          C.preventDefault(), N.current && k();
        };
        return L.addEventListener("cancel", M), () => {
          L.removeEventListener("cancel", M), document.body.style.overflow = T, D?.focus({ preventScroll: !0 });
        };
      } else !e && L.open && ($.current = w.current, w.current = !1, L.close());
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
        v
      ].filter(Boolean).join(" "),
      style: {
        width: s ?? void 0,
        // Explicit width escapes the size tier's max-width cap.
        maxWidth: s != null ? "none" : void 0,
        height: l ?? void 0
      },
      onClose: P,
      onClick: (L) => {
        L.target === _.current && c && k();
      },
      "aria-modal": "true",
      "aria-labelledby": n ? u : void 0,
      "aria-describedby": r ? b : void 0,
      onKeyDown: A,
      children: [
        n && /* @__PURE__ */ z("header", { className: bn.header, children: [
          /* @__PURE__ */ z("div", { children: [
            /* @__PURE__ */ o("h2", { id: u, className: bn.title, children: n }),
            r && /* @__PURE__ */ o("p", { id: b, className: bn.description, children: r })
          ] }),
          h !== !1 && /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: bn.close,
              onClick: () => {
                k();
              },
              "aria-label": "Close dialog",
              children: /* @__PURE__ */ o(Te, { icon: "close", size: "sm" })
            }
          )
        ] }),
        a && /* @__PURE__ */ o("div", { className: bn.body, children: a }),
        i && /* @__PURE__ */ o("footer", { className: bn.footer, children: i })
      ]
    }
  );
}
const ju = "_typography_1jy8x_1", Bu = "_h1_1jy8x_39", Fu = "_h2_1jy8x_45", Hu = "_h3_1jy8x_51", Uu = "_h4_1jy8x_57", qu = "_h5_1jy8x_63", Wu = "_h6_1jy8x_69", Ku = "_button_1jy8x_99", Gu = "_caption_1jy8x_106", Vu = "_overline_1jy8x_112", Wo = {
  typography: ju,
  "display-1": "_display-1_1jy8x_8",
  "display-2": "_display-2_1jy8x_13",
  "display-3": "_display-3_1jy8x_18",
  "display-4": "_display-4_1jy8x_23",
  "display-5": "_display-5_1jy8x_28",
  "display-6": "_display-6_1jy8x_33",
  h1: Bu,
  h2: Fu,
  h3: Hu,
  h4: Uu,
  h5: qu,
  h6: Wu,
  "subtitle-1": "_subtitle-1_1jy8x_75",
  "subtitle-2": "_subtitle-2_1jy8x_81",
  "body-1": "_body-1_1jy8x_87",
  "body-2": "_body-2_1jy8x_92",
  button: Ku,
  caption: Gu,
  overline: Vu,
  "align-left": "_align-left_1jy8x_121",
  "align-center": "_align-center_1jy8x_125",
  "align-right": "_align-right_1jy8x_129",
  "align-justify": "_align-justify_1jy8x_133"
}, Yu = {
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
}, Xu = {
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
}, Zu = {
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
}, Ju = {
  left: "align-left",
  right: "align-right",
  center: "align-center",
  justify: "align-justify",
  start: "align-left",
  end: "align-right",
  justifyAll: "align-justify"
}, La = ct(function({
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
  const f = n === "auto" ? Yu[t] : Zu[n];
  return /* @__PURE__ */ o(
    f,
    {
      ref: c,
      className: [
        Wo.typography,
        Wo[Xu[t]],
        r ? Wo[Ju[r]] : null,
        d
      ].filter(Boolean).join(" "),
      ...l,
      children: a ?? s
    }
  );
}), Pa = dr(null);
function pS() {
  const e = An(Pa);
  if (!e)
    throw new Error("useDialog must be used within a <DialogProvider>");
  return e;
}
function hS({ children: e }) {
  const [t, n] = K([]), [, r] = K(0), a = ae(0), i = () => (a.current += 1, a.current), d = ae([]);
  we(() => {
    d.current = t;
  });
  const s = (g) => {
    const h = d.current[0];
    h && (h.kind === "confirm" ? h.resolve(!!g) : h.kind === "alert" ? h.resolve() : h.resolve(g), n((y) => y.slice(1)));
  }, l = Ee(
    () => ({
      confirm: (g = {}) => new Promise((h) => {
        n((y) => [
          ...y,
          { seq: i(), kind: "confirm", options: g, resolve: h }
        ]);
      }),
      alert: (g = {}) => new Promise((h) => {
        n((y) => [
          ...y,
          { seq: i(), kind: "alert", options: g, resolve: h }
        ]);
      }),
      open: (g = {}) => new Promise((h) => {
        n((y) => [
          ...y,
          { seq: i(), kind: "custom", options: g, resolve: h }
        ]);
      }),
      openSide: ({ position: g, showMask: h = !0, ...y }) => new Promise((m) => {
        n((v) => [
          ...v,
          {
            seq: i(),
            kind: "custom",
            options: { ...y, side: g, showMask: h },
            resolve: m
          }
        ]);
      }),
      close: (g) => s(g),
      closeAll: () => {
        n((g) => (g.forEach((h) => {
          h.kind === "confirm" ? h.resolve(!1) : h.kind === "alert" ? h.resolve() : h.resolve(void 0);
        }), []));
      },
      refresh: () => r((g) => g + 1)
    }),
    // settleHead reads the live queue ref, so the empty dep list is safe.
    []
  ), c = t[0];
  function f(g) {
    c && (c.kind === "confirm" ? c.resolve(!!g) : c.kind === "alert" ? c.resolve() : c.resolve(g), n((h) => h.slice(1)));
  }
  const p = c?.kind === "custom" ? c.options : null;
  return /* @__PURE__ */ z(Pa.Provider, { value: l, children: [
    e,
    /* @__PURE__ */ o(
      za,
      {
        open: t.length > 0,
        onClose: () => f(!1),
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
          /* @__PURE__ */ o(cn, { variant: "text", onClick: () => f(!1), children: c.options.cancelText ?? "Cancel" }),
          /* @__PURE__ */ o(
            cn,
            {
              severity: c.options.tone ?? "primary",
              onClick: () => f(!0),
              children: c.options.confirmText ?? "Confirm"
            }
          )
        ] }) : c?.kind === "custom" ? p?.footer ?? /* @__PURE__ */ o(cn, { variant: "text", onClick: () => f(void 0), children: "Close" }) : /* @__PURE__ */ o(cn, { onClick: () => f(!0), children: c?.kind === "alert" ? c.options.okText ?? "OK" : "OK" }),
        children: c?.kind === "custom" ? p?.content : c?.options.message != null && /* @__PURE__ */ o(La, { textStyle: "body1", children: c.options.message })
      },
      c?.seq ?? 0
    )
  ] });
}
const Qu = "_viewport_11t1p_1", ef = "_topLeft_11t1p_13", tf = "_topRight_11t1p_20", nf = "_bottomLeft_11t1p_25", rf = "_toast_11t1p_30", of = "_leaving_11t1p_61", sf = "_info_11t1p_77", af = "_success_11t1p_86", lf = "_warning_11t1p_95", cf = "_danger_11t1p_104", df = "_content_11t1p_113", uf = "_title_11t1p_118", ff = "_description_11t1p_141", pf = "_dismiss_11t1p_148", hf = "_actions_11t1p_169", mf = "_action_11t1p_169", _f = "_cancel_11t1p_177", gf = "_progress_11t1p_215", tn = {
  viewport: Qu,
  topLeft: ef,
  topRight: tf,
  bottomLeft: nf,
  toast: rf,
  "se-toast-in": "_se-toast-in_11t1p_1",
  leaving: of,
  "se-toast-out": "_se-toast-out_11t1p_1",
  info: sf,
  success: af,
  warning: lf,
  danger: cf,
  content: df,
  title: uf,
  description: ff,
  dismiss: pf,
  actions: hf,
  action: mf,
  cancel: _f,
  progress: gf,
  "se-toast-progress": "_se-toast-progress_11t1p_1"
}, Ra = dr(null);
function mS() {
  const e = An(Ra);
  if (!e)
    throw new Error("useToast must be used within a <ToastProvider>");
  return e;
}
const yf = 200, bf = {
  "top-left": "topLeft",
  "top-right": "topRight",
  "bottom-left": "bottomLeft",
  "bottom-right": "bottomRight"
};
function _S({
  children: e,
  durationMs: t = 4e3,
  position: n = "bottom-right",
  pauseOnHover: r = !0,
  className: a
}) {
  const [i, d] = K([]), [s, l] = K(!1), c = ae([]), f = ae(/* @__PURE__ */ new Map()), p = ae(!1), g = ae(0), h = (S) => {
    p.current = S, l(S);
  }, y = q((S) => {
    const T = f.current.get(S);
    T && (window.clearTimeout(T.timeoutId), T.remaining = Math.max(
      0,
      T.remaining - (Date.now() - T.startedAt)
    ));
  }, []), m = q((S) => {
    const T = f.current.get(S);
    T && (window.clearTimeout(T.timeoutId), f.current.delete(S));
  }, []), v = q(
    (S) => {
      m(S), d((T) => {
        const M = T.filter((C) => C.id !== S);
        return c.current = M, M;
      });
    },
    [m]
  ), _ = q(
    (S) => {
      const T = c.current.find((M) => M.id === S);
      !T || T.leaving || (T.onAutoClose?.(), v(S));
    },
    [v]
  ), u = q(
    (S) => {
      const T = f.current.get(S);
      !T || T.remaining <= 0 || (T.startedAt = Date.now(), T.timeoutId = window.setTimeout(() => _(S), T.remaining));
    },
    [_]
  ), b = q(() => {
    p.current || f.current.forEach((S, T) => y(T)), h(!0);
  }, [y]), E = q(() => {
    f.current.forEach((S, T) => u(T)), h(!1);
  }, [u]);
  we(() => {
    if (!r) return;
    const S = () => {
      document.hidden ? b() : E();
    };
    return document.addEventListener("visibilitychange", S), () => document.removeEventListener("visibilitychange", S);
  }, [r, b, E]);
  const x = q(
    (S) => {
      const T = c.current.find((M) => M.id === S);
      !T || T.leaving || (T.onDismiss?.(), d((M) => {
        const C = M.map(
          (I) => I.id === S ? { ...I, leaving: !0 } : I
        );
        return c.current = C, C;
      }), window.setTimeout(() => v(S), yf));
    },
    [v]
  ), N = q(
    (S) => {
      if (S.durationMs <= 0) return;
      const T = {
        remaining: S.durationMs,
        startedAt: Date.now(),
        timeoutId: 0
      };
      f.current.set(S.id, T), p.current || u(S.id);
    },
    [u]
  ), w = q(
    (S) => {
      const T = c.current.find((C) => C.id === S.id), M = {
        id: S.id ?? ++g.current,
        title: S.title,
        description: S.description,
        severity: S.severity ?? "info",
        durationMs: S.durationMs ?? t,
        action: S.action,
        cancel: S.cancel,
        dismissible: S.dismissible ?? !0,
        closeOnClick: S.closeOnClick ?? !1,
        payload: S.payload,
        click: S.click,
        showProgress: S.showProgress ?? !1,
        position: S.position ?? n,
        onDismiss: S.onDismiss,
        onAutoClose: S.onAutoClose
      };
      d((C) => {
        const I = T ? C.map(
          (R) => R.id === M.id ? { ...M, leaving: !1 } : R
        ) : [...C, M];
        return c.current = I, I;
      }), T && m(M.id), N(M);
    },
    [t, n, N, m]
  ), $ = q(
    (S) => {
      w({
        severity: S.severity ?? "info",
        title: S.summary ?? S.summaryContent,
        description: S.detail ?? S.detailContent,
        durationMs: S.duration,
        click: S.click,
        closeOnClick: S.closeOnClick,
        payload: S.payload
      });
    },
    [w]
  ), k = q(
    (S) => (T, M) => $({ severity: S, summary: T, detail: M }),
    [$]
  ), P = Ee(
    () => ({
      toast: w,
      notify: $,
      notifyInfo: k("info"),
      notifySuccess: k("success"),
      notifyWarning: k("warning"),
      notifyError: k("danger")
    }),
    [w, $, k]
  ), A = Ee(
    () => Array.from(/* @__PURE__ */ new Set([n, ...i.map((S) => S.position)])),
    [n, i]
  ), L = r ? b : void 0, D = r ? E : void 0;
  return /* @__PURE__ */ z(Ra.Provider, { value: P, children: [
    e,
    A.map((S) => (
      // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- hover listeners pause auto-dismiss; the live region itself is not interactive
      /* @__PURE__ */ o(
        "div",
        {
          className: [tn.viewport, tn[bf[S]], a].filter(Boolean).join(" "),
          "aria-live": "polite",
          "aria-atomic": "false",
          onMouseEnter: L,
          onMouseLeave: D,
          children: i.filter((T) => T.position === S).map((T) => (
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- click-to-close is a pointer affordance; the dismiss button provides the keyboard path
            /* @__PURE__ */ z(
              "div",
              {
                role: T.severity === "danger" ? "alert" : "status",
                "data-paused": s ? "true" : "false",
                "data-clickable": T.closeOnClick ? "true" : "false",
                className: [
                  tn.toast,
                  tn[T.severity],
                  T.leaving ? tn.leaving : ""
                ].filter(Boolean).join(" "),
                onClick: T.click || T.closeOnClick ? () => {
                  T.click?.(T.payload), T.closeOnClick && x(T.id);
                } : void 0,
                children: [
                  /* @__PURE__ */ z("div", { className: tn.content, children: [
                    /* @__PURE__ */ o("div", { className: tn.title, children: T.title }),
                    T.description && /* @__PURE__ */ o("div", { className: tn.description, children: T.description }),
                    (T.action || T.cancel) && /* @__PURE__ */ z("div", { className: tn.actions, children: [
                      T.action && /* @__PURE__ */ o(
                        "button",
                        {
                          type: "button",
                          className: tn.action,
                          onClick: () => {
                            T.action?.onClick?.(), x(T.id);
                          },
                          children: T.action.label
                        }
                      ),
                      T.cancel && /* @__PURE__ */ o(
                        "button",
                        {
                          type: "button",
                          className: tn.cancel,
                          onClick: () => {
                            T.cancel?.onClick?.(), x(T.id);
                          },
                          children: T.cancel.label
                        }
                      )
                    ] })
                  ] }),
                  T.dismissible && /* @__PURE__ */ o(
                    "button",
                    {
                      type: "button",
                      className: tn.dismiss,
                      onClick: () => x(T.id),
                      "aria-label": "Dismiss notification",
                      children: /* @__PURE__ */ o(Te, { icon: "close", size: "sm" })
                    }
                  ),
                  T.showProgress && T.durationMs > 0 && /* @__PURE__ */ o(
                    "div",
                    {
                      className: tn.progress,
                      style: { animationDuration: `${T.durationMs}ms` }
                    }
                  )
                ]
              },
              T.id
            )
          ))
        },
        S
      )
    ))
  ] });
}
const xf = "_navigator_1yt5f_3", vf = "_track_1yt5f_9", wf = "_spark_1yt5f_19", kf = "_window_1yt5f_28", Nf = "_handle_1yt5f_37", Kn = {
  navigator: xf,
  track: vf,
  spark: wf,
  window: kf,
  handle: Nf
};
function Rs(e, t, n, r, a) {
  let i = Math.max(n, Math.min(r, e)), d = Math.max(n, Math.min(r, t));
  if (d - i < a) {
    const s = (i + d) / 2;
    i = Math.max(n, s - a / 2), d = Math.min(r, i + a), i = Math.max(n, d - a);
  }
  return i > d && ([i, d] = [d, i]), { start: i, end: d };
}
function gS({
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
  const c = n !== void 0, [f, p] = K(
    () => r && Rs(
      r.start,
      r.end,
      e,
      t,
      d
    ) || {
      start: e,
      end: t
    }
  ), g = c && n ? n : f, h = ae(null), y = ae(null), m = q(
    ($) => {
      const k = Rs($.start, $.end, e, t, d);
      c || p(k), a?.(k);
    },
    [c, e, t, d, a]
  ), v = q(
    ($) => {
      const k = y.current;
      if (!k) return e;
      const P = k.getBoundingClientRect(), A = P.width > 0 ? ($ - P.left) / P.width : 0;
      return e + Math.max(0, Math.min(1, A)) * (t - e || 1);
    },
    [e, t]
  ), _ = q(
    ($) => (Math.max(e, Math.min(t, $)) - e) / (t - e || 1) * 100,
    [e, t]
  );
  we(() => {
    const $ = (P) => {
      const A = h.current;
      if (!A) return;
      const L = v(P.clientX);
      if (A.mode === "start") m({ start: L, end: g.end });
      else if (A.mode === "end") m({ start: g.start, end: L });
      else {
        const D = g.end - g.start, S = L - A.grabOffset;
        m({ start: S, end: S + D });
      }
    }, k = () => {
      h.current = null;
    };
    return document.addEventListener("pointermove", $), document.addEventListener("pointerup", k), () => {
      document.removeEventListener("pointermove", $), document.removeEventListener("pointerup", k);
    };
  }, [m, v, g]);
  const u = ($, k) => {
    k.preventDefault(), k.target.focus?.(), h.current = { mode: $, grabOffset: 0 };
  }, b = ($) => {
    const k = v($.clientX);
    if (k >= g.start && k <= g.end)
      h.current = { mode: "pan", grabOffset: k - g.start };
    else {
      const P = Math.abs(k - g.start), A = Math.abs(k - g.end);
      P <= A ? m({ start: k, end: g.end }) : m({ start: g.start, end: k });
    }
  }, E = (t - e || 1) / 100, x = ($) => (k) => {
    const P = k.shiftKey ? E * 10 : E;
    k.key === "ArrowLeft" || k.key === "ArrowDown" ? (k.preventDefault(), m(
      $ === "start" ? { start: g.start - P, end: g.end } : { start: g.start, end: g.end - P }
    )) : k.key === "ArrowRight" || k.key === "ArrowUp" ? (k.preventDefault(), m(
      $ === "start" ? { start: g.start + P, end: g.end } : { start: g.start, end: g.end + P }
    )) : k.key === "Home" ? (k.preventDefault(), m(
      $ === "start" ? { start: e, end: g.end } : { start: g.start, end: t }
    )) : k.key === "End" && (k.preventDefault(), m(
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
                  const P = k / (i.length - 1) * 100, A = Math.max(...i), L = Math.min(...i), D = A === L ? 12 : 22 - ($ - L) / (A - L) * 20;
                  return `${P},${D}`;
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
            onPointerDown: ($) => u("start", $),
            onKeyDown: x("start")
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
            onPointerDown: ($) => u("end", $),
            onKeyDown: x("end")
          }
        )
      ] })
    }
  );
}
const $f = "_gauge_pyq6q_3", Sf = "_value_pyq6q_11", Of = "_tick_pyq6q_16", Fn = {
  gauge: $f,
  value: Sf,
  tick: Of
}, fo = 150, js = 240;
function Bs(e, t, n, r) {
  const a = (r - 90) * Math.PI / 180;
  return [e + n * Math.cos(a), t + n * Math.sin(a)];
}
function Fs(e, t, n, r, a) {
  const [i, d] = Bs(e, t, n, r), [s, l] = Bs(e, t, n, a), c = a - r > 180 ? 1 : 0;
  return `M ${i} ${d} A ${n} ${n} 0 ${c} 1 ${s} ${l}`;
}
function Ef(e, t, n) {
  if (!t || t.length === 0) return n;
  let r = n;
  for (const a of t)
    e >= a.offset && (r = a.color);
  return r;
}
function yS({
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
  className: f
}) {
  const p = n - t || 1, g = Math.max(0, Math.min(1, (e - t) / p)), h = "var(--dx-border-color)", y = a ?? "var(--dx-primary-color)", m = 100, v = 96, _ = 80, u = fo + js * g;
  return /* @__PURE__ */ z(
    "div",
    {
      role: "meter",
      "aria-label": c,
      "aria-valuenow": e,
      "aria-valuemin": t,
      "aria-valuemax": n,
      className: [Fn.gauge, f].filter(Boolean).join(" "),
      style: { width: d },
      children: [
        /* @__PURE__ */ z("svg", { viewBox: "0 0 200 130", width: "100%", "aria-hidden": "true", children: [
          /* @__PURE__ */ o(
            "path",
            {
              d: Fs(m, v, _, fo, fo + js),
              fill: "none",
              stroke: h,
              strokeWidth: r,
              strokeLinecap: "round"
            }
          ),
          g > 0 && /* @__PURE__ */ o(
            "path",
            {
              d: Fs(m, v, _, fo, u),
              fill: "none",
              stroke: Ef(g, i, y),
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
function ja(e, t, n, r) {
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
const So = (e) => new Intl.NumberFormat(void 0, { maximumFractionDigits: 2 }).format(e);
function Or(e, t, n, r) {
  const a = (r - 90) * Math.PI / 180;
  return [e + n * Math.cos(a), t + n * Math.sin(a)];
}
function Hs(e, t, n, r, a) {
  const [i, d] = Or(e, t, n, r), [s, l] = Or(e, t, n, a), c = a - r > 180 ? 1 : 0;
  return `M ${i} ${d} A ${n} ${n} 0 ${c} 1 ${s} ${l}`;
}
function bS({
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
  showValue: f = !0,
  formatValue: p = (y) => String(Math.round(y * 100) / 100),
  ariaLabel: g = "Gauge",
  className: h
}) {
  const y = n - t || 1, m = (L) => Math.max(0, Math.min(1, (L - t) / y)), _ = a - r >= 360 ? r + 359.999 : a, u = (L) => r + (_ - r) * m(L), b = l ?? "var(--dx-primary-color)", E = "var(--dx-border-color)", { count: x = 8, step: N, showLabels: w = !0 } = i, $ = 100, k = 100, P = 78, A = (L, D, S) => {
    const [T, M] = Or($, k, P - 14, u(L));
    return /* @__PURE__ */ o("g", { children: /* @__PURE__ */ o(
      "line",
      {
        x1: $,
        y1: k,
        x2: T,
        y2: M,
        stroke: D,
        strokeWidth: 4,
        strokeLinecap: "round"
      }
    ) }, S);
  };
  return /* @__PURE__ */ z(
    "div",
    {
      role: "meter",
      "aria-label": g,
      "aria-valuenow": e,
      "aria-valuemin": t,
      "aria-valuemax": n,
      className: [Fn.gauge, h].filter(Boolean).join(" "),
      style: { width: c },
      children: [
        /* @__PURE__ */ z("svg", { viewBox: "0 0 200 200", width: "100%", "aria-hidden": "true", children: [
          /* @__PURE__ */ o(
            "path",
            {
              d: Hs($, k, P, r, _),
              fill: "none",
              stroke: E,
              strokeWidth: 12,
              strokeLinecap: "round"
            }
          ),
          d.map((L, D) => /* @__PURE__ */ o(
            "path",
            {
              d: Hs(
                $,
                k,
                P,
                u(Math.max(t, L.from)),
                u(Math.min(n, L.to))
              ),
              fill: "none",
              stroke: L.color,
              strokeWidth: 12
            },
            `range-${D}`
          )),
          ja(t, n, x, N).map((L, D) => {
            const [S, T] = Or($, k, P - 10, u(L)), [M, C] = Or($, k, P - 16, u(L)), [I, R] = Or($, k, P - 26, u(L));
            return /* @__PURE__ */ z("g", { children: [
              /* @__PURE__ */ o(
                "line",
                {
                  x1: S,
                  y1: T,
                  x2: M,
                  y2: C,
                  stroke: E,
                  strokeWidth: 1.5
                }
              ),
              w && /* @__PURE__ */ o(
                "text",
                {
                  x: I,
                  y: R + 4,
                  textAnchor: "middle",
                  className: Fn.tick,
                  children: So(L)
                }
              )
            ] }, D);
          }),
          A(e, b, "value"),
          s.map(
            (L, D) => A(L.value, L.color ?? b, `extra-${D}`)
          ),
          /* @__PURE__ */ o("circle", { cx: $, cy: k, r: 7, fill: b })
        ] }),
        f && /* @__PURE__ */ o("div", { className: Fn.value, children: p(e) })
      ]
    }
  );
}
function xS({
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
  formatValue: f = (h) => String(Math.round(h * 100) / 100),
  ariaLabel: p = "Gauge",
  className: g
}) {
  const h = n - t || 1, y = r === "vertical", m = s ?? (y ? 220 : 280), { count: v = 5, step: _, showLabels: u = !0 } = a, b = d ?? "var(--dx-primary-color)", E = "var(--dx-border-color)", x = 8, N = (A) => {
    const D = (Math.max(t, Math.min(n, A)) - t) / h;
    return y ? m - x - D * (m - x * 2) : x + D * (m - x * 2);
  }, w = () => ja(t, n, v, _).map((A, L) => {
    const D = N(A);
    return /* @__PURE__ */ z("g", { children: [
      y ? /* @__PURE__ */ o(
        "line",
        {
          x1: -6,
          y1: D,
          x2: 0,
          y2: D,
          stroke: E,
          strokeWidth: 1.5
        }
      ) : /* @__PURE__ */ o(
        "line",
        {
          x1: D,
          y1: -6,
          x2: D,
          y2: 0,
          stroke: E,
          strokeWidth: 1.5
        }
      ),
      u && (y ? /* @__PURE__ */ o("text", { x: -10, y: D + 4, textAnchor: "end", className: Fn.tick, children: So(A) }) : /* @__PURE__ */ o("text", { x: D, y: -10, textAnchor: "middle", className: Fn.tick, children: So(A) }))
    ] }, L);
  }), $ = () => i.map((A, L) => {
    const D = N(A.from), S = N(A.to), T = Math.min(D, S), M = Math.abs(S - D);
    return y ? /* @__PURE__ */ o(
      "rect",
      {
        x: -l / 2,
        y: T,
        width: l,
        height: M,
        fill: A.color,
        opacity: 0.35
      },
      L
    ) : /* @__PURE__ */ o(
      "rect",
      {
        x: T,
        y: -l / 2,
        width: M,
        height: l,
        fill: A.color,
        opacity: 0.35
      },
      L
    );
  }), k = N(e), P = /* @__PURE__ */ z("g", { children: [
    $(),
    y ? /* @__PURE__ */ o(
      "rect",
      {
        x: -l / 2,
        y: x,
        width: l,
        height: m - x * 2,
        rx: l / 2,
        fill: "none",
        stroke: E,
        strokeWidth: 2
      }
    ) : /* @__PURE__ */ o(
      "rect",
      {
        x,
        y: -l / 2,
        width: m - x * 2,
        height: l,
        rx: l / 2,
        fill: "none",
        stroke: E,
        strokeWidth: 2
      }
    ),
    y ? /* @__PURE__ */ o(
      "rect",
      {
        x: -l / 2,
        y: k,
        width: l,
        height: m - x - k,
        rx: l / 2,
        fill: b
      }
    ) : /* @__PURE__ */ o(
      "rect",
      {
        x,
        y: -l / 2,
        width: Math.max(0, k - x),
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
            height: m + 8,
            viewBox: `${-l / 2 - 56} -16 ${l + 64} ${m + 24}`,
            "aria-hidden": "true",
            children: P
          }
        ) : /* @__PURE__ */ o(
          "svg",
          {
            width: m,
            height: l + 48,
            viewBox: `0 -24 ${m} ${l + 56}`,
            "aria-hidden": "true",
            children: P
          }
        ),
        c && /* @__PURE__ */ o("div", { className: Fn.value, children: f(e) })
      ]
    }
  );
}
const Cf = "_chat_fk1x7_3", Tf = "_messages_fk1x7_9", Mf = "_message_fk1x7_9", Af = "_user_fk1x7_29", Df = "_assistant_fk1x7_35", If = "_system_fk1x7_40", zf = "_typing_fk1x7_46", Lf = "_inputRow_fk1x7_51", gr = {
  chat: Cf,
  messages: Tf,
  message: Mf,
  user: Af,
  assistant: Df,
  system: If,
  typing: zf,
  inputRow: Lf
};
function vS({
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
  className: f
}) {
  const [p, g] = K(""), h = l || c, y = p.trim().length > 0 && !h, m = (_) => {
    _.preventDefault();
    const u = p.trim();
    !u || h || (g(""), t?.(u));
  }, v = /* @__PURE__ */ z("form", { className: gr.inputRow, onSubmit: (_) => {
    m(_);
  }, children: [
    /* @__PURE__ */ o(
      ys,
      {
        value: p,
        placeholder: n,
        "aria-label": a,
        disabled: h,
        onChange: (_) => g(_.target.value)
      }
    ),
    /* @__PURE__ */ o(cn, { type: "submit", disabled: !y, loading: l, children: r })
  ] });
  return /* @__PURE__ */ z(
    "div",
    {
      className: [gr.chat, f].filter(Boolean).join(" "),
      role: "log",
      "aria-label": i,
      "aria-live": "polite",
      children: [
        /* @__PURE__ */ z("div", { className: gr.messages, children: [
          e.map(
            (_, u) => d ? /* @__PURE__ */ o("div", { children: d(_, u) }, u) : /* @__PURE__ */ o(
              "div",
              {
                className: [gr.message, gr[_.role]].filter(Boolean).join(" "),
                children: _.content
              },
              u
            )
          ),
          l && /* @__PURE__ */ o("div", { className: gr.typing, children: "…" })
        ] }),
        s ? s(v) : v
      ]
    }
  );
}
const Pf = "_wrapper_1wk1k_1", Rf = "_input_1wk1k_8", jf = "_invalid_1wk1k_38", Bf = "_toggle_1wk1k_59", Ff = "_xs_1wk1k_94", Hf = "_sm_1wk1k_100", Uf = "_md_1wk1k_106", qf = "_lg_1wk1k_112", Wf = "_xl_1wk1k_118", Rr = {
  wrapper: Pf,
  input: Rf,
  invalid: jf,
  toggle: Bf,
  xs: Ff,
  sm: Hf,
  md: Uf,
  lg: qf,
  xl: Wf
}, Kf = ct(
  function({
    size: t = "md",
    invalid: n = !1,
    className: r,
    disabled: a,
    showLabel: i = "Show password",
    hideLabel: d = "Hide password",
    ...s
  }, l) {
    const [c, f] = K(!1);
    return (
      // Size hook for containers (FormField reads it to size the box).
      /* @__PURE__ */ z("div", { className: Rr.wrapper, "data-size": t, children: [
        /* @__PURE__ */ o(
          "input",
          {
            ref: l,
            type: c ? "text" : "password",
            disabled: a,
            className: [
              Rr.input,
              Rr[t],
              n ? Rr.invalid : null,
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
            className: Rr.toggle,
            "aria-pressed": c,
            "aria-label": c ? d : i,
            disabled: a,
            onClick: () => f((p) => !p),
            children: /* @__PURE__ */ o(Te, { icon: c ? "visibility_off" : "visibility", size: 16 })
          }
        )
      ] })
    );
  }
), Gf = "_login_30qie_3", Vf = "_title_30qie_9", Yf = "_remember_30qie_14", Xf = "_link_30qie_21", jr = {
  login: Gf,
  title: Vf,
  remember: Yf,
  link: Xf
}, bs = "dx-login-username";
function Zf(e) {
  const t = e === void 0 ? bs : e;
  if (t !== null)
    try {
      return typeof localStorage > "u" ? void 0 : localStorage.getItem(t) ?? void 0;
    } catch {
      return;
    }
}
function Jf(e, t) {
  const n = e === void 0 ? bs : e;
  if (n !== null)
    try {
      if (typeof localStorage > "u") return;
      localStorage.setItem(n, t);
    } catch {
    }
}
function Qf(e) {
  const t = e === void 0 ? bs : e;
  if (t !== null)
    try {
      if (typeof localStorage > "u") return;
      localStorage.removeItem(t);
    } catch {
    }
}
function wS({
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
  usernameLabel: f = "Username",
  passwordLabel: p = "Password",
  submitText: g = "Sign in",
  storageKey: h,
  className: y
}) {
  const [m, v] = K(() => Zf(h) ?? ""), [_, u] = K(""), [b, E] = K(!1), [x, N] = K(!1), [w, $] = K({}), k = l || x, P = e != null && n == null, A = async (L) => {
    P || L.preventDefault();
    const D = {};
    if (m.trim() || (D.username = "Username is required."), _ || (D.password = "Password is required."), $(D), !(D.username || D.password || !n)) {
      N(!0);
      try {
        await n({
          username: m.trim(),
          password: _,
          rememberMe: b
        }), b ? Jf(h, m.trim()) : Qf(h);
      } finally {
        N(!1);
      }
    }
  };
  return /* @__PURE__ */ z(
    "form",
    {
      className: [jr.login, y].filter(Boolean).join(" "),
      action: P ? e : void 0,
      method: P ? t : void 0,
      noValidate: !0,
      onSubmit: (L) => {
        A(L);
      },
      children: [
        c != null && /* @__PURE__ */ o("div", { className: jr.title, children: c }),
        /* @__PURE__ */ o(cr, { label: f, required: !0, error: w.username, children: ({ inputId: L }) => /* @__PURE__ */ o(
          ys,
          {
            id: L,
            value: m,
            autoComplete: "username",
            disabled: k,
            "aria-invalid": w.username ? !0 : void 0,
            onChange: (D) => {
              v(D.target.value), $((S) => ({ ...S, username: void 0 }));
            }
          }
        ) }),
        /* @__PURE__ */ o(cr, { label: p, required: !0, error: w.password, children: ({ inputId: L }) => /* @__PURE__ */ o(
          Kf,
          {
            id: L,
            value: _,
            autoComplete: "current-password",
            disabled: k,
            "aria-invalid": w.password ? !0 : void 0,
            onChange: (D) => {
              u(D.target.value), $((S) => ({ ...S, password: void 0 }));
            }
          }
        ) }),
        s && /* @__PURE__ */ z("label", { className: jr.remember, children: [
          /* @__PURE__ */ o(
            gu,
            {
              checked: b,
              disabled: k,
              onChange: (L) => E(L.target.checked)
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
            className: jr.link,
            onClick: () => a?.(),
            children: d ?? "Forgot password?"
          }
        ),
        (i ?? r) && /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: jr.link,
            onClick: () => r?.(),
            children: i ?? "Create account"
          }
        )
      ]
    }
  );
}
function Us(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function ep(e) {
  if (Array.isArray(e)) return e;
}
function tp(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var r, a, i, d, s = [], l = !0, c = !1;
    try {
      if (i = (n = n.call(e)).next, t !== 0) for (; !(l = (r = i.call(n)).done) && (s.push(r.value), s.length !== t); l = !0) ;
    } catch (f) {
      c = !0, a = f;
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
function np() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function rp(e, t) {
  return ep(e) || tp(e, t) || op(e, t) || np();
}
function op(e, t) {
  if (e) {
    if (typeof e == "string") return Us(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Us(e, t) : void 0;
  }
}
const Ba = Object.entries, qs = Object.setPrototypeOf, sp = Object.isFrozen, ap = Object.getPrototypeOf, lp = Object.getOwnPropertyDescriptor;
let Nt = Object.freeze, Tt = Object.seal, $r = Object.create, Fa = typeof Reflect < "u" && Reflect, rs = Fa.apply, os = Fa.construct;
Nt || (Nt = function(t) {
  return t;
});
Tt || (Tt = function(t) {
  return t;
});
rs || (rs = function(t, n) {
  for (var r = arguments.length, a = new Array(r > 2 ? r - 2 : 0), i = 2; i < r; i++) a[i - 2] = arguments[i];
  return t.apply(n, a);
});
os || (os = function(t) {
  for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), a = 1; a < n; a++) r[a - 1] = arguments[a];
  return new t(...r);
});
const ir = vt(Array.prototype.forEach), ip = vt(Array.prototype.lastIndexOf), Ws = vt(Array.prototype.pop), Br = vt(Array.prototype.push), cp = vt(Array.prototype.splice), Er = Array.isArray, Xr = vt(String.prototype.toLowerCase), Ko = vt(String.prototype.toString), Ks = vt(String.prototype.match), Fr = vt(String.prototype.replace), Gs = vt(String.prototype.indexOf), dp = vt(String.prototype.trim), up = vt(Number.prototype.toString), fp = vt(Boolean.prototype.toString), Vs = typeof BigInt > "u" ? null : vt(BigInt.prototype.toString), Ys = typeof Symbol > "u" ? null : vt(Symbol.prototype.toString), Yt = vt(Object.prototype.hasOwnProperty), Hr = vt(Object.prototype.toString), Pt = vt(RegExp.prototype.test), Gn = pp(TypeError);
function vt(e) {
  return function(t) {
    t instanceof RegExp && (t.lastIndex = 0);
    for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), a = 1; a < n; a++) r[a - 1] = arguments[a];
    return rs(e, t, r);
  };
}
function pp(e) {
  return function() {
    for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++) n[r] = arguments[r];
    return os(e, n);
  };
}
function Ge(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Xr;
  if (qs && qs(e, null), !Er(t)) return e;
  let r = t.length;
  for (; r--; ) {
    let a = t[r];
    if (typeof a == "string") {
      const i = n(a);
      i !== a && (sp(t) || (t[r] = i), a = i);
    }
    e[a] = !0;
  }
  return e;
}
function hp(e) {
  for (let t = 0; t < e.length; t++) Yt(e, t) || (e[t] = null);
  return e;
}
function sn(e) {
  const t = $r(null);
  for (const r of Ba(e)) {
    var n = rp(r, 2);
    const a = n[0], i = n[1];
    Yt(e, a) && (Er(i) ? t[a] = hp(i) : i && typeof i == "object" && i.constructor === Object ? t[a] = sn(i) : t[a] = i);
  }
  return t;
}
function mp(e) {
  switch (typeof e) {
    case "string":
      return e;
    case "number":
      return up(e);
    case "boolean":
      return fp(e);
    case "bigint":
      return Vs ? Vs(e) : "0";
    case "symbol":
      return Ys ? Ys(e) : "Symbol()";
    case "undefined":
      return Hr(e);
    case "function":
    case "object": {
      if (e === null) return Hr(e);
      const t = e, n = mn(t, "toString");
      if (typeof n == "function") {
        const r = n(t);
        return typeof r == "string" ? r : Hr(r);
      }
      return Hr(e);
    }
    default:
      return Hr(e);
  }
}
function mn(e, t) {
  for (; e !== null; ) {
    const r = lp(e, t);
    if (r) {
      if (r.get) return vt(r.get);
      if (typeof r.value == "function") return vt(r.value);
    }
    e = ap(e);
  }
  function n() {
    return null;
  }
  return n;
}
function _p(e) {
  try {
    return Pt(e, ""), !0;
  } catch {
    return !1;
  }
}
const Xs = Nt([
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
]), Go = Nt([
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
]), Vo = Nt([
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
]), gp = Nt([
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
]), Yo = Nt([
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
]), yp = Nt([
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
]), Zs = Nt(["#text"]), Js = Nt([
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
]), Xo = Nt([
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
]), Qs = Nt([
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
]), bp = Tt(/{{[\w\W]*|^[\w\W]*}}/g), xp = Tt(/<%[\w\W]*|^[\w\W]*%>/g), vp = Tt(/\${[\w\W]*/g), wp = Tt(/^data-[\-\w.\u00B7-\uFFFF]+$/), kp = Tt(/^aria-[\-\w]+$/), ea = Tt(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), Np = Tt(/^(?:\w+script|data):/i), $p = Tt(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), Sp = Tt(/^html$/i), Op = Tt(/^[a-z][.\w]*(-[.\w]+)+$/i), ta = Tt(/<[/\w!]/g), na = Tt(/<[/\w]/g), Ep = Tt(/<\/no(script|embed|frames)/i), Cp = Tt(/\/>/i), nn = {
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
}, Ha = [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
], Tp = Nt(Ge({}, Ha)), Mp = (function() {
  const e = {};
  return ir(Ha, (t) => {
    e[t] = Tt(new RegExp("</" + t + "(?=[\\t\\n\\f\\r />])", "i"));
  }), Nt(e);
})(), Ap = function() {
  return typeof window > "u" ? null : window;
}, Dp = function(t, n) {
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
}, ra = function() {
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
  return Yt(t, n) && Er(t[n]) ? Ge(a.base ? sn(a.base) : {}, t[n], a.transform) : r;
}, Zo = function(t, n, r) {
  const a = Yt(t, n) ? t[n] : void 0;
  return a && typeof a == "object" ? sn(a) : r();
};
function Ua() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Ap();
  const t = (de) => Ua(de);
  if (t.version = "3.4.16", t.removed = [], !e || !e.document || e.document.nodeType !== nn.document || !e.Element)
    return t.isSupported = !1, t;
  let n = e.document;
  const r = n, a = r.currentScript;
  e.DocumentFragment;
  const i = e.HTMLTemplateElement, d = e.Node, s = e.Element, l = e.NodeFilter;
  e.NamedNodeMap === void 0 && (e.NamedNodeMap || e.MozNamedAttrMap), e.HTMLFormElement;
  const c = e.DOMParser, f = e.trustedTypes, p = s.prototype, g = mn(p, "cloneNode"), h = mn(p, "remove"), y = mn(p, "removeAttributeNode"), m = mn(p, "nextSibling"), v = mn(p, "childNodes"), _ = mn(p, "parentNode"), u = mn(p, "shadowRoot"), b = mn(p, "attributes"), E = d && d.prototype ? mn(d.prototype, "nodeType") : null, x = d && d.prototype ? mn(d.prototype, "nodeName") : null, N = d && d.prototype ? mn(d.prototype, "ownerDocument") : null, w = function(O) {
    return E ? E(O) : O.nodeType;
  }, $ = function(O) {
    return x ? x(O) : O.nodeName;
  };
  if (typeof i == "function") {
    const de = n.createElement("template");
    de.content && de.content.ownerDocument && (n = de.content.ownerDocument);
  }
  let k, P = "", A, L = !1, D = 0;
  const S = function() {
    if (D > 0) throw Gn('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, T = function(O) {
    S(), D++;
    try {
      return k.createHTML(O);
    } finally {
      D--;
    }
  }, M = function(O) {
    S(), D++;
    try {
      return k.createScriptURL(O);
    } finally {
      D--;
    }
  }, C = function() {
    return L || (A = Dp(f, a), L = !0), A;
  }, I = n, R = I.implementation, G = I.createNodeIterator, te = I.createDocumentFragment, ne = I.getElementsByTagName, F = r.importNode;
  let H = ra();
  t.isSupported = typeof Ba == "function" && typeof _ == "function" && R && R.createHTMLDocument !== void 0;
  const ie = bp, Y = xp, V = vp, Z = wp, _e = kp, oe = Np, ge = $p, J = Op;
  let xe = ea, ue = null;
  const Ie = Ge({}, [
    ...Xs,
    ...Go,
    ...Vo,
    ...Yo,
    ...Zs
  ]);
  let Se = null;
  const Pe = Ge({}, [
    ...Js,
    ...Xo,
    ...Qs,
    ...po
  ]);
  let Ve = Object.seal($r(null, {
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
  const Ue = Object.seal($r(null, {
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
  let $t = !0, re = !0, Me = !1, Qe = !0, qe = !1, lt = !0, nt = !1, rt = !1, wt = null, dt = null, kt = !1, et = !1, Dt = !1, le = !1, ze = !0, it = !1;
  const Mt = "user-content-";
  let St = !0, j = !1, Q = {}, be = null;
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
  const U = Ge({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let fe = null;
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
  const ce = Ge({}, [
    De,
    Ze,
    ht
  ], Ko), me = Nt([
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]);
  let ve = Ge({}, me);
  const $e = Nt(["annotation-xml"]);
  let Ce = Ge({}, $e);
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
  const pt = n.createElement("form"), Wt = function(O) {
    return O instanceof RegExp || O instanceof Function;
  }, Bt = function() {
    let O = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (ot && ot === O) return;
    (!O || typeof O != "object") && (O = {}), O = sn(O), Be = ut.indexOf(O.PARSER_MEDIA_TYPE) === -1 ? bt : O.PARSER_MEDIA_TYPE, Fe = Be === "application/xhtml+xml" ? Ko : Xr, ue = Vn(O, "ALLOWED_TAGS", Ie, { transform: Fe }), Se = Vn(O, "ALLOWED_ATTR", Pe, { transform: Fe }), ee = Vn(O, "ALLOWED_NAMESPACES", ce, { transform: Ko }), fe = Vn(O, "ADD_URI_SAFE_ATTR", je, {
      transform: Fe,
      base: je
    }), ye = Vn(O, "ADD_DATA_URI_TAGS", U, {
      transform: Fe,
      base: U
    }), be = Vn(O, "FORBID_CONTENTS", Oe, { transform: Fe }), Re = Vn(O, "FORBID_TAGS", sn({}), { transform: Fe }), at = Vn(O, "FORBID_ATTR", sn({}), { transform: Fe }), Q = Yt(O, "USE_PROFILES") ? O.USE_PROFILES && typeof O.USE_PROFILES == "object" ? sn(O.USE_PROFILES) : O.USE_PROFILES : !1, $t = O.ALLOW_ARIA_ATTR !== !1, re = O.ALLOW_DATA_ATTR !== !1, Me = O.ALLOW_UNKNOWN_PROTOCOLS || !1, Qe = O.ALLOW_SELF_CLOSE_IN_ATTR !== !1, qe = O.SAFE_FOR_TEMPLATES || !1, lt = O.SAFE_FOR_XML !== !1, nt = O.WHOLE_DOCUMENT || !1, et = O.RETURN_DOM || !1, Dt = O.RETURN_DOM_FRAGMENT || !1, le = O.RETURN_TRUSTED_TYPE || !1, kt = O.FORCE_BODY || !1, ze = O.SANITIZE_DOM !== !1, it = O.SANITIZE_NAMED_PROPS || !1, St = O.KEEP_CONTENT !== !1, j = O.IN_PLACE || !1, xe = _p(O.ALLOWED_URI_REGEXP) ? O.ALLOWED_URI_REGEXP : ea, dn = typeof O.NAMESPACE == "string" ? O.NAMESPACE : ht, ve = Zo(O, "MATHML_TEXT_INTEGRATION_POINTS", () => Ge({}, me)), Ce = Zo(O, "HTML_INTEGRATION_POINTS", () => Ge({}, $e));
    const B = Zo(O, "CUSTOM_ELEMENT_HANDLING", () => $r(null));
    if (Ve = $r(null), Yt(B, "tagNameCheck") && Wt(B.tagNameCheck) && (Ve.tagNameCheck = B.tagNameCheck), Yt(B, "attributeNameCheck") && Wt(B.attributeNameCheck) && (Ve.attributeNameCheck = B.attributeNameCheck), Yt(B, "allowCustomizedBuiltInElements") && typeof B.allowCustomizedBuiltInElements == "boolean" && (Ve.allowCustomizedBuiltInElements = B.allowCustomizedBuiltInElements), Tt(Ve), qe && (re = !1), Dt && (et = !0), Q && (ue = Ge({}, Zs), Se = $r(null), Q.html === !0 && (Ge(ue, Xs), Ge(Se, Js)), Q.svg === !0 && (Ge(ue, Go), Ge(Se, Xo), Ge(Se, po)), Q.svgFilters === !0 && (Ge(ue, Vo), Ge(Se, Xo), Ge(Se, po)), Q.mathMl === !0 && (Ge(ue, Yo), Ge(Se, Qs), Ge(Se, po))), Ue.tagCheck = null, Ue.attributeCheck = null, Yt(O, "ADD_TAGS") && (typeof O.ADD_TAGS == "function" ? Ue.tagCheck = O.ADD_TAGS : Er(O.ADD_TAGS) && (ue === Ie && (ue = sn(ue)), Ge(ue, O.ADD_TAGS, Fe))), Yt(O, "ADD_ATTR") && (typeof O.ADD_ATTR == "function" ? Ue.attributeCheck = O.ADD_ATTR : Er(O.ADD_ATTR) && (Se === Pe && (Se = sn(Se)), Ge(Se, O.ADD_ATTR, Fe))), Yt(O, "ADD_FORBID_CONTENTS") && Er(O.ADD_FORBID_CONTENTS) && (be === Oe && (be = sn(be)), Ge(be, O.ADD_FORBID_CONTENTS, Fe)), St && (ue["#text"] = !0), nt && Ge(ue, [
      "html",
      "head",
      "body"
    ]), ue.table && (Ge(ue, ["tbody"]), delete Re.tbody), O.TRUSTED_TYPES_POLICY) {
      if (typeof O.TRUSTED_TYPES_POLICY.createHTML != "function") throw Gn('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof O.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Gn('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const se = k;
      k = O.TRUSTED_TYPES_POLICY;
      try {
        P = T("");
      } catch (pe) {
        throw k = se, pe;
      }
    } else O.TRUSTED_TYPES_POLICY === null ? (k = void 0, P = "") : (k === void 0 && (k = C()), k && typeof P == "string" && (P = T("")));
    Nt && Nt(O), ot = O;
  }, _n = Ge({}, [
    ...Go,
    ...Vo,
    ...gp
  ]), fr = Ge({}, [...Yo, ...yp]), pr = function(O, B, se) {
    return B.namespaceURI === ht ? O === "svg" : B.namespaceURI === De ? O === "svg" && (se === "annotation-xml" || ve[se]) : !!_n[O];
  }, qn = function(O, B, se) {
    return B.namespaceURI === ht ? O === "math" : B.namespaceURI === Ze ? O === "math" && Ce[se] : !!fr[O];
  }, Po = function(O, B, se) {
    return B.namespaceURI === Ze && !Ce[se] || B.namespaceURI === De && !ve[se] ? !1 : !fr[O] && (Ye[O] || !_n[O]);
  }, Ro = function(O) {
    let B = _(O);
    (!B || !B.tagName) && (B = {
      namespaceURI: dn,
      tagName: "template"
    });
    const se = Xr(O.tagName), pe = Xr(B.tagName);
    return ee[O.namespaceURI] ? O.namespaceURI === Ze ? pr(se, B, pe) : O.namespaceURI === De ? qn(se, B, pe) : O.namespaceURI === ht ? Po(se, B, pe) : !!(Be === "application/xhtml+xml" && ee[O.namespaceURI]) : !1;
  }, Nn = function(O) {
    Br(t.removed, { element: O });
    try {
      _(O).removeChild(O);
    } catch {
      if (h(O), !_(O)) throw Gn("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, hr = function(O, B, se) {
    try {
      y(O, B);
    } catch {
      try {
        O.removeAttribute(se);
      } catch {
      }
    }
  }, Qn = function(O) {
    mr(O);
    const B = v(O);
    if (B) {
      const pe = [];
      ir(B, (Ae) => {
        Br(pe, Ae);
      }), ir(pe, (Ae) => {
        try {
          h(Ae);
        } catch {
        }
      });
    }
    const se = b(O);
    if (se) for (let pe = se.length - 1; pe >= 0; --pe) {
      const Ae = se[pe], He = Ae && Ae.name;
      typeof He == "string" && hr(O, Ae, He);
    }
  }, $n = function(O, B, se) {
    if (!se) try {
      se = B.getAttributeNode(O);
    } catch {
      se = null;
    }
    Br(t.removed, {
      attribute: se || null,
      from: B
    });
    try {
      se ? y(B, se) : B.removeAttribute(O);
    } catch {
      try {
        B.removeAttribute(O);
      } catch {
      }
    }
    if (O === "is")
      if (et || Dt) try {
        Nn(B);
      } catch {
      }
      else try {
        B.setAttribute(O, "");
      } catch {
      }
  }, no = function(O) {
    const B = b(O);
    if (B)
      for (let se = B.length - 1; se >= 0; --se) {
        const pe = B[se], Ae = pe && pe.name;
        typeof Ae != "string" || Se[Fe(Ae)] || hr(O, pe, Ae);
      }
  }, mr = function(O) {
    const B = [O];
    for (; B.length > 0; ) {
      const se = B.pop();
      w(se) === nn.element && no(se);
      const pe = v(se);
      if (pe) for (let Ae = pe.length - 1; Ae >= 0; --Ae) B.push(pe[Ae]);
    }
  }, ro = function(O, B) {
    return lt ? O === "patchsrc" ? !0 : O === "for" && B !== "label" && B !== "output" : !1;
  }, jo = function(O) {
    if (!lt) return;
    const B = [O];
    for (; B.length > 0; ) {
      const se = B.pop(), pe = w(se);
      if (pe === nn.processingInstruction || pe === nn.comment && Pt(na, se.data)) {
        try {
          h(se);
        } catch {
        }
        continue;
      }
      if (pe === nn.element) {
        const He = se, We = Fe($(se));
        try {
          He.hasAttribute && He.hasAttribute("patchsrc") && He.removeAttribute("patchsrc"), He.hasAttribute && He.hasAttribute("for") && ro("for", We) && He.removeAttribute("for");
        } catch {
        }
      }
      const Ae = v(se);
      if (Ae) for (let He = Ae.length - 1; He >= 0; --He) B.push(Ae[He]);
    }
  }, Tr = function(O) {
    let B = null, se = null;
    if (kt) O = "<remove></remove>" + O;
    else {
      const He = Ks(O, /^[\r\n\t ]+/);
      se = He && He[0];
    }
    Be === "application/xhtml+xml" && dn === ht && (O = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + O + "</body></html>");
    const pe = k ? T(O) : O;
    if (dn === ht) try {
      B = new c().parseFromString(pe, Be);
    } catch {
    }
    if (!B || !B.documentElement) {
      B = R.createDocument(dn, "template", null);
      try {
        B.documentElement.innerHTML = kn ? P : pe;
      } catch {
      }
    }
    const Ae = B.body || B.documentElement;
    return O && se && Ae.insertBefore(n.createTextNode(se), Ae.childNodes[0] || null), dn === ht ? ne.call(B, nt ? "html" : "body")[0] : nt ? B.documentElement : Ae;
  }, oo = function(O) {
    const B = N ? N(O) : O.ownerDocument;
    return G.call(B || O, O, l.SHOW_ELEMENT | l.SHOW_COMMENT | l.SHOW_TEXT | l.SHOW_PROCESSING_INSTRUCTION | l.SHOW_CDATA_SECTION, null);
  }, gn = function(O) {
    return O = Fr(O, ie, " "), O = Fr(O, Y, " "), O = Fr(O, V, " "), O;
  }, yn = function(O) {
    var B;
    O.normalize();
    const se = N ? N(O) : O.ownerDocument, pe = G.call(se || O, O, l.SHOW_TEXT | l.SHOW_COMMENT | l.SHOW_CDATA_SECTION | l.SHOW_PROCESSING_INSTRUCTION, null);
    let Ae = pe.nextNode();
    for (; Ae; )
      Ae.data = gn(Ae.data), Ae = pe.nextNode();
    const He = (B = O.querySelectorAll) === null || B === void 0 ? void 0 : B.call(O, "template");
    He && ir(He, (We) => {
      W(We.content) && yn(We.content);
    });
  }, Dn = function(O) {
    const B = x ? x(O) : null;
    return typeof B != "string" || Fe(B) !== "form" ? !1 : typeof O.nodeName != "string" || typeof O.textContent != "string" || typeof O.removeChild != "function" || O.attributes !== b(O) || typeof O.removeAttribute != "function" || typeof O.removeAttributeNode != "function" || typeof O.getAttributeNode != "function" || typeof O.setAttribute != "function" || typeof O.namespaceURI != "string" || typeof O.insertBefore != "function" || typeof O.hasChildNodes != "function" || O.nodeType !== E(O) || O.childNodes !== v(O);
  }, W = function(O) {
    if (!E || typeof O != "object" || O === null) return !1;
    try {
      return E(O) === nn.documentFragment;
    } catch {
      return !1;
    }
  }, X = function(O) {
    if (!E || typeof O != "object" || O === null) return !1;
    try {
      return typeof E(O) == "number";
    } catch {
      return !1;
    }
  };
  function he(de, O, B) {
    de.length !== 0 && ir(de, (se) => {
      se.call(t, O, B, ot);
    });
  }
  const ke = function(O, B) {
    return !!(lt && O.hasChildNodes() && !X(O.firstElementChild) && Pt(ta, O.textContent) && Pt(ta, O.innerHTML) || lt && O.namespaceURI === ht && Tp[B] && (X(O.firstElementChild) || typeof O.textContent == "string" && Pt(Mp[B], O.textContent)) || O.nodeType === nn.processingInstruction || lt && O.nodeType === nn.comment && Pt(na, O.data));
  }, Xe = function(O, B) {
    if (O instanceof RegExp) return Pt(O, B);
    if (O instanceof Function) {
      for (var se = arguments.length, pe = new Array(se > 2 ? se - 2 : 0), Ae = 2; Ae < se; Ae++) pe[Ae - 2] = arguments[Ae];
      return !!O(B, ...pe);
    }
    return !1;
  }, Ot = function(O, B, se) {
    if (!Re[B] && ao(B) && Xe(Ve.tagNameCheck, B)) return !1;
    if (St && !be[B]) {
      const pe = _(O), Ae = v(O);
      if (Ae && pe) {
        const He = Ae.length;
        for (let We = He - 1; We >= 0; --We) {
          const mt = O === se ? g(Ae[We], !0) : Ae[We];
          pe.insertBefore(mt, m(O));
        }
      }
    }
    return Nn(O), !0;
  }, Et = function(O, B, se, pe) {
    return O.length === 0 ? B : B === se || B === pe ? sn(B) : B;
  }, Jt = function(O, B) {
    return O === B || _(O) !== null ? !1 : (j && mr(O), !0);
  }, Qt = function(O, B) {
    if (he(H.beforeSanitizeElements, O, null), Jt(O, B)) return !0;
    if (Dn(O))
      return Nn(O), !0;
    const se = Fe($(O));
    if (ue = Et(H.uponSanitizeElement, ue, Ie, wt), he(H.uponSanitizeElement, O, {
      tagName: se,
      allowedTags: ue
    }), Jt(O, B)) return !0;
    if (ke(O, se))
      return Nn(O), !0;
    if (Re[se] || !(Ue.tagCheck instanceof Function && Ue.tagCheck(se)) && !ue[se]) {
      const pe = Ot(O, se, B);
      return pe === !1 && (he(H.afterSanitizeElements, O, null), Jt(O, B)) ? !0 : pe;
    }
    if (w(O) === nn.element && !Ro(O) || (se === "noscript" || se === "noembed" || se === "noframes") && Pt(Ep, O.innerHTML))
      return Nn(O), !0;
    if (qe && O.nodeType === nn.text) {
      const pe = gn(O.textContent);
      O.textContent !== pe && (Br(t.removed, { element: O.cloneNode() }), O.textContent = pe);
    }
    return he(H.afterSanitizeElements, O, null), Jt(O, B);
  }, At = function(O, B, se) {
    if (at[B] || ro(B, O) || ze && (B === "id" || B === "name") && (se in n || se in pt)) return !1;
    const pe = Se[B] || Ue.attributeCheck instanceof Function && Ue.attributeCheck(B, O);
    return re && Pt(Z, B) || $t && Pt(_e, B) ? !0 : pe ? fe[B] || Pt(xe, Fr(se, ge, "")) || (B === "src" || B === "xlink:href" || B === "href") && O !== "script" && Gs(se, "data:") === 0 && ye[O] || Me && !Pt(oe, Fr(se, ge, "")) ? !0 : !se : ao(O) && Xe(Ve.tagNameCheck, O) && Xe(Ve.attributeNameCheck, B, O) || B === "is" && Ve.allowCustomizedBuiltInElements && Xe(Ve.tagNameCheck, se);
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
  }, ll = function(O, B, se, pe) {
    if (k && typeof f == "object" && typeof f.getAttributeType == "function" && !se) switch (f.getAttributeType(O, B)) {
      case "TrustedHTML":
        return T(pe);
      case "TrustedScriptURL":
        return M(pe);
    }
    return pe;
  }, il = function(O, B, se, pe) {
    try {
      return se ? O.setAttributeNS(se, B, pe) : O.setAttribute(B, pe), Dn(O) ? (Nn(O), !1) : !0;
    } catch {
      return $n(B, O), !1;
    }
  }, Ns = function(O, B) {
    if (he(H.beforeSanitizeAttributes, O, null), Jt(O, B)) return;
    const se = O.attributes;
    if (!se || Dn(O)) return;
    Se = Et(H.uponSanitizeAttribute, Se, Pe, dt);
    const pe = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: Se,
      forceKeepAttr: void 0
    };
    let Ae = se.length;
    const He = Fe(O.nodeName);
    for (; Ae--; ) {
      const We = se[Ae], mt = We.name, un = We.namespaceURI, en = We.value, _r = Fe(mt), Fo = en;
      let Ft = mt === "value" ? Fo : dp(Fo), $s = !1;
      if (pe.attrName = _r, pe.attrValue = Ft, pe.keepAttr = !0, pe.forceKeepAttr = void 0, he(H.uponSanitizeAttribute, O, pe), Ft = pe.attrValue, it && (_r === "id" || _r === "name") && Gs(Ft, Mt) !== 0 && ($n(mt, O, We), Ft = Mt + Ft, $s = !0), lt && Pt(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, Ft)) {
        $n(mt, O, We);
        continue;
      }
      if (_r === "attributename" && Ks(Ft, "href")) {
        $n(mt, O, We);
        continue;
      }
      if (!pe.forceKeepAttr) {
        if (!pe.keepAttr) {
          $n(mt, O, We);
          continue;
        }
        if (!Qe && Pt(Cp, Ft)) {
          $n(mt, O, We);
          continue;
        }
        if (qe && (Ft = gn(Ft)), !At(He, _r, Ft)) {
          $n(mt, O, We);
          continue;
        }
        Ft = ll(He, _r, un, Ft), Ft !== Fo && il(O, mt, un, Ft) && $s && Ws(t.removed);
      }
    }
    he(H.afterSanitizeAttributes, O, null), Jt(O, B);
  }, lo = function(O) {
    let B = null;
    const se = oo(O);
    for (he(H.beforeSanitizeShadowDOM, O, null); B = se.nextNode(); )
      if (he(H.uponSanitizeShadowNode, B, null), Qt(B, O), Ns(B, O), W(B.content) && lo(B.content), w(B) === nn.element) {
        const pe = u(B);
        W(pe) && (Bo(pe), lo(pe));
      }
    he(H.afterSanitizeShadowDOM, O, null);
  }, Bo = function(O) {
    const B = [{
      node: O,
      shadow: null
    }];
    for (; B.length > 0; ) {
      const se = B.pop();
      if (se.shadow) {
        lo(se.shadow);
        continue;
      }
      const pe = se.node, Ae = w(pe) === nn.element, He = v(pe);
      if (He) for (let We = He.length - 1; We >= 0; --We) B.push({
        node: He[We],
        shadow: null
      });
      if (Ae) {
        const We = x ? x(pe) : null;
        if (typeof We == "string" && Fe(We) === "template") {
          const mt = pe.content;
          W(mt) && B.push({
            node: mt,
            shadow: null
          });
        }
      }
      if (Ae) {
        const We = u(pe);
        W(We) && B.push({
          node: null,
          shadow: We
        }, {
          node: We,
          shadow: null
        });
      }
    }
  };
  return t.sanitize = function(de) {
    let O = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, B = null, se = null, pe = null, Ae = null;
    if (kn = !de, kn && (de = "<!-->"), typeof de != "string" && !X(de) && (de = mp(de), typeof de != "string"))
      throw Gn("dirty is not a string, aborting");
    if (!t.isSupported) return de;
    rt ? (ue = wt, Se = dt) : Bt(O), (H.uponSanitizeElement.length > 0 || H.uponSanitizeAttribute.length > 0) && (ue = sn(ue)), H.uponSanitizeAttribute.length > 0 && (Se = sn(Se)), t.removed = [];
    const He = j && typeof de != "string" && X(de);
    if (He) {
      jo(de);
      const un = $(de);
      if (typeof un == "string") {
        const en = Fe(un);
        if (!ue[en] || Re[en])
          throw Qn(de), Gn("root node is forbidden and cannot be sanitized in-place");
      }
      if (Dn(de))
        throw Qn(de), Gn("root node is clobbered and cannot be sanitized in-place");
      try {
        Bo(de);
      } catch (en) {
        throw Qn(de), en;
      }
    } else if (X(de))
      B = Tr("<!---->"), se = B.ownerDocument.importNode(de, !0), se.nodeType === nn.element && se.nodeName === "BODY" || se.nodeName === "HTML" ? B = se : B.appendChild(se), Bo(B);
    else {
      if (!et && !qe && !nt && de.indexOf("<") === -1) return k && le ? T(de) : de;
      if (B = Tr(de), !B) return et ? null : le ? P : "";
    }
    B && kt && Nn(B.firstChild);
    const We = He ? de : B;
    try {
      const un = oo(We);
      for (; pe = un.nextNode(); )
        Qt(pe, We), Ns(pe, We), W(pe.content) && lo(pe.content);
    } catch (un) {
      throw He && (Qn(de), ir(t.removed, (en) => {
        en.element && mr(en.element);
      })), un;
    }
    if (He) {
      let un = !1;
      if (ir(t.removed, (en) => {
        en.element && (en.element === de && (un = !0), mr(en.element));
      }), un) throw Gn("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return qe && yn(de), de;
    }
    if (et) {
      if (qe && yn(B), Dt)
        for (Ae = te.call(B.ownerDocument); B.firstChild; ) Ae.appendChild(B.firstChild);
      else Ae = B;
      return (Se.shadowroot || Se.shadowrootmode) && (Ae = F.call(r, Ae, !0)), Ae;
    }
    let mt = nt ? B.outerHTML : B.innerHTML;
    return nt && ue["!doctype"] && B.ownerDocument && B.ownerDocument.doctype && B.ownerDocument.doctype.name && Pt(Sp, B.ownerDocument.doctype.name) && (mt = "<!DOCTYPE " + B.ownerDocument.doctype.name + `>
` + mt), qe && (mt = gn(mt)), k && le ? T(mt) : mt;
  }, t.setConfig = function() {
    let de = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    Bt(de), rt = !0, wt = ue, dt = Se;
  }, t.clearConfig = function() {
    ot = null, rt = !1, wt = null, dt = null, k = A, P = "";
  }, t.isValidAttribute = function(de, O, B) {
    ot || Bt({});
    const se = Fe(de), pe = Fe(O);
    return At(se, pe, B);
  }, t.addHook = function(de, O) {
    typeof O == "function" && Yt(H, de) && Br(H[de], O);
  }, t.removeHook = function(de, O) {
    if (Yt(H, de)) {
      if (O !== void 0) {
        const B = ip(H[de], O);
        return B === -1 ? void 0 : cp(H[de], B, 1)[0];
      }
      return Ws(H[de]);
    }
  }, t.removeHooks = function(de) {
    Yt(H, de) && (H[de] = []);
  }, t.removeAllHooks = function() {
    H = ra();
  }, t;
}
var qa = Ua();
function Qr(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Ip(e) {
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
      const s = Ip(d);
      return s == null ? i : `<a href="${Qr(s)}">${i}</a>`;
    }
  ), r = r.replace(
    new RegExp(`${ho}(\\d+)${ho}`, "g"),
    (a, i) => n[Number(i)] ?? ""
  ), r;
}
function zp(e, t = {}) {
  const n = t.allowHtml === !0, r = e.replace(/\r\n?/g, `
`).split(`
`), a = (l) => r[l] ?? "", i = [];
  let d = 0;
  const s = (l, c) => {
    const f = c ? "ol" : "ul";
    i.push(
      `<${f}>${l.map((p) => `<li>${mo(p, n)}</li>`).join("")}</${f}>`
    );
  };
  for (; d < r.length; ) {
    const l = a(d) ?? "";
    if (/^\s*$/.test(l)) {
      d += 1;
      continue;
    }
    const c = /^(#{1,6})\s+(.*)$/.exec(l), f = c?.[1], p = c?.[2];
    if (f !== void 0 && p !== void 0) {
      i.push(
        `<h${f.length}>${mo(p.trim(), n)}</h${f.length}>`
      ), d += 1;
      continue;
    }
    if (/^(`{3,}|~{3,})\s*(\w*)\s*$/.test(l)) {
      const m = /^(`{3,}|~{3,})\s*(\w*)\s*$/.exec(l)?.[2] ?? "", v = [];
      for (d += 1; d < r.length; ) {
        const u = a(d) ?? "";
        if (/^(`{3,}|~{3,})\s*$/.test(u)) break;
        v.push(u), d += 1;
      }
      d += 1;
      const _ = m ? ` class="language-${Qr(m)}"` : "";
      i.push(
        `<pre><code${_}>${Qr(v.join(`
`))}</code></pre>`
      );
      continue;
    }
    if (/^>\s?(.*)$/.test(l)) {
      const m = [];
      for (; d < r.length && /^>\s?(.*)$/.test(a(d)); )
        m.push(/^>\s?(.*)$/.exec(a(d))?.[1] ?? ""), d += 1;
      i.push(
        `<blockquote>${m.map((v) => `<p>${mo(v, n)}</p>`).join("")}</blockquote>`
      );
      continue;
    }
    if (/^(\*\*\*|---|___)\s*$/.test(l.trim())) {
      i.push("<hr>"), d += 1;
      continue;
    }
    if (/^\s*[-*+]\s+(.*)$/.exec(l)) {
      const m = [];
      for (; d < r.length; ) {
        const _ = /^\s*[-*+]\s+(.*)$/.exec(a(d))?.[1];
        if (_ === void 0) break;
        m.push(_), d += 1;
      }
      s(m, !1);
      continue;
    }
    if (/^\s*\d+[.)]\s+(.*)$/.exec(l)) {
      const m = [];
      for (; d < r.length; ) {
        const _ = /^\s*\d+[.)]\s+(.*)$/.exec(a(d))?.[1];
        if (_ === void 0) break;
        m.push(_), d += 1;
      }
      s(m, !0);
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
const Lp = "_markdown_oj741_3", Pp = "_resize_oj741_61", oa = {
  markdown: Lp,
  resize: Pp
};
function kS({
  value: e,
  allowHtml: t = !1,
  resize: n = !1,
  ariaLabel: r = "Markdown content",
  className: a
}) {
  const i = Ee(
    () => qa.sanitize(zp(e, { allowHtml: t })),
    [e, t]
  );
  return /* @__PURE__ */ o(
    "div",
    {
      className: [oa.markdown, n ? oa.resize : "", a].filter(Boolean).join(" "),
      role: "article",
      "aria-label": r,
      dangerouslySetInnerHTML: { __html: i }
    }
  );
}
const Rp = "_editor_2a7al_3", jp = "_toolbar_2a7al_13", Bp = "_tool_2a7al_13", Fp = "_separator_2a7al_56", Hp = "_area_2a7al_63", Up = "_source_2a7al_73", qp = "_alignGlyph_2a7al_84", Wp = "_colorInput_2a7al_89", Kp = "_select_2a7al_98", Ct = {
  editor: Rp,
  toolbar: jp,
  tool: Bp,
  separator: Fp,
  area: Hp,
  source: Up,
  alignGlyph: qp,
  colorInput: Wp,
  select: Kp
}, Gp = [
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
], sa = {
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
    glyph: /* @__PURE__ */ o("span", { className: Ct.alignGlyph, style: { textAlign: "left" }, children: "≡" }),
    command: "justifyLeft"
  },
  justifyCenter: {
    label: "Align center",
    glyph: /* @__PURE__ */ o("span", { className: Ct.alignGlyph, style: { textAlign: "center" }, children: "≡" }),
    command: "justifyCenter"
  },
  justifyRight: {
    label: "Align right",
    glyph: /* @__PURE__ */ o("span", { className: Ct.alignGlyph, style: { textAlign: "right" }, children: "≡" }),
    command: "justifyRight"
  },
  justifyFull: {
    label: "Justify",
    glyph: /* @__PURE__ */ o("span", { className: Ct.alignGlyph, style: { textAlign: "justify" }, children: "≡" }),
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
}, Vp = [
  "sans-serif",
  "serif",
  "monospace",
  "Arial",
  "Georgia",
  "Courier New"
], Yp = ["1", "2", "3", "4", "5", "6", "7"], Xp = ["p", "h1", "h2", "h3", "blockquote", "pre"];
function ss(e, t) {
  if (typeof document > "u") return !1;
  const n = document.execCommand;
  if (typeof n != "function") return !1;
  try {
    return n.call(document, e, !1, t);
  } catch {
    return !1;
  }
}
function Zp(e) {
  return ss("formatBlock", `<${e}>`) || ss("formatBlock", e);
}
function Jp(e) {
  if (typeof e == "string") return e.trim();
  if (e != null && typeof e == "object" && "url" in e) {
    const t = e.url;
    if (typeof t == "string") return t;
  }
  throw new Error("Upload response has no url");
}
const NS = ct(
  function({
    value: t,
    defaultValue: n = "",
    onChange: r,
    onError: a,
    toolbar: i = Gp,
    imageUpload: d,
    readOnly: s = !1,
    disabled: l = !1,
    ariaLabel: c = "HTML editor",
    className: f,
    sanitize: p = !0
  }, g) {
    const [h, y] = K(!1), [m, v] = K(n), [_, u] = K(
      null
    ), [b, E] = K(""), [x, N] = K(""), [w, $] = K(2), [k, P] = K(2), [A, L] = K(!1), D = ae(null), S = ae(null), T = ae(n), M = q(
      (J) => p ? qa.sanitize(J) : J,
      [p]
    );
    we(() => {
      const J = D.current;
      t !== void 0 && J && J.innerHTML !== t && (J.innerHTML = t), t !== void 0 && (T.current = t);
    }, [t]);
    const C = q(
      (J) => {
        T.current = M(J), r?.(T.current);
      },
      [M, r]
    ), I = q(
      (J, xe) => {
        if (s || l) return !1;
        D.current?.focus();
        const ue = ss(J, xe);
        if (ue) {
          const Ie = D.current;
          Ie && C(Ie.innerHTML);
        }
        return ue;
      },
      [C, s, l]
    ), R = q(
      () => D.current?.innerHTML ?? T.current,
      []
    ), G = q(
      (J) => {
        I("insertHTML", J);
      },
      [I]
    ), te = q(() => {
      D.current?.focus();
    }, []), ne = Ee(
      () => ({
        execCommand: I,
        getHtml: R,
        insertHtml: G,
        focus: te
      }),
      [I, R, G, te]
    );
    Do(g, () => ({ execCommand: I, getHtml: R }), [
      I,
      R
    ]);
    const F = q(
      (J) => {
        const xe = sa[J];
        !xe || s || l || I(xe.command);
      },
      [I, s, l]
    ), H = q(() => {
      s || l || (h ? (y(!1), C(m)) : (v(D.current?.innerHTML ?? ""), y(!0)));
    }, [h, m, C, s, l]), ie = q(
      (J) => {
        if (!(J.ctrlKey || J.metaKey) || s || l) return;
        const xe = J.key.toLowerCase(), ue = xe === "b" ? "bold" : xe === "i" ? "italic" : xe === "u" ? "underline" : null;
        ue && (J.preventDefault(), F(ue));
      },
      [F, s, l]
    ), Y = q(() => {
      const J = D.current;
      J && C(J.innerHTML);
    }, [C]), V = q(() => {
      b.trim() && (I("createLink", b.trim()), E(""), u(null));
    }, [b, I]), Z = q(() => {
      x.trim() && (I("insertImage", x.trim()), N(""), u(null));
    }, [x, I]), _e = q(
      async (J) => {
        if (d) {
          L(!0);
          try {
            const xe = new FormData();
            xe.append(d.parameterName ?? "file", J);
            const ue = await fetch(d.url, {
              method: "POST",
              headers: d.headers,
              body: xe
            });
            if (!ue.ok)
              throw new Error(`Upload failed: ${ue.status}`);
            const Se = (ue.headers.get("content-type") ?? "").includes("application/json") ? await ue.json() : await ue.text(), Pe = (d.parseUrl ?? Jp)(Se);
            I("insertImage", Pe);
          } catch (xe) {
            a?.(xe instanceof Error ? xe.message : "Image upload failed");
          } finally {
            L(!1), u(null);
          }
        }
      },
      [d, a, I]
    ), oe = q(() => {
      const J = Math.max(1, Math.min(10, Math.floor(w) || 1)), xe = Math.max(1, Math.min(10, Math.floor(k) || 1)), ue = Array.from({ length: xe }, () => "<td><br></td>").join(
        ""
      ), Ie = Array.from({ length: J }, () => `<tr>${ue}</tr>`).join(
        ""
      );
      I("insertHTML", `<table><tbody>${Ie}</tbody></table>`), u(null);
    }, [w, k, I]), ge = (J, xe) => {
      if (J === "separator")
        return /* @__PURE__ */ o(
          "span",
          {
            role: "separator",
            className: Ct.separator
          },
          `sep-${xe}`
        );
      if (typeof J == "object")
        return /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Ct.tool,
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
            className: Ct.tool,
            "aria-label": "Source",
            "aria-pressed": h,
            disabled: l,
            onMouseDown: (Ie) => Ie.preventDefault(),
            onClick: H,
            children: "</>"
          },
          "source"
        );
      if (J === "foreColor" || J === "backgroundColor") {
        const Ie = J === "foreColor" ? "Text color" : "Background color";
        return /* @__PURE__ */ z("label", { className: Ct.tool, title: Ie, children: [
          /* @__PURE__ */ o("span", { "aria-hidden": "true", children: "A" }),
          /* @__PURE__ */ o(
            "input",
            {
              type: "color",
              "aria-label": Ie,
              disabled: l,
              className: Ct.colorInput,
              onMouseDown: (Se) => Se.preventDefault(),
              onChange: (Se) => I(
                J === "foreColor" ? "foreColor" : "hiliteColor",
                Se.target.value
              )
            }
          )
        ] }, J);
      }
      if (J === "formatBlock" || J === "fontName" || J === "fontSize") {
        const Ie = J === "formatBlock" ? "Format block" : J === "fontName" ? "Font name" : "Font size", Se = J === "formatBlock" ? Xp : J === "fontName" ? Vp : Yp;
        return /* @__PURE__ */ z(
          "select",
          {
            "aria-label": Ie,
            title: Ie,
            disabled: l,
            defaultValue: "",
            className: Ct.select,
            onMouseDown: (Pe) => Pe.preventDefault(),
            onChange: (Pe) => {
              !Pe.target.value || s || l || (J === "formatBlock" ? Zp(Pe.target.value) : I(J === "fontName" ? "fontName" : "fontSize", Pe.target.value), Pe.target.value = "");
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
            className: Ct.tool,
            "aria-label": "Insert link",
            disabled: l,
            onMouseDown: (Ie) => Ie.preventDefault(),
            onClick: () => {
              !s && !l && (E(""), u("link"));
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
            className: Ct.tool,
            "aria-label": "Insert image",
            disabled: l,
            onMouseDown: (Ie) => Ie.preventDefault(),
            onClick: () => {
              !s && !l && (N(""), u("image"));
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
            className: Ct.tool,
            "aria-label": "Insert table",
            disabled: l,
            onMouseDown: (Ie) => Ie.preventDefault(),
            onClick: () => {
              !s && !l && ($(2), P(2), u("table"));
            },
            children: "▦"
          },
          "table"
        );
      const ue = sa[J];
      return ue ? /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          className: Ct.tool,
          "aria-label": ue.label,
          disabled: l,
          onMouseDown: (Ie) => Ie.preventDefault(),
          onClick: () => F(J),
          children: ue.glyph
        },
        J
      ) : null;
    };
    return /* @__PURE__ */ z("div", { className: [Ct.editor, f].filter(Boolean).join(" "), children: [
      /* @__PURE__ */ o(
        "div",
        {
          role: "toolbar",
          "aria-label": `${c} toolbar`,
          className: Ct.toolbar,
          children: i.map((J, xe) => ge(J, xe))
        }
      ),
      h ? /* @__PURE__ */ o(
        "textarea",
        {
          className: Ct.source,
          "aria-label": `${c} source`,
          value: m,
          disabled: l,
          readOnly: s,
          onChange: (J) => {
            v(J.target.value), C(J.target.value);
          }
        }
      ) : /* @__PURE__ */ o(
        "div",
        {
          ref: D,
          className: Ct.area,
          contentEditable: !s && !l,
          suppressContentEditableWarning: !0,
          role: "textbox",
          tabIndex: 0,
          "aria-label": c,
          "aria-multiline": "true",
          "aria-readonly": s || void 0,
          "aria-disabled": l || void 0,
          dangerouslySetInnerHTML: { __html: T.current },
          onInput: Y,
          onKeyDown: ie
        }
      ),
      /* @__PURE__ */ z(
        za,
        {
          open: _ !== null,
          onClose: () => u(null),
          title: _ === "link" ? "Insert link" : _ === "image" ? "Insert image" : "Insert table",
          size: "sm",
          footer: /* @__PURE__ */ z(tt, { children: [
            /* @__PURE__ */ o(cn, { variant: "text", onClick: () => u(null), children: "Cancel" }),
            _ === "link" && /* @__PURE__ */ o(cn, { onClick: V, children: "Insert" }),
            _ === "image" && /* @__PURE__ */ o(cn, { onClick: Z, disabled: A, children: "Insert" }),
            _ === "table" && /* @__PURE__ */ o(cn, { onClick: oe, children: "Insert" })
          ] }),
          children: [
            _ === "link" && /* @__PURE__ */ o(cr, { label: "URL", required: !0, children: ({ inputId: J }) => /* @__PURE__ */ o(
              co,
              {
                id: J,
                value: b,
                placeholder: "https://",
                onChange: (xe) => E(xe.target.value)
              }
            ) }),
            _ === "image" && /* @__PURE__ */ z(tt, { children: [
              /* @__PURE__ */ o(cr, { label: "Image URL", children: ({ inputId: J }) => /* @__PURE__ */ o(
                co,
                {
                  id: J,
                  value: x,
                  placeholder: "https://",
                  onChange: (xe) => N(xe.target.value)
                }
              ) }),
              d && /* @__PURE__ */ o(cr, { label: "Or upload a file", children: ({ inputId: J }) => /* @__PURE__ */ o(
                "input",
                {
                  id: J,
                  ref: S,
                  type: "file",
                  accept: "image/*",
                  "aria-label": "Upload image file",
                  onChange: (xe) => {
                    const ue = xe.target.files?.[0];
                    ue && _e(ue), xe.target.value = "";
                  }
                }
              ) }),
              A && /* @__PURE__ */ o(La, { textStyle: "body2", children: "Uploading…" })
            ] }),
            _ === "table" && /* @__PURE__ */ z(tt, { children: [
              /* @__PURE__ */ o(cr, { label: "Rows", children: ({ inputId: J }) => /* @__PURE__ */ o(
                co,
                {
                  id: J,
                  type: "number",
                  value: String(w),
                  onChange: (xe) => $(Number(xe.target.value))
                }
              ) }),
              /* @__PURE__ */ o(cr, { label: "Columns", children: ({ inputId: J }) => /* @__PURE__ */ o(
                co,
                {
                  id: J,
                  type: "number",
                  value: String(k),
                  onChange: (xe) => P(Number(xe.target.value))
                }
              ) })
            ] })
          ]
        }
      )
    ] });
  }
), Qp = "_popup_kciss_4", Wa = {
  popup: Qp
}, Ka = dr(null);
function $S() {
  const e = An(Ka);
  if (!e) throw new Error("usePopup must be used inside <PopupProvider>");
  return e;
}
function aa(e) {
  if (e != null)
    return typeof e == "number" ? `${e}px` : e;
}
function eh({ state: e, onClose: t }) {
  const n = ae(null), r = ae(t), a = ae(!1), [i, d] = K(null);
  return we(() => {
    r.current = t;
  }, [t]), we(() => {
    const s = n.current;
    if (!s) return;
    const l = e.anchor.getBoundingClientRect(), c = s.getBoundingClientRect(), f = Math.max(
      0,
      Math.min(l.left, window.innerWidth - c.width)
    );
    let p = l.bottom + 4;
    p + c.height > window.innerHeight && l.top - 4 - c.height >= 0 && (p = l.top - 4 - c.height), d({ left: f, top: Math.max(0, p) });
  }, [e]), we(() => {
    n.current?.focus();
  }, []), we(() => {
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
      className: [Wa.popup, e.className].filter(Boolean).join(" "),
      style: {
        left: i?.left ?? e.anchor.getBoundingClientRect().left,
        top: i?.top,
        width: aa(e.width),
        height: aa(e.height)
      },
      children: e.content
    }
  );
}
function SS({ children: e }) {
  const [t, n] = K(null), r = ae(0), a = ae(null), i = q(() => {
    a.current?.(), a.current = null;
  }, []), d = q(() => {
    n((c) => c && (c.invoker && document.body.contains(c.invoker) && c.invoker.focus({ preventScroll: !0 }), i(), null));
  }, [i]), s = q(
    (c) => {
      r.current += 1;
      const f = r.current;
      a.current = c.onClose ?? null, n({
        ...c,
        seq: f,
        invoker: document.activeElement instanceof HTMLElement ? document.activeElement : null
      }), c.onOpen?.();
      let p = !1;
      return () => {
        p || (p = !0, n((g) => g?.seq !== f ? g : (g.invoker && document.body.contains(g.invoker) && g.invoker.focus({ preventScroll: !0 }), i(), null)));
      };
    },
    [i]
  );
  we(() => {
    if (!t) return;
    const c = (h) => {
      const y = document.querySelector(`.${Wa.popup}`);
      y && !y.contains(h.target) && d();
    }, f = (h) => {
      h.key === "Escape" && (h.preventDefault(), d());
    }, p = () => d(), g = () => d();
    return document.addEventListener("pointerdown", c, !0), document.addEventListener("keydown", f, !0), window.addEventListener("resize", p), window.addEventListener("hashchange", g), () => {
      document.removeEventListener("pointerdown", c, !0), document.removeEventListener("keydown", f, !0), window.removeEventListener("resize", p), window.removeEventListener("hashchange", g);
    };
  }, [t, d]);
  const l = Ee(
    () => ({ open: s, close: d, isOpen: t != null }),
    [s, d, t]
  );
  return /* @__PURE__ */ z(Ka.Provider, { value: l, children: [
    e,
    t && /* @__PURE__ */ o(eh, { state: t, onClose: d }, t.seq)
  ] });
}
const th = "_alert_146r9_1", nh = "_xs_146r9_28", rh = "_sm_146r9_38", oh = "_lg_146r9_48", sh = "_xl_146r9_58", ah = "_primary_146r9_69", lh = "_secondary_146r9_74", ih = "_light_146r9_79", ch = "_base_146r9_84", dh = "_dark_146r9_89", uh = "_info_146r9_94", fh = "_success_146r9_99", ph = "_warning_146r9_104", hh = "_danger_146r9_109", mh = "_flat_146r9_116", _h = "_outlined_146r9_123", gh = "_filled_146r9_132", yh = "_text_146r9_139", bh = "_icon_146r9_181", xh = "_content_146r9_192", vh = "_title_146r9_197", wh = "_body_146r9_203", kh = "_dismiss_146r9_209", On = {
  alert: th,
  xs: nh,
  sm: rh,
  lg: oh,
  xl: sh,
  primary: ah,
  secondary: lh,
  light: ih,
  base: ch,
  dark: dh,
  info: uh,
  success: fh,
  warning: ph,
  danger: hh,
  flat: mh,
  outlined: _h,
  filled: gh,
  text: yh,
  icon: bh,
  content: xh,
  title: vh,
  body: wh,
  dismiss: kh,
  "shade-lighter": "_shade-lighter_146r9_453",
  "shade-light": "_shade-light_146r9_453",
  "shade-dark": "_shade-dark_146r9_463",
  "shade-darker": "_shade-darker_146r9_467"
}, Nh = {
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
function OS({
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
  visible: f,
  onVisibleChange: p,
  className: g,
  ...h
}) {
  const [y, m] = K(!1);
  if (f === !1 || f === void 0 && y)
    return null;
  const v = () => {
    f === void 0 && m(!0), c?.(), p?.(!1);
  }, _ = e, u = Ta(t, "filled"), b = eo(n), E = i ?? (d ? /* @__PURE__ */ o(Te, { icon: Nh[e] }) : null);
  return /* @__PURE__ */ z(
    "div",
    {
      role: "alert",
      ...h,
      className: [
        On.alert,
        On[_],
        On[u],
        b ? On[b] : null,
        On[r],
        g
      ].filter(Boolean).join(" "),
      children: [
        E != null && /* @__PURE__ */ o("span", { className: On.icon, "aria-hidden": "true", children: E }),
        /* @__PURE__ */ z("div", { className: On.content, children: [
          a && /* @__PURE__ */ o("div", { className: On.title, children: a }),
          s && /* @__PURE__ */ o("div", { className: On.body, children: s })
        ] }),
        l && /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: On.dismiss,
            onClick: v,
            "aria-label": "Dismiss alert",
            children: /* @__PURE__ */ o(Te, { icon: "close", size: "sm" })
          }
        )
      ]
    }
  );
}
const $h = "_skeleton_pj5nu_1", Sh = "_text_pj5nu_35", Oh = "_circle_pj5nu_40", Eh = "_rect_pj5nu_44", la = {
  skeleton: $h,
  "se-skeleton-shimmer": "_se-skeleton-shimmer_pj5nu_1",
  text: Sh,
  circle: Oh,
  rect: Eh
};
function ES({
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
      className: [la.skeleton, la[e], r].filter(Boolean).join(" "),
      style: a
    }
  );
}
function Oo(e) {
  return typeof e == "number" ? `${e}px` : /^\d+$/.test(e) ? `${e}px` : e;
}
const Ch = "_row_juebr_1", Th = "_start_juebr_14", Mh = "_center_juebr_18", Ah = "_end_juebr_22", Dh = "_stretch_juebr_26", Ih = "_baseline_juebr_30", zh = "_normal_juebr_34", Lh = "_noWrap_juebr_90", Ph = "_wrapReverse_juebr_94", _o = {
  row: Ch,
  start: Th,
  center: Mh,
  end: Ah,
  stretch: Dh,
  baseline: Ih,
  normal: zh,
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
  noWrap: Lh,
  wrapReverse: Ph
};
function ia(e) {
  return e === !1 || e === "nowrap" ? "noWrap" : e === "wrap-reverse" ? "wrapReverse" : null;
}
function CS({
  gap: e,
  rowGap: t,
  align: n = "stretch",
  justify: r = "start",
  wrap: a = !0,
  className: i,
  style: d,
  ...s
}) {
  const l = e != null ? Oo(e) : null, c = t != null ? Oo(t) : null, f = {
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
        ia(a) != null ? _o[ia(a)] : null,
        i
      ].filter(Boolean).join(" "),
      style: f,
      ...s
    }
  );
}
const Rh = "_column_sh0ss_1", jh = "_Size1_sh0ss_15", Bh = "_Size2_sh0ss_24", Fh = "_Size3_sh0ss_33", Hh = "_Size4_sh0ss_42", Uh = "_Size5_sh0ss_51", qh = "_Size6_sh0ss_60", Wh = "_Size7_sh0ss_69", Kh = "_Size8_sh0ss_78", Gh = "_Size9_sh0ss_87", Vh = "_Size10_sh0ss_96", Yh = "_Size11_sh0ss_105", Xh = "_Size12_sh0ss_114", Zh = "_Offset0_sh0ss_119", Jh = "_Offset1_sh0ss_122", Qh = "_Offset2_sh0ss_127", em = "_Offset3_sh0ss_132", tm = "_Offset4_sh0ss_137", nm = "_Offset5_sh0ss_142", rm = "_Offset6_sh0ss_147", om = "_Offset7_sh0ss_152", sm = "_Offset8_sh0ss_157", am = "_Offset9_sh0ss_162", lm = "_Offset10_sh0ss_167", im = "_Offset11_sh0ss_172", cm = "_Offset12_sh0ss_177", dm = "_OrderFirst_sh0ss_182", um = "_OrderLast_sh0ss_185", fm = "_Order0_sh0ss_188", pm = "_Order1_sh0ss_191", hm = "_Order2_sh0ss_194", mm = "_Order3_sh0ss_197", _m = "_Order4_sh0ss_200", gm = "_Order5_sh0ss_203", ym = "_Order6_sh0ss_206", bm = "_Order7_sh0ss_209", xm = "_Order8_sh0ss_212", vm = "_Order9_sh0ss_215", wm = "_Order10_sh0ss_218", km = "_Order11_sh0ss_221", Nm = "_Order12_sh0ss_224", $m = "_xsSize1_sh0ss_229", Sm = "_xsSize2_sh0ss_238", Om = "_xsSize3_sh0ss_247", Em = "_xsSize4_sh0ss_256", Cm = "_xsSize5_sh0ss_265", Tm = "_xsSize6_sh0ss_274", Mm = "_xsSize7_sh0ss_283", Am = "_xsSize8_sh0ss_292", Dm = "_xsSize9_sh0ss_301", Im = "_xsSize10_sh0ss_310", zm = "_xsSize11_sh0ss_321", Lm = "_xsSize12_sh0ss_332", Pm = "_xsOffset0_sh0ss_337", Rm = "_xsOffset1_sh0ss_340", jm = "_xsOffset2_sh0ss_345", Bm = "_xsOffset3_sh0ss_350", Fm = "_xsOffset4_sh0ss_355", Hm = "_xsOffset5_sh0ss_360", Um = "_xsOffset6_sh0ss_365", qm = "_xsOffset7_sh0ss_370", Wm = "_xsOffset8_sh0ss_375", Km = "_xsOffset9_sh0ss_380", Gm = "_xsOffset10_sh0ss_385", Vm = "_xsOffset11_sh0ss_391", Ym = "_xsOffset12_sh0ss_397", Xm = "_xsOrderFirst_sh0ss_403", Zm = "_xsOrderLast_sh0ss_406", Jm = "_xsOrder0_sh0ss_409", Qm = "_xsOrder1_sh0ss_412", e_ = "_xsOrder2_sh0ss_415", t_ = "_xsOrder3_sh0ss_418", n_ = "_xsOrder4_sh0ss_421", r_ = "_xsOrder5_sh0ss_424", o_ = "_xsOrder6_sh0ss_427", s_ = "_xsOrder7_sh0ss_430", a_ = "_xsOrder8_sh0ss_433", l_ = "_xsOrder9_sh0ss_436", i_ = "_xsOrder10_sh0ss_439", c_ = "_xsOrder11_sh0ss_442", d_ = "_xsOrder12_sh0ss_445", u_ = "_smSize1_sh0ss_451", f_ = "_smSize2_sh0ss_460", p_ = "_smSize3_sh0ss_469", h_ = "_smSize4_sh0ss_478", m_ = "_smSize5_sh0ss_487", __ = "_smSize6_sh0ss_496", g_ = "_smSize7_sh0ss_505", y_ = "_smSize8_sh0ss_514", b_ = "_smSize9_sh0ss_523", x_ = "_smSize10_sh0ss_532", v_ = "_smSize11_sh0ss_543", w_ = "_smSize12_sh0ss_554", k_ = "_smOffset0_sh0ss_559", N_ = "_smOffset1_sh0ss_562", $_ = "_smOffset2_sh0ss_567", S_ = "_smOffset3_sh0ss_572", O_ = "_smOffset4_sh0ss_577", E_ = "_smOffset5_sh0ss_582", C_ = "_smOffset6_sh0ss_587", T_ = "_smOffset7_sh0ss_592", M_ = "_smOffset8_sh0ss_597", A_ = "_smOffset9_sh0ss_602", D_ = "_smOffset10_sh0ss_607", I_ = "_smOffset11_sh0ss_613", z_ = "_smOffset12_sh0ss_619", L_ = "_smOrderFirst_sh0ss_625", P_ = "_smOrderLast_sh0ss_628", R_ = "_smOrder0_sh0ss_631", j_ = "_smOrder1_sh0ss_634", B_ = "_smOrder2_sh0ss_637", F_ = "_smOrder3_sh0ss_640", H_ = "_smOrder4_sh0ss_643", U_ = "_smOrder5_sh0ss_646", q_ = "_smOrder6_sh0ss_649", W_ = "_smOrder7_sh0ss_652", K_ = "_smOrder8_sh0ss_655", G_ = "_smOrder9_sh0ss_658", V_ = "_smOrder10_sh0ss_661", Y_ = "_smOrder11_sh0ss_664", X_ = "_smOrder12_sh0ss_667", Z_ = "_mdSize1_sh0ss_673", J_ = "_mdSize2_sh0ss_682", Q_ = "_mdSize3_sh0ss_691", e1 = "_mdSize4_sh0ss_700", t1 = "_mdSize5_sh0ss_709", n1 = "_mdSize6_sh0ss_718", r1 = "_mdSize7_sh0ss_727", o1 = "_mdSize8_sh0ss_736", s1 = "_mdSize9_sh0ss_745", a1 = "_mdSize10_sh0ss_754", l1 = "_mdSize11_sh0ss_765", i1 = "_mdSize12_sh0ss_776", c1 = "_mdOffset0_sh0ss_781", d1 = "_mdOffset1_sh0ss_784", u1 = "_mdOffset2_sh0ss_789", f1 = "_mdOffset3_sh0ss_794", p1 = "_mdOffset4_sh0ss_799", h1 = "_mdOffset5_sh0ss_804", m1 = "_mdOffset6_sh0ss_809", _1 = "_mdOffset7_sh0ss_814", g1 = "_mdOffset8_sh0ss_819", y1 = "_mdOffset9_sh0ss_824", b1 = "_mdOffset10_sh0ss_829", x1 = "_mdOffset11_sh0ss_835", v1 = "_mdOffset12_sh0ss_841", w1 = "_mdOrderFirst_sh0ss_847", k1 = "_mdOrderLast_sh0ss_850", N1 = "_mdOrder0_sh0ss_853", $1 = "_mdOrder1_sh0ss_856", S1 = "_mdOrder2_sh0ss_859", O1 = "_mdOrder3_sh0ss_862", E1 = "_mdOrder4_sh0ss_865", C1 = "_mdOrder5_sh0ss_868", T1 = "_mdOrder6_sh0ss_871", M1 = "_mdOrder7_sh0ss_874", A1 = "_mdOrder8_sh0ss_877", D1 = "_mdOrder9_sh0ss_880", I1 = "_mdOrder10_sh0ss_883", z1 = "_mdOrder11_sh0ss_886", L1 = "_mdOrder12_sh0ss_889", P1 = "_lgSize1_sh0ss_895", R1 = "_lgSize2_sh0ss_904", j1 = "_lgSize3_sh0ss_913", B1 = "_lgSize4_sh0ss_922", F1 = "_lgSize5_sh0ss_931", H1 = "_lgSize6_sh0ss_940", U1 = "_lgSize7_sh0ss_949", q1 = "_lgSize8_sh0ss_958", W1 = "_lgSize9_sh0ss_967", K1 = "_lgSize10_sh0ss_976", G1 = "_lgSize11_sh0ss_987", V1 = "_lgSize12_sh0ss_998", Y1 = "_lgOffset0_sh0ss_1003", X1 = "_lgOffset1_sh0ss_1006", Z1 = "_lgOffset2_sh0ss_1011", J1 = "_lgOffset3_sh0ss_1016", Q1 = "_lgOffset4_sh0ss_1021", eg = "_lgOffset5_sh0ss_1026", tg = "_lgOffset6_sh0ss_1031", ng = "_lgOffset7_sh0ss_1036", rg = "_lgOffset8_sh0ss_1041", og = "_lgOffset9_sh0ss_1046", sg = "_lgOffset10_sh0ss_1051", ag = "_lgOffset11_sh0ss_1057", lg = "_lgOffset12_sh0ss_1063", ig = "_lgOrderFirst_sh0ss_1069", cg = "_lgOrderLast_sh0ss_1072", dg = "_lgOrder0_sh0ss_1075", ug = "_lgOrder1_sh0ss_1078", fg = "_lgOrder2_sh0ss_1081", pg = "_lgOrder3_sh0ss_1084", hg = "_lgOrder4_sh0ss_1087", mg = "_lgOrder5_sh0ss_1090", _g = "_lgOrder6_sh0ss_1093", gg = "_lgOrder7_sh0ss_1096", yg = "_lgOrder8_sh0ss_1099", bg = "_lgOrder9_sh0ss_1102", xg = "_lgOrder10_sh0ss_1105", vg = "_lgOrder11_sh0ss_1108", wg = "_lgOrder12_sh0ss_1111", kg = "_xlSize1_sh0ss_1117", Ng = "_xlSize2_sh0ss_1126", $g = "_xlSize3_sh0ss_1135", Sg = "_xlSize4_sh0ss_1144", Og = "_xlSize5_sh0ss_1153", Eg = "_xlSize6_sh0ss_1162", Cg = "_xlSize7_sh0ss_1171", Tg = "_xlSize8_sh0ss_1180", Mg = "_xlSize9_sh0ss_1189", Ag = "_xlSize10_sh0ss_1198", Dg = "_xlSize11_sh0ss_1209", Ig = "_xlSize12_sh0ss_1220", zg = "_xlOffset0_sh0ss_1225", Lg = "_xlOffset1_sh0ss_1228", Pg = "_xlOffset2_sh0ss_1233", Rg = "_xlOffset3_sh0ss_1238", jg = "_xlOffset4_sh0ss_1243", Bg = "_xlOffset5_sh0ss_1248", Fg = "_xlOffset6_sh0ss_1253", Hg = "_xlOffset7_sh0ss_1258", Ug = "_xlOffset8_sh0ss_1263", qg = "_xlOffset9_sh0ss_1268", Wg = "_xlOffset10_sh0ss_1273", Kg = "_xlOffset11_sh0ss_1279", Gg = "_xlOffset12_sh0ss_1285", Vg = "_xlOrderFirst_sh0ss_1291", Yg = "_xlOrderLast_sh0ss_1294", Xg = "_xlOrder0_sh0ss_1297", Zg = "_xlOrder1_sh0ss_1300", Jg = "_xlOrder2_sh0ss_1303", Qg = "_xlOrder3_sh0ss_1306", e0 = "_xlOrder4_sh0ss_1309", t0 = "_xlOrder5_sh0ss_1312", n0 = "_xlOrder6_sh0ss_1315", r0 = "_xlOrder7_sh0ss_1318", o0 = "_xlOrder8_sh0ss_1321", s0 = "_xlOrder9_sh0ss_1324", a0 = "_xlOrder10_sh0ss_1327", l0 = "_xlOrder11_sh0ss_1330", i0 = "_xlOrder12_sh0ss_1333", c0 = "_xxSize1_sh0ss_1339", d0 = "_xxSize2_sh0ss_1348", u0 = "_xxSize3_sh0ss_1357", f0 = "_xxSize4_sh0ss_1366", p0 = "_xxSize5_sh0ss_1375", h0 = "_xxSize6_sh0ss_1384", m0 = "_xxSize7_sh0ss_1393", _0 = "_xxSize8_sh0ss_1402", g0 = "_xxSize9_sh0ss_1411", y0 = "_xxSize10_sh0ss_1420", b0 = "_xxSize11_sh0ss_1431", x0 = "_xxSize12_sh0ss_1442", v0 = "_xxOffset0_sh0ss_1447", w0 = "_xxOffset1_sh0ss_1450", k0 = "_xxOffset2_sh0ss_1455", N0 = "_xxOffset3_sh0ss_1460", $0 = "_xxOffset4_sh0ss_1465", S0 = "_xxOffset5_sh0ss_1470", O0 = "_xxOffset6_sh0ss_1475", E0 = "_xxOffset7_sh0ss_1480", C0 = "_xxOffset8_sh0ss_1485", T0 = "_xxOffset9_sh0ss_1490", M0 = "_xxOffset10_sh0ss_1495", A0 = "_xxOffset11_sh0ss_1501", D0 = "_xxOffset12_sh0ss_1507", I0 = "_xxOrderFirst_sh0ss_1513", z0 = "_xxOrderLast_sh0ss_1516", L0 = "_xxOrder0_sh0ss_1519", P0 = "_xxOrder1_sh0ss_1522", R0 = "_xxOrder2_sh0ss_1525", j0 = "_xxOrder3_sh0ss_1528", B0 = "_xxOrder4_sh0ss_1531", F0 = "_xxOrder5_sh0ss_1534", H0 = "_xxOrder6_sh0ss_1537", U0 = "_xxOrder7_sh0ss_1540", q0 = "_xxOrder8_sh0ss_1543", W0 = "_xxOrder9_sh0ss_1546", K0 = "_xxOrder10_sh0ss_1549", G0 = "_xxOrder11_sh0ss_1552", V0 = "_xxOrder12_sh0ss_1555", go = {
  column: Rh,
  Size1: jh,
  Size2: Bh,
  Size3: Fh,
  Size4: Hh,
  Size5: Uh,
  Size6: qh,
  Size7: Wh,
  Size8: Kh,
  Size9: Gh,
  Size10: Vh,
  Size11: Yh,
  Size12: Xh,
  Offset0: Zh,
  Offset1: Jh,
  Offset2: Qh,
  Offset3: em,
  Offset4: tm,
  Offset5: nm,
  Offset6: rm,
  Offset7: om,
  Offset8: sm,
  Offset9: am,
  Offset10: lm,
  Offset11: im,
  Offset12: cm,
  OrderFirst: dm,
  OrderLast: um,
  Order0: fm,
  Order1: pm,
  Order2: hm,
  Order3: mm,
  Order4: _m,
  Order5: gm,
  Order6: ym,
  Order7: bm,
  Order8: xm,
  Order9: vm,
  Order10: wm,
  Order11: km,
  Order12: Nm,
  xsSize1: $m,
  xsSize2: Sm,
  xsSize3: Om,
  xsSize4: Em,
  xsSize5: Cm,
  xsSize6: Tm,
  xsSize7: Mm,
  xsSize8: Am,
  xsSize9: Dm,
  xsSize10: Im,
  xsSize11: zm,
  xsSize12: Lm,
  xsOffset0: Pm,
  xsOffset1: Rm,
  xsOffset2: jm,
  xsOffset3: Bm,
  xsOffset4: Fm,
  xsOffset5: Hm,
  xsOffset6: Um,
  xsOffset7: qm,
  xsOffset8: Wm,
  xsOffset9: Km,
  xsOffset10: Gm,
  xsOffset11: Vm,
  xsOffset12: Ym,
  xsOrderFirst: Xm,
  xsOrderLast: Zm,
  xsOrder0: Jm,
  xsOrder1: Qm,
  xsOrder2: e_,
  xsOrder3: t_,
  xsOrder4: n_,
  xsOrder5: r_,
  xsOrder6: o_,
  xsOrder7: s_,
  xsOrder8: a_,
  xsOrder9: l_,
  xsOrder10: i_,
  xsOrder11: c_,
  xsOrder12: d_,
  smSize1: u_,
  smSize2: f_,
  smSize3: p_,
  smSize4: h_,
  smSize5: m_,
  smSize6: __,
  smSize7: g_,
  smSize8: y_,
  smSize9: b_,
  smSize10: x_,
  smSize11: v_,
  smSize12: w_,
  smOffset0: k_,
  smOffset1: N_,
  smOffset2: $_,
  smOffset3: S_,
  smOffset4: O_,
  smOffset5: E_,
  smOffset6: C_,
  smOffset7: T_,
  smOffset8: M_,
  smOffset9: A_,
  smOffset10: D_,
  smOffset11: I_,
  smOffset12: z_,
  smOrderFirst: L_,
  smOrderLast: P_,
  smOrder0: R_,
  smOrder1: j_,
  smOrder2: B_,
  smOrder3: F_,
  smOrder4: H_,
  smOrder5: U_,
  smOrder6: q_,
  smOrder7: W_,
  smOrder8: K_,
  smOrder9: G_,
  smOrder10: V_,
  smOrder11: Y_,
  smOrder12: X_,
  mdSize1: Z_,
  mdSize2: J_,
  mdSize3: Q_,
  mdSize4: e1,
  mdSize5: t1,
  mdSize6: n1,
  mdSize7: r1,
  mdSize8: o1,
  mdSize9: s1,
  mdSize10: a1,
  mdSize11: l1,
  mdSize12: i1,
  mdOffset0: c1,
  mdOffset1: d1,
  mdOffset2: u1,
  mdOffset3: f1,
  mdOffset4: p1,
  mdOffset5: h1,
  mdOffset6: m1,
  mdOffset7: _1,
  mdOffset8: g1,
  mdOffset9: y1,
  mdOffset10: b1,
  mdOffset11: x1,
  mdOffset12: v1,
  mdOrderFirst: w1,
  mdOrderLast: k1,
  mdOrder0: N1,
  mdOrder1: $1,
  mdOrder2: S1,
  mdOrder3: O1,
  mdOrder4: E1,
  mdOrder5: C1,
  mdOrder6: T1,
  mdOrder7: M1,
  mdOrder8: A1,
  mdOrder9: D1,
  mdOrder10: I1,
  mdOrder11: z1,
  mdOrder12: L1,
  lgSize1: P1,
  lgSize2: R1,
  lgSize3: j1,
  lgSize4: B1,
  lgSize5: F1,
  lgSize6: H1,
  lgSize7: U1,
  lgSize8: q1,
  lgSize9: W1,
  lgSize10: K1,
  lgSize11: G1,
  lgSize12: V1,
  lgOffset0: Y1,
  lgOffset1: X1,
  lgOffset2: Z1,
  lgOffset3: J1,
  lgOffset4: Q1,
  lgOffset5: eg,
  lgOffset6: tg,
  lgOffset7: ng,
  lgOffset8: rg,
  lgOffset9: og,
  lgOffset10: sg,
  lgOffset11: ag,
  lgOffset12: lg,
  lgOrderFirst: ig,
  lgOrderLast: cg,
  lgOrder0: dg,
  lgOrder1: ug,
  lgOrder2: fg,
  lgOrder3: pg,
  lgOrder4: hg,
  lgOrder5: mg,
  lgOrder6: _g,
  lgOrder7: gg,
  lgOrder8: yg,
  lgOrder9: bg,
  lgOrder10: xg,
  lgOrder11: vg,
  lgOrder12: wg,
  xlSize1: kg,
  xlSize2: Ng,
  xlSize3: $g,
  xlSize4: Sg,
  xlSize5: Og,
  xlSize6: Eg,
  xlSize7: Cg,
  xlSize8: Tg,
  xlSize9: Mg,
  xlSize10: Ag,
  xlSize11: Dg,
  xlSize12: Ig,
  xlOffset0: zg,
  xlOffset1: Lg,
  xlOffset2: Pg,
  xlOffset3: Rg,
  xlOffset4: jg,
  xlOffset5: Bg,
  xlOffset6: Fg,
  xlOffset7: Hg,
  xlOffset8: Ug,
  xlOffset9: qg,
  xlOffset10: Wg,
  xlOffset11: Kg,
  xlOffset12: Gg,
  xlOrderFirst: Vg,
  xlOrderLast: Yg,
  xlOrder0: Xg,
  xlOrder1: Zg,
  xlOrder2: Jg,
  xlOrder3: Qg,
  xlOrder4: e0,
  xlOrder5: t0,
  xlOrder6: n0,
  xlOrder7: r0,
  xlOrder8: o0,
  xlOrder9: s0,
  xlOrder10: a0,
  xlOrder11: l0,
  xlOrder12: i0,
  xxSize1: c0,
  xxSize2: d0,
  xxSize3: u0,
  xxSize4: f0,
  xxSize5: p0,
  xxSize6: h0,
  xxSize7: m0,
  xxSize8: _0,
  xxSize9: g0,
  xxSize10: y0,
  xxSize11: b0,
  xxSize12: x0,
  xxOffset0: v0,
  xxOffset1: w0,
  xxOffset2: k0,
  xxOffset3: N0,
  xxOffset4: $0,
  xxOffset5: S0,
  xxOffset6: O0,
  xxOffset7: E0,
  xxOffset8: C0,
  xxOffset9: T0,
  xxOffset10: M0,
  xxOffset11: A0,
  xxOffset12: D0,
  xxOrderFirst: I0,
  xxOrderLast: z0,
  xxOrder0: L0,
  xxOrder1: P0,
  xxOrder2: R0,
  xxOrder3: j0,
  xxOrder4: B0,
  xxOrder5: F0,
  xxOrder6: H0,
  xxOrder7: U0,
  xxOrder8: q0,
  xxOrder9: W0,
  xxOrder10: K0,
  xxOrder11: G0,
  xxOrder12: V0
}, Y0 = [
  ["", "size", "offset", "order"],
  ["xs", "sizeXs", "offsetXs", "orderXs"],
  ["sm", "sizeSm", "offsetSm", "orderSm"],
  ["md", "sizeMd", "offsetMd", "orderMd"],
  ["lg", "sizeLg", "offsetLg", "orderLg"],
  ["xl", "sizeXl", "offsetXl", "orderXl"],
  ["xx", "sizeXx", "offsetXx", "orderXx"]
];
function X0(e, t) {
  if (!Number.isInteger(t) || t < 1 || t > 12)
    throw new RangeError(
      `Column property ${e} value should be between 1 and 12.`
    );
}
function Z0(e, t) {
  if (!Number.isInteger(t) || t < 0 || t > 12)
    throw new RangeError(
      `Column property ${e} value should be between 0 and 12.`
    );
}
function J0(e, t) {
  if (!Number.isInteger(t) || t < 0 || t > 12)
    throw new RangeError(
      `Column property ${e} value should be between 0 and 12 or first/last.`
    );
}
function Q0(e, t, n) {
  return t === "first" ? `${e}OrderFirst` : t === "last" ? `${e}OrderLast` : (J0(n, t), `${e}Order${t}`);
}
function TS({ className: e, style: t, ...n }) {
  const r = [go.column], a = { ...t };
  for (const [A, L, D, S] of Y0) {
    const T = n[L], M = n[D], C = n[S];
    if (T != null) {
      X0(L, T);
      const I = go[`${A}Size${T}`];
      I && r.push(I);
    }
    if (M != null) {
      Z0(D, M);
      const I = go[`${A}Offset${M}`];
      I && r.push(I);
    }
    if (C != null) {
      const I = go[Q0(A, C, S)];
      I && r.push(I);
    }
  }
  const {
    size: i,
    offset: d,
    sizeXs: s,
    offsetXs: l,
    sizeSm: c,
    offsetSm: f,
    sizeMd: p,
    offsetMd: g,
    sizeLg: h,
    offsetLg: y,
    sizeXl: m,
    offsetXl: v,
    sizeXx: _,
    offsetXx: u,
    order: b,
    orderXs: E,
    orderSm: x,
    orderMd: N,
    orderLg: w,
    orderXl: $,
    orderXx: k,
    ...P
  } = n;
  return /* @__PURE__ */ o(
    "div",
    {
      className: [...r, e].filter(Boolean).join(" "),
      style: a,
      ...P
    }
  );
}
const ey = "_stack_bmbbp_1", Ur = {
  stack: ey,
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
function ca(e) {
  return e === !1 || e === "nowrap" ? "nowrap" : e === "wrap-reverse" ? "wrap-reverse" : "wrap";
}
function MS({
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
  const c = e === "horizontal" ? t ? "row-reverse" : "row" : t ? "column-reverse" : "column", f = {
    ...r != null ? { gap: Oo(r) } : {},
    ...s
  };
  return /* @__PURE__ */ o(
    "div",
    {
      className: [
        Ur.stack,
        Ur[`dir-${c}`],
        ca(n) !== "wrap" ? Ur[`wrap-${ca(n)}`] : null,
        a != null ? Ur[`align-${a}`] : null,
        i != null ? Ur[`justify-${i}`] : null,
        d
      ].filter(Boolean).join(" "),
      style: f,
      ...l
    }
  );
}
const ty = "_autogrid_16x9f_1", ny = {
  autogrid: ty
};
function AS({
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
    ...t != null ? { gap: Oo(t) } : {},
    ...r
  };
  return /* @__PURE__ */ o(
    "div",
    {
      className: [ny.autogrid, n].filter(Boolean).join(" "),
      style: d,
      ...i
    }
  );
}
const ry = "_layout_fxvw1_1", oy = "_row_fxvw1_7", sy = "_grid_fxvw1_21", ay = "_gridRight_fxvw1_27", ly = "_gridHeader_fxvw1_31", iy = "_gridFooter_fxvw1_36", cy = "_gridContents_fxvw1_41", dy = "_gridBody_fxvw1_45", Ln = {
  layout: ry,
  row: oy,
  grid: sy,
  gridRight: ay,
  gridHeader: ly,
  gridFooter: iy,
  gridContents: cy,
  gridBody: dy
}, uy = "_footer_3be5w_1", fy = "_sticky_3be5w_9", da = {
  footer: uy,
  sticky: fy
};
function py({
  sticky: e = !1,
  className: t,
  children: n,
  ...r
}) {
  return /* @__PURE__ */ o(
    "footer",
    {
      className: [da.footer, e ? da.sticky : null, t].filter(Boolean).join(" "),
      ...r,
      children: n
    }
  );
}
const hy = "_header_1tw8b_1", my = "_sticky_1tw8b_9", ua = {
  header: hy,
  sticky: my
};
function _y({
  sticky: e = !1,
  className: t,
  children: n,
  ...r
}) {
  return /* @__PURE__ */ o(
    "header",
    {
      className: [ua.header, e ? ua.sticky : null, t].filter(Boolean).join(" "),
      ...r,
      children: n
    }
  );
}
const gy = "_sidebar_175d5_1", yy = "_sticky_175d5_23", by = "_left_175d5_41", xy = "_right_175d5_45", vy = "_start_175d5_50", wy = "_end_175d5_54", ky = "_fullHeight_175d5_60", Ny = "_collapsed_175d5_64", $y = "_responsive_175d5_72", Sy = "_overlay_175d5_80", Oy = "_mask_175d5_108", Yn = {
  sidebar: gy,
  sticky: yy,
  left: by,
  right: xy,
  start: vy,
  end: wy,
  fullHeight: ky,
  collapsed: Ny,
  responsive: $y,
  overlay: Sy,
  mask: Oy
};
function Ey({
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
  return we(() => {
    if (!r || !t || d == null) return;
    const f = (p) => {
      p.key === "Escape" && d();
    };
    return document.addEventListener("keydown", f), () => document.removeEventListener("keydown", f);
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
function DS(e) {
  if (e.bare === !0)
    return /* @__PURE__ */ o(tt, { children: e.children });
  const { className: t, children: n, ...r } = e, a = [], i = [], d = [], s = [], l = [], c = [];
  to.forEach(n, (g) => {
    if (!qt(g)) {
      d.push(g);
      return;
    }
    if (g.type === _y)
      a.push(g);
    else if (g.type === py)
      i.push(g);
    else if (g.type === Ey) {
      const h = g, y = h.props.position;
      c.push(h), (y === "right" || y === "end" ? l : s).push(h);
    } else
      d.push(g);
  });
  const f = c.length === 1 && c[0]?.props.fullHeight === !0 ? c[0] : null, p = f != null && (f.props.position === "right" || f.props.position === "end");
  if (f) {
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
const Cy = "_body_1ge00_4", Ty = "_bare_1ge00_12", fa = {
  body: Cy,
  bare: Ty
};
function IS({
  as: e = "main",
  padded: t = !0,
  className: n,
  children: r,
  ...a
}) {
  return /* @__PURE__ */ o(
    e,
    {
      className: [fa.body, t ? null : fa.bare, n].filter(Boolean).join(" "),
      ...a,
      children: r
    }
  );
}
const My = "_toggle_lxnk5_1", Ay = {
  toggle: My
};
function zS({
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
      className: [Ay.toggle, n].filter(Boolean).join(" "),
      ...i,
      children: a ?? /* @__PURE__ */ o(Te, { icon: e, size: 20 })
    }
  );
}
const Dy = "_track_14127_1", Iy = "_bar_14127_31", zy = "_primary_14127_39", Ly = "_success_14127_43", Py = "_warning_14127_47", Ry = "_danger_14127_51", jy = "_indeterminate_14127_149", By = "_circular_14127_163", Fy = "_fill_14127_203", rn = {
  track: Dy,
  "linear-xs": "_linear-xs_14127_11",
  "linear-sm": "_linear-sm_14127_15",
  "linear-md": "_linear-md_14127_19",
  "linear-lg": "_linear-lg_14127_23",
  "linear-xl": "_linear-xl_14127_27",
  bar: Iy,
  primary: zy,
  success: Ly,
  warning: Py,
  danger: Ry,
  "shade-lighter": "_shade-lighter_14127_133",
  "shade-light": "_shade-light_14127_133",
  "shade-dark": "_shade-dark_14127_141",
  "shade-darker": "_shade-darker_14127_145",
  indeterminate: jy,
  "se-progress-slide": "_se-progress-slide_14127_1",
  circular: By,
  "circular-xs": "_circular-xs_14127_169",
  "circular-sm": "_circular-sm_14127_174",
  "circular-md": "_circular-md_14127_179",
  "circular-lg": "_circular-lg_14127_184",
  "circular-xl": "_circular-xl_14127_189",
  fill: Fy,
  "se-progress-spin": "_se-progress-spin_14127_1"
};
function LS({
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
  const f = t > 0 ? Math.min(t, Math.max(0, e)) : 0, p = t > 0 ? f / t * 100 : 0;
  if (i === "circular") {
    const h = typeof d == "string", y = 2, m = 10.5, v = 2 * Math.PI * m, _ = v * (a ? 0.75 : 1), u = a ? 0 : v * (1 - p / 100), b = eo(r);
    return /* @__PURE__ */ z(
      "svg",
      {
        width: h ? void 0 : d,
        height: h ? void 0 : d,
        viewBox: "0 0 24 24",
        role: "progressbar",
        "aria-label": c["aria-label"],
        "aria-labelledby": c["aria-labelledby"],
        "aria-valuenow": a ? void 0 : Math.round(f),
        "aria-valuemin": 0,
        "aria-valuemax": t,
        ...c,
        className: [
          rn.circular,
          rn[n],
          b ? rn[b] : null,
          h ? rn[`circular-${d}`] : null,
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
              r: m,
              strokeWidth: y
            }
          ),
          /* @__PURE__ */ o(
            "circle",
            {
              className: rn.fill,
              cx: 12,
              cy: 12,
              r: m,
              strokeWidth: y,
              strokeDasharray: `${_} ${v}`,
              strokeDashoffset: u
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
      "aria-valuenow": a ? void 0 : Math.round(f),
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
function Hy(e) {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia(e).matches;
}
function zo(e) {
  const [t, n] = K(() => Hy(e));
  return we(() => {
    if (typeof window > "u" || typeof window.matchMedia != "function")
      return;
    const r = window.matchMedia(e);
    n(r.matches);
    const a = (i) => n(i.matches);
    return typeof r.addEventListener == "function" ? (r.addEventListener("change", a), () => r.removeEventListener("change", a)) : (r.addListener(a), () => r.removeListener(a));
  }, [e]), t;
}
const Uy = "_pressed_171j7_8", qy = {
  pressed: Uy
}, Wy = ct(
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
    onClick: f,
    children: p,
    variant: g,
    severity: h,
    shade: y,
    ...m
  }, v) {
    const [_, u] = K(n), b = t ?? _, E = (x) => {
      const N = !b;
      t === void 0 && u(N), r?.(N), f?.(x);
    };
    return /* @__PURE__ */ o(
      cn,
      {
        ...m,
        ref: v,
        variant: b && a ? a : g,
        severity: b ? i : h,
        shade: b ? d : y,
        size: l,
        "aria-pressed": b,
        className: [b ? qy.pressed : null, c].filter(Boolean).join(" "),
        onClick: E,
        children: b && s !== void 0 ? s : p
      }
    );
  }
), Ga = "dx-theme";
function Ky(e) {
  const t = e === void 0 ? Ga : e;
  if (!(t === null || typeof localStorage > "u"))
    try {
      const n = localStorage.getItem(t);
      return n === "light" || n === "dark" || n === "system" ? n : void 0;
    } catch {
      return;
    }
}
function Gy(e, t) {
  const n = e === void 0 ? Ga : e;
  if (!(n === null || typeof localStorage > "u"))
    try {
      localStorage.setItem(n, t);
    } catch {
    }
}
function PS({
  value: e,
  defaultValue: t,
  storageKey: n,
  onChange: r,
  label: a = "Dark mode",
  id: i,
  className: d,
  size: s
}) {
  const l = zo("(prefers-color-scheme: dark)"), [c, f] = K(void 0), p = e !== void 0, g = e ?? c ?? Ky(n) ?? t ?? "system", h = g === "system" ? l ? "dark" : "light" : g;
  return we(() => {
    if (!p) {
      if (g === "system") {
        delete document.documentElement.dataset.theme;
        return;
      }
      document.documentElement.dataset.theme = g;
    }
  }, [g, p]), /* @__PURE__ */ o(
    Wy,
    {
      id: i,
      size: s,
      className: d,
      "aria-label": a,
      variant: "text",
      severity: "base",
      pressed: h === "dark",
      onChange: (m) => {
        const v = m ? "dark" : "light";
        p || (f(v), Gy(n, v)), r?.(v);
      },
      toggleContent: /* @__PURE__ */ o(Te, { icon: "light_mode", size: s ?? "md" }),
      children: /* @__PURE__ */ o(Te, { icon: "dark_mode", size: s ?? "md" })
    }
  );
}
const Va = "dx-palette", Ya = "dx-theme", as = "data-palette", ls = "data-theme", is = /* @__PURE__ */ new Set();
function Vy() {
  if (typeof document > "u") return { theme: null, appearance: null };
  const e = document.documentElement.getAttribute(as), t = document.documentElement.getAttribute(ls);
  return {
    theme: e,
    appearance: t === "light" || t === "dark" ? t : null
  };
}
function xs(e) {
  typeof document > "u" || (e.theme == null ? document.documentElement.removeAttribute(as) : document.documentElement.setAttribute(as, e.theme), e.appearance == null ? document.documentElement.removeAttribute(ls) : document.documentElement.setAttribute(ls, e.appearance));
}
function Xa(e, t) {
  try {
    if (typeof localStorage > "u") return;
    t == null ? localStorage.removeItem(e) : localStorage.setItem(e, t);
  } catch {
  }
}
function pa(e) {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(e);
  } catch {
    return null;
  }
}
let ha = !1;
function Cr() {
  const e = Vy();
  if (!ha) {
    ha = !0;
    const t = pa(Va), n = pa(Ya), r = e.appearance ?? (n === "light" || n === "dark" ? n : null), a = { theme: e.theme ?? t, appearance: r };
    return (a.theme != null || a.appearance != null) && xs(a), a;
  }
  return e;
}
function Za() {
  const e = Cr();
  is.forEach((t) => t({ ...e }));
}
function ma(e) {
  return is.add(e), () => {
    is.delete(e);
  };
}
function RS() {
  return Cr().theme;
}
function Yy(e) {
  const t = Cr();
  t.theme !== e && (t.theme = e, xs(t), Xa(Va, e), Za());
}
function jS() {
  return Cr().appearance;
}
function Xy(e) {
  const t = Cr();
  t.appearance !== e && (t.appearance = e, xs(t), Xa(Ya, e), Za());
}
function BS() {
  const [, e] = K(0);
  we(() => ma(() => e((n) => n + 1)), []);
  const t = Cr();
  return {
    theme: t.theme,
    appearance: t.appearance,
    setTheme: Yy,
    setAppearance: Xy,
    subscribe: ma
  };
}
function Zy(e) {
  const t = new TextEncoder().encode(e), n = t.length * 8, r = ((t.length + 8 >> 6) + 1) * 64, a = new Uint8Array(r);
  a.set(t), a[t.length] = 128;
  const i = new DataView(a.buffer);
  i.setUint32(r - 8, n >>> 0, !0), i.setUint32(r - 4, Math.floor(n / 4294967296), !0);
  const d = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21], s = Array.from(
    { length: 64 },
    (m, v) => Math.floor(Math.abs(Math.sin(v + 1)) * 4294967296)
  ), l = (m, v) => m + v | 0, c = (m, v) => m << v | m >>> 32 - v;
  let f = 1732584193, p = 4023233417, g = 2562383102, h = 271733878;
  for (let m = 0; m < r; m += 64) {
    const v = [];
    for (let x = 0; x < 16; x += 1)
      v.push(i.getUint32(m + x * 4, !0));
    let _ = f, u = p, b = g, E = h;
    for (let x = 0; x < 64; x += 1) {
      let N, w;
      x < 16 ? (N = u & b | ~u & E, w = x) : x < 32 ? (N = E & u | ~E & b, w = (5 * x + 1) % 16) : x < 48 ? (N = u ^ b ^ E, w = (3 * x + 5) % 16) : (N = b ^ (u | ~E), w = 7 * x % 16), N = l(l(l(N, _), s[x]), v[w]), _ = E, E = b, b = u, u = l(u, c(N, d[Math.floor(x / 16) * 4 + x % 4]));
    }
    f = l(f, _), p = l(p, u), g = l(g, b), h = l(h, E);
  }
  const y = (m) => {
    let v = "";
    for (let _ = 0; _ < 4; _ += 1)
      v += `0${(m >>> _ * 8 & 255).toString(16)}`.slice(-2);
    return v;
  };
  return y(f) + y(p) + y(g) + y(h);
}
const Jy = "_avatar_1mhfr_1", Qy = "_xs_1mhfr_12", eb = "_sm_1mhfr_18", tb = "_md_1mhfr_24", nb = "_lg_1mhfr_30", rb = "_xl_1mhfr_36", ob = "_initials_1mhfr_42", sb = "_image_1mhfr_57", ab = "_status_1mhfr_64", lb = "_online_1mhfr_84", ib = "_offline_1mhfr_88", cb = "_away_1mhfr_92", yr = {
  avatar: Jy,
  xs: Qy,
  sm: eb,
  md: tb,
  lg: nb,
  xl: rb,
  initials: ob,
  image: sb,
  status: ab,
  online: lb,
  offline: ib,
  away: cb
}, Jo = {
  xs: 20,
  sm: 28,
  md: 36,
  lg: 44,
  xl: 52
}, ko = [
  "var(--dx-palette-0-color)",
  "var(--dx-palette-1-color)",
  "var(--dx-palette-2-color)",
  "var(--dx-palette-3-color)",
  "var(--dx-palette-4-color)",
  "var(--dx-palette-5-color)"
];
function db(e) {
  return e.split(/\s+/).filter(Boolean).slice(0, 2).map((t) => t[0]?.toUpperCase() ?? "").join("");
}
function ub(e) {
  let t = 0;
  for (let n = 0; n < e.length; n += 1)
    t = t * 31 + e.charCodeAt(n) >>> 0;
  return ko[t % ko.length] ?? ko[0];
}
function FS({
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
  const c = Ee(() => e ? db(e) : "?", [e]), f = Ee(() => e ? ub(e) : ko[0], [e]), p = Ee(() => {
    if (t != null || n == null) return;
    const E = n.trim().toLowerCase();
    return E === "" ? void 0 : `https://secure.gravatar.com/avatar/${Zy(E)}?d=${r}&s=${Jo[d]}&r=${a}`;
  }, [t, n, r, a, d]), g = t ?? p, [h, y] = K(null), m = g != null && h !== g, v = m && i === "", _ = i ?? e ?? "avatar", u = s ? `${_}, ${s}` : _, b = m ? (
    // onError here is load handling, not interaction — no mouse or
    // keyboard listener is attached to the image.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    /* @__PURE__ */ o(
      "img",
      {
        className: yr.image,
        src: g,
        alt: v ? "" : s ? u : _,
        width: Jo[d],
        height: Jo[d],
        loading: "lazy",
        decoding: "async",
        onError: () => y(g ?? null)
      }
    )
  ) : /* @__PURE__ */ o(
    "span",
    {
      "aria-hidden": "true",
      className: yr.initials,
      style: { background: f },
      children: c
    }
  );
  return /* @__PURE__ */ z(
    "span",
    {
      className: [
        yr.avatar,
        yr[d],
        s ? yr[s] : null,
        l
      ].filter(Boolean).join(" "),
      role: m ? void 0 : "img",
      "aria-label": m ? void 0 : u,
      children: [
        b,
        s && /* @__PURE__ */ o("span", { className: yr.status, "aria-hidden": "true" })
      ]
    }
  );
}
const fb = "_root_zzwfz_1", pb = "_left_zzwfz_6", hb = "_right_zzwfz_7", mb = "_panel_zzwfz_12", _b = "_bottom_zzwfz_20", gb = "_tabList_zzwfz_24", yb = "_underline_zzwfz_53", bb = "_pills_zzwfz_72", xb = "_tab_zzwfz_24", vb = "_active_zzwfz_113", wb = "_disabled_zzwfz_139", Pn = {
  root: fb,
  left: pb,
  right: hb,
  panel: mb,
  bottom: _b,
  tabList: gb,
  underline: yb,
  pills: bb,
  tab: xb,
  active: vb,
  disabled: wb
};
function HS({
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
  const c = ft(), f = ae(null), [p, g] = K(
    n ?? e[0]?.key ?? ""
  ), h = t ?? p, y = i === "left" || i === "right", m = (u) => {
    g(u), r?.(u);
  }, v = (u) => {
    const b = e.filter((N) => !N.disabled), E = b.findIndex((N) => N.key === h);
    let x = -1;
    u.key === "ArrowRight" || y && u.key === "ArrowDown" ? x = (E + 1) % b.length : u.key === "ArrowLeft" || y && u.key === "ArrowUp" ? x = (E - 1 + b.length) % b.length : u.key === "Home" ? x = 0 : u.key === "End" && (x = b.length - 1), x >= 0 && (u.preventDefault(), f.current?.querySelector(
      `[data-tab-key="${CSS.escape(b[x]?.key ?? "")}"]`
    )?.focus(), m(b[x]?.key ?? ""));
  }, _ = e.find((u) => u.key === h);
  return /* @__PURE__ */ z(
    "div",
    {
      className: [Pn.root, Pn[i], d].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ o(
          "div",
          {
            ref: f,
            role: "tablist",
            "aria-label": s,
            "aria-labelledby": l,
            tabIndex: -1,
            className: [Pn.tabList, Pn[a], Pn[i]].filter(Boolean).join(" "),
            onKeyDown: v,
            children: e.map((u) => {
              const b = u.key === h;
              return /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  role: "tab",
                  id: `${c}-tab-${u.key}`,
                  "data-tab-key": u.key,
                  "aria-selected": b,
                  "aria-controls": `${c}-panel-${u.key}`,
                  tabIndex: b ? 0 : -1,
                  disabled: u.disabled,
                  className: [
                    Pn.tab,
                    b ? Pn.active : null,
                    u.disabled ? Pn.disabled : null
                  ].filter(Boolean).join(" "),
                  onClick: () => m(u.key),
                  children: u.label
                },
                u.key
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
const kb = "_root_1l1j2_1", Nb = "_item_1l1j2_9", $b = "_heading_1l1j2_13", Sb = "_trigger_1l1j2_17", Ob = "_disabled_1l1j2_34", Eb = "_title_1l1j2_48", Cb = "_chevron_1l1j2_52", Tb = "_open_1l1j2_59", Mb = "_content_1l1j2_63", Rn = {
  root: kb,
  item: Nb,
  heading: $b,
  trigger: Sb,
  disabled: Ob,
  title: Eb,
  chevron: Cb,
  open: Tb,
  content: Mb
};
function US({
  items: e,
  multiple: t = !1,
  value: n,
  defaultValue: r,
  onChange: a,
  className: i
}) {
  const d = ft(), [s, l] = K(
    r ?? []
  ), c = n ?? s, f = (p) => {
    const g = c.includes(p) ? c.filter((h) => h !== p) : t ? [...c, p] : [p];
    l(g), a?.(g);
  };
  return /* @__PURE__ */ o("div", { className: [Rn.root, i].filter(Boolean).join(" "), children: e.map((p) => {
    const g = c.includes(p.key), h = `${d}-panel-${p.key}`, y = `${d}-trigger-${p.key}`;
    return /* @__PURE__ */ z("div", { className: Rn.item, children: [
      /* @__PURE__ */ o("h3", { className: Rn.heading, children: /* @__PURE__ */ z(
        "button",
        {
          type: "button",
          id: y,
          "aria-expanded": g,
          "aria-controls": h,
          disabled: p.disabled,
          className: [
            Rn.trigger,
            p.disabled ? Rn.disabled : null
          ].filter(Boolean).join(" "),
          onClick: () => f(p.key),
          children: [
            /* @__PURE__ */ o("span", { className: Rn.title, children: p.title }),
            /* @__PURE__ */ o(
              "span",
              {
                className: [Rn.chevron, g ? Rn.open : null].filter(Boolean).join(" "),
                "aria-hidden": "true",
                children: /* @__PURE__ */ o(Te, { icon: "keyboard_arrow_down", size: 12 })
              }
            )
          ]
        }
      ) }),
      /* @__PURE__ */ o(
        "div",
        {
          id: h,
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
const Ab = "_textarea_1ljef_1", Db = "_invalid_1ljef_27", Ib = "_xs_1ljef_48", zb = "_sm_1ljef_53", Lb = "_md_1ljef_58", Pb = "_lg_1ljef_63", Rb = "_xl_1ljef_68", yo = {
  textarea: Ab,
  invalid: Db,
  xs: Ib,
  sm: zb,
  md: Lb,
  lg: Pb,
  xl: Rb,
  "resize-none": "_resize-none_1ljef_73",
  "resize-vertical": "_resize-vertical_1ljef_77",
  "resize-horizontal": "_resize-horizontal_1ljef_81",
  "resize-both": "_resize-both_1ljef_85"
}, qS = ct(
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
), jb = "_root_1prd1_1", Bb = "_trigger_1prd1_9", Fb = "_invalid_1prd1_40", Hb = "_placeholder_1prd1_61", Ub = "_label_1prd1_68", qb = "_chevron_1prd1_74", Wb = "_chevronOpen_1prd1_84", Kb = "_menu_1prd1_88", Gb = "_menuUp_1prd1_105", Vb = "_option_1prd1_110", Yb = "_disabled_1prd1_121", Xb = "_active_1prd1_125", Zb = "_selected_1prd1_126", Jb = "_header_1prd1_136", Qb = "_xs_1prd1_143", ex = "_sm_1prd1_149", tx = "_md_1prd1_155", nx = "_lg_1prd1_161", rx = "_xl_1prd1_167", It = {
  root: jb,
  trigger: Bb,
  invalid: Fb,
  placeholder: Hb,
  label: Ub,
  chevron: qb,
  chevronOpen: Wb,
  menu: Kb,
  menuUp: Gb,
  option: Vb,
  disabled: Yb,
  active: Xb,
  selected: Zb,
  header: Jb,
  xs: Qb,
  sm: ex,
  md: tx,
  lg: nx,
  xl: rx
}, ox = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`;
function WS({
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
  const f = ft(), p = `${f}-listbox`, g = ae(null), h = ae(null), y = ae(null), m = ae(!1), [v, _] = K(
    n
  ), [u, b] = K(!1), [E, x] = K(!1), N = t ?? v, w = e.map(
    (C, I) => C.label === "" || C.disabled ? -1 : I
  ).filter((C) => C >= 0), $ = e.findIndex(
    (C) => C.value === N
  ), [k, P] = K(
    () => w.includes(0) ? 0 : w[0] ?? -1
  ), A = q(() => {
    if (s) return;
    const C = $ >= 0 && w.includes($) ? $ : w[0];
    P(C ?? -1);
    const I = h.current;
    if (I) {
      const R = I.getBoundingClientRect(), G = window.innerHeight - R.bottom;
      x(G < 280 && R.top > G);
    } else
      x(!1);
    b(!0);
  }, [s, $, w]), L = q(() => {
    b(!1), x(!1), h.current?.focus();
  }, []);
  we(() => {
    if (!u) return;
    const C = (I) => {
      g.current && !g.current.contains(I.target) && b(!1);
    };
    return document.addEventListener("mousedown", C), () => document.removeEventListener("mousedown", C);
  }, [u]), Jr(() => {
    if (!u) return;
    m.current = !1;
    const C = y.current;
    if (!(!C || typeof C.showPopover != "function")) {
      try {
        C.showPopover();
      } catch {
      }
      return () => {
        if (m.current = !0, typeof C.hidePopover == "function" && typeof C.matches == "function" && C.matches(":popover-open"))
          try {
            C.hidePopover();
          } catch {
          }
      };
    }
  }, [u]);
  const D = (C) => {
    _(C), r?.(C), b(!1), x(!1), h.current?.focus();
  }, S = (C) => {
    if (w.length === 0) return;
    const I = w.includes(k) ? w.indexOf(k) : 0, R = w[(I + C + w.length) % w.length];
    R != null && P(R);
  }, T = (C) => {
    if (!u) {
      C.key === "ArrowDown" && (C.preventDefault(), A());
      return;
    }
    switch (C.key) {
      case "ArrowDown":
        C.preventDefault(), S(1);
        break;
      case "ArrowUp":
        C.preventDefault(), S(-1);
        break;
      case "Home":
        C.preventDefault(), w[0] != null && P(w[0]);
        break;
      case "End":
        C.preventDefault(), w[w.length - 1] != null && P(w[w.length - 1]);
        break;
      case "Enter":
      case " ":
        C.preventDefault(), k >= 0 && e[k] && w.includes(k) && D(e[k]?.value ?? "");
        break;
      case "Escape":
        C.preventDefault(), L();
        break;
      case "Tab":
        b(!1);
        break;
    }
  }, M = e.find(
    (C) => C.value === N
  );
  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- delegates keyboard handling to the trigger and popup; the root has no click semantics of its own
    /* @__PURE__ */ z(
      "div",
      {
        ref: g,
        className: [It.root, l].filter(Boolean).join(" "),
        onKeyDown: T,
        children: [
          /* @__PURE__ */ z(
            "button",
            {
              ref: h,
              type: "button",
              role: "combobox",
              "aria-haspopup": "listbox",
              "aria-expanded": u,
              "aria-controls": p,
              "aria-invalid": d || void 0,
              disabled: s,
              className: [
                It.trigger,
                It[i],
                u ? It.open : null,
                d ? It.invalid : null
              ].filter(Boolean).join(" "),
              onClick: () => u ? b(!1) : A(),
              ...c,
              children: [
                /* @__PURE__ */ o("span", { className: M ? It.label : It.placeholder, children: M ? M.label : a }),
                /* @__PURE__ */ o(
                  "span",
                  {
                    className: [It.chevron, u ? It.chevronOpen : null].filter(Boolean).join(" "),
                    style: { backgroundImage: ox },
                    "aria-hidden": "true"
                  }
                )
              ]
            }
          ),
          u && /* @__PURE__ */ o(
            "div",
            {
              ref: y,
              id: p,
              popover: typeof HTMLElement < "u" && "showPopover" in HTMLElement.prototype ? "auto" : void 0,
              onToggle: (C) => {
                C.newState === "closed" && !m.current && (b(!1), x(!1));
              },
              role: "listbox",
              "aria-activedescendant": k >= 0 ? `${f}-option-${k}` : void 0,
              tabIndex: -1,
              className: [It.menu, E ? It.menuUp : null].filter(Boolean).join(" "),
              children: e.map(
                (C, I) => C.label === "" ? /* @__PURE__ */ o(
                  "div",
                  {
                    className: It.header,
                    role: "presentation",
                    children: C.value
                  },
                  C.value
                ) : (
                  // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- Enter/Space select the active option via the root keydown handler
                  /* @__PURE__ */ o(
                    "div",
                    {
                      id: `${f}-option-${I}`,
                      role: "option",
                      tabIndex: -1,
                      "aria-selected": C.value === N,
                      "aria-disabled": C.disabled || void 0,
                      className: [
                        It.option,
                        I === k ? It.active : null,
                        C.value === N ? It.selected : null,
                        C.disabled ? It.disabled : null
                      ].filter(Boolean).join(" "),
                      onClick: () => {
                        C.disabled || D(C.value);
                      },
                      onMouseEnter: () => {
                        !C.disabled && C.label !== "" && P(I);
                      },
                      children: C.label
                    },
                    C.value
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
const sx = "_root_1df6k_1", ax = "_wrap_1df6k_9", lx = "_input_1df6k_26", ix = "_invalid_1df6k_31", cx = "_clear_1df6k_72", dx = "_menu_1df6k_97", ux = "_option_1df6k_112", fx = "_disabled_1df6k_123", px = "_active_1df6k_127", hx = "_empty_1df6k_137", mx = "_xs_1df6k_143", _x = "_sm_1df6k_150", gx = "_md_1df6k_157", yx = "_lg_1df6k_164", bx = "_xl_1df6k_171", fn = {
  root: sx,
  wrap: ax,
  input: lx,
  invalid: ix,
  clear: cx,
  menu: dx,
  option: ux,
  disabled: fx,
  active: px,
  empty: hx,
  xs: mx,
  sm: _x,
  md: gx,
  lg: yx,
  xl: bx
}, xx = (e, t) => e.label.toLowerCase().includes(t.toLowerCase());
function KS({
  options: e = [],
  value: t,
  defaultValue: n = "",
  onChange: r,
  onSelect: a,
  placeholder: i = "",
  size: d = "md",
  invalid: s = !1,
  disabled: l = !1,
  filter: c = xx,
  className: f,
  ...p
}) {
  const g = ft(), h = `${g}-listbox`, y = ae(null), m = ae(null), [v, _] = K(n), [u, b] = K(!1), E = t ?? v, x = Ee(
    () => E.trim() === "" ? [...e] : e.filter((C) => c(C, E)),
    [e, E, c]
  ), N = x.map((C, I) => C.disabled ? -1 : I).filter((C) => C >= 0), [w, $] = K(-1), k = (C) => {
    _(C), r?.(C);
  }, P = (C) => {
    k(C.label), a?.(C.value, C), b(!1);
  }, A = (C) => {
    if (N.length === 0) return;
    const I = N.includes(w) ? N.indexOf(w) : C === 1 ? -1 : 0, R = N[(I + C + N.length) % N.length];
    R != null && $(R);
  }, L = (C) => {
    l || (k(C.target.value), b(!0), $(-1));
  }, D = () => {
    l || E !== "" && b(!0);
  }, S = (C) => {
    y.current && !y.current.contains(C.relatedTarget) && b(!1);
  }, T = (C) => {
    if (!l)
      switch (C.key) {
        case "ArrowDown":
          C.preventDefault(), u ? A(1) : (b(!0), $(N[0] ?? -1));
          break;
        case "ArrowUp":
          C.preventDefault(), u && A(-1);
          break;
        case "Enter":
          C.preventDefault(), u && w >= 0 && x[w] && P(x[w]);
          break;
        case "Escape":
          C.preventDefault(), b(!1);
          break;
        case "Tab":
          u && w >= 0 && x[w] && P(x[w]), b(!1);
          break;
      }
  }, M = () => {
    k(""), $(-1), b(!0), m.current?.focus();
  };
  return /* @__PURE__ */ z(
    "div",
    {
      ref: y,
      className: [fn.root, f].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ z(
          "div",
          {
            className: [fn.wrap, fn[d], s ? fn.invalid : null].filter(Boolean).join(" "),
            children: [
              /* @__PURE__ */ o(
                "input",
                {
                  ref: m,
                  type: "text",
                  role: "combobox",
                  "aria-expanded": u,
                  "aria-controls": h,
                  "aria-autocomplete": "list",
                  "aria-activedescendant": u && w >= 0 ? `${g}-option-${w}` : void 0,
                  "aria-invalid": s || void 0,
                  disabled: l,
                  value: E,
                  placeholder: i,
                  className: fn.input,
                  onChange: L,
                  onFocus: D,
                  onBlur: S,
                  onKeyDown: T,
                  ...p
                }
              ),
              E !== "" && !l && /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: fn.clear,
                  "aria-label": "Clear",
                  onClick: M,
                  children: /* @__PURE__ */ o(Te, { icon: "close", size: "sm" })
                }
              )
            ]
          }
        ),
        u && (x.length === 0 ? (
          // No options → no listbox: an empty role="listbox" fails axe
          // aria-required-children either way (bare text child or no
          // children at all), so the empty state renders without the role.
          /* @__PURE__ */ o("div", { id: h, className: fn.menu, children: /* @__PURE__ */ o("div", { className: fn.empty, children: "No matches" }) })
        ) : /* @__PURE__ */ o("div", { id: h, role: "listbox", className: fn.menu, children: x.map((C, I) => (
          // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- Enter/Space select the active option through the input's keydown handler
          /* @__PURE__ */ o(
            "div",
            {
              id: `${g}-option-${I}`,
              role: "option",
              tabIndex: -1,
              "aria-selected": !1,
              "aria-disabled": C.disabled || void 0,
              className: [
                fn.option,
                I === w ? fn.active : null,
                C.disabled ? fn.disabled : null
              ].filter(Boolean).join(" "),
              onClick: () => {
                C.disabled || P(C);
              },
              onMouseDown: (R) => {
                R.preventDefault(), C.disabled || P(C);
              },
              onMouseEnter: () => {
                C.disabled || $(I);
              },
              children: C.label
            },
            C.value
          )
        )) }))
      ]
    }
  );
}
const vx = "_box_muvqe_1", wx = "_option_muvqe_12", kx = "_disabled_muvqe_23", Nx = "_selected_muvqe_27", $x = "_active_muvqe_33", qr = {
  box: vx,
  option: wx,
  disabled: kx,
  selected: Nx,
  active: $x
};
function GS({
  options: e = [],
  value: t,
  defaultValue: n,
  multiple: r = !1,
  onChange: a,
  className: i,
  style: d,
  ...s
}) {
  const l = ft(), [c, f] = K(() => {
    const x = n;
    return x == null ? [] : Array.isArray(x) ? [...x] : [x];
  }), p = t == null ? c : Array.isArray(t) ? t : [t], g = e.findIndex((x) => !x.disabled), [h, y] = K(
    () => g >= 0 ? g : 0
  ), m = ae(""), v = ae(null), _ = (x) => {
    f(x), a?.(r ? x : x[0] ?? "");
  }, u = e.map((x, N) => x.disabled ? -1 : N).filter((x) => x >= 0), b = (x) => {
    const N = e[x];
    if (!(!N || N.disabled))
      if (y(x), r) {
        const w = p.includes(N.value) ? p.filter(($) => $ !== N.value) : [...p, N.value];
        _(w);
      } else
        _([N.value]);
  }, E = (x) => {
    if (u.length === 0) return;
    const N = u.includes(h) ? h : u[0];
    let w = -1;
    if (x.key === "ArrowDown")
      w = u[(u.indexOf(N) + 1) % u.length];
    else if (x.key === "ArrowUp")
      w = u[(u.indexOf(N) - 1 + u.length) % u.length];
    else if (x.key === "Home")
      w = u[0];
    else if (x.key === "End")
      w = u[u.length - 1];
    else if (x.key === "Enter" || x.key === " ") {
      x.preventDefault(), b(N);
      return;
    } else if (/^[a-zA-Z0-9]$/.test(x.key)) {
      x.preventDefault();
      const $ = (m.current + x.key).toLowerCase();
      m.current = $, v.current && clearTimeout(v.current), v.current = setTimeout(() => {
        m.current = "";
      }, 500);
      const k = [...u, ...u], P = u.indexOf(N) + 1, A = k.slice(P).find((L) => e[L]?.label.toLowerCase().startsWith($));
      A != null && y(A);
      return;
    }
    w >= 0 && (x.preventDefault(), y(w), r || _([e[w]?.value ?? ""]));
  };
  return /* @__PURE__ */ o(
    "div",
    {
      role: "listbox",
      tabIndex: 0,
      "aria-multiselectable": r || void 0,
      "aria-activedescendant": e[h] ? `${l}-option-${h}` : void 0,
      style: d,
      className: [qr.box, i].filter(Boolean).join(" "),
      onKeyDown: E,
      ...s,
      children: e.map((x, N) => {
        const w = p.includes(x.value), $ = N === h;
        return (
          // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- Enter/Space handled by the listbox container's keydown handler
          /* @__PURE__ */ o(
            "div",
            {
              id: `${l}-option-${N}`,
              role: "option",
              tabIndex: -1,
              "aria-selected": w,
              "aria-disabled": x.disabled || void 0,
              className: [
                qr.option,
                w ? qr.selected : null,
                $ ? qr.active : null,
                x.disabled ? qr.disabled : null
              ].filter(Boolean).join(" "),
              onClick: () => b(N),
              children: x.label
            },
            x.value
          )
        );
      })
    }
  );
}
const Sx = "_group_oinj7_1", Ox = "_legend_oinj7_8", Ex = "_list_oinj7_16", Cx = "_item_oinj7_25", Tx = "_disabled_oinj7_32", Mx = "_label_oinj7_37", Ax = "_checkbox_oinj7_48", nr = {
  group: Sx,
  legend: Ox,
  list: Ex,
  item: Cx,
  disabled: Tx,
  label: Mx,
  checkbox: Ax
};
function VS({
  options: e = [],
  value: t,
  defaultValue: n = [],
  onChange: r,
  legend: a,
  name: i,
  className: d
}) {
  const [s, l] = K(() => [
    ...n
  ]), c = t ?? s, f = (p, g) => {
    const h = g ? [...c, p] : c.filter((y) => y !== p);
    l(h), r?.(h);
  };
  return /* @__PURE__ */ z("fieldset", { className: [nr.group, d].filter(Boolean).join(" "), children: [
    a != null && /* @__PURE__ */ o("legend", { className: nr.legend, children: a }),
    /* @__PURE__ */ o("ul", { className: nr.list, children: e.map((p) => {
      const g = c.includes(p.value);
      return /* @__PURE__ */ o(
        "li",
        {
          className: [nr.item, p.disabled ? nr.disabled : null].filter(Boolean).join(" "),
          children: /* @__PURE__ */ z("label", { className: nr.label, children: [
            /* @__PURE__ */ o(
              "input",
              {
                type: "checkbox",
                className: nr.checkbox,
                name: i,
                value: p.value,
                checked: g,
                disabled: p.disabled,
                onChange: (h) => f(p.value, h.target.checked)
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
const Dx = "_group_46668_1", Ix = "_legend_46668_8", zx = "_list_46668_16", Lx = "_item_46668_25", Px = "_disabled_46668_32", Rx = "_label_46668_37", jx = "_radio_46668_48", rr = {
  group: Dx,
  legend: Ix,
  list: zx,
  item: Lx,
  disabled: Px,
  label: Rx,
  radio: jx
};
function YS({
  options: e = [],
  value: t,
  defaultValue: n,
  onChange: r,
  legend: a,
  name: i,
  className: d
}) {
  const [s, l] = K(
    n
  ), c = t ?? s, f = (p) => {
    l(p), r?.(p);
  };
  return /* @__PURE__ */ z("fieldset", { className: [rr.group, d].filter(Boolean).join(" "), children: [
    a != null && /* @__PURE__ */ o("legend", { className: rr.legend, children: a }),
    /* @__PURE__ */ o("ul", { className: rr.list, children: e.map((p) => {
      const g = p.value === c;
      return /* @__PURE__ */ o(
        "li",
        {
          className: [rr.item, p.disabled ? rr.disabled : null].filter(Boolean).join(" "),
          children: /* @__PURE__ */ z("label", { className: rr.label, children: [
            /* @__PURE__ */ o(
              "input",
              {
                type: "radio",
                className: rr.radio,
                name: i,
                value: p.value,
                checked: g,
                disabled: p.disabled,
                onChange: (h) => f(h.target.value)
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
const Bx = "_bar_9zyxn_1", Fx = "_vertical_9zyxn_12", Hx = "_option_9zyxn_17", Ux = "_selected_9zyxn_40", qx = "_sm_9zyxn_56", Wx = "_md_9zyxn_62", Kx = "_lg_9zyxn_68", br = {
  bar: Bx,
  vertical: Fx,
  option: Hx,
  selected: Ux,
  sm: qx,
  md: Wx,
  lg: Kx
};
function _a(e) {
  return e == null ? [] : Array.isArray(e) ? e : [e];
}
function XS(e) {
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
  } = e, f = a ?? !1, [p, g] = K(r ?? (f ? [] : t[0]?.value)), h = n ?? p, y = a === !0 || a === void 0 && Array.isArray(h), m = (_) => {
    if (!y) {
      g(_), d?.(_);
      return;
    }
    const u = _a(h), b = u.includes(_) ? u.filter((E) => E !== _) : [...u, _];
    g(b), d?.(b);
  }, v = (_) => y ? _a(h).includes(_) : h === _;
  return /* @__PURE__ */ o(
    "div",
    {
      role: "group",
      className: [
        br.bar,
        br[s],
        i === "vertical" ? br.vertical : null,
        l
      ].filter(Boolean).join(" "),
      ...c,
      children: t.map((_) => {
        const u = v(_.value);
        return /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            "aria-pressed": u,
            disabled: _.disabled,
            className: [
              br.option,
              u ? br.selected : null,
              _.disabled ? br.disabled : null
            ].filter(Boolean).join(" "),
            onClick: () => m(_.value),
            children: _.label
          },
          _.value
        );
      })
    }
  );
}
const Gx = "_root_11hdr_1", Vx = "_action_11hdr_10", Yx = "_caret_11hdr_15", Xx = "_sm_11hdr_49", Zx = "_md_11hdr_53", Jx = "_lg_11hdr_57", Qx = "_fullWidth_11hdr_62", ev = "_menu_11hdr_70", tv = "_item_11hdr_83", nv = "_itemIcon_11hdr_105", rv = "_disabled_11hdr_110", ov = "_active_11hdr_114", sv = "_danger_11hdr_123", xn = {
  root: Gx,
  action: Vx,
  caret: Yx,
  sm: Xx,
  md: Zx,
  lg: Jx,
  fullWidth: Qx,
  menu: ev,
  item: tv,
  itemIcon: nv,
  disabled: rv,
  active: ov,
  danger: sv
}, ZS = ct(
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
    fullWidth: f = !1,
    disabled: p = !1,
    className: g,
    "aria-label": h,
    openAriaLabel: y = "More actions",
    ...m
  }, v) {
    const u = `${ft()}-menu`, b = ae(null), E = ae(null), x = ae([]), [N, w] = K(!1), [$, k] = K(-1), P = p || l, A = Ee(
      () => r.map((R, G) => R.disabled ? -1 : G).filter((R) => R >= 0),
      [r]
    ), L = q(() => {
      P || (k(A[0] ?? -1), w(!0));
    }, [P, A]), D = q(() => {
      w(!1), E.current?.focus();
    }, []);
    we(() => {
      if (!N) return;
      const R = (G) => {
        b.current && !b.current.contains(G.target) && w(!1);
      };
      return document.addEventListener("mousedown", R), () => document.removeEventListener("mousedown", R);
    }, [N]), we(() => {
      N && (P || !c) && w(!1);
    }, [N, P, c]);
    const S = ae(N);
    if (we(() => {
      const R = S.current;
      if (S.current = N, !N || R) return;
      const G = A.includes($) ? $ : A[0] ?? -1;
      G >= 0 && x.current[G]?.focus();
    }, [N, $, A]), c === !1) return null;
    const T = (R) => {
      const G = r[R];
      !G || G.disabled || (G.onClick?.(), w(!1), E.current?.focus());
    }, M = (R) => {
      if (A.length === 0) return;
      const G = A.includes($) ? A.indexOf($) : R === 1 ? -1 : 0, te = A[(G + R + A.length) % A.length];
      te != null && (k(te), x.current[te]?.focus());
    }, C = (R) => {
      const G = R === "first" ? A[0] : A[A.length - 1];
      G != null && (k(G), x.current[G]?.focus());
    }, I = (R) => {
      switch (R.key) {
        case "ArrowDown":
          R.preventDefault(), M(1);
          break;
        case "ArrowUp":
          R.preventDefault(), M(-1);
          break;
        case "Home":
          R.preventDefault(), C("first");
          break;
        case "End":
          R.preventDefault(), C("last");
          break;
        case "Escape":
          R.preventDefault(), D();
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
          b.current = R, typeof v == "function" ? v(R) : v && (v.current = R);
        },
        className: [
          xn.root,
          xn[s],
          f ? xn.fullWidth : null,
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
              "aria-label": h,
              onClick: () => {
                N && w(!1), n?.();
              },
              children: t
            }
          ),
          /* @__PURE__ */ o(
            cn,
            {
              ref: E,
              className: xn.caret,
              variant: i,
              severity: a,
              shade: d,
              size: s,
              disabled: P,
              "aria-haspopup": "menu",
              "aria-expanded": N,
              "aria-controls": u,
              "aria-label": y,
              onClick: () => N ? w(!1) : L(),
              onKeyDown: (R) => {
                !N && (R.key === "ArrowDown" || R.key === "ArrowUp") && (R.preventDefault(), L());
              },
              children: /* @__PURE__ */ o(Te, { icon: "keyboard_arrow_down", "aria-hidden": "true" })
            }
          ),
          N && /* @__PURE__ */ o(
            "div",
            {
              id: u,
              role: "menu",
              tabIndex: -1,
              "aria-label": y,
              className: xn.menu,
              onKeyDown: I,
              ...m,
              children: r.map((R, G) => /* @__PURE__ */ z(
                "button",
                {
                  ref: (te) => {
                    x.current[G] = te;
                  },
                  type: "button",
                  role: "menuitem",
                  tabIndex: G === $ ? 0 : -1,
                  disabled: R.disabled,
                  className: [
                    xn.item,
                    G === $ ? xn.active : null,
                    R.danger ? xn.danger : null,
                    R.disabled ? xn.disabled : null
                  ].filter(Boolean).join(" "),
                  onClick: () => T(G),
                  onMouseEnter: () => {
                    R.disabled || k(G);
                  },
                  children: [
                    R.icon ? /* @__PURE__ */ o("span", { className: xn.itemIcon, "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: R.icon, size: 16 }) }) : null,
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
), av = "_mask_1l6di_1", lv = "_invalid_1l6di_31", iv = "_xs_1l6di_52", cv = "_sm_1l6di_58", dv = "_md_1l6di_64", uv = "_lg_1l6di_70", fv = "_xl_1l6di_76", Qo = {
  mask: av,
  invalid: lv,
  xs: iv,
  sm: cv,
  md: dv,
  lg: uv,
  xl: fv
};
function ga(e, t) {
  let n = e.replace(/\D/g, ""), r = "";
  for (const a of t)
    if (a === "#") {
      if (n.length === 0) break;
      r += n[0] ?? "", n = n.slice(1);
    } else if (n.length > 0)
      r += a;
    else
      break;
  return r;
}
const JS = ct(function({
  size: t = "md",
  invalid: n = !1,
  mask: r,
  value: a,
  defaultValue: i = "",
  onChange: d,
  className: s,
  onKeyDown: l,
  ...c
}, f) {
  const [p, g] = K(i ?? ""), h = a !== void 0, y = h ? a ?? "" : p, m = (u) => {
    const b = ga(u, r);
    return h || g(b), d?.(b), b;
  };
  return /* @__PURE__ */ o(
    "input",
    {
      ref: f,
      type: "text",
      "data-size": t,
      value: y,
      onChange: (u) => {
        m(u.target.value);
      },
      onKeyDown: (u) => {
        if (u.key === "Backspace") {
          const b = u.currentTarget.selectionStart ?? y.length, E = y[b - 1];
          if (E !== void 0 && !/\d/.test(E)) {
            u.preventDefault();
            const x = y.replace(/\D/g, "");
            m(ga(x.slice(0, -1), r));
          }
        }
        l?.(u);
      },
      className: [
        Qo.mask,
        Qo[t],
        n ? Qo.invalid : null,
        s
      ].filter(Boolean).join(" "),
      "aria-invalid": n || void 0,
      ...c
    }
  );
}), pv = "_wrapper_7oyhe_1", hv = "_input_7oyhe_8", mv = "_invalid_7oyhe_38", _v = "_button_7oyhe_59", gv = "_up_7oyhe_91", yv = "_down_7oyhe_96", bv = "_xs_7oyhe_101", xv = "_sm_7oyhe_107", vv = "_md_7oyhe_113", wv = "_lg_7oyhe_119", kv = "_xl_7oyhe_125", Xn = {
  wrapper: pv,
  input: hv,
  invalid: mv,
  button: _v,
  up: gv,
  down: yv,
  xs: bv,
  sm: xv,
  md: vv,
  lg: wv,
  xl: kv
};
function cs(e) {
  const t = parseFloat(e);
  return Number.isNaN(t) ? null : t;
}
function Nv(e) {
  let t = "", n = !1;
  for (const r of e)
    r >= "0" && r <= "9" ? t += r : r === "." && !n ? (n = !0, t += r) : r === "-" && t.length === 0 && (t += r);
  return t;
}
function Ja(e, t, n) {
  return Math.min(n ?? 1 / 0, Math.max(t ?? -1 / 0, e));
}
function $v(e, t, n) {
  return t === void 0 ? e : t + Math.round((e - t) / n) * n;
}
function Sv(e, t, n, r, a) {
  const d = cs(e) ?? n ?? 0;
  let s;
  return n === void 0 ? s = d + t * a : t > 0 ? s = n + Math.ceil((d - n + 1e-9) / a) * a : s = n + Math.floor((d - n - 1e-9) / a) * a, Ja(s, n, r);
}
const QS = ct(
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
    step: f = 1,
    incrementLabel: p = "Increment",
    decrementLabel: g = "Decrement",
    onBlur: h,
    onKeyDown: y,
    ...m
  }, v) {
    const [_, u] = K(
      d != null ? String(d) : ""
    ), b = i !== void 0, E = b ? i == null ? "" : String(i) : _, x = (A) => {
      b || u(A), s?.(cs(A));
    }, N = (A) => {
      b || u(String(A)), s?.(A);
    }, w = (A) => {
      a || N(Sv(E, A, l, c, f));
    }, $ = (A) => {
      x(Nv(A.target.value));
    }, k = (A) => {
      A.key === "ArrowUp" ? (A.preventDefault(), w(1)) : A.key === "ArrowDown" && (A.preventDefault(), w(-1)), y?.(A);
    }, P = (A) => {
      const L = cs(E);
      L === null ? (b || u(""), s?.(null)) : N(Ja($v(L, l, f), l, c)), h?.(A);
    };
    return (
      // Size hook for containers (FormField reads it to size the box).
      /* @__PURE__ */ z("div", { className: Xn.wrapper, "data-size": t, children: [
        /* @__PURE__ */ o(
          "input",
          {
            ref: v,
            type: "text",
            inputMode: "decimal",
            autoComplete: "off",
            value: E,
            disabled: a,
            onChange: $,
            onKeyDown: k,
            onBlur: P,
            className: [
              Xn.input,
              Xn[t],
              n ? Xn.invalid : null,
              r
            ].filter(Boolean).join(" "),
            "aria-invalid": n || void 0,
            ...m
          }
        ),
        /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: [Xn.button, Xn.up].join(" "),
            "aria-label": p,
            disabled: a,
            onClick: () => w(1),
            children: /* @__PURE__ */ o(Te, { icon: "keyboard_arrow_up", size: 14 })
          }
        ),
        /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: [Xn.button, Xn.down].join(" "),
            "aria-label": g,
            disabled: a,
            onClick: () => w(-1),
            children: /* @__PURE__ */ o(Te, { icon: "keyboard_arrow_down", size: 14 })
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
}, Ov = [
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
function ds(e) {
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
function Ev({ r: e, g: t, b: n }) {
  const r = (a) => Math.round(a).toString(16).padStart(2, "0");
  return `#${r(e)}${r(t)}${r(n)}`;
}
function Cv({ r: e, g: t, b: n }) {
  const r = e / 255, a = t / 255, i = n / 255, d = Math.max(r, a, i), s = Math.min(r, a, i), l = d - s;
  let c = 0;
  return l !== 0 && (d === r ? c = (a - i) / l % 6 : d === a ? c = (i - r) / l + 2 : c = (r - a) / l + 4, c *= 60, c < 0 && (c += 360)), {
    h: c,
    s: d === 0 ? 0 : l / d,
    v: d
  };
}
function xr({ h: e, s: t, v: n }) {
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
function Tv(e) {
  const t = ds(e);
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
function ya({ r: e, g: t, b: n, a: r }) {
  return r >= 1 ? `rgb(${e}, ${t}, ${n})` : `rgba(${e}, ${t}, ${n}, ${Math.round(r * 100) / 100})`;
}
const eO = ({
  value: e = "#000000",
  showSaturation: t = !0,
  showRgba: n = !0,
  showPalette: r = !0,
  palette: a = Ov,
  showButton: i = !1,
  showArrow: d = !0,
  disabled: s = !1,
  invalid: l = !1,
  placeholder: c = "",
  size: f = "md",
  tabIndex: p = 0,
  className: g,
  onChange: h,
  onValueChange: y,
  onOpen: m,
  onClose: v
}) => {
  const _ = ae(null), u = ae(null), b = ae(null), E = ae(null), x = ae(null), N = ft(), w = ae(null), $ = Ee(
    () => Tv(e) ?? { r: 0, g: 0, b: 0, a: 1 },
    [e]
  ), [k, P] = K(!1), [A, L] = K(null), D = A ?? $, S = Ee(() => Cv(D), [D]), T = q(
    (re) => {
      const Me = ya(re);
      h?.(Me), y?.(Me);
    },
    [h, y]
  ), M = q(
    (re, Me) => {
      L(re), Me && !i && T(re);
    },
    [i, T]
  ), C = q(() => {
    P(!1), L(null), v?.(), u.current?.focus();
  }, [v]), I = q(() => {
    s || (L($), P(!0), m?.());
  }, [s, $, m]), R = q(() => {
    k ? C() : I();
  }, [k, C, I]), G = q(
    (re, Me) => {
      const Qe = b.current;
      if (!Qe) return S;
      const qe = Qe.getBoundingClientRect(), lt = an((re - qe.left) / qe.width, 0, 1), nt = an(1 - (Me - qe.top) / qe.height, 0, 1);
      return { h: S.h, s: lt, v: nt };
    },
    [S]
  ), te = q(
    (re, Me) => {
      if (!Me) return 0;
      const Qe = Me.getBoundingClientRect();
      return an((re - Qe.left) / Qe.width, 0, 1);
    },
    []
  ), ne = (re) => {
    if (s) return;
    re.preventDefault(), re.currentTarget.setPointerCapture(re.pointerId), w.current = "sat";
    const Me = G(re.clientX, re.clientY);
    M({ ...xr(Me), a: D.a }, !0);
  }, F = (re) => {
    if (w.current !== "sat") return;
    re.preventDefault();
    const Me = G(re.clientX, re.clientY);
    M({ ...xr(Me), a: D.a }, !0);
  }, H = (re) => {
    if (s) return;
    re.preventDefault(), re.currentTarget.setPointerCapture(re.pointerId), w.current = "hue";
    const Me = te(re.clientX, E.current);
    M(
      { ...xr({ ...S, h: Me * 360 }), a: D.a },
      !0
    );
  }, ie = (re) => {
    if (w.current !== "hue") return;
    re.preventDefault();
    const Me = te(re.clientX, E.current);
    M(
      { ...xr({ ...S, h: Me * 360 }), a: D.a },
      !0
    );
  }, Y = (re) => {
    if (s) return;
    re.preventDefault(), re.currentTarget.setPointerCapture(re.pointerId), w.current = "alpha";
    const Me = te(re.clientX, x.current);
    M({ ...D, a: Me }, !0);
  }, V = (re) => {
    if (w.current !== "alpha") return;
    re.preventDefault();
    const Me = te(re.clientX, x.current);
    M({ ...D, a: Me }, !0);
  }, Z = () => {
    w.current = null;
  }, _e = q(
    (re, Me) => {
      const Qe = {
        h: S.h,
        s: an(S.s + re, 0, 1),
        v: an(S.v + Me, 0, 1)
      };
      M({ ...xr(Qe), a: D.a }, !0);
    },
    [S, D.a, M]
  ), oe = q(
    (re) => {
      const Me = (S.h + re + 360) % 360;
      M({ ...xr({ ...S, h: Me }), a: D.a }, !0);
    },
    [S, D.a, M]
  ), ge = q(
    (re) => {
      M({ ...D, a: an(D.a + re, 0, 1) }, !0);
    },
    [D, M]
  ), J = (re) => {
    switch (re.key) {
      case "ArrowLeft":
        re.preventDefault(), _e(-0.05, 0);
        break;
      case "ArrowRight":
        re.preventDefault(), _e(0.05, 0);
        break;
      case "ArrowUp":
        re.preventDefault(), _e(0, 0.05);
        break;
      case "ArrowDown":
        re.preventDefault(), _e(0, -0.05);
        break;
      case "Escape":
        re.preventDefault(), C();
        break;
    }
  }, xe = (re, Me) => {
    switch (re.key) {
      case "ArrowLeft":
        re.preventDefault(), Me === "hue" ? oe(-6) : ge(-0.05);
        break;
      case "ArrowRight":
        re.preventDefault(), Me === "hue" ? oe(6) : ge(0.05);
        break;
      case "Escape":
        re.preventDefault(), C();
        break;
    }
  }, ue = (re, Me) => {
    if (re === "hex") {
      const nt = ds(Me);
      nt && M({ ...nt, a: D.a }, !0);
      return;
    }
    const Qe = Me.replace(/[^\d.]/g, ""), qe = Number.parseFloat(Qe);
    if (Number.isNaN(qe)) return;
    if (re === "a") {
      const nt = Qe.includes(".") ? an(qe, 0, 1) : an(qe / 100, 0, 1);
      M({ ...D, a: nt }, !0);
      return;
    }
    const lt = { r: 255, g: 255, b: 255 };
    M(
      { ...D, [re]: an(qe, 0, lt[re]) },
      !0
    );
  }, Ie = () => {
    A && (T(A), L(null), P(!1), v?.(), u.current?.focus());
  };
  we(() => {
    if (!k) return;
    const re = (Me) => {
      _.current && !_.current.contains(Me.target) && C();
    };
    return document.addEventListener("mousedown", re), () => document.removeEventListener("mousedown", re);
  }, [k, C]), we(() => {
    if (!k) return;
    const re = (Me) => {
      Me.key === "Escape" && C();
    };
    return document.addEventListener("keydown", re), () => document.removeEventListener("keydown", re);
  }, [k, C]);
  const Se = f === "xs" ? Le["dx-colorpicker-trigger-xs"] : f === "sm" ? Le["dx-colorpicker-trigger-sm"] : f === "lg" ? Le["dx-colorpicker-trigger-lg"] : f === "xl" ? Le["dx-colorpicker-trigger-xl"] : Le["dx-colorpicker-trigger"], Pe = ya(D), Ve = Ev(D), Re = { x: S.s * 100, y: (1 - S.v) * 100 }, at = S.h / 360 * 100, Ue = D.a * 100, $t = /* @__PURE__ */ z("div", { className: Le["dx-colorpicker-panel"], children: [
    t && /* @__PURE__ */ o(
      "div",
      {
        ref: b,
        role: "slider",
        "aria-roledescription": "2D slider",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(S.s * 100),
        "aria-valuetext": `Saturation ${Math.round(S.s * 100)}%, value ${Math.round(S.v * 100)}%`,
        "aria-label": "Color",
        "aria-disabled": s || void 0,
        tabIndex: s ? -1 : p,
        className: Le["dx-saturation-picker"],
        style: {
          background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), hsl(${S.h}, 100%, 50%)`
        },
        onKeyDown: J,
        onPointerDown: ne,
        onPointerMove: F,
        onPointerUp: Z,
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
        ref: E,
        role: "slider",
        "aria-label": "Hue",
        "aria-valuemin": 0,
        "aria-valuemax": 360,
        "aria-valuenow": Math.round(S.h),
        "aria-disabled": s || void 0,
        tabIndex: s ? -1 : p,
        className: Le["dx-hue-picker"],
        onKeyDown: (re) => xe(re, "hue"),
        onPointerDown: H,
        onPointerMove: ie,
        onPointerUp: Z,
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
        ref: x,
        role: "slider",
        "aria-label": "Alpha",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(Ue),
        "aria-disabled": s || void 0,
        tabIndex: s ? -1 : p,
        className: Le["dx-alpha-picker"],
        style: {
          background: `repeating-conic-gradient(var(--dx-border-color) 0% 25%, var(--dx-surface-color) 0% 50%) 0 0 / 12px 12px, linear-gradient(to right, transparent, hsl(${S.h}, 100%, 50%))`
        },
        onKeyDown: (re) => xe(re, "alpha"),
        onPointerDown: Y,
        onPointerMove: V,
        onPointerUp: Z,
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
            onChange: (re) => ue("hex", re.target.value)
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
            value: D.r,
            onChange: (re) => ue("r", re.target.value)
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
            value: D.g,
            onChange: (re) => ue("g", re.target.value)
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
            value: D.b,
            onChange: (re) => ue("b", re.target.value)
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
            value: Math.round(D.a * 100),
            onChange: (re) => ue("a", re.target.value)
          }
        )
      ] })
    ] }),
    r && /* @__PURE__ */ o("div", { className: Le["dx-colorpicker-palette"], children: a.map((re) => /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        className: Le["dx-colorpicker-swatch"],
        "aria-label": re,
        "aria-disabled": s || void 0,
        tabIndex: s ? -1 : p,
        style: { backgroundColor: re },
        onClick: () => {
          const Me = ds(re);
          i ? M({ ...Me, a: D.a }, !1) : (L(null), T({ ...Me, a: D.a }), P(!1), v?.(), u.current?.focus());
        }
      },
      re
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
            ref: u,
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
            onKeyDown: (re) => {
              re.key === "Escape" && k && (re.preventDefault(), C());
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
              d && /* @__PURE__ */ o("span", { className: Le["dx-colorpicker-chevron"], "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: "keyboard_arrow_down", size: 14 }) })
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
}, Mv = 42;
function ln(e) {
  return String(e).padStart(2, "0");
}
function Xt(e) {
  return `${e.year}-${ln(e.month)}-${ln(e.day)}`;
}
function Av(e, t) {
  const n = Xt(e);
  return t ? `${n} ${ln(e.hour)}:${ln(e.minute)}:${ln(e.second)}` : n;
}
function us(e) {
  const t = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?$/.exec(
    e.trim()
  );
  if (!t) return null;
  const n = Number(t[1]), r = Number(t[2]), a = Number(t[3]), i = t[4] != null ? Number(t[4]) : 0, d = t[5] != null ? Number(t[5]) : 0, s = t[6] != null ? Number(t[6]) : 0;
  if (r < 1 || r > 12 || a < 1 || a > 31) return null;
  const l = new Date(n, r - 1, a, i, d, s);
  return l.getFullYear() !== n || l.getMonth() !== r - 1 || l.getDate() !== a ? null : { year: n, month: r, day: a, hour: i, minute: d, second: s };
}
function Zn() {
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
function ba(e) {
  return new Date(e.year, e.month - 1, e.day).getDay();
}
const xa = {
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
}, Dv = [
  "yyyy",
  "yy",
  "MM",
  "dd",
  "HH",
  "mm",
  "ss",
  "tt"
], Iv = ["y", "M", "d", "H", "m", "s"];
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
    for (const l of Dv)
      if (t.startsWith(l, i)) {
        a += xa[l](e, r, n), i += l.length, d = !0;
        break;
      }
    if (d) continue;
    const s = t[i];
    if (Iv.includes(s)) {
      a += xa[s](e, r, n), i += 1;
      continue;
    }
    a += s, i += 1;
  }
  return a;
}
const zv = [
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
function Lv(e, t) {
  const n = {};
  let r = 0, a = 0;
  for (; a < t.length; ) {
    let s = null;
    for (const l of zv)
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
function Wr(e, t) {
  const n = us(e);
  return n || Lv(e, t);
}
function Pv(e, t, n) {
  return t && Xt(e) < Xt(t) ? t : n && Xt(e) > Xt(n) ? n : e;
}
const Rv = ["hour", "minute", "second"];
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
const tO = ct(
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
    allowClear: f = !1,
    inline: p = !1,
    disabledDates: g,
    locale: h = "en-US",
    onChange: y,
    onValueChange: m,
    onOpen: v,
    onClose: _,
    disabled: u,
    readOnly: b,
    placeholder: E,
    ariaLabel: x,
    triggerLabel: N,
    clearLabel: w,
    tabIndex: $,
    className: k,
    onBlur: P,
    onKeyDown: A,
    ...L
  }, D) {
    const S = ae(null), T = ae(null), M = ae(null), C = ae(null), I = ft(), R = r !== void 0, [G, te] = K(
      () => a != null ? xo(
        Wr(a, i) ?? Zn(),
        i,
        h
      ) : ""
    ), [ne, F] = K(!1), [H, ie] = K(null), [Y, V] = K(() => {
      const U = r !== void 0 ? r ?? "" : a ?? "";
      if (U) {
        const fe = Wr(U, i);
        if (fe) return fe;
      }
      return Zn();
    }), Z = Ee(() => d ? us(d) : null, [d]), _e = Ee(() => s ? us(s) : null, [s]), oe = Ee(
      () => new Set(g ?? []),
      [g]
    ), ge = Ee(() => {
      const U = R ? r ?? "" : G;
      return U ? Wr(U, i) : null;
    }, [r, G, R, i]), J = q(
      (U) => {
        const fe = Xt(U);
        return !!(oe.has(fe) || Z && fe < Xt(Z) || _e && fe > Xt(_e));
      },
      [oe, Z, _e]
    ), xe = q(
      (U) => {
        if (!J(U)) return U;
        for (let fe = 1; fe <= 366; fe += 1) {
          const je = jn(U, fe);
          if (!J(je)) return je;
          const De = jn(U, -fe);
          if (!J(De)) return De;
        }
        return U;
      },
      [J]
    ), ue = q(
      (U) => {
        R || te(U ? xo(U, i, h) : "");
        const fe = U ? Av(U, l) : "";
        y?.(fe), m?.(fe);
      },
      [R, i, h, l, y, m]
    ), Ie = q(
      (U) => {
        T.current = U, typeof D == "function" ? D(U) : D && (D.current = U);
      },
      [D]
    ), Se = q(() => {
      F(!1), ie(null), _?.(), p || M.current?.focus();
    }, [p, _]), Pe = q(() => {
      if (u) return;
      const U = ge ?? Zn();
      ie(U), V(xe(U)), F(!0), v?.();
    }, [u, ge, xe, v]), Ve = q(() => {
      ne ? Se() : Pe();
    }, [ne, Se, Pe]), Re = q((U) => {
      C.current?.querySelector(
        `[data-date="${Xt(U)}"]`
      )?.focus();
    }, []), at = q(
      (U) => {
        if (J(U)) return;
        const fe = H ?? ge, De = {
          ...l ? {
            hour: fe?.hour ?? 0,
            minute: fe?.minute ?? 0,
            second: fe?.second ?? 0
          } : { hour: 0, minute: 0, second: 0 },
          year: U.year,
          month: U.month,
          day: U.day
        };
        ie(De), l || (ue(De), Se());
      },
      [J, H, ge, l, ue, Se]
    ), Ue = q(
      (U, fe) => {
        ie((je) => {
          const De = je ?? ge ?? Zn(), ht = Math.min(U === "hour" ? 23 : 59, Math.max(0, De[U] + fe));
          return { ...De, [U]: ht };
        });
      },
      [ge]
    ), $t = q(
      (U, fe) => {
        const je = fe.replace(/\D/g, ""), De = je === "" ? 0 : Number(je), Ze = U === "hour" ? 23 : 59;
        ie((ht) => ({ ...ht ?? ge ?? Zn(), [U]: Math.min(Ze, De) }));
      },
      [ge]
    ), re = q(() => {
      H && (ue(H), Se());
    }, [H, ue, Se]), Me = q(() => {
      if (ne) return;
      const U = Wr(G, i);
      ue(U ? Pv(U, Z, _e) : null);
    }, [ne, G, i, Z, _e, ue]), Qe = (U) => {
      const fe = U.target.value;
      R || te(fe), ne && ie(null);
    }, qe = (U) => {
      U.key === "Enter" ? (U.preventDefault(), ne ? H && (ue(H), Se()) : Me()) : U.key === "Escape" ? ne && (U.preventDefault(), Se()) : U.key === "ArrowDown" && !ne ? (U.preventDefault(), Pe()) : U.key === "Tab" && ne && F(!1), A?.(U);
    }, lt = (U) => {
      Me(), P?.(U);
    }, nt = (U) => {
      let fe = null;
      switch (U.key) {
        case "ArrowLeft":
          fe = jn(Y, -1), U.preventDefault();
          break;
        case "ArrowRight":
          fe = jn(Y, 1), U.preventDefault();
          break;
        case "ArrowUp":
          fe = jn(Y, -7), U.preventDefault();
          break;
        case "ArrowDown":
          fe = jn(Y, 7), U.preventDefault();
          break;
        case "Home":
          fe = jn(Y, -ba(Y)), U.preventDefault();
          break;
        case "End":
          fe = jn(Y, 6 - ba(Y)), U.preventDefault();
          break;
        case "PageUp":
          fe = bo(Y, U.shiftKey ? -12 : -1), U.preventDefault();
          break;
        case "PageDown":
          fe = bo(Y, U.shiftKey ? 12 : 1), U.preventDefault();
          break;
        case "Enter":
        case " ":
          U.preventDefault(), at(Y);
          break;
        case "Escape":
          U.preventDefault(), Se();
          break;
        case "Tab":
          F(!1);
          break;
      }
      if (fe) {
        const je = xe(fe);
        V(je), setTimeout(() => Re(je), 0);
      }
    };
    we(() => {
      if (!ne) return;
      const U = (fe) => {
        S.current && !S.current.contains(fe.target) && Se();
      };
      return document.addEventListener("mousedown", U), () => document.removeEventListener("mousedown", U);
    }, [ne, Se]), we(() => {
      if (!ne) return;
      const U = (fe) => {
        fe.key === "Escape" && Se();
      };
      return document.addEventListener("keydown", U), () => document.removeEventListener("keydown", U);
    }, [ne, Se]);
    const rt = () => {
      R || te(""), y?.(""), m?.(""), T.current?.focus();
    }, wt = ne && H ? xo(H, i, h) : R ? r ? xo(
      Wr(r, i) ?? Zn(),
      i,
      h
    ) : "" : G, dt = R ? !!r : G.length > 0, kt = p || ne, et = { year: Y.year, month: Y.month }, Dt = new Date(et.year, et.month - 1, 1).getDay(), le = {
      year: et.year,
      month: et.month,
      day: 1,
      hour: 0,
      minute: 0,
      second: 0
    }, ze = [];
    for (let U = 0; U < Mv; U += 1)
      ze.push(jn(le, U - Dt));
    const it = H ? Xt(H) : ge ? Xt(ge) : null, Mt = Xt(Zn()), St = `${et.year}-${ln(et.month)}`, j = Ee(
      () => new Intl.DateTimeFormat(h, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      }),
      [h]
    ), Q = new Intl.DateTimeFormat(h, {
      month: "long",
      year: "numeric"
    }).format(new Date(et.year, et.month - 1, 1)), be = Array.from(
      { length: 7 },
      (U, fe) => new Intl.DateTimeFormat(h, { weekday: "short" }).format(
        new Date(2021, 0, 3 + fe)
      )
    ), Oe = t === "xs" ? Ke["dx-datepicker-input--xs"] : t === "sm" ? Ke["dx-datepicker-input--sm"] : t === "lg" ? Ke["dx-datepicker-input--lg"] : t === "xl" ? Ke["dx-datepicker-input--xl"] : Ke["dx-datepicker-input--md"], ye = /* @__PURE__ */ z(
      "div",
      {
        className: Ke["dx-datepicker-calendar"],
        "aria-label": x ?? "Date picker",
        children: [
          /* @__PURE__ */ z("div", { className: Ke["dx-datepicker-header"], children: [
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: Ke["dx-datepicker-nav"],
                "aria-label": "Previous month",
                onClick: () => {
                  const U = xe(bo(Y, -1));
                  V(U), setTimeout(() => Re(U), 0);
                },
                children: /* @__PURE__ */ o(Te, { icon: "chevron_left", size: 16 })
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
                  const U = xe(bo(Y, 1));
                  V(U), setTimeout(() => Re(U), 0);
                },
                children: /* @__PURE__ */ o(Te, { icon: "chevron_right", size: 16 })
              }
            )
          ] }),
          /* @__PURE__ */ z(
            "div",
            {
              ref: C,
              role: "grid",
              tabIndex: -1,
              className: Ke["dx-datepicker-grid"],
              onKeyDown: nt,
              children: [
                /* @__PURE__ */ o("div", { role: "row", className: Ke["dx-datepicker-week-row"], children: be.map((U) => /* @__PURE__ */ o(
                  "div",
                  {
                    role: "columnheader",
                    className: Ke["dx-datepicker-weekday"],
                    children: U
                  },
                  U
                )) }),
                Array.from({ length: 6 }, (U, fe) => /* @__PURE__ */ o(
                  "div",
                  {
                    role: "row",
                    className: Ke["dx-datepicker-row"],
                    children: ze.slice(fe * 7, fe * 7 + 7).map((je) => {
                      const De = Xt(je), Ze = J(je), ht = De.startsWith(St);
                      return /* @__PURE__ */ o(
                        "button",
                        {
                          type: "button",
                          role: "gridcell",
                          "data-date": De,
                          tabIndex: De === Xt(Y) ? 0 : -1,
                          "aria-selected": De === it || void 0,
                          "aria-disabled": Ze || void 0,
                          "aria-label": j.format(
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
                          onFocus: () => V(je),
                          children: je.day
                        },
                        De
                      );
                    })
                  },
                  fe
                ))
              ]
            }
          ),
          l && /* @__PURE__ */ z("div", { className: Ke["dx-datepicker-time"], children: [
            Rv.map((U) => /* @__PURE__ */ z("label", { className: Ke["dx-datepicker-time-field"], children: [
              /* @__PURE__ */ o("span", { className: Ke["dx-datepicker-time-label"], children: vo(U) }),
              /* @__PURE__ */ z("div", { className: Ke["dx-datepicker-time-control"], children: [
                /* @__PURE__ */ o(
                  "input",
                  {
                    className: Ke["dx-datepicker-time-input"],
                    inputMode: "numeric",
                    "aria-label": vo(U),
                    value: ln(
                      (H ?? ge ?? Zn())[U]
                    ),
                    onChange: (fe) => $t(U, fe.target.value),
                    onKeyDown: (fe) => {
                      fe.key === "ArrowUp" ? (fe.preventDefault(), Ue(U, 1)) : fe.key === "ArrowDown" ? (fe.preventDefault(), Ue(U, -1)) : fe.key === "Enter" && (fe.preventDefault(), re());
                    }
                  }
                ),
                /* @__PURE__ */ z("span", { className: Ke["dx-datepicker-time-buttons"], children: [
                  /* @__PURE__ */ o(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Increase ${vo(U).toLowerCase()}`,
                      onClick: () => Ue(U, 1),
                      children: /* @__PURE__ */ o(Te, { icon: "keyboard_arrow_up", size: 11 })
                    }
                  ),
                  /* @__PURE__ */ o(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Decrease ${vo(U).toLowerCase()}`,
                      onClick: () => Ue(U, -1),
                      children: /* @__PURE__ */ o(Te, { icon: "keyboard_arrow_down", size: 11 })
                    }
                  )
                ] })
              ] })
            ] }, U)),
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: Ke["dx-datepicker-ok"],
                onClick: re,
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
        ref: S,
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
                disabled: u,
                readOnly: b,
                placeholder: E,
                tabIndex: $,
                role: c ? void 0 : "combobox",
                "aria-label": x ?? "Date",
                "aria-haspopup": c ? void 0 : "dialog",
                "aria-expanded": c ? void 0 : kt,
                "aria-controls": c ? void 0 : I,
                "aria-invalid": n || void 0,
                className: [
                  Ke["dx-datepicker-input"],
                  Oe,
                  n ? Ke["dx-datepicker-input-invalid"] : null
                ].filter(Boolean).join(" "),
                onChange: Qe,
                onKeyDown: qe,
                onBlur: lt,
                onClick: () => {
                  c || Ve();
                },
                ...L
              }
            ),
            f && !u && dt && /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: [
                  Ke["dx-datepicker-clear"],
                  c ? Ke["dx-datepicker-clear--inset"] : null
                ].filter(Boolean).join(" "),
                "aria-label": w ?? "Clear",
                onClick: rt,
                children: /* @__PURE__ */ o(Te, { icon: "close", size: 14 })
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
                "aria-controls": I,
                disabled: u,
                onClick: Ve,
                children: /* @__PURE__ */ o(Te, { icon: "calendar_month", size: 16 })
              }
            )
          ] }),
          kt && /* @__PURE__ */ o(
            "div",
            {
              id: I,
              role: p ? void 0 : "dialog",
              "aria-label": p ? void 0 : x ?? "Date picker",
              className: p ? void 0 : Ke["dx-datepicker-popup"],
              children: ye
            }
          )
        ]
      }
    );
  }
), Jn = {
  "dx-rating": "_dx-rating_uhqbm_1",
  "dx-rating-item": "_dx-rating-item_uhqbm_8",
  "dx-rating-item-filled": "_dx-rating-item-filled_uhqbm_28",
  "dx-rating-icon-filled": "_dx-rating-icon-filled_uhqbm_43",
  "dx-rating-icon-empty": "_dx-rating-icon-empty_uhqbm_51",
  "dx-rating-clear": "_dx-rating-clear_uhqbm_55",
  "dx-rating-readonly": "_dx-rating-readonly_uhqbm_87",
  "dx-rating-disabled": "_dx-rating-disabled_uhqbm_96"
}, nO = ({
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
  onValueChange: f
}) => {
  const [p, g] = K(e), h = q(
    (u) => Math.min(t, Math.max(1, u)),
    [t]
  ), y = q(
    (u) => {
      c?.(u), f?.(u);
    },
    [c, f]
  ), m = q(
    (u) => {
      n || r || (y(u), g(u));
    },
    [n, r, y]
  ), v = (u) => {
    if (n || r) return;
    const b = p > 0 ? p : 1;
    switch (u.key) {
      case "ArrowRight":
      case "ArrowUp":
        u.preventDefault(), m(h(b + 1));
        break;
      case "ArrowLeft":
      case "ArrowDown":
        u.preventDefault(), m(h(b - 1));
        break;
      case "Home":
        u.preventDefault(), m(1);
        break;
      case "End":
        u.preventDefault(), m(t);
        break;
    }
  }, _ = Array.from({ length: t }, (u, b) => b + 1);
  return /* @__PURE__ */ z(
    "div",
    {
      role: "radiogroup",
      tabIndex: -1,
      "aria-label": a,
      "aria-readonly": n || void 0,
      className: [
        Jn["dx-rating"],
        n ? Jn["dx-rating-readonly"] : null,
        r ? Jn["dx-rating-disabled"] : null,
        l
      ].filter(Boolean).join(" "),
      onKeyDown: v,
      children: [
        !n && !r && /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Jn["dx-rating-clear"],
            "aria-label": i,
            tabIndex: e === 0 ? s : -1,
            disabled: r,
            onClick: () => m(0),
            children: /* @__PURE__ */ o(Te, { icon: "block", size: 16 })
          }
        ),
        _.map((u) => {
          const b = u <= e, E = u === (e > 0 ? e : p);
          return /* @__PURE__ */ z(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": b,
              "aria-posinset": u,
              "aria-setsize": t,
              "aria-label": `${d} ${u}`,
              tabIndex: E ? s : -1,
              "aria-disabled": r || n || void 0,
              disabled: r || n,
              className: [
                Jn["dx-rating-item"],
                b ? Jn["dx-rating-item-filled"] : null
              ].filter(Boolean).join(" "),
              onClick: () => m(u),
              onFocus: () => g(u),
              children: [
                /* @__PURE__ */ o(
                  "span",
                  {
                    className: Jn["dx-rating-icon-filled"],
                    "aria-hidden": "true",
                    children: /* @__PURE__ */ o(Te, { icon: "star", size: 20 })
                  }
                ),
                /* @__PURE__ */ o("span", { className: Jn["dx-rating-icon-empty"], "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: "star", size: 20 }) })
              ]
            },
            u
          );
        })
      ]
    }
  );
}, or = {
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
const rO = ({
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
  minLabel: f = "Min",
  maxLabel: p = "Max",
  tabIndex: g = 0,
  className: h,
  onChange: y,
  onInput: m,
  onValueChange: v,
  onInputChange: _
}) => {
  const u = ae(null), b = ae(
    null
  ), [E, x] = K(null), N = E ?? e, w = Ee(
    () => En(N, r, a),
    [N, r, a]
  ), $ = Ee(
    () => En(d ? t : w, r, a),
    [d, t, w, r, a]
  ), k = Ee(
    () => En(d ? Math.max(n, $) : w, r, a),
    [d, n, $, w, r, a]
  ), P = q(
    (Y) => {
      const V = a - r;
      return V <= 0 ? 0 : (En(Y, r, a) - r) / V * 100;
    },
    [r, a]
  ), A = q(
    (Y, V) => {
      const Z = u.current;
      if (!Z) return r;
      const _e = Z.getBoundingClientRect();
      let oe;
      s === "vertical" ? oe = 1 - (V - _e.top) / _e.height : oe = (Y - _e.left) / _e.width;
      const ge = r + En(oe, 0, 1) * (a - r);
      return i > 0 ? En(Math.round(ge / i) * i, r, a) : En(ge, r, a);
    },
    [r, a, i, s]
  ), L = q(
    (Y) => {
      typeof Y == "number" && x(Y), y?.(Y), v?.(Y);
    },
    [y, v]
  ), D = q(
    (Y) => {
      typeof Y == "number" && x(Y), m?.(Y), _?.(Y);
    },
    [m, _]
  ), S = q(
    (Y, V, Z) => {
      const _e = A(V, Z);
      let oe;
      d ? Y === "min" ? oe = { min: Math.min(_e, k), max: k } : oe = { min: $, max: Math.max(_e, $) } : oe = _e, D(oe), b.current === null && L(oe);
    },
    [d, A, $, k, D, L]
  ), T = q(
    (Y, V) => {
      const Z = (i > 0 ? i : 1) * V;
      let _e;
      d ? Y === "min" ? _e = {
        min: En($ + Z, r, k),
        max: k
      } : _e = {
        min: $,
        max: En(k + Z, $, a)
      } : _e = En(w + Z, r, a), L(_e);
    },
    [d, i, r, a, $, k, w, L]
  ), M = (Y, V) => {
    if (!l)
      switch (V.key) {
        case "ArrowLeft":
        case "ArrowDown":
          V.preventDefault(), T(Y, -1);
          break;
        case "ArrowRight":
        case "ArrowUp":
          V.preventDefault(), T(Y, 1);
          break;
        case "Home":
          V.preventDefault(), L(d ? Y === "min" ? { min: r, max: k } : { min: $, max: $ } : r);
          break;
        case "End":
          V.preventDefault(), L(d ? Y === "min" ? { min: k, max: k } : { min: $, max: a } : a);
          break;
      }
  }, C = (Y, V) => {
    l || (V.preventDefault(), V.currentTarget.focus(), typeof V.currentTarget.setPointerCapture == "function" && V.currentTarget.setPointerCapture(V.pointerId), b.current = { key: Y, pointerId: V.pointerId }, S(Y, V.clientX, V.clientY));
  }, I = (Y) => {
    !b.current || b.current.pointerId !== Y.pointerId || (Y.preventDefault(), S(b.current.key, Y.clientX, Y.clientY));
  }, R = (Y) => {
    !b.current || b.current.pointerId !== Y.pointerId || (b.current = null, Y.preventDefault(), L(d ? { min: $, max: k } : w));
  }, [G, te] = K(null), ne = P($), F = P(k), H = d ? ne : 0, ie = F;
  return /* @__PURE__ */ o(
    "div",
    {
      className: [
        or["dx-slider"],
        s === "vertical" ? or["dx-slider-vertical"] : null,
        l ? or["dx-slider-disabled"] : null,
        h
      ].filter(Boolean).join(" "),
      children: /* @__PURE__ */ z("div", { ref: u, className: or["dx-slider-track"], children: [
        /* @__PURE__ */ o(
          "div",
          {
            className: or["dx-slider-range"],
            style: s === "vertical" ? { bottom: `${H}%`, height: `${ie - H}%` } : { left: `${H}%`, width: `${ie - H}%` }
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
            "aria-label": d ? f : c,
            "aria-disabled": l || void 0,
            tabIndex: l || d && G === "max" ? -1 : g,
            className: or["dx-slider-handle"],
            style: s === "vertical" ? { bottom: `calc(${ne}% - 8px)` } : { left: `calc(${ne}% - 8px)` },
            onKeyDown: (Y) => M("min", Y),
            onPointerDown: (Y) => C("min", Y),
            onPointerMove: I,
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
            tabIndex: l || G === "min" ? -1 : g,
            className: or["dx-slider-handle"],
            style: s === "vertical" ? { bottom: `calc(${F}% - 8px)` } : { left: `calc(${F}% - 8px)` },
            onKeyDown: (Y) => M("max", Y),
            onPointerDown: (Y) => C("max", Y),
            onPointerMove: I,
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
}, jv = "-10675199.02:48:05.4775808", Bv = "10675199.02:48:05.4775808", Hn = 86400, Un = 3600, vn = 60, es = {
  days: "Days",
  hours: "Hours",
  minutes: "Minutes",
  seconds: "Seconds"
}, va = {
  days: Hn,
  hours: Un,
  minutes: vn,
  seconds: 1
}, Fv = {
  day: Hn,
  hour: Un,
  minute: vn,
  second: 1
};
function vr(e) {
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
    const s = a[1] != null ? Number(a[1]) : 0, l = a[2] != null ? Number(a[2]) : 0, c = a[3] != null ? Number(a[3]) : 0, f = a[4] != null ? Number(a[4]) : 0;
    return n * (s * Hn + l * Un + c * vn + f);
  }
  const i = /^(?:(\d+)\.)?(\d{1,2}):(\d{2})(?::(\d{2})(?:\.(\d+))?)?$/.exec(
    r
  );
  if (i) {
    const d = i[1] != null ? Number(i[1]) : 0, s = Number(i[2]), l = Number(i[3]), c = i[4] != null ? Number(i[4]) : 0, f = i[5] != null ? +`0.${i[5]}` : 0;
    return s > 23 || l > 59 || c > 59 ? null : n * (d * Hn + s * Un + l * vn + c + f);
  }
  return null;
}
function Hv(e) {
  return e.days * Hn + e.hours * Un + e.minutes * vn + e.seconds;
}
function wa(e) {
  let t = Math.abs(e);
  const n = Math.floor(t / Hn);
  t %= Hn;
  const r = Math.floor(t / Un);
  t %= Un;
  const a = Math.floor(t / vn), i = Math.round(t % vn * 1e9) / 1e9;
  return { days: n, hours: r, minutes: a, seconds: i };
}
function fs(e, t) {
  const n = e < 0;
  let r = Math.abs(e);
  t === "minute" ? r = Math.round(r / vn) * vn : t === "hour" ? r = Math.round(r / Un) * Un : t === "day" && (r = Math.round(r / Hn) * Hn);
  let a = Math.round(r % vn);
  const i = a === 60 ? 1 : 0;
  a = a === 60 ? 0 : a;
  const d = Math.floor(r / vn) + i, s = d % 60, l = Math.floor(d / 60), c = l % 24, f = Math.floor(l / 24), p = n ? "-" : "", g = f > 0 ? `${f}.` : "";
  switch (t) {
    case "day":
      return `${p}${f} day${f === 1 ? "" : "s"}`;
    case "hour":
      return `${p}${g}${vr(c)}`;
    case "minute":
      return `${p}${g}${vr(c)}:${vr(s)}`;
    default:
      return `${p}${g}${vr(c)}:${vr(s)}:${vr(a)}`;
  }
}
function ka(e, t = "second") {
  const n = Zr(e);
  return n === null ? "" : fs(n, t);
}
function ts(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
const oO = ct(
  function({
    size: t = "md",
    invalid: n = !1,
    value: r,
    defaultValue: a,
    min: i = jv,
    max: d = Bv,
    step: s = "1",
    precision: l = "second",
    showDays: c = !0,
    showHours: f = !0,
    showMinutes: p = !0,
    showSeconds: g = !0,
    allowClear: h = !1,
    inline: y = !1,
    onChange: m,
    onValueChange: v,
    onOpen: _,
    onClose: u,
    disabled: b,
    placeholder: E,
    ariaLabel: x,
    triggerLabel: N,
    clearLabel: w,
    tabIndex: $,
    className: k,
    onBlur: P,
    onKeyDown: A,
    ...L
  }, D) {
    const S = ae(null), T = ae(null), M = ae(null), C = ft(), I = r !== void 0, [R, G] = K(
      () => a != null ? ka(a, l) : ""
    ), [te, ne] = K(!1), [F, H] = K(null), [ie, Y] = K(null), V = Ee(
      () => Zr(i) ?? -Number.MAX_SAFE_INTEGER,
      [i]
    ), Z = Ee(
      () => Zr(d) ?? Number.MAX_SAFE_INTEGER,
      [d]
    ), _e = Ee(() => {
      const le = Number.parseFloat(s);
      return Number.isNaN(le) || le <= 0 ? 1 : le;
    }, [s]), oe = Ee(() => {
      const le = I ? r ?? "" : R;
      return le ? Zr(le) : null;
    }, [r, R, I]), ge = q(
      (le) => {
        const ze = le === null ? "" : fs(le, l);
        I || G(ze), m?.(ze), v?.(ze);
      },
      [I, l, m, v]
    ), J = q(
      (le) => {
        le && F !== null && ge(F), ne(!1), H(null), Y(null), u?.(), y || M.current?.focus();
      },
      [y, F, ge, u]
    ), xe = q(() => {
      b || (H(oe ?? 0), ne(!0), _?.());
    }, [b, oe, _]), ue = q(() => {
      te ? J(!1) : xe();
    }, [te, J, xe]), Ie = q(
      (le, ze) => {
        H((it) => {
          const St = (it ?? oe ?? 0) + ze * _e * va[le];
          return ts(St, V, Z);
        });
      },
      [oe, _e, V, Z]
    ), Se = q(
      (le) => {
        const ze = ie?.[le];
        if (ze == null) return;
        const it = Number.parseFloat(ze), Mt = Number.isNaN(it) ? 0 : it;
        H((St) => {
          const j = St ?? oe ?? 0, Q = wa(j);
          Q[le] = Mt;
          const Oe = (j < 0 ? -1 : 1) * Hv(Q);
          return ts(Oe, V, Z);
        }), Y(null);
      },
      [ie, oe, V, Z]
    ), Pe = (le, ze) => {
      Y((it) => ({ ...it ?? {}, [le]: ze }));
    }, Ve = (le, ze) => {
      switch (ze.key) {
        case "ArrowUp":
          ze.preventDefault(), Se(le), Ie(le, 1);
          break;
        case "ArrowDown":
          ze.preventDefault(), Se(le), Ie(le, -1);
          break;
        case "Home":
          ze.preventDefault(), Se(le), H(V);
          break;
        case "End":
          ze.preventDefault(), Se(le), H(Z);
          break;
        case "Enter":
          ze.preventDefault(), Se(le), J(!0);
          break;
      }
    }, Re = q(() => {
      if (te) return;
      const le = Zr(R);
      ge(le !== null ? ts(le, V, Z) : null);
    }, [te, R, V, Z, ge]), at = (le) => {
      I || G(le.target.value);
    }, Ue = (le) => {
      le.key === "Enter" ? (le.preventDefault(), te ? J(!0) : Re()) : le.key === "Escape" && te ? (le.preventDefault(), J(!1)) : le.key === "ArrowDown" && !te ? (le.preventDefault(), xe()) : le.key === "Tab" && te && ne(!1), A?.(le);
    }, $t = (le) => {
      Re(), P?.(le);
    }, re = () => {
      I || G(""), m?.(""), v?.(""), T.current?.focus();
    };
    we(() => {
      if (!te) return;
      const le = (ze) => {
        S.current && !S.current.contains(ze.target) && J(!1);
      };
      return document.addEventListener("mousedown", le), () => document.removeEventListener("mousedown", le);
    }, [te, J]), we(() => {
      if (!te) return;
      const le = (ze) => {
        ze.key === "Escape" && J(!1);
      };
      return document.addEventListener("keydown", le), () => document.removeEventListener("keydown", le);
    }, [te, J]), we(() => {
      if (y && F !== null) {
        const le = oe;
        (le === null || Math.abs(F - le) > 1e-9) && ge(F);
      }
    }, [y, F, oe, ge]);
    const Me = q(
      (le) => {
        T.current = le, typeof D == "function" ? D(le) : D && (D.current = le);
      },
      [D]
    ), Qe = I ? r ? ka(r, l) : "" : R, qe = I ? !!r : R.length > 0, lt = y || te, nt = F ?? oe ?? 0, rt = wa(nt), wt = Fv[l], kt = ["days", "hours", "minutes", "seconds"].filter(
      (le) => va[le] >= wt && (le === "days" ? c : le === "hours" ? f : le === "minutes" ? p : g)
    ), et = t === "xs" ? _t["dx-timespanpicker-input--xs"] : t === "sm" ? _t["dx-timespanpicker-input--sm"] : t === "lg" ? _t["dx-timespanpicker-input--lg"] : t === "xl" ? _t["dx-timespanpicker-input--xl"] : _t["dx-timespanpicker-input--md"], Dt = /* @__PURE__ */ z("div", { className: _t["dx-timespanpicker-panel"], children: [
      /* @__PURE__ */ o("div", { className: _t["dx-timespanpicker-demos"], "aria-live": "polite", children: fs(nt, l) }),
      /* @__PURE__ */ o("div", { className: _t["dx-timespanpicker-units"], children: kt.map((le) => /* @__PURE__ */ z("label", { className: _t["dx-timespanpicker-unit"], children: [
        /* @__PURE__ */ o("span", { className: _t["dx-timespanpicker-unit-label"], children: es[le] }),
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
                "aria-label": `Increase ${es[le].toLowerCase()}`,
                onClick: () => {
                  Se(le), Ie(le, 1);
                },
                children: /* @__PURE__ */ o(Te, { icon: "keyboard_arrow_up", size: 11 })
              }
            ),
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                "aria-label": `Decrease ${es[le].toLowerCase()}`,
                onClick: () => {
                  Se(le), Ie(le, -1);
                },
                children: /* @__PURE__ */ o(Te, { icon: "keyboard_arrow_down", size: 11 })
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
        ref: S,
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
                placeholder: E,
                tabIndex: $,
                role: "combobox",
                "aria-label": x ?? "Time span",
                "aria-haspopup": "dialog",
                "aria-expanded": te,
                "aria-controls": C,
                "aria-invalid": n || void 0,
                className: [
                  _t["dx-timespanpicker-input"],
                  et,
                  n ? _t["dx-timespanpicker-input-invalid"] : null
                ].filter(Boolean).join(" "),
                onChange: at,
                onKeyDown: Ue,
                onBlur: $t,
                ...L
              }
            ),
            h && !b && qe && /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: _t["dx-timespanpicker-clear"],
                "aria-label": w ?? "Clear",
                onClick: re,
                children: /* @__PURE__ */ o(Te, { icon: "close", size: 14 })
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
                "aria-controls": C,
                disabled: b,
                onClick: ue,
                children: /* @__PURE__ */ o(Te, { icon: "schedule", size: 16 })
              }
            )
          ] }),
          lt && /* @__PURE__ */ o(
            "div",
            {
              id: C,
              role: y ? void 0 : "dialog",
              "aria-label": x ?? "Time span picker",
              className: y ? void 0 : _t["dx-timespanpicker-popup"],
              children: Dt
            }
          )
        ]
      }
    );
  }
), Uv = "_wrapper_6bijl_1", qv = "_cells_6bijl_8", Wv = "_cell_6bijl_8", Kv = "_invalid_6bijl_63", Gv = "_live_6bijl_84", sr = {
  wrapper: Uv,
  cells: qv,
  cell: Wv,
  "cell-sm": "_cell-sm_6bijl_45",
  "cell-md": "_cell-md_6bijl_51",
  "cell-lg": "_cell-lg_6bijl_57",
  invalid: Kv,
  live: Gv
};
function Na(e) {
  return (e ?? "").replace(/\D/g, "").split("");
}
const sO = ct(
  function({
    length: t = 6,
    value: n,
    defaultValue: r,
    onChange: a,
    invalid: i = !1,
    size: d = "md",
    autoFocus: s = !1,
    disabled: l = !1,
    label: c = "Security code",
    liveAnnounce: f = !0,
    className: p,
    "aria-label": g
  }, h) {
    const y = ft(), m = n !== void 0, [v, _] = K(Na(r).join("")), u = m ? Na(n).join("") : v, b = Array.from({ length: t }, (L, D) => u[D] ?? ""), E = ae([]), [x, N] = K(""), w = (L) => {
      m || _(L), a?.(L);
    }, $ = (L) => {
      const D = E.current[L];
      D && !D.disabled && (D.focus(), D.select());
    }, k = (L, D) => {
      const S = D.replace(/\D/g, "").slice(-1), T = u.split("");
      if (S) {
        T[L] = S;
        const M = T.join("").slice(0, t);
        w(M), M.length < t ? $(L + 1) : f && N("Code complete");
      }
    }, P = (L, D) => {
      if (D.key === "Backspace") {
        if (D.preventDefault(), u[L]) {
          const S = u.split("");
          S[L] = "", w(S.join(""));
        } else if (L > 0) {
          const S = u.split("");
          S[L - 1] = "", w(S.join("")), $(L - 1);
        }
      } else D.key === "ArrowLeft" && L > 0 ? (D.preventDefault(), $(L - 1)) : D.key === "ArrowRight" && L < t - 1 ? (D.preventDefault(), $(L + 1)) : D.key === "Home" ? (D.preventDefault(), $(0)) : D.key === "End" && (D.preventDefault(), $(t - 1));
    }, A = (L, D) => {
      D.preventDefault();
      const S = D.clipboardData.getData("text").replace(/\D/g, "").slice(0, 12);
      if (!S) return;
      const T = u.split("");
      let M = 0;
      for (let I = 0; I < S.length && L + I < t; I++)
        T[L + I] = S[I] ?? "", M++;
      const C = T.join("");
      w(C), C.length >= t ? f && N("Code complete") : $(L + M);
    };
    return /* @__PURE__ */ z(
      "div",
      {
        className: [sr.wrapper, p].filter(Boolean).join(" "),
        role: "group",
        "aria-label": g ?? c,
        "data-invalid": i || void 0,
        children: [
          /* @__PURE__ */ o("div", { className: [sr.cells, sr[d]].join(" "), children: b.map((L, D) => /* @__PURE__ */ o(
            "input",
            {
              ref: (S) => {
                E.current[D] = S, D === 0 && h && (typeof h == "function" ? h(S) : h.current = S);
              },
              type: "text",
              inputMode: "numeric",
              maxLength: 1,
              autoComplete: "one-time-code",
              value: L,
              disabled: l,
              "aria-label": `Digit ${D + 1} of ${t}`,
              "aria-invalid": i && L !== "" ? !0 : void 0,
              autoFocus: s && D === 0,
              className: [
                sr.cell,
                sr[`cell-${d}`],
                i ? sr.invalid : null
              ].filter(Boolean).join(" "),
              onChange: (S) => k(D, S.target.value),
              onKeyDown: (S) => P(D, S),
              onPaste: (S) => A(D, S),
              onFocus: (S) => S.target.select(),
              onBlur: () => {
                f && N("");
              }
            },
            D
          )) }),
          f && /* @__PURE__ */ o(
            "span",
            {
              id: `${y}-live`,
              role: "status",
              "aria-live": "polite",
              className: sr.live,
              children: x
            }
          )
        ]
      }
    );
  }
), Vv = "_wrapper_6lcd5_1", Yv = "_header_6lcd5_7", Xv = "_label_6lcd5_15", Zv = "_clear_6lcd5_22", Jv = "_canvas_6lcd5_53", Qv = "_disabled_6lcd5_69", wr = {
  wrapper: Vv,
  header: Yv,
  label: Xv,
  clear: Zv,
  canvas: Jv,
  disabled: Qv
}, aO = ct(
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
    disabled: f = !1,
    className: p
  }, g) {
    const h = ae(null), y = ae(!1), m = ae(!1), v = ae({ x: 0, y: 0 });
    we(() => {
      const w = h.current;
      if (!w) return;
      const $ = window.devicePixelRatio || 1, k = Math.round((l ?? w.clientWidth) * $), P = Math.round(c * $);
      (w.width !== k || w.height !== P) && (w.width = k, w.height = P);
      const A = w.getContext("2d");
      if (!A) return;
      A.setTransform($, 0, 0, $, 0, 0), A.lineWidth = i, A.strokeStyle = a, A.lineCap = "round", A.lineJoin = "round";
      const L = t ?? n;
      if (L) {
        const D = new Image();
        D.onload = () => {
          A.drawImage(D, 0, 0, w.clientWidth, c);
        }, D.src = L;
      }
    }, [t, n, a, i, l, c]);
    const _ = () => {
      const w = h.current;
      if (!w) return;
      const $ = w.toDataURL("image/png");
      r?.($);
    }, u = () => {
      const w = h.current;
      if (!w) return;
      const $ = w.getContext("2d");
      $ && $.clearRect(0, 0, w.width, w.height), r?.("");
    };
    Do(g, () => ({
      clear: u,
      toDataURL: (w = "image/png", $) => h.current?.toDataURL(w, $) ?? ""
    }));
    const b = (w) => {
      const $ = w.currentTarget.getBoundingClientRect();
      return { x: w.clientX - $.left, y: w.clientY - $.top };
    }, E = (w) => {
      f || (w.preventDefault(), typeof w.currentTarget.setPointerCapture == "function" && w.currentTarget.setPointerCapture(w.pointerId), y.current = !0, m.current = !1, v.current = b(w));
    }, x = (w) => {
      if (!y.current) return;
      w.preventDefault();
      const $ = w.currentTarget.getContext("2d");
      if (!$) return;
      const k = b(w);
      $.beginPath(), $.moveTo(v.current.x, v.current.y), $.lineTo(k.x, k.y), $.stroke(), v.current = k, m.current = !0;
    }, N = (w) => {
      y.current && (w.preventDefault(), y.current = !1, m.current && _());
    };
    return /* @__PURE__ */ z(
      "div",
      {
        "aria-disabled": f || void 0,
        className: [
          wr.wrapper,
          p,
          f ? wr.disabled : null
        ].filter(Boolean).join(" "),
        children: [
          /* @__PURE__ */ z("div", { className: wr.header, children: [
            /* @__PURE__ */ o("span", { className: wr.label, children: s }),
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: wr.clear,
                onClick: u,
                disabled: f,
                children: d
              }
            )
          ] }),
          /* @__PURE__ */ o(
            "canvas",
            {
              ref: h,
              role: "img",
              "aria-label": s,
              style: {
                width: l ? `${l}px` : void 0,
                height: `${c}px`
              },
              className: wr.canvas,
              onPointerDown: E,
              onPointerMove: x,
              onPointerUp: N,
              onPointerCancel: N
            }
          )
        ]
      }
    );
  }
), ew = "_wrapper_dsvd2_1", tw = "_trigger_dsvd2_7", nw = "_list_dsvd2_35", rw = "_row_dsvd2_44", ow = "_name_dsvd2_59", sw = "_size_dsvd2_68", aw = "_progress_dsvd2_74", lw = "_fill_dsvd2_82", iw = "_status_dsvd2_99", cw = "_remove_dsvd2_106", Cn = {
  wrapper: ew,
  trigger: tw,
  list: nw,
  row: rw,
  name: ow,
  size: sw,
  progress: aw,
  fill: lw,
  status: iw,
  remove: cw
};
function $a(e) {
  return e < 1024 ? `${e} B` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
const lO = ct(function({
  url: t,
  multiple: n = !1,
  parameterName: r = "files",
  auto: a = !0,
  headers: i,
  accept: d,
  maxFileCount: s = Number.POSITIVE_INFINITY,
  maxFileSize: l,
  chooseText: c = "Upload",
  children: f,
  onProgress: p,
  onComplete: g,
  onError: h
}, y) {
  const m = ae(null), [v, _] = K([]), u = ae(/* @__PURE__ */ new Map()), b = ($, k) => {
    _(
      (P) => P.map((A) => A.file.name === $ ? { ...A, ...k } : A)
    );
  }, E = ($) => {
    if (!t) return;
    const k = new XMLHttpRequest();
    u.current.set($.file.name, k);
    const P = new FormData();
    if (P.append(r, $.file), k.upload.addEventListener("progress", (A) => {
      if (!A.lengthComputable) return;
      const L = Math.round(A.loaded / A.total * 100);
      b($.file.name, { state: "uploading", progress: L }), p?.($.file.name, L);
    }), k.addEventListener("load", () => {
      k.status >= 200 && k.status < 300 ? (b($.file.name, { state: "complete", progress: 100 }), g?.($.file.name)) : (b($.file.name, {
        state: "error",
        message: `HTTP ${k.status}`
      }), h?.($.file.name, `HTTP ${k.status}`));
    }), k.addEventListener("error", () => {
      b($.file.name, { state: "error", message: "Network error" }), h?.($.file.name, "Network error");
    }), i)
      for (const [A, L] of Object.entries(i))
        k.setRequestHeader(A, L);
    k.open("POST", t), k.send(P), b($.file.name, { state: "uploading", progress: 0 });
  }, x = ($) => {
    if (!$) return;
    const k = [...$], P = [];
    let A = Math.max(0, s - v.length);
    for (const D of k) {
      if (l != null && D.size > l) {
        h?.(
          D.name,
          `File too large (maximum ${$a(l)})`
        );
        continue;
      }
      if (A <= 0) {
        h?.(D.name, `Too many files (maximum ${s})`);
        continue;
      }
      A -= 1, P.push(D);
    }
    const L = P.map((D) => ({
      file: D,
      state: "pending",
      progress: 0
    }));
    _((D) => [...D, ...L]), m.current && (m.current.value = ""), a && L.forEach(E);
  }, N = ($) => {
    u.current.get($)?.abort(), u.current.delete($), _((P) => P.filter((A) => A.file.name !== $));
  }, w = f ?? /* @__PURE__ */ z(
    "button",
    {
      type: "button",
      className: Cn.trigger,
      onClick: () => m.current?.click(),
      children: [
        /* @__PURE__ */ o(Te, { icon: "upload", size: 14 }),
        c
      ]
    }
  );
  return Do(y, () => ({
    open: () => m.current?.click(),
    upload: () => v.forEach(($) => $.state === "pending" ? E($) : null)
  })), /* @__PURE__ */ z("div", { className: Cn.wrapper, children: [
    w,
    /* @__PURE__ */ o(
      "input",
      {
        ref: m,
        type: "file",
        hidden: !0,
        multiple: n,
        accept: d,
        "data-testid": "upload-input",
        onChange: ($) => x($.target.files)
      }
    ),
    !f && v.length > 0 && /* @__PURE__ */ o("ul", { className: Cn.list, children: v.map(({ file: $, state: k, progress: P, message: A }) => /* @__PURE__ */ z(
      "li",
      {
        className: Cn.row,
        "data-state": k,
        "data-testid": "upload-row",
        children: [
          /* @__PURE__ */ o("span", { className: Cn.name, children: $.name }),
          /* @__PURE__ */ o("span", { className: Cn.size, children: $a($.size) }),
          /* @__PURE__ */ o(
            "span",
            {
              className: Cn.progress,
              role: "progressbar",
              "aria-label": `${$.name} upload progress`,
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": P,
              children: /* @__PURE__ */ o(
                "span",
                {
                  className: Cn.fill,
                  style: { width: `${P}%` }
                }
              )
            }
          ),
          /* @__PURE__ */ o("span", { className: Cn.status, role: "status", children: k === "uploading" ? "Uploading" : k === "complete" ? "Complete" : k === "error" ? A ?? "Failed" : "Pending" }),
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: Cn.remove,
              "aria-label": `Remove ${$.name}`,
              onClick: () => N($.name),
              children: /* @__PURE__ */ o(Te, { icon: "close", size: 14 })
            }
          )
        ]
      },
      $.name
    )) })
  ] });
}), dw = "_zone_nl0bz_1", uw = "_dragging_nl0bz_23", fw = "_caption_nl0bz_28", pw = "_browse_nl0bz_40", hw = "_disabled_nl0bz_67", Kr = {
  zone: dw,
  dragging: uw,
  caption: fw,
  browse: pw,
  disabled: hw
};
function mw(e, t) {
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
const iO = ct(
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
    const f = ae(null), [p, g] = K(!1), h = (u) => {
      if (!u || u.length === 0) return;
      const b = [...u].filter((E) => mw(E, t ?? ""));
      b.length !== 0 && r?.(b);
    }, y = (u) => {
      s || (u.preventDefault(), g(!0));
    }, m = (u) => {
      s || (u.preventDefault(), u.dataTransfer.dropEffect = "copy", g(!0));
    }, v = (u) => {
      s || u.currentTarget.contains(u.relatedTarget) || g(!1);
    }, _ = (u) => {
      s || (u.preventDefault(), g(!1), h(u.dataTransfer.files));
    };
    return Do(c, () => ({
      open: () => f.current?.click()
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
        onDragOver: m,
        onDragLeave: v,
        onDrop: _,
        children: [
          /* @__PURE__ */ o("p", { className: Kr.caption, children: p ? i : a }),
          !s && /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: Kr.browse,
              onClick: () => f.current?.click(),
              children: d
            }
          ),
          /* @__PURE__ */ o(
            "input",
            {
              ref: f,
              type: "file",
              hidden: !0,
              disabled: s,
              multiple: n,
              accept: t,
              "data-testid": "dropzone-input",
              onChange: (u) => {
                h(u.target.files), u.target.value = "";
              }
            }
          )
        ]
      }
    );
  }
), _w = "_root_1rz3e_1", gw = "_menubar_1rz3e_5", yw = "_horizontal_1rz3e_15", bw = "_vertical_1rz3e_20", xw = "_itemWrapper_1rz3e_25", vw = "_item_1rz3e_25", ww = "_disabled_1rz3e_61", kw = "_icon_1rz3e_68", Nw = "_text_1rz3e_75", $w = "_caret_1rz3e_79", Sw = "_hasChildren_1rz3e_85", Ow = "_submenu_1rz3e_91", Ew = "_submenuItem_1rz3e_91", Cw = "_flyout_1rz3e_182", Tw = "_hamburger_1rz3e_202", Mw = "_responsive_1rz3e_225", Aw = "_mobileOpen_1rz3e_234", yt = {
  root: _w,
  menubar: gw,
  horizontal: yw,
  vertical: bw,
  itemWrapper: xw,
  item: vw,
  disabled: ww,
  icon: kw,
  text: Nw,
  caret: $w,
  hasChildren: Sw,
  submenu: Ow,
  submenuItem: Ew,
  flyout: Cw,
  hamburger: Tw,
  responsive: Mw,
  mobileOpen: Aw
}, Eo = dr(null);
function Dw(e, t) {
  if (!e || typeof window > "u") return !1;
  const n = window.location.hash.replace(/^#\/?/, ""), r = e.replace(/^#?\/?/, "");
  return t === "prefix" ? r === "" ? !1 : n === r || n.startsWith(`${r}/`) : n === r;
}
function Iw(e, t, n, r, a) {
  const [i, d] = K(n), s = e ? t ?? !1 : i, l = q(
    (p) => {
      e || d(p), r?.(p);
    },
    [e, r]
  ), [c, f] = K(a);
  return a !== c && (f(a), a > 0 && !e && d(!1)), we(() => {
    a > 0 && r?.(!1);
  }, [a]), [s, l];
}
function zw({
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
      children: /* @__PURE__ */ o(Te, { icon: e, size: 16 })
    }
  ) : null;
}
function Co(e) {
  return qt(e) && e.type === Qa;
}
function vs({
  itemKey: e,
  props: t
}) {
  const n = An(Eo);
  if (!n) throw new Error("MenuItem must be used inside <Menu>");
  const { text: r, value: a, path: i, disabled: d, template: s } = t, l = Ee(
    () => to.toArray(t.children).filter(qt),
    [t.children]
  ), c = l.length > 0, f = !!d, p = t.open !== void 0, [g, h] = Iw(
    p,
    t.open,
    t.defaultOpen ?? !1,
    t.onOpenChange,
    n.closeSignal
  ), y = n.level === 0, m = ae(0), _ = (y && !p ? n.openKey === e : null) ?? g, u = q(
    (Y) => {
      y && !p ? n.setOpenKey(Y ? e : null) : (h(Y), y && n.setOpenKey(null));
    },
    [y, p, n, e, h]
  ), [, b] = K(0);
  we(() => {
    if (!i || !n.urlMatching) return;
    const Y = () => b((V) => V + 1);
    return window.addEventListener("hashchange", Y), window.addEventListener("popstate", Y), () => {
      window.removeEventListener("hashchange", Y), window.removeEventListener("popstate", Y);
    };
  }, [i, n.urlMatching]);
  const E = t.selected !== void 0 || t.onSelectedChange !== void 0, x = t.defaultSelected ?? !1, N = n.urlMatching && !c && !E && i ? Dw(i, t.match) : !1, w = !c && (E ? t.selected ?? x : N || x || n.clickedKey != null && n.clickedKey === e), $ = !f && (n.activeKey === e || n.activeKey == null && n.defaultStopKey === e), k = () => n.setActiveKey(e), P = q(
    (Y) => {
      if (f) {
        Y.preventDefault();
        return;
      }
      const V = { text: r, value: a, path: i };
      [n.emit(V), t.onClick?.(V)].includes(!1) && Y.preventDefault(), E || n.setClickedKey(e), t.onSelectedChange?.(!0), n.closeAll();
    },
    [f, r, a, i, n, t, E, e]
  ), A = q(() => {
    if (!f) {
      if (_ && (Date.now() - m.current < 600 || !n.clickToOpen)) {
        m.current = 0;
        return;
      }
      u(!_);
    }
  }, [f, _, u, n.clickToOpen]), L = q(() => {
    !c || f || n.clickToOpen || (m.current = Date.now(), u(!0));
  }, [c, f, n.clickToOpen, u]), D = q(() => {
    n.clickToOpen || u(!1);
  }, [n.clickToOpen, u]), S = `${n.baseId}-submenu-${e}`, [T, M] = K(null), [C, I] = K(null), R = Ee(() => {
    const Y = l.findIndex(
      (V) => Co(V) && !V.props.disabled
    );
    return Y >= 0 ? `${e}-${Y}` : null;
  }, [l, e]), [G, te] = K(n.closeSignal);
  n.closeSignal !== G && (te(n.closeSignal), n.closeSignal > 0 && M(null));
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
      openKey: T,
      setOpenKey: M,
      activeKey: C,
      setActiveKey: I,
      clickedKey: n.clickedKey,
      setClickedKey: n.setClickedKey,
      defaultStopKey: R
    }),
    [n, T, C, R]
  ), F = c ? /* @__PURE__ */ o("span", { className: yt.caret, "aria-hidden": "true", children: /* @__PURE__ */ o(
    Te,
    {
      icon: n.flyout && !y ? "chevron_right" : "keyboard_arrow_down",
      size: 10
    }
  ) }) : null, H = s ?? /* @__PURE__ */ z(tt, { children: [
    /* @__PURE__ */ o(
      zw,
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
    let Y = function(V) {
      const Z = Array.from(V.currentTarget.children).map((ge) => ge.querySelector('[role="menuitem"]')).filter(
        (ge) => ge != null && ge.getAttribute("aria-disabled") !== "true" && !ge.hasAttribute("disabled")
      ), _e = document.activeElement, oe = _e ? Z.indexOf(_e) : -1;
      V.key === "ArrowDown" ? (V.preventDefault(), V.stopPropagation(), (oe === -1 ? Z[0] : Z[(oe + 1) % Z.length])?.focus()) : V.key === "ArrowUp" ? (V.preventDefault(), V.stopPropagation(), (oe === -1 ? Z[Z.length - 1] : Z[(oe - 1 + Z.length) % Z.length])?.focus()) : V.key === "ArrowRight" ? _e?.getAttribute("aria-haspopup") === "menu" && (V.preventDefault(), V.stopPropagation(), _e.getAttribute("aria-expanded") !== "true" && _e.click(), document.getElementById(
        _e.getAttribute("aria-controls") ?? ""
      )?.querySelector('[role="menuitem"]')?.focus()) : (V.key === "ArrowLeft" || V.key === "Escape") && (V.preventDefault(), V.stopPropagation(), u(!1));
    };
    return /* @__PURE__ */ z(
      "div",
      {
        className: yt.itemWrapper,
        onMouseEnter: n.clickToOpen ? void 0 : L,
        onMouseLeave: n.clickToOpen ? void 0 : D,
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
              "aria-disabled": f || void 0,
              "aria-haspopup": "menu",
              "aria-expanded": _,
              "aria-controls": S,
              tabIndex: $ ? 0 : -1,
              disabled: f,
              className: [
                yt.item,
                f ? yt.disabled : null,
                yt.hasChildren
              ].filter(Boolean).join(" "),
              onClick: A,
              onFocus: k,
              children: H
            }
          ),
          _ ? /* @__PURE__ */ o(
            "div",
            {
              id: S,
              role: "menu",
              tabIndex: -1,
              "aria-label": r,
              className: [
                yt.submenu,
                n.flyout && !y ? yt.flyout : null
              ].filter(Boolean).join(" "),
              "data-dx-menu-submenu": "",
              onKeyDown: Y,
              children: /* @__PURE__ */ o(Eo.Provider, { value: ne, children: l.map(
                (V, Z) => Co(V) ? /* @__PURE__ */ o(
                  vs,
                  {
                    itemKey: `${e}-${Z}`,
                    props: V.props
                  },
                  `${e}-${Z}`
                ) : (
                  // Separators / custom content (Radzen `<hr />` parity) render verbatim.
                  /* @__PURE__ */ o(ms, { children: V }, `${e}-custom-${Z}`)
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
    "aria-disabled": f || void 0,
    "aria-current": w ? "page" : void 0,
    tabIndex: $ ? 0 : -1,
    onFocus: k,
    "data-dx-menu-item": "",
    className: [yt.submenuItem, f ? yt.disabled : null].filter(Boolean).join(" "),
    onClick: P
  };
  return i && !f ? /* @__PURE__ */ o("div", { className: yt.itemWrapper, "data-dx-menu-item": "", children: /* @__PURE__ */ o("a", { href: i, target: t.target, ...ie, children: H }) }) : /* @__PURE__ */ o("div", { className: yt.itemWrapper, "data-dx-menu-item": "", children: /* @__PURE__ */ o("button", { type: "button", disabled: f, ...ie, children: H }) });
}
function Qa(e) {
  if (!An(Eo)) throw new Error("MenuItem must be used inside <Menu>");
  return /* @__PURE__ */ o(vs, { itemKey: e.text, props: e });
}
function Lw({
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
  className: f,
  ...p
}) {
  const g = ft(), h = ae(null), y = ae(null), [m, v] = K(null), [_, u] = K(null), [b, E] = K(0), [x, N] = K(!1), [w, $] = K(null), k = ae(null);
  we(() => {
    if (!a) return;
    const M = () => $(null);
    return window.addEventListener("hashchange", M), window.addEventListener("popstate", M), () => {
      window.removeEventListener("hashchange", M), window.removeEventListener("popstate", M);
    };
  }, [a]);
  const P = q(
    (M) => d?.(M),
    [d]
  ), A = q(() => {
    v(null), E((M) => M + 1);
  }, []);
  we(() => {
    if (m == null) return;
    const M = (C) => {
      h.current && !h.current.contains(C.target) && A();
    };
    return document.addEventListener("mousedown", M), () => document.removeEventListener("mousedown", M);
  }, [m, A]), we(() => {
    k.current != null && m === k.current && (document.getElementById(`${g}-submenu-${m}`)?.querySelector(
      '[role="menuitem"]:not([aria-disabled="true"])'
    )?.focus(), k.current = null);
  }, [m, g]);
  const L = Ee(
    () => to.toArray(e).filter(qt),
    [e]
  ), D = Ee(() => {
    const M = L.findIndex(
      (C) => Co(C) && !C.props.disabled
    );
    return M >= 0 ? String(M) : null;
  }, [L]), S = Ee(
    () => ({
      baseId: g,
      flyout: n,
      urlMatching: a,
      clickToOpen: t,
      level: 0,
      closeSignal: b,
      emit: P,
      closeAll: A,
      openKey: m,
      setOpenKey: v,
      activeKey: _,
      setActiveKey: u,
      clickedKey: w,
      setClickedKey: $,
      defaultStopKey: D
    }),
    [
      g,
      n,
      a,
      t,
      b,
      P,
      A,
      m,
      _,
      w,
      D
    ]
  ), T = (M) => {
    const C = y.current;
    if (!C) return;
    const I = Array.from(C.children).map((te) => te.querySelector('[role="menuitem"]')).filter(
      (te) => te != null && !te.hasAttribute("disabled") && te.getAttribute("aria-disabled") !== "true"
    );
    if (m != null) {
      const te = document.getElementById(`${g}-submenu-${m}`);
      if (te) {
        const ne = Array.from(
          te.querySelectorAll('[role="menuitem"]')
        ).filter(
          (ie) => ie.getAttribute("aria-disabled") !== "true" && !ie.hasAttribute("disabled")
        ), F = document.activeElement, H = F ? ne.indexOf(F) : -1;
        if (M.key === "ArrowDown") {
          M.preventDefault(), (H === -1 ? ne[0] : ne[(H + 1) % ne.length])?.focus();
          return;
        }
        if (M.key === "ArrowUp") {
          M.preventDefault(), (H === -1 ? ne[ne.length - 1] : ne[(H - 1 + ne.length) % ne.length])?.focus();
          return;
        }
        if (M.key === "Escape") {
          M.preventDefault(), A(), s?.(), C.querySelector(`[data-index="${m}"]`)?.focus();
          return;
        }
        if (M.key === "Enter" || M.key === " ") return;
      }
      if (M.key === "Escape") {
        M.preventDefault(), A(), s?.();
        return;
      }
    }
    const R = document.activeElement, G = R ? I.indexOf(R) : -1;
    if (M.key === "ArrowRight") {
      if (M.preventDefault(), I.length === 0) return;
      I[G === -1 ? 0 : (G + 1) % I.length]?.focus();
      return;
    }
    if (M.key === "ArrowLeft") {
      if (M.preventDefault(), I.length === 0) return;
      I[G === -1 ? I.length - 1 : (G - 1 + I.length) % I.length]?.focus();
      return;
    }
    if (i && (M.key === "ArrowDown" || M.key === "ArrowUp")) {
      if (M.preventDefault(), I.length === 0) return;
      (M.key === "ArrowDown" ? I[G === -1 ? 0 : (G + 1) % I.length] : I[G === -1 ? I.length - 1 : (G - 1 + I.length) % I.length])?.focus();
      return;
    }
    if (M.key === "ArrowDown") {
      if (G >= 0) {
        const te = R?.getAttribute("data-index");
        if (te == null) return;
        C.querySelector(
          `[data-index="${te}"]`
        )?.getAttribute("aria-haspopup") === "menu" && (M.preventDefault(), k.current = te, v(te));
      }
      return;
    }
    if (M.key === "Home") {
      M.preventDefault(), I[0]?.focus();
      return;
    }
    if (M.key === "End") {
      M.preventDefault(), I[I.length - 1]?.focus();
      return;
    }
    if (M.key.length === 1 && !M.ctrlKey && !M.metaKey) {
      const te = I.map((F) => F.textContent ?? ""), ne = G === -1 ? 0 : (G + 1) % I.length;
      for (let F = 0; F < I.length; F++) {
        const H = (ne + F) % I.length;
        if (te[H]?.toLowerCase().startsWith(M.key.toLowerCase())) {
          M.preventDefault(), I[H]?.focus();
          break;
        }
      }
    }
  };
  return /* @__PURE__ */ z(
    "nav",
    {
      ref: h,
      "aria-label": l,
      className: [
        yt.root,
        i ? yt.vertical : yt.horizontal,
        r ? yt.responsive : null,
        r && x ? yt.mobileOpen : null,
        n ? yt.flyoutRoot : null,
        f
      ].filter(Boolean).join(" "),
      ...p,
      children: [
        r ? /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            "aria-label": c,
            "aria-expanded": x,
            className: yt.hamburger,
            onClick: () => N((M) => !M),
            children: /* @__PURE__ */ o(Te, { icon: "menu", size: 20 })
          }
        ) : null,
        /* @__PURE__ */ o(
          "div",
          {
            ref: y,
            role: i ? "menu" : "menubar",
            "aria-label": l,
            className: yt.menubar,
            onKeyDown: T,
            children: /* @__PURE__ */ o(Eo.Provider, { value: S, children: L.map(
              (M, C) => Co(M) ? /* @__PURE__ */ o(
                vs,
                {
                  itemKey: String(C),
                  props: M.props
                },
                `top-${C}`
              ) : /* @__PURE__ */ o(ms, { children: M }, `top-custom-${C}`)
            ) })
          }
        )
      ]
    }
  );
}
const Pw = "_popup_18kyn_1", Rw = "_menu_18kyn_22", ps = {
  popup: Pw,
  menu: Rw
}, el = dr(null);
function cO() {
  const e = An(el);
  if (!e)
    throw new Error("useContextMenu must be used inside <ContextMenuProvider>");
  return e;
}
function tl(e) {
  return e.map((t, n) => {
    const { children: r, ...a } = t;
    return /* @__PURE__ */ o(Qa, { ...a, children: r ? tl(r) : void 0 }, `${t.text}-${n}`);
  });
}
function jw({ state: e, onClose: t }) {
  const n = ae(null), [r, a] = K({ left: e.x, top: e.y });
  Jr(() => {
    const d = n.current;
    if (!d) return;
    const s = d.getBoundingClientRect();
    a({
      left: Math.max(0, Math.min(e.x, window.innerWidth - s.width)),
      top: Math.max(0, Math.min(e.y, window.innerHeight - s.height))
    });
  }, [e.x, e.y, e.options]), we(() => {
    n.current?.querySelector(
      '[role="menuitem"]:not([aria-disabled="true"])'
    )?.focus();
  }, []);
  const i = q(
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
      className: ps.popup,
      style: { left: r.left, top: r.top },
      children: /* @__PURE__ */ o("div", { className: ps.menu, children: e.options.content ?? /* @__PURE__ */ o(
        Lw,
        {
          isContextMenu: !0,
          responsive: !1,
          ariaLabel: e.options.ariaLabel ?? "Context menu",
          onClick: i,
          onClose: t,
          children: tl(e.options.items ?? [])
        }
      ) })
    }
  );
}
function dO({ children: e }) {
  const [t, n] = K(null), r = q(() => {
    n((d) => (d?.invoker && document.body.contains(d.invoker) && d.invoker.focus({ preventScroll: !0 }), null));
  }, []), a = q(
    (d, s) => {
      d.preventDefault();
      const l = d.currentTarget ?? d.target;
      n({ x: d.clientX, y: d.clientY, invoker: l, options: s });
    },
    []
  );
  we(() => {
    if (!t) return;
    const d = (f) => {
      const p = document.querySelector(`.${ps.popup}`);
      p && !p.contains(f.target) && r();
    }, s = (f) => {
      f.key === "Escape" && (f.preventDefault(), r());
    }, l = () => r(), c = () => r();
    return document.addEventListener("pointerdown", d, !0), document.addEventListener("keydown", s, !0), window.addEventListener("resize", l), window.addEventListener("hashchange", c), () => {
      document.removeEventListener("pointerdown", d, !0), document.removeEventListener("keydown", s, !0), window.removeEventListener("resize", l), window.removeEventListener("hashchange", c);
    };
  }, [t, r]);
  const i = Ee(
    () => ({ open: a, close: r, isOpen: t != null }),
    [a, r, t]
  );
  return /* @__PURE__ */ z(el.Provider, { value: i, children: [
    e,
    t ? /* @__PURE__ */ o(jw, { state: t, onClose: r }) : null
  ] });
}
const Bw = "_root_q7ddz_1", Fw = "_list_q7ddz_9", Hw = "_item_q7ddz_17", Uw = "_trigger_q7ddz_21", qw = "_disabled_q7ddz_51", Ww = "_expanded_q7ddz_58", Kw = "_selected_q7ddz_40", Gw = "_icon_q7ddz_72", Vw = "_text_q7ddz_88", Yw = "_caret_q7ddz_95", Xw = "_open_q7ddz_102", Zw = "_submenu_q7ddz_106", Jw = "_iconOnly_q7ddz_190", Qw = "_stacked_q7ddz_219", Rt = {
  root: Bw,
  list: Fw,
  item: Hw,
  trigger: Uw,
  disabled: qw,
  expanded: Ww,
  selected: Kw,
  icon: Gw,
  text: Vw,
  caret: Yw,
  open: Xw,
  submenu: Zw,
  iconOnly: Jw,
  stacked: Qw
}, To = dr(null);
function ek() {
  return typeof window > "u" ? "" : window.location.hash.replace(/^#\/?/, "");
}
function tk(e, t) {
  const n = ek(), r = e.replace(/^#?\/?/, "");
  return t === "prefix" ? r === "" ? !1 : r === "/" ? n === "" || n === "/" : n === r || n.startsWith(`${r}/`) : n === r;
}
function nk({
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
      children: /* @__PURE__ */ o(Te, { icon: e, size: 16 })
    }
  ) : null;
}
function ws({
  itemKey: e,
  ancestors: t,
  props: n
}) {
  const r = An(To);
  if (!r) throw new Error("PanelMenuItem must be used inside <PanelMenu>");
  const { text: a, value: i, path: d, disabled: s } = n, l = Ee(
    () => to.toArray(n.children).filter(qt),
    [n.children]
  ), c = l.length > 0, f = !!s, p = n.match ?? r.match, g = n.expanded !== void 0, [h, y] = K(
    n.defaultExpanded ?? !1
  ), m = g ? n.expanded ?? !1 : h, v = q(
    (I) => {
      g || y(I), n.onExpandedChange?.(I);
    },
    [g, n]
  );
  we(() => {
    r.collapseSignal > 0 && !r.collapseSkipRef.current.has(e) && v(!1);
  }, [r.collapseSignal]);
  const _ = n.onSelectedChange !== void 0 || n.selected !== void 0, u = n.defaultSelected ?? !1, b = !_ && d ? tk(d, p) : !1, E = _ ? n.selected ?? u : b || u || r.clickedKey != null && r.clickedKey === e, [, x] = K(0);
  we(() => {
    if (!d) return;
    const I = () => x((R) => R + 1);
    return window.addEventListener("hashchange", I), window.addEventListener("popstate", I), () => {
      window.removeEventListener("hashchange", I), window.removeEventListener("popstate", I);
    };
  }, [d]);
  const N = Ee(
    () => ({
      ...r,
      level: r.level + 1,
      openAncestors: () => {
        v(!0), r.openAncestors();
      }
    }),
    [r, v]
  );
  we(() => {
    b && t.length > 0 && N.openAncestors();
  }, []);
  const w = q(
    (I) => {
      if (f) {
        I.preventDefault();
        return;
      }
      const R = { text: a, value: i, path: d };
      [r.emit(R), n.onClick?.(R)].includes(!1) && I.preventDefault(), _ || r.setClickedKey(e), n.onSelectedChange?.(!0);
    },
    [f, a, i, d, r, n, _, e]
  ), $ = q(() => {
    f || (m || r.notifyOpened(e, t), v(!m));
  }, [f, m, r, e, t, v]), k = q(
    (I) => {
      I.key === "Enter" || I.key === " " ? (I.preventDefault(), c ? $() : I.target.click()) : I.key === "Escape" && m ? (I.preventDefault(), v(!1)) : I.key === "ArrowRight" && c && !m ? (I.preventDefault(), r.notifyOpened(e, t), v(!0)) : I.key === "ArrowLeft" && m && (I.preventDefault(), v(!1));
    },
    [c, $, m, v, r, e, t]
  ), P = c && r.showArrow ? /* @__PURE__ */ o(
    "span",
    {
      className: [Rt.caret, m ? Rt.open : null].filter(Boolean).join(" "),
      "aria-hidden": "true",
      children: /* @__PURE__ */ o(Te, { icon: "keyboard_arrow_down", size: 16 })
    }
  ) : null, A = n.template ?? /* @__PURE__ */ z(tt, { children: [
    /* @__PURE__ */ o(
      nk,
      {
        icon: n.icon,
        iconColor: n.iconColor,
        image: n.image,
        imageAlt: n.imageAlt
      }
    ),
    r.displayStyle === "icon" ? /* @__PURE__ */ o("span", { className: Rt.text, "aria-label": a, children: n.icon || n.image ? null : a.slice(0, 1) }) : /* @__PURE__ */ o("span", { className: Rt.text, children: a }),
    P
  ] }), L = `${r.baseId}-panel-${e}`, D = `${r.baseId}-trigger-${e}`, S = [
    Rt.trigger,
    f ? Rt.disabled : null,
    m ? Rt.expanded : null,
    E ? Rt.selected : null
  ].filter(Boolean).join(" "), T = r.level > 0 ? "menuitem" : void 0, M = c ? /* @__PURE__ */ o(
    "button",
    {
      type: "button",
      id: D,
      role: T,
      "aria-expanded": m,
      "aria-controls": L,
      "aria-disabled": f || void 0,
      disabled: f,
      tabIndex: f ? -1 : 0,
      className: S,
      onClick: $,
      onKeyDown: k,
      children: A
    }
  ) : d && !f ? /* @__PURE__ */ o(
    "a",
    {
      id: D,
      role: T,
      href: d,
      target: n.target,
      "aria-disabled": void 0,
      "aria-current": E ? "page" : void 0,
      tabIndex: 0,
      className: S,
      onClick: w,
      onKeyDown: k,
      children: A
    }
  ) : /* @__PURE__ */ o(
    "button",
    {
      type: "button",
      id: D,
      role: T,
      "aria-current": E ? "page" : void 0,
      "aria-disabled": f || void 0,
      disabled: f,
      tabIndex: f ? -1 : 0,
      className: S,
      onClick: w,
      onKeyDown: k,
      children: A
    }
  ), C = c ? r.renderMode === "server" && !m ? null : /* @__PURE__ */ o(
    "ul",
    {
      id: L,
      role: "menu",
      "aria-labelledby": D,
      className: Rt.submenu,
      hidden: r.renderMode === "client" && !m ? !0 : void 0,
      children: /* @__PURE__ */ o(To.Provider, { value: N, children: l.map((I, R) => /* @__PURE__ */ o(
        ws,
        {
          itemKey: `${e}-${R}`,
          ancestors: [...t, e],
          props: I.props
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
        C
      ]
    }
  );
}
function uO(e) {
  if (!An(To)) throw new Error("PanelMenuItem must be used inside <PanelMenu>");
  return /* @__PURE__ */ o(ws, { itemKey: e.text, ancestors: [], props: e });
}
function fO({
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
  const f = ft(), [p, g] = K(0), h = ae(/* @__PURE__ */ new Set()), [y, m] = K(null);
  we(() => {
    const N = () => m(null);
    return window.addEventListener("hashchange", N), window.addEventListener("popstate", N), () => {
      window.removeEventListener("hashchange", N), window.removeEventListener("popstate", N);
    };
  }, []);
  const v = q(
    (N) => d?.(N),
    [d]
  ), _ = q(
    (N, w) => {
      t || (h.current = /* @__PURE__ */ new Set([N, ...w]), g(($) => $ + 1));
    },
    [t]
  ), u = (N) => Array.from(
    N.querySelectorAll('button, a[href], [role="menuitem"]')
  ).filter(
    (w) => !w.hasAttribute("disabled") && w.getAttribute("aria-disabled") !== "true" && w.closest("[hidden]") == null
  ), b = (N) => {
    if (!(N.key === "Enter" || N.key === " ")) {
      if (N.key === "ArrowDown" || N.key === "ArrowUp") {
        const w = N.target, $ = u(N.currentTarget), k = $.indexOf(w);
        if (k === -1) return;
        N.preventDefault();
        const P = N.key === "ArrowDown" ? 1 : -1;
        $[(k + P + $.length) % $.length]?.focus();
      } else if (N.key === "Home" || N.key === "End") {
        const w = u(N.currentTarget);
        N.preventDefault(), (N.key === "Home" ? w[0] : w[w.length - 1])?.focus();
      }
    }
  }, E = Ee(
    () => ({
      baseId: f,
      multiple: t,
      displayStyle: n,
      showArrow: r,
      renderMode: i,
      match: a,
      level: 0,
      collapseSignal: p,
      collapseSkipRef: h,
      emit: v,
      notifyOpened: _,
      openAncestors: () => {
      },
      clickedKey: y,
      setClickedKey: m
    }),
    [
      f,
      t,
      n,
      r,
      i,
      a,
      p,
      v,
      _,
      y
    ]
  ), x = Ee(
    () => to.toArray(e).filter(qt),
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
        children: /* @__PURE__ */ o("ul", { className: Rt.list, role: "presentation", children: /* @__PURE__ */ o(To.Provider, { value: E, children: x.map((N, w) => /* @__PURE__ */ o(
          ws,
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
const rk = "_root_5numg_1", ok = "_trigger_5numg_7", sk = "_defaultTrigger_5numg_40", ak = "_avatar_5numg_46", lk = "_menu_5numg_58", ik = "_item_5numg_74", ck = "_disabled_5numg_88", dk = "_active_5numg_97", uk = "_icon_5numg_107", fk = "_text_5numg_114", Tn = {
  root: rk,
  trigger: ok,
  defaultTrigger: sk,
  avatar: ak,
  menu: lk,
  item: ik,
  disabled: ck,
  active: dk,
  icon: uk,
  text: fk
};
function pO({
  items: e,
  trigger: t,
  onClick: n,
  ariaLabel: r = "Profile menu",
  className: a
}) {
  const i = ft(), d = `${i}-menu`, s = ae(null), l = ae(null), [c, f] = K(!1), [p, g] = K(-1), h = t, y = e.map((x, N) => x.disabled ? -1 : N).filter((x) => x >= 0), m = q(
    (x) => {
      if (x.disabled) return;
      const N = {
        text: x.text,
        path: x.path
      };
      n?.(N), f(!1), l.current?.focus();
    },
    [n]
  ), v = q(() => {
    g(y[0] ?? -1), f(!0);
  }, [y]), _ = q(() => {
    f(!1), g(-1), l.current?.focus();
  }, []);
  we(() => {
    if (!c) return;
    const x = (N) => {
      s.current && !s.current.contains(N.target) && (f(!1), g(-1));
    };
    return document.addEventListener("mousedown", x), () => document.removeEventListener("mousedown", x);
  }, [c]), we(() => {
    if (!c) return;
    const x = (N) => {
      N.key === "Escape" && (N.preventDefault(), _());
    };
    return document.addEventListener("keydown", x), () => document.removeEventListener("keydown", x);
  }, [c, _]);
  const u = (x) => {
    if (y.length === 0) return;
    const N = y.indexOf(p), w = N === -1 ? 0 : (N + x + y.length) % y.length, $ = y[w];
    $ != null && g($);
  }, b = (x) => {
    if (!c) {
      (x.key === "ArrowDown" || x.key === "Enter" || x.key === " ") && (x.preventDefault(), v());
      return;
    }
    switch (x.key) {
      case "Escape":
        x.preventDefault(), _();
        break;
      case "ArrowDown":
        x.preventDefault(), u(1);
        break;
      case "ArrowUp":
        x.preventDefault(), u(-1);
        break;
      case "Home":
        x.preventDefault(), y[0] != null && g(y[0]);
        break;
      case "End":
        x.preventDefault(), y[y.length - 1] != null && g(y[y.length - 1]);
        break;
      case "Enter":
      case " ":
        if (x.preventDefault(), p >= 0) {
          const N = e[p];
          N && !N.disabled && m(N);
        }
        break;
      case "Tab":
        f(!1), g(-1);
        break;
    }
  }, E = (x) => {
    switch (x.key) {
      case "ArrowDown":
        x.preventDefault(), u(1);
        break;
      case "ArrowUp":
        x.preventDefault(), u(-1);
        break;
      case "Home":
        x.preventDefault(), y[0] != null && g(y[0]);
        break;
      case "End":
        x.preventDefault(), y[y.length - 1] != null && g(y[y.length - 1]);
        break;
      case "Enter":
      case " ":
        if (x.preventDefault(), p >= 0) {
          const N = e[p];
          N && !N.disabled && m(N);
        }
        break;
      case "Escape":
        x.preventDefault(), _();
        break;
      case "Tab":
        f(!1), g(-1);
        break;
    }
  };
  return /* @__PURE__ */ o(
    "div",
    {
      ref: s,
      className: [Tn.root, a].filter(Boolean).join(" "),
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
            className: Tn.trigger,
            onClick: () => c ? _() : v(),
            onKeyDown: b,
            children: h ?? /* @__PURE__ */ z("span", { className: Tn.defaultTrigger, children: [
              /* @__PURE__ */ o("span", { className: Tn.avatar, "aria-hidden": "true", children: "●" }),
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
            className: Tn.menu,
            onKeyDown: E,
            tabIndex: -1,
            children: e.map((x, N) => {
              const w = !!x.disabled, $ = N === p;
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
                      Tn.item,
                      $ ? Tn.active : null,
                      w ? Tn.disabled : null
                    ].filter(Boolean).join(" "),
                    onClick: () => {
                      w || m(x);
                    },
                    onMouseEnter: () => {
                      w || g(N);
                    },
                    children: [
                      x.icon ? /* @__PURE__ */ o("span", { className: Tn.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: x.icon, size: "sm" }) }) : null,
                      /* @__PURE__ */ o("span", { className: Tn.text, children: x.text })
                    ]
                  },
                  `${x.text}-${N}`
                )
              );
            })
          }
        ) : null
      ] })
    }
  );
}
const pk = "_root_1o8i4_1", hk = "_bottomRight_1o8i4_11", mk = "_bottomLeft_1o8i4_16", _k = "_topRight_1o8i4_21", gk = "_topLeft_1o8i4_26", yk = "_menu_1o8i4_50", bk = "_itemWrapper_1o8i4_93", xk = "_tooltip_1o8i4_99", vk = "_main_1o8i4_121", wk = "_mainIcon_1o8i4_149", kk = "_mainOpen_1o8i4_154", Nk = "_item_1o8i4_93", $k = "_disabled_1o8i4_186", Sk = "_itemIcon_1o8i4_193", Kt = {
  root: pk,
  bottomRight: hk,
  bottomLeft: mk,
  topRight: _k,
  topLeft: gk,
  menu: yk,
  itemWrapper: bk,
  tooltip: xk,
  main: vk,
  mainIcon: wk,
  mainOpen: kk,
  item: Nk,
  disabled: $k,
  itemIcon: Sk
};
function hO({
  items: e,
  position: t,
  icon: n = "add",
  onClick: r,
  ariaLabel: a = "Open menu",
  className: i
}) {
  const d = t ?? "bottom-right", l = `${ft()}-menu`, c = ae(null), f = ae(null), [p, g] = K(!1), h = q(
    (_) => {
      if (_.disabled) return;
      const u = { text: _.text, value: _.value };
      r?.(u), g(!1), f.current?.focus();
    },
    [r]
  );
  we(() => {
    if (!p) return;
    const _ = (u) => {
      c.current && !c.current.contains(u.target) && g(!1);
    };
    return document.addEventListener("mousedown", _), () => document.removeEventListener("mousedown", _);
  }, [p]), we(() => {
    if (!p) return;
    const _ = (u) => {
      u.key === "Escape" && (g(!1), f.current?.focus());
    };
    return document.addEventListener("keydown", _), () => document.removeEventListener("keydown", _);
  }, [p]);
  const y = d === "bottom-right" ? Kt.bottomRight : d === "bottom-left" ? Kt.bottomLeft : d === "top-right" ? Kt.topRight : Kt.topLeft, m = (_) => {
    !p && (_.key === "Enter" || _.key === " " || _.key === "ArrowDown" || _.key === "ArrowUp") ? (_.preventDefault(), g(!0)) : p && _.key === "Escape" && (_.preventDefault(), g(!1));
  }, v = (_) => {
    _.key === "Escape" && (_.preventDefault(), g(!1), f.current?.focus());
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
            onKeyDown: v,
            children: e.map((_, u) => {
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
                    onClick: () => h(_),
                    children: /* @__PURE__ */ o("span", { className: Kt.itemIcon, "aria-hidden": "true", children: _.icon ? /* @__PURE__ */ o(Te, { icon: _.icon, size: 18 }) : /* @__PURE__ */ o("span", { children: "•" }) })
                  }
                )
              ] }, `${_.text}-${u}`);
            })
          }
        ) : null,
        /* @__PURE__ */ o(
          "button",
          {
            ref: f,
            type: "button",
            className: Kt.main,
            "aria-haspopup": "menu",
            "aria-expanded": p,
            "aria-controls": l,
            "aria-label": a,
            onClick: () => g((_) => !_),
            onKeyDown: m,
            children: /* @__PURE__ */ o(
              "span",
              {
                "aria-hidden": "true",
                className: [Kt.mainIcon, p ? Kt.mainOpen : null].filter(Boolean).join(" "),
                children: /* @__PURE__ */ o(Te, { icon: n, size: 24 })
              }
            )
          }
        )
      ]
    }
  );
}
const Ok = "_root_1eyur_1", Ek = "_list_1eyur_5", Ck = "_item_1eyur_15", Tk = "_link_1eyur_22", Mk = "_linkButton_1eyur_23", Ak = "_current_1eyur_24", Dk = "_disabled_1eyur_68", Ik = "_icon_1eyur_74", zk = "_text_1eyur_81", Lk = "_separator_1eyur_85", gt = {
  root: Ok,
  list: Ek,
  item: Ck,
  link: Tk,
  linkButton: Mk,
  current: Ak,
  disabled: Dk,
  icon: Ik,
  text: zk,
  separator: Lk
};
function mO({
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
                d.icon ? /* @__PURE__ */ o("span", { className: gt.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: d.icon, size: "sm" }) }) : null,
                d.text
              ]
            }
          ) : d.path ? /* @__PURE__ */ z(
            "a",
            {
              href: d.path,
              className: gt.link,
              "aria-current": "page",
              onClick: (f) => {
                f.preventDefault(), i(d);
              },
              children: [
                d.icon ? /* @__PURE__ */ o("span", { className: gt.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: d.icon, size: "sm" }) }) : null,
                /* @__PURE__ */ o("span", { className: gt.text, children: d.text })
              ]
            }
          ) : /* @__PURE__ */ z("span", { className: gt.current, "aria-current": "page", children: [
            d.icon ? /* @__PURE__ */ o("span", { className: gt.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: d.icon, size: "sm" }) }) : null,
            d.text
          ] }) : c ? /* @__PURE__ */ z(
            "span",
            {
              className: [gt.link, gt.disabled].filter(Boolean).join(" "),
              "aria-disabled": "true",
              tabIndex: -1,
              children: [
                d.icon ? /* @__PURE__ */ o("span", { className: gt.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: d.icon, size: "sm" }) }) : null,
                /* @__PURE__ */ o("span", { className: gt.text, children: d.text })
              ]
            }
          ) : d.path ? /* @__PURE__ */ z(
            "a",
            {
              href: d.path,
              className: gt.link,
              onClick: (f) => {
                f.preventDefault(), i(d);
              },
              children: [
                d.icon ? /* @__PURE__ */ o("span", { className: gt.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: d.icon, size: "sm" }) }) : null,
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
                d.icon ? /* @__PURE__ */ o("span", { className: gt.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: d.icon, size: "sm" }) }) : null,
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
const Pk = "_link_tmy3k_1", Rk = {
  link: Pk
}, _O = ct(function({ children: t, icon: n, visible: r = !0, className: a, ...i }, d) {
  if (r === !1) return null;
  const s = /* @__PURE__ */ z(tt, { children: [
    n != null && /* @__PURE__ */ o(Te, { icon: n, "aria-hidden": "true" }),
    t
  ] }), l = [Rk.link, a].filter(Boolean).join(" ");
  if (i.href != null) {
    const { href: f, ...p } = i;
    return /* @__PURE__ */ o(
      "a",
      {
        ref: d,
        className: l,
        href: f,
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
}), jk = "_root_dnkuu_1", Bk = "_list_dnkuu_5", Fk = "_item_dnkuu_15", Hk = "_connector_dnkuu_21", Uk = "_connectorCompleted_dnkuu_30", qk = "_step_dnkuu_34", Wk = "_active_dnkuu_69", Kk = "_completed_dnkuu_75", Gk = "_circle_dnkuu_79", Vk = "_check_dnkuu_109", Yk = "_icon_dnkuu_114", Xk = "_number_dnkuu_119", Zk = "_text_dnkuu_124", Gt = {
  root: jk,
  list: Bk,
  item: Fk,
  connector: Hk,
  connectorCompleted: Uk,
  step: qk,
  active: Wk,
  completed: Kk,
  circle: Gk,
  check: Vk,
  icon: Yk,
  number: Xk,
  text: Zk
};
function gO({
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
  className: f
}) {
  const p = a ?? i ?? !1, g = t ?? n, h = g !== void 0, [y, m] = K(() => Math.min(Math.max(0, g ?? r), Math.max(0, e.length - 1))), _ = Math.min(
    Math.max(0, h ? g : y),
    Math.max(0, e.length - 1)
  ), u = ae(null), b = q(
    (N) => {
      const w = Math.min(
        Math.max(0, N),
        Math.max(0, e.length - 1)
      );
      h || m(w), (d ?? s ?? l)?.(w);
    },
    [h, d, s, l, e.length]
  ), E = q(
    (N, w) => !!(w.disabled || p && N > _ + 1),
    [p, _]
  ), x = (N) => {
    const w = Array.from(
      N.currentTarget.querySelectorAll("button[data-step]")
    ).filter((P) => P.getAttribute("aria-disabled") !== "true" && !P.disabled), $ = document.activeElement, k = $ ? w.indexOf($) : -1;
    if (N.key === "ArrowRight" || N.key === "ArrowDown") {
      if (N.preventDefault(), w.length === 0) return;
      const P = k === -1 ? 0 : (k + 1) % w.length, A = w[P];
      A && A.focus();
    } else if (N.key === "ArrowLeft" || N.key === "ArrowUp") {
      if (N.preventDefault(), w.length === 0) return;
      const P = k === -1 ? w.length - 1 : (k - 1 + w.length) % w.length, A = w[P];
      A && A.focus();
    } else N.key === "Home" ? (N.preventDefault(), w[0]?.focus()) : N.key === "End" && (N.preventDefault(), w[w.length - 1]?.focus());
  };
  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- Home/End and arrow keys are delegated to the step buttons inside this nav
    /* @__PURE__ */ o(
      "nav",
      {
        "aria-label": c,
        className: [Gt.root, f].filter(Boolean).join(" "),
        onKeyDown: x,
        children: /* @__PURE__ */ o("ol", { ref: u, className: Gt.list, children: e.map((N, w) => {
          const $ = w === _, k = w < _, P = E(w, N);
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
                "aria-disabled": P ? "true" : void 0,
                disabled: P,
                tabIndex: P ? -1 : 0,
                className: [
                  Gt.step,
                  $ ? Gt.active : null,
                  k ? Gt.completed : null,
                  P ? Gt.disabled : null
                ].filter(Boolean).join(" "),
                onClick: () => {
                  P || b(w);
                },
                children: [
                  /* @__PURE__ */ o("span", { className: Gt.circle, "aria-hidden": "true", children: k ? /* @__PURE__ */ o("span", { className: Gt.check, "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: "check", size: "sm" }) }) : N.icon ? /* @__PURE__ */ o("span", { className: Gt.icon, children: /* @__PURE__ */ o(Te, { icon: N.icon, size: 14 }) }) : /* @__PURE__ */ o("span", { className: Gt.number, children: w + 1 }) }),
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
const Jk = "_root_12hod_1", Qk = "_horizontal_12hod_13", e2 = "_vertical_12hod_17", t2 = "_pane_12hod_21", n2 = "_handle_12hod_31", r2 = "_handleHorizontal_12hod_51", o2 = "_handleVertical_12hod_57", s2 = "_handleGrip_12hod_63", a2 = "_handleCollapseHint_12hod_75", l2 = "_collapseBtn_12hod_79", i2 = "_collapseBtnCollapsed_12hod_109", pn = {
  root: Jk,
  horizontal: Qk,
  vertical: e2,
  pane: t2,
  handle: n2,
  handleHorizontal: r2,
  handleVertical: o2,
  handleGrip: s2,
  handleCollapseHint: a2,
  collapseBtn: l2,
  collapseBtnCollapsed: i2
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
function yO({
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
  const c = e ?? t ?? "horizontal", f = c === "horizontal", p = ae(null), g = q(() => {
    const T = n.length;
    if (T === 0) return [];
    const M = n.map((I) => I.size ? Gr(I.size, 100 / T) : 100 / T), C = M.reduce((I, R) => I + R, 0);
    return Math.abs(C - 100) > 0.01 && C > 0 ? M.map((I) => I / C * 100) : M;
  }, [n]), [h, y] = K(() => g()), [m, v] = K(
    () => n.map((T) => !!T.collapsed)
  ), _ = ae(h), [u, b] = K(n);
  n !== u && (b(n), v(n.map((T) => !!T.collapsed)));
  const E = q(
    () => n.map((T) => Gr(T.min, 0)),
    [n]
  ), x = q(
    () => n.map((T) => Gr(T.max, 100)),
    [n]
  ), N = q(
    (T, M) => {
      const C = { paneIndex: T, newSize: M, cancel: !1 };
      return (r ?? a)?.(C), !C.cancel;
    },
    [r, a]
  ), w = q(
    (T, M) => {
      const C = { paneIndex: T, collapse: M, cancel: !1 };
      return (i ?? d)?.(C), !C.cancel;
    },
    [i, d]
  ), $ = q(
    (T) => {
      const M = !m[T];
      w(T, M) && (M ? (_.current = [...h], v((C) => {
        const I = [...C];
        return I[T] !== void 0 && (I[T] = !0), I;
      }), y((C) => {
        const I = [...C], R = I[T] ?? 0, G = T < I.length - 1 ? T + 1 : T - 1;
        if (G >= 0 && G < I.length) {
          const te = I[G] ?? 0;
          I[G] = te + R, I[T] = 0;
        } else
          I[T] = 0;
        return I;
      })) : (v((C) => {
        const I = [...C];
        return I[T] !== void 0 && (I[T] = !1), I;
      }), y(() => {
        const C = [..._.current];
        return C.length !== n.length ? n.map(() => 100 / n.length) : C;
      })));
    },
    [m, h, n, w]
  ), k = ae(
    null
  ), P = q(
    (T, M, C) => {
      const I = p.current;
      if (!I) return null;
      const R = I.getBoundingClientRect();
      let G;
      if (f) {
        if (R.width === 0) return null;
        G = (M - R.left) / R.width * 100;
      } else {
        if (R.height === 0) return null;
        G = (C - R.top) / R.height * 100;
      }
      let te = 0;
      for (let F = 0; F < T; F++) {
        const H = h[F];
        H !== void 0 && (te += H);
      }
      return G - te;
    },
    [f, h]
  ), A = (T, M) => {
    M.preventDefault();
    const C = M.currentTarget;
    C.focus(), typeof C.setPointerCapture == "function" && C.setPointerCapture(M.pointerId), k.current = { handleIndex: T, pointerId: M.pointerId };
  }, L = (T) => {
    if (!k.current || k.current.pointerId !== T.pointerId)
      return;
    T.preventDefault();
    const M = k.current.handleIndex, C = P(M, T.clientX, T.clientY);
    if (C == null) return;
    const I = E(), R = x(), G = I[M] ?? 0, te = R[M] ?? 100, ne = M + 1, F = I[ne] ?? 0, H = R[ne] ?? 100, ie = h[M] ?? 0, Y = h[ne] ?? 0, V = ie + Y;
    if (V <= 0) return;
    let Z = Bn(C, G, te), _e = V - Z;
    if (_e < F) {
      if (_e = F, Z = V - _e, Z < G || Z > te) return;
    } else if (_e > H && (_e = H, Z = V - _e, Z < G || Z > te))
      return;
    Z = Bn(Z, G, te), _e = V - Z, N(M, Z) && y((oe) => {
      const ge = [...oe];
      return ge[M] = Z, ge[ne] = _e, ge;
    });
  }, D = (T) => {
    !k.current || k.current.pointerId !== T.pointerId || (k.current = null);
  }, S = (T, M) => {
    const C = E(), I = x(), R = T, G = T + 1, te = h[R] ?? 0, ne = h[G] ?? 0, F = te + ne;
    let H = 0;
    const ie = !!n[R]?.collapsible, Y = !!n[G]?.collapsible;
    if (f ? M.key === "ArrowLeft" ? H = -5 : M.key === "ArrowRight" && (H = 5) : M.key === "ArrowUp" ? H = -5 : M.key === "ArrowDown" && (H = 5), M.key === "Home") {
      M.preventDefault();
      let V = C[R] ?? 0, Z = F - V;
      if (Z = Bn(
        Z,
        C[G] ?? 0,
        I[G] ?? 100
      ), V = F - Z, V = Bn(V, C[R] ?? 0, I[R] ?? 100), !N(R, V)) return;
      y((_e) => {
        const oe = [..._e];
        return oe[R] = V, oe[G] = Z, oe;
      });
      return;
    }
    if (M.key === "End") {
      M.preventDefault();
      let V = I[R] ?? 100;
      V = Math.min(V, F - (C[G] ?? 0));
      let Z = F - V;
      if (Z = Bn(
        Z,
        C[G] ?? 0,
        I[G] ?? 100
      ), V = F - Z, V = Bn(V, C[R] ?? 0, I[R] ?? 100), !N(R, V)) return;
      y((_e) => {
        const oe = [..._e];
        return oe[R] = V, oe[G] = Z, oe;
      });
      return;
    }
    if ((M.key === "Enter" || M.key === " ") && (ie || Y)) {
      M.preventDefault(), $(ie ? R : G);
      return;
    }
    if (H !== 0) {
      M.preventDefault();
      let V = te + H, Z = F - V;
      const _e = C[R] ?? 0, oe = I[R] ?? 100, ge = C[G] ?? 0, J = I[G] ?? 100;
      if (V = Bn(V, _e, oe), Z = F - V, (Z < ge || Z > J) && (Z = Bn(Z, ge, J), V = F - Z, V = Bn(V, _e, oe), Z = F - V), !N(R, V)) return;
      y((xe) => {
        const ue = [...xe];
        return ue[R] = V, ue[G] = Z, ue;
      });
    }
  };
  return /* @__PURE__ */ o(
    "div",
    {
      ref: p,
      className: [
        pn.root,
        f ? pn.horizontal : pn.vertical,
        l
      ].filter(Boolean).join(" "),
      "aria-label": s,
      children: n.map((T, M) => {
        const C = !!m[M], I = C ? 0 : h[M] ?? 100 / n.length, R = C ? { display: "none" } : f ? {
          flexBasis: `${I}%`,
          flexGrow: 0,
          flexShrink: 0,
          overflow: "auto"
        } : {
          flexBasis: `${I}%`,
          flexGrow: 0,
          flexShrink: 0,
          overflow: "auto"
        }, G = Gr(T.min, 0), te = Gr(T.max, 100), ne = M < n.length - 1, F = !!n[M + 1]?.collapsible;
        return /* @__PURE__ */ z("div", { style: { display: "contents" }, children: [
          /* @__PURE__ */ z(
            "div",
            {
              role: "group",
              "aria-label": T.label ?? `Pane ${M + 1}`,
              className: pn.pane,
              style: R,
              "data-collapsed": C ? "true" : void 0,
              children: [
                C ? null : T.children,
                T.collapsible && !C ? /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    className: pn.collapseBtn,
                    "aria-label": `Collapse pane ${M + 1}`,
                    "aria-expanded": !C,
                    onClick: () => $(M),
                    children: f ? "◀" : "▲"
                  }
                ) : null,
                T.collapsible && C ? /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    className: pn.collapseBtn,
                    "aria-label": `Expand pane ${M + 1}`,
                    "aria-expanded": !C,
                    onClick: () => $(M),
                    children: f ? "▶" : "▼"
                  }
                ) : null
              ]
            }
          ),
          C && T.collapsible ? (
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
                children: f ? "▶" : "▼"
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
                "aria-valuemin": G,
                "aria-valuemax": te,
                "aria-valuenow": Math.round(I),
                "aria-label": `Resize handle ${M + 1}`,
                tabIndex: C || m[M + 1] ? -1 : 0,
                className: [
                  pn.handle,
                  f ? pn.handleHorizontal : pn.handleVertical
                ].filter(Boolean).join(" "),
                onPointerDown: (H) => A(M, H),
                onPointerMove: L,
                onPointerUp: D,
                onKeyDown: (H) => S(M, H),
                children: [
                  /* @__PURE__ */ o("span", { className: pn.handleGrip, "aria-hidden": "true" }),
                  (T.collapsible || F) && /* @__PURE__ */ o(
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
const c2 = "_root_1w3wd_1", d2 = "_list_1w3wd_5", u2 = "_vertical_1w3wd_14", f2 = "_horizontal_1w3wd_20", p2 = "_item_1w3wd_28", h2 = "_link_1w3wd_32", m2 = "_active_1w3wd_57", kr = {
  root: c2,
  list: d2,
  vertical: u2,
  horizontal: f2,
  item: p2,
  link: h2,
  active: m2
};
function bO({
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
  const c = t ?? n, f = r ?? a ?? "vertical", [p, g] = K(
    () => e[0]?.selector ?? null
  ), h = ae(p);
  we(() => {
    h.current = p;
  });
  const y = q(
    (m, v) => {
      if (g(m.selector), (i ?? d)?.({ text: m.text, selector: m.selector }), v) {
        try {
          v.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        } catch {
          v.scrollIntoView();
        }
        const u = v;
        u.getAttribute("tabindex") == null && u.tabIndex === -1 || u.tabIndex < 0 ? (u.getAttribute("tabindex"), u.setAttribute("tabindex", "-1"), u.focus({ preventScroll: !0 })) : u.focus({ preventScroll: !0 });
      }
    },
    [i, d]
  );
  return we(() => {
    if (e.length === 0) return;
    const v = (() => {
      if (c) {
        const x = document.querySelector(c);
        if (x) return x;
      }
      return window;
    })();
    let _ = null;
    const u = /* @__PURE__ */ new Map(), b = () => {
      let x = null, N = null;
      for (const $ of e) {
        const k = document.querySelector($.selector);
        if (!k) continue;
        u.set($.selector, k);
        const P = k.getBoundingClientRect();
        let A = P.top;
        if (v !== window) {
          const L = v.getBoundingClientRect();
          A = P.top - L.top;
        }
        A <= 80 ? (!N || A > N.el.getBoundingClientRect().top - (v !== window ? v.getBoundingClientRect().top : 0)) && (N = { sel: $.selector, el: k }) : (!x || A < x.top) && (x = { sel: $.selector, top: A });
      }
      const w = N?.sel ?? x?.sel ?? e[0]?.selector ?? null;
      w && w !== h.current && g(w);
    }, E = () => {
      b();
    };
    if (typeof IntersectionObserver < "u") {
      const x = v === window ? { root: null, rootMargin: "-20% 0px -70% 0px", threshold: 0 } : {
        root: v,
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
      }, x);
      for (const N of e) {
        const w = document.querySelector(N.selector);
        w && (_.observe(w), u.set(N.selector, w));
      }
    }
    return v === window ? (window.addEventListener("scroll", E, { passive: !0 }), b(), () => {
      window.removeEventListener("scroll", E), _?.disconnect();
    }) : (v.addEventListener("scroll", E, {
      passive: !0
    }), b(), () => {
      v.removeEventListener("scroll", E), _?.disconnect();
    });
  }, [e, c]), /* @__PURE__ */ o(
    "nav",
    {
      "aria-label": s,
      className: [kr.root, kr[f], l].filter(Boolean).join(" "),
      children: /* @__PURE__ */ o("ol", { className: kr.list, children: e.map((m) => {
        const v = m.selector === p;
        return /* @__PURE__ */ o("li", { className: kr.item, children: /* @__PURE__ */ o(
          "a",
          {
            href: m.selector.startsWith("#") || m.selector.startsWith(".") ? m.selector : `#${m.selector}`,
            className: [kr.link, v ? kr.active : null].filter(Boolean).join(" "),
            "aria-current": v ? "location" : void 0,
            onClick: (_) => {
              _.preventDefault();
              const u = document.querySelector(m.selector);
              y(m, u);
            },
            children: m.text
          }
        ) }, `${m.text}-${m.selector}`);
      }) })
    }
  );
}
const _2 = "_root_1bfit_1", g2 = "_viewport_1bfit_17", y2 = "_slide_1bfit_24", b2 = "_active_1bfit_33", x2 = "_arrow_1bfit_37", v2 = "_prev_1bfit_71", w2 = "_next_1bfit_75", k2 = "_pauseBtn_1bfit_79", N2 = "_indicators_1bfit_110", $2 = "_indicator_1bfit_110", S2 = "_indicatorActive_1bfit_145", hn = {
  root: _2,
  viewport: g2,
  slide: y2,
  active: b2,
  arrow: x2,
  prev: v2,
  next: w2,
  pauseBtn: k2,
  indicators: N2,
  indicator: $2,
  indicatorActive: S2
};
function xO({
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
  showArrows: f,
  ShowArrows: p,
  showIndicators: g,
  ShowIndicators: h,
  onChange: y,
  Change: m,
  ariaLabel: v = "Carousel",
  className: _
}) {
  const u = t ?? n, b = u !== void 0, [E, x] = K(() => Math.min(Math.max(0, u ?? r), Math.max(0, e.length - 1))), N = b ? u : E, w = e.length === 0 ? 0 : Math.min(Math.max(0, N), e.length - 1), $ = a ?? i ?? !1, k = d ?? s ?? 3e3, P = l ?? c ?? !0, A = f ?? p ?? !0, L = g ?? h ?? !0, [D, S] = K(!1), [T, M] = K(!1), C = D || T, I = ae(null), R = ft(), G = q(
    (oe) => {
      const ge = e.length === 0 ? 0 : (oe % e.length + e.length) % e.length;
      b || x(ge), (y ?? m)?.(ge);
    },
    [b, y, m, e.length]
  ), te = q(() => {
    G(w - 1);
  }, [G, w]), ne = q(() => {
    G(w + 1);
  }, [G, w]), F = q(
    (oe) => {
      G(oe);
    },
    [G]
  ), H = zo("(prefers-reduced-motion: reduce)");
  we(() => {
    if (!$ || C || H || e.length <= 1) return;
    const oe = setInterval(() => {
      G(w + 1);
    }, k);
    return () => clearInterval(oe);
  }, [
    $,
    C,
    H,
    k,
    w,
    G,
    e.length
  ]);
  const ie = (oe) => {
    e.length !== 0 && (oe.key === "ArrowLeft" ? (oe.preventDefault(), te()) : oe.key === "ArrowRight" ? (oe.preventDefault(), ne()) : oe.key === "Home" ? (oe.preventDefault(), F(0)) : oe.key === "End" && (oe.preventDefault(), F(e.length - 1)));
  }, Y = () => {
    P && $ && M(!0);
  }, V = () => {
    P && $ && M(!1);
  }, Z = () => {
    P && $ && M(!0);
  }, _e = () => {
    P && $ && M(!1);
  };
  return e.length === 0 ? null : (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- hover pause/play plus arrow-key handlers; this region is the carousel's keyboard control surface
    /* @__PURE__ */ z(
      "div",
      {
        ref: I,
        role: "region",
        "aria-roledescription": "carousel",
        "aria-label": v,
        tabIndex: 0,
        className: [hn.root, _].filter(Boolean).join(" "),
        onKeyDown: ie,
        onMouseEnter: Y,
        onMouseLeave: V,
        onFocusCapture: Z,
        onBlurCapture: _e,
        children: [
          /* @__PURE__ */ o("div", { id: R, className: hn.viewport, children: e.map((oe, ge) => {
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
                children: oe
              },
              ge
            );
          }) }),
          A && e.length > 1 ? /* @__PURE__ */ z(tt, { children: [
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
              "aria-label": D ? "Resume" : "Pause",
              "aria-pressed": D,
              onClick: () => S((oe) => !oe),
              children: D ? "▶" : "⏸"
            }
          ) : null,
          L && e.length > 1 ? /* @__PURE__ */ o(
            "div",
            {
              className: hn.indicators,
              role: "group",
              "aria-label": "Slide indicators",
              children: e.map((oe, ge) => {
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
const O2 = "_root_1aa5u_1", E2 = "_group_1aa5u_20", C2 = "_itemWrapper_1aa5u_30", T2 = "_treeitem_1aa5u_34", M2 = "_disabled_1aa5u_50", A2 = "_selected_1aa5u_60", D2 = "_caret_1aa5u_66", I2 = "_caretIcon_1aa5u_113", z2 = "_caretOpen_1aa5u_120", L2 = "_caretPlaceholder_1aa5u_124", P2 = "_label_1aa5u_130", R2 = "_loading_1aa5u_137", j2 = "_loadingRow_1aa5u_143", B2 = "_empty_1aa5u_149", F2 = "_checkbox_1aa5u_155", zt = {
  root: O2,
  group: E2,
  itemWrapper: C2,
  treeitem: T2,
  disabled: M2,
  selected: A2,
  caret: D2,
  caretIcon: I2,
  caretOpen: z2,
  caretPlaceholder: L2,
  label: P2,
  loading: R2,
  loadingRow: j2,
  empty: B2,
  checkbox: F2
};
function H2({
  indeterminate: e,
  ...t
}) {
  const n = ae(null);
  return we(() => {
    n.current && (n.current.indeterminate = e ?? !1);
  }, [e]), /* @__PURE__ */ o("input", { ref: n, type: "checkbox", ...t });
}
function vO({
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
  selectedItem: f,
  SelectedItem: p,
  selectedItems: g,
  SelectedItems: h,
  defaultSelectedItem: y,
  defaultSelectedItems: m,
  onChange: v,
  Change: _,
  onExpand: u,
  Expand: b,
  onCollapse: E,
  Collapse: x,
  loadChildData: N,
  LoadChildData: w,
  template: $,
  Template: k,
  itemTemplate: P,
  ItemTemplate: A,
  ariaLabel: L,
  AriaLabel: D,
  allowCheckBoxes: S = !1,
  checkedKeys: T,
  defaultCheckedKeys: M,
  onCheckedChange: C,
  allowCheckChildren: I = !0,
  className: R
}) {
  const G = Ee(() => e ?? t ?? [], [e, t]), te = n ?? r, ne = a ?? i ?? "text", F = d ?? s ?? "id", H = l ?? c ?? "single", ie = L ?? D ?? "Tree", Y = N ?? w, V = $ ?? k ?? P ?? A, Z = q(
    (ee) => {
      const ce = ee[F];
      return ce != null ? String(ce) : String(ee.id ?? "");
    },
    [F]
  ), _e = q(
    (ee) => {
      const ce = ee[ne];
      if (ce != null) return String(ce);
      const me = ee.text;
      return me != null ? String(me) : "";
    },
    [ne]
  ), oe = q(
    (ee) => {
      if (te) {
        const me = te(ee);
        if (me !== void 0) return me;
      }
      const ce = ee.children;
      if (Array.isArray(ce)) return ce;
    },
    [te]
  ), ge = q(
    (ee) => {
      const ce = /* @__PURE__ */ new Set(), me = (ve) => {
        for (const $e of ve) {
          const Ce = Z($e);
          $e.expanded && ce.add(Ce);
          const Ye = oe($e);
          Ye && Ye.length > 0 && me(Ye);
        }
      };
      return me(ee), ce;
    },
    [Z, oe]
  ), [J, xe] = K(
    () => ge(G)
  ), [ue, Ie] = K(
    () => /* @__PURE__ */ new Map()
  ), [Se, Pe] = K(() => /* @__PURE__ */ new Set()), Ve = f ?? p, Re = g ?? h, $t = H === "multiple" ? Re !== void 0 : Ve !== void 0, re = q(() => {
    if (H === "multiple") {
      if (m && m.length > 0)
        return new Set(m.map((me) => Z(me)));
      const ee = /* @__PURE__ */ new Set(), ce = (me) => {
        for (const ve of me) {
          ve.selected && ee.add(Z(ve));
          const $e = oe(ve);
          $e && ce($e);
        }
      };
      return ce(G), ee;
    } else {
      if (y) return /* @__PURE__ */ new Set([Z(y)]);
      let ee = null;
      const ce = (me) => {
        for (const ve of me) {
          if (ve.selected)
            return ee = Z(ve), !0;
          const $e = oe(ve);
          if ($e && ce($e)) return !0;
        }
        return !1;
      };
      return ce(G), ee ? /* @__PURE__ */ new Set([ee]) : /* @__PURE__ */ new Set();
    }
  }, [
    H,
    y,
    m,
    Z,
    oe,
    G
  ]), [Me, Qe] = K(
    () => re()
  ), qe = Ee(() => {
    if (H === "multiple") {
      if (Re !== void 0) {
        const ee = Re;
        return ee ? new Set(ee.map((ce) => Z(ce))) : /* @__PURE__ */ new Set();
      }
      return Me;
    } else {
      if (Ve !== void 0) {
        const ee = Ve;
        return ee ? /* @__PURE__ */ new Set([Z(ee)]) : /* @__PURE__ */ new Set();
      }
      return Me;
    }
  }, [
    H,
    Re,
    Ve,
    Me,
    Z
  ]), lt = q(
    (ee) => {
      let ce;
      const me = (ve) => {
        for (const $e of ve) {
          if (Z($e) === ee)
            return ce = $e, !0;
          const Ye = ue.get(Z($e)) ?? oe($e);
          if (Ye && me(Ye)) return !0;
        }
        return !1;
      };
      if (me(G), !ce) {
        for (const ve of ue.values())
          if (me(ve)) break;
      }
      return ce;
    },
    [G, ue, Z, oe]
  ), nt = q(() => {
    const ee = /* @__PURE__ */ new Map(), ce = (me) => {
      for (const ve of me) {
        const $e = Z(ve);
        ee.set($e, ve);
        const Ye = ue.get($e) ?? oe(ve);
        Ye && ce(Ye);
      }
    };
    return ce(G), ee;
  }, [G, ue, Z, oe]), rt = q(
    (ee) => {
      const ce = Z(ee);
      if (!ee.disabled)
        if (H === "multiple") {
          const ve = new Set(qe);
          ve.has(ce) ? ve.delete(ce) : ve.add(ce), $t || Qe(ve);
          const $e = v ?? _;
          if ($e) {
            const Ce = nt(), Ye = [];
            for (const Be of ve) {
              const ut = Ce.get(Be) ?? lt(Be);
              ut && Ye.push(ut);
            }
            $e({ item: ee, selectedItems: Ye });
          }
        } else if (!qe.has(ce) || qe.size !== 1 || !qe.has(ce)) {
          $t || Qe(/* @__PURE__ */ new Set([ce]));
          const $e = v ?? _;
          $e && $e({ item: ee, selectedItem: ee });
        } else {
          const $e = v ?? _;
          $e && $e({ item: ee, selectedItem: ee });
        }
    },
    [
      Z,
      H,
      qe,
      $t,
      v,
      _,
      nt,
      lt
    ]
  ), wt = q(
    async (ee) => {
      const ce = Z(ee);
      if (!!ee.disabled) return;
      const ve = J.has(ce), $e = u ?? b, Ce = E ?? x, Ye = oe(ee), ut = ue.get(ce) ?? Ye, Fe = !(ut !== void 0 && ut.length > 0) && Y != null;
      if (ve) {
        xe((ot) => {
          const pt = new Set(ot);
          return pt.delete(ce), pt;
        }), Ce?.({ item: ee });
        return;
      }
      if (Fe) {
        if (Se.has(ce)) return;
        Pe((ot) => {
          const pt = new Set(ot);
          return pt.add(ce), pt;
        });
        try {
          const pt = await Y(ee);
          Ie((Wt) => {
            const Bt = new Map(Wt);
            return Bt.set(ce, pt), Bt;
          }), xe((Wt) => {
            const Bt = new Set(Wt);
            return Bt.add(ce), Bt;
          }), $e?.({ item: ee });
        } catch {
        } finally {
          Pe((ot) => {
            const pt = new Set(ot);
            return pt.delete(ce), pt;
          });
        }
        return;
      }
      xe((ot) => {
        const pt = new Set(ot);
        return pt.add(ce), pt;
      }), $e?.({ item: ee });
    },
    [
      Z,
      J,
      oe,
      ue,
      Y,
      Se,
      u,
      b,
      E,
      x
    ]
  ), dt = Ee(() => {
    const ee = /* @__PURE__ */ new Map(), ce = /* @__PURE__ */ new Map(), me = /* @__PURE__ */ new Set(), ve = ($e, Ce) => {
      for (const Ye of $e) {
        const Be = Z(Ye);
        ee.has(Be) || ee.set(Be, []), ce.set(Be, Ce), Ye.disabled && me.add(Be);
        const bt = ue.get(Be) ?? oe(Ye);
        bt && bt.length > 0 && (ee.set(
          Be,
          bt.map((Fe) => Z(Fe))
        ), ve(bt, Be));
      }
    };
    return ve(G, null), { childrenOf: ee, parentOf: ce, disabledKeys: me };
  }, [G, ue, Z, oe]), kt = q(
    (ee) => {
      const ce = [], me = [...dt.childrenOf.get(ee) ?? []];
      for (; me.length > 0; ) {
        const ve = me.pop();
        ce.push(ve), me.push(...dt.childrenOf.get(ve) ?? []);
      }
      return ce;
    },
    [dt]
  ), [et, Dt] = K(
    () => new Set(M ?? [])
  ), le = Ee(
    () => T !== void 0 ? new Set(T) : et,
    [T, et]
  ), ze = q(
    (ee) => {
      const ce = dt.disabledKeys;
      return kt(ee).filter((me) => !ce.has(me));
    },
    [kt, dt]
  ), it = q(
    (ee) => {
      if (le.has(ee)) return !0;
      if (!S || !I) return !1;
      const ce = ze(ee);
      return ce.length > 0 && ce.every((me) => le.has(me));
    },
    [le, S, I, ze]
  ), Mt = q(
    (ee) => {
      if (!S || !I || le.has(ee))
        return !1;
      const ce = ze(ee);
      if (ce.length === 0) return !1;
      const me = ce.filter((ve) => le.has(ve)).length;
      return me > 0 && me < ce.length;
    },
    [le, S, I, ze]
  ), St = q(
    (ee) => {
      if (!S || ee.disabled) return;
      const ce = Z(ee), me = new Set(le);
      if (me.has(ce) || it(ce)) {
        if (me.delete(ce), I)
          for (const ve of ze(ce)) me.delete(ve);
      } else if (me.add(ce), I)
        for (const ve of ze(ce)) me.add(ve);
      T === void 0 && Dt(me), C?.([...me]);
    },
    [
      S,
      I,
      T,
      le,
      ze,
      Z,
      it,
      C
    ]
  ), j = Ee(() => {
    const ee = [], ce = (me, ve, $e) => {
      me.forEach((Ce, Ye) => {
        const Be = Z(Ce), ut = _e(Ce), bt = ue.get(Be) ?? oe(Ce);
        let Fe;
        ue.has(Be) ? Fe = ue.get(Be).length > 0 : bt !== void 0 ? Fe = bt.length > 0 : Y ? Fe = !0 : Fe = !1;
        const ot = J.has(Be), pt = !!Ce.disabled, Wt = me.length, Bt = Ye + 1;
        if (ee.push({
          item: Ce,
          key: Be,
          text: ut,
          level: ve,
          posInSet: Bt,
          setSize: Wt,
          hasChildren: Fe,
          expanded: ot,
          parentKey: $e,
          disabled: pt
        }), Fe && ot) {
          const _n = ue.get(Be) ?? bt;
          _n && _n.length > 0 && ce(_n, ve + 1, Be);
        }
      });
    };
    return ce(G, 1, null), ee;
  }, [
    G,
    Z,
    _e,
    oe,
    ue,
    J,
    Y
  ]), [Q, be] = K(
    () => j[0]?.key ?? null
  ), Oe = ae(""), ye = ae(null), U = ae(null), [fe, je] = K({
    key: Q,
    nodes: j
  });
  if (fe.key !== Q || fe.nodes !== j) {
    if (je({ key: Q, nodes: j }), !Q && j.length > 0) {
      const ee = j[0];
      ee && be(ee.key);
    } else if (Q && !j.some((ee) => ee.key === Q)) {
      const ee = j[0];
      be(ee ? ee.key : null);
    }
  }
  we(() => {
    if (Q) {
      const ee = U.current?.querySelector(
        `[data-key="${CSS.escape(Q)}"]`
      );
      let ce = null;
      ee || (ce = U.current?.querySelector(
        `[data-key="${Q}"]`
      ) ?? null);
      const me = ee ?? ce;
      me && document.activeElement !== me && U.current?.contains(document.activeElement) && me.focus();
    }
  }, [Q]);
  const De = q((ee) => {
    be(ee), requestAnimationFrame(() => {
      const ce = typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(ee) : ee;
      let me = U.current?.querySelector(
        `[data-key="${ce}"]`
      );
      me || (me = U.current?.querySelector(`[data-key="${ee}"]`) ?? null), me?.focus();
    });
  }, []), Ze = q(
    (ee) => j.find((me) => me.key === ee)?.parentKey ?? null,
    [j]
  ), ht = q(
    (ee) => {
      if (j.length === 0) return;
      const ce = Q ? j.findIndex(($e) => $e.key === Q) : -1, me = ce >= 0 ? j[ce] : void 0;
      let ve = null;
      if (ee.key === "ArrowDown") {
        if (ee.preventDefault(), ce === -1)
          ve = j[0]?.key ?? null;
        else {
          const $e = (ce + 1) % j.length, Ce = j[$e];
          Ce && (ve = Ce.key);
        }
        ve && De(ve);
        return;
      }
      if (ee.key === "ArrowUp") {
        if (ee.preventDefault(), ce === -1) {
          const $e = j[j.length - 1];
          $e && (ve = $e.key);
        } else {
          const $e = (ce - 1 + j.length) % j.length, Ce = j[$e];
          Ce && (ve = Ce.key);
        }
        ve && De(ve);
        return;
      }
      if (ee.key === "ArrowRight") {
        if (ee.preventDefault(), !me) return;
        if (me.hasChildren && !me.expanded)
          wt(me.item);
        else if (me.hasChildren && me.expanded) {
          const $e = ce + 1, Ce = j[$e];
          Ce && Ce.parentKey === me.key && De(Ce.key);
        }
        return;
      }
      if (ee.key === "ArrowLeft") {
        if (ee.preventDefault(), !me) return;
        if (me.hasChildren && me.expanded)
          wt(me.item);
        else {
          const $e = Ze(me.key);
          $e && De($e);
        }
        return;
      }
      if (ee.key === "Home") {
        ee.preventDefault();
        const $e = j[0];
        $e && De($e.key);
        return;
      }
      if (ee.key === "End") {
        ee.preventDefault();
        const $e = j[j.length - 1];
        $e && De($e.key);
        return;
      }
      if (ee.key === "Enter" || ee.key === " ") {
        if (ee.key === " " && ee.target?.tagName === "INPUT" || (ee.preventDefault(), !me)) return;
        if (ee.key === " " && S) {
          const $e = lt(me.key);
          $e && St($e);
          return;
        }
        rt(me.item);
        return;
      }
      if (ee.key.length === 1 && /^[a-zA-Z0-9]$/.test(ee.key)) {
        ee.preventDefault();
        const $e = (Oe.current + ee.key).toLowerCase();
        Oe.current = $e, ye.current && clearTimeout(ye.current), ye.current = setTimeout(() => {
          Oe.current = "";
        }, 500);
        const Ce = ce >= 0 ? ce + 1 : 0, ut = [...j, ...j].slice(Ce, Ce + j.length).find((bt) => bt.text.toLowerCase().startsWith($e));
        ut && De(ut.key);
        return;
      }
    },
    [
      j,
      Q,
      De,
      wt,
      rt,
      Ze,
      S,
      St,
      lt
    ]
  ), dn = q(() => {
    if (!Q && j.length > 0) {
      const ee = j[0];
      ee && be(ee.key);
    }
  }, [Q, j]), kn = (ee, ce, me) => /* @__PURE__ */ o("ul", { role: "group", className: zt.group, children: ee.map((ve, $e) => {
    const Ce = Z(ve), Ye = _e(ve), Be = ue.get(Ce) ?? oe(ve);
    let ut;
    ue.has(Ce) ? ut = ue.get(Ce).length > 0 : Be !== void 0 ? ut = Be.length > 0 : Y ? ut = !0 : ut = !1;
    const bt = J.has(Ce), Fe = qe.has(Ce), ot = !!ve.disabled, pt = Se.has(Ce), Wt = Q === Ce, Bt = ee.length, _n = $e + 1, fr = V ? V(ve) : Ye, pr = S ? {
      checked: it(Ce),
      indeterminate: Mt(Ce)
    } : null;
    return /* @__PURE__ */ z("li", { role: "none", className: zt.itemWrapper, children: [
      /* @__PURE__ */ z(
        "div",
        {
          role: "treeitem",
          "data-key": Ce,
          tabIndex: Wt ? 0 : -1,
          "aria-expanded": ut ? bt : void 0,
          "aria-selected": Fe,
          "aria-level": ce,
          "aria-setsize": Bt,
          "aria-posinset": _n,
          "aria-disabled": ot || void 0,
          "aria-busy": pt || void 0,
          className: [
            zt.treeitem,
            Fe ? zt.selected : null,
            ot ? zt.disabled : null,
            Wt ? zt.focused : null
          ].filter(Boolean).join(" "),
          onClick: () => {
            De(Ce), ot || rt(ve);
          },
          onFocus: () => be(Ce),
          children: [
            S ? /* @__PURE__ */ o(
              H2,
              {
                className: zt.checkbox,
                checked: pr?.checked ?? !1,
                indeterminate: pr?.indeterminate ?? !1,
                disabled: ot,
                "aria-label": `Select ${Ye}`,
                onClick: (qn) => qn.stopPropagation(),
                onChange: () => St(ve)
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
                onClick: (qn) => {
                  qn.stopPropagation(), De(Ce), wt(ve);
                },
                children: /* @__PURE__ */ o(
                  "span",
                  {
                    "aria-hidden": "true",
                    className: [
                      zt.caretIcon,
                      bt ? zt.caretOpen : null
                    ].filter(Boolean).join(" "),
                    children: /* @__PURE__ */ o(Te, { icon: "chevron_right", size: 10 })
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
            /* @__PURE__ */ o("span", { className: zt.label, children: fr }),
            pt ? /* @__PURE__ */ o("span", { className: zt.loading, "aria-hidden": "true", children: "…" }) : null
          ]
        }
      ),
      ut && bt ? pt ? /* @__PURE__ */ o("div", { className: zt.loadingRow, "aria-busy": "true", children: "Loading…" }) : Be && Be.length > 0 ? kn(Be, ce + 1) : ue.has(Ce) && ue.get(Ce).length > 0 ? kn(
        ue.get(Ce),
        ce + 1
      ) : (Be && Be.length === 0, null) : null
    ] }, Ce);
  }) });
  return /* @__PURE__ */ o(
    "div",
    {
      ref: U,
      role: "tree",
      "aria-label": ie,
      "aria-multiselectable": H === "multiple" || void 0,
      tabIndex: 0,
      className: [zt.root, R].filter(Boolean).join(" "),
      onKeyDown: ht,
      onFocus: dn,
      children: G.length === 0 ? /* @__PURE__ */ o("div", { className: zt.empty, children: "No items" }) : kn(G, 1)
    }
  );
}
const U2 = "_root_10fdq_1", q2 = "_panel_10fdq_8", W2 = "_header_10fdq_19", K2 = "_listbox_10fdq_28", G2 = "_option_10fdq_42", V2 = "_disabled_10fdq_57", Y2 = "_active_10fdq_66", X2 = "_selected_10fdq_70", Z2 = "_empty_10fdq_86", J2 = "_controls_10fdq_93", Q2 = "_reorder_10fdq_102", eN = "_btn_10fdq_110", st = {
  root: U2,
  panel: q2,
  header: W2,
  listbox: K2,
  option: G2,
  disabled: V2,
  active: Y2,
  selected: X2,
  empty: Z2,
  controls: J2,
  reorder: Q2,
  btn: eN
};
function Lt(e, t) {
  const n = e[t];
  return n != null ? String(n) : String(e.id ?? "");
}
function wo(e) {
  const t = e.text;
  return t != null ? String(t) : String(e.id ?? "");
}
function wO({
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
  onSourceChange: f,
  SourceChange: p,
  onTargetChange: g,
  TargetChange: h,
  keyProperty: y,
  KeyProperty: m,
  onMove: v,
  Move: _,
  ariaLabel: u,
  AriaLabel: b,
  className: E
}) {
  const x = y ?? m ?? "id", N = u ?? b ?? "PickList", w = e ?? t ?? a ?? i ?? l ?? c ?? [], $ = n ?? r ?? d ?? s ?? [], [k, P] = K(() => [
    ...w
  ]), [A, L] = K(() => [
    ...$
  ]), D = e ?? t ?? a ?? i ?? l ?? c, [S, T] = K(D);
  D !== S && (T(D), D !== void 0 && P([...D]));
  const M = n ?? r ?? d ?? s, [C, I] = K(M);
  M !== C && (I(M), M !== void 0 && L([...M]));
  const [R, G] = K(
    () => /* @__PURE__ */ new Set()
  ), [te, ne] = K(
    () => /* @__PURE__ */ new Set()
  ), [F, H] = K(() => {
    const j = w.findIndex((Q) => !Q.disabled);
    return j >= 0 ? j : 0;
  }), [ie, Y] = K(() => {
    const j = $.findIndex((Q) => !Q.disabled);
    return j >= 0 ? j : 0;
  }), V = Ee(
    () => k.map((j, Q) => j.disabled ? -1 : Q).filter((j) => j >= 0),
    [k]
  ), Z = Ee(
    () => A.map((j, Q) => j.disabled ? -1 : Q).filter((j) => j >= 0),
    [A]
  ), _e = {
    active: F,
    len: k.length,
    idxs: V
  }, [oe, ge] = K(_e);
  if (oe.active !== _e.active || oe.len !== _e.len || oe.idxs !== _e.idxs) {
    if (ge(_e), F >= k.length) {
      const j = V[V.length - 1];
      H(j ?? 0);
    } else if (k.length > 0 && V.length > 0 && !V.includes(F)) {
      const j = V[0];
      j !== void 0 && H(j);
    }
  }
  const J = {
    active: ie,
    len: A.length,
    idxs: Z
  }, [xe, ue] = K(J);
  if (xe.active !== J.active || xe.len !== J.len || xe.idxs !== J.idxs) {
    if (ue(J), ie >= A.length) {
      const j = Z[Z.length - 1];
      Y(j ?? 0);
    } else if (A.length > 0 && Z.length > 0 && !Z.includes(ie)) {
      const j = Z[0];
      j !== void 0 && Y(j);
    }
  }
  const [Ie, Se] = K({
    items: k,
    key: x
  });
  (Ie.items !== k || Ie.key !== x) && (Se({ items: k, key: x }), G((j) => {
    const Q = /* @__PURE__ */ new Set();
    for (const be of j)
      k.some(
        (ye) => Lt(ye, x) === be && !ye.disabled
      ) && Q.add(be);
    return Q.size === j.size ? j : Q;
  }));
  const [Pe, Ve] = K({
    items: A,
    key: x
  });
  (Pe.items !== A || Pe.key !== x) && (Ve({ items: A, key: x }), ne((j) => {
    const Q = /* @__PURE__ */ new Set();
    for (const be of j)
      A.some(
        (ye) => Lt(ye, x) === be && !ye.disabled
      ) && Q.add(be);
    return Q.size === j.size ? j : Q;
  }));
  const Re = q(
    (j) => {
      (f ?? p)?.(j);
    },
    [f, p]
  ), at = q(
    (j) => {
      (g ?? h)?.(j);
    },
    [g, h]
  ), Ue = q(
    (j) => {
      (v ?? _)?.(j);
    },
    [v, _]
  ), $t = q(
    (j) => {
      const Q = k[j];
      if (!Q || Q.disabled) return;
      const be = Lt(Q, x);
      G((Oe) => {
        const ye = new Set(Oe);
        return ye.has(be) ? ye.delete(be) : ye.add(be), ye;
      }), H(j);
    },
    [k, x]
  ), re = q(
    (j) => {
      const Q = A[j];
      if (!Q || Q.disabled) return;
      const be = Lt(Q, x);
      ne((Oe) => {
        const ye = new Set(Oe);
        return ye.has(be) ? ye.delete(be) : ye.add(be), ye;
      }), Y(j);
    },
    [A, x]
  ), Me = q(() => {
    const j = [], Q = [];
    for (const U of k) {
      const fe = Lt(U, x);
      R.has(fe) && !U.disabled ? j.push(U) : Q.push(U);
    }
    if (j.length === 0) return;
    const be = Q, Oe = [...A, ...j];
    P(be), L(Oe), G(/* @__PURE__ */ new Set());
    const ye = new Set(j.map((U) => Lt(U, x)));
    ne(ye), Re(be), at(Oe), Ue({
      source: be,
      target: Oe,
      moved: j,
      direction: "toTarget"
    });
  }, [
    k,
    A,
    R,
    x,
    Re,
    at,
    Ue
  ]), Qe = q(() => {
    const j = [], Q = [];
    for (const U of A) {
      const fe = Lt(U, x);
      te.has(fe) && !U.disabled ? j.push(U) : Q.push(U);
    }
    if (j.length === 0) return;
    const be = Q, Oe = [...k, ...j];
    L(be), P(Oe), ne(/* @__PURE__ */ new Set());
    const ye = new Set(j.map((U) => Lt(U, x)));
    G(ye), Re(Oe), at(be), Ue({
      source: Oe,
      target: be,
      moved: j,
      direction: "toSource"
    });
  }, [
    k,
    A,
    te,
    x,
    Re,
    at,
    Ue
  ]), qe = q(() => {
    const j = k.filter((Oe) => !Oe.disabled);
    if (j.length === 0) return;
    const Q = k.filter((Oe) => !!Oe.disabled), be = [...A, ...j];
    P(Q), L(be), G(/* @__PURE__ */ new Set()), Re(Q), at(be), Ue({
      source: Q,
      target: be,
      moved: j,
      direction: "allToTarget"
    });
  }, [k, A, Re, at, Ue]), lt = q(() => {
    const j = A.filter((Oe) => !Oe.disabled);
    if (j.length === 0) return;
    const Q = A.filter((Oe) => !!Oe.disabled), be = [...k, ...j];
    L(Q), P(be), ne(/* @__PURE__ */ new Set()), Re(be), at(Q), Ue({
      source: be,
      target: Q,
      moved: j,
      direction: "allToSource"
    });
  }, [k, A, Re, at, Ue]), nt = q(() => {
    if (te.size === 0) return;
    const j = [...A], Q = te, be = [];
    for (let ye = 1; ye < j.length; ye++) {
      const U = j[ye], fe = j[ye - 1];
      if (!U || !fe) continue;
      const je = Lt(U, x), De = Lt(fe, x);
      Q.has(je) && !Q.has(De) && !U.disabled && !fe.disabled && (j[ye - 1] = U, j[ye] = fe, be.push(U));
    }
    if (be.length === 0) return;
    L(j), at(j), Ue({ source: k, target: j, moved: be, direction: "up" });
    const Oe = Array.from(Q)[0];
    if (Oe) {
      const ye = j.findIndex(
        (U) => Lt(U, x) === Oe
      );
      ye >= 0 && Y(ye);
    }
  }, [
    A,
    te,
    x,
    k,
    at,
    Ue
  ]), rt = q(() => {
    if (te.size === 0) return;
    const j = [...A], Q = te, be = [];
    for (let ye = j.length - 2; ye >= 0; ye--) {
      const U = j[ye], fe = j[ye + 1];
      if (!U || !fe) continue;
      const je = Lt(U, x), De = Lt(fe, x);
      Q.has(je) && !Q.has(De) && !U.disabled && !fe.disabled && (j[ye] = fe, j[ye + 1] = U, be.push(U));
    }
    if (be.length === 0) return;
    L(j), at(j), Ue({ source: k, target: j, moved: be, direction: "down" });
    const Oe = Array.from(Q)[0];
    if (Oe) {
      const ye = j.findIndex(
        (U) => Lt(U, x) === Oe
      );
      ye >= 0 && Y(ye);
    }
  }, [
    A,
    te,
    x,
    k,
    at,
    Ue
  ]), wt = R.size > 0, dt = te.size > 0, kt = ae(""), et = ae(
    null
  ), Dt = ae(""), le = ae(
    null
  ), ze = q(
    (j) => {
      if (k.length === 0) return;
      const Q = V;
      if (Q.length === 0) return;
      const be = Q.includes(F) ? F : Q[0] ?? 0;
      let Oe = -1;
      if (j.key === "ArrowDown") {
        j.preventDefault();
        const ye = Q.indexOf(be);
        Oe = Q[(ye + 1) % Q.length] ?? Q[0] ?? 0;
      } else if (j.key === "ArrowUp") {
        j.preventDefault();
        const ye = Q.indexOf(be);
        Oe = Q[(ye - 1 + Q.length) % Q.length] ?? Q[0] ?? 0;
      } else if (j.key === "Home")
        j.preventDefault(), Oe = Q[0] ?? 0;
      else if (j.key === "End")
        j.preventDefault(), Oe = Q[Q.length - 1] ?? 0;
      else if (j.key === "Enter" || j.key === " ") {
        j.preventDefault(), $t(be);
        return;
      } else if (/^[a-zA-Z0-9]$/.test(j.key)) {
        j.preventDefault();
        const ye = (kt.current + j.key).toLowerCase();
        kt.current = ye, et.current && clearTimeout(et.current), et.current = setTimeout(() => {
          kt.current = "";
        }, 500);
        const U = [...Q, ...Q], fe = Q.indexOf(be) + 1, je = U.slice(fe).find(
          (De) => wo(k[De]).toLowerCase().startsWith(ye)
        );
        je != null && H(je);
        return;
      }
      Oe >= 0 && H(Oe);
    },
    [k, V, F, $t]
  ), it = q(
    (j) => {
      if (A.length === 0) return;
      const Q = Z;
      if (Q.length === 0) return;
      const be = Q.includes(ie) ? ie : Q[0] ?? 0;
      let Oe = -1;
      if (j.key === "ArrowDown") {
        j.preventDefault();
        const ye = Q.indexOf(be);
        Oe = Q[(ye + 1) % Q.length] ?? Q[0] ?? 0;
      } else if (j.key === "ArrowUp") {
        j.preventDefault();
        const ye = Q.indexOf(be);
        Oe = Q[(ye - 1 + Q.length) % Q.length] ?? Q[0] ?? 0;
      } else if (j.key === "Home")
        j.preventDefault(), Oe = Q[0] ?? 0;
      else if (j.key === "End")
        j.preventDefault(), Oe = Q[Q.length - 1] ?? 0;
      else if (j.key === "Enter" || j.key === " ") {
        j.preventDefault(), re(be);
        return;
      } else if (/^[a-zA-Z0-9]$/.test(j.key)) {
        j.preventDefault();
        const ye = (Dt.current + j.key).toLowerCase();
        Dt.current = ye, le.current && clearTimeout(le.current), le.current = setTimeout(() => {
          Dt.current = "";
        }, 500);
        const U = [...Q, ...Q], fe = Q.indexOf(be) + 1, je = U.slice(fe).find(
          (De) => wo(A[De]).toLowerCase().startsWith(ye)
        );
        je != null && Y(je);
        return;
      }
      Oe >= 0 && Y(Oe);
    },
    [A, Z, ie, re]
  ), Mt = ae(null), St = ae(null);
  return /* @__PURE__ */ z(
    "div",
    {
      className: [st.root, E].filter(Boolean).join(" "),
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
              ) : k.map((j, Q) => {
                const be = Lt(j, x), Oe = R.has(be), ye = Q === F, U = !!j.disabled;
                return (
                  // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- Enter/Space handled by handleSourceKeyDown on the list container
                  /* @__PURE__ */ o(
                    "div",
                    {
                      role: "option",
                      "aria-selected": Oe,
                      "aria-disabled": U || void 0,
                      tabIndex: -1,
                      "data-active": ye || void 0,
                      className: [
                        st.option,
                        Oe ? st.selected : null,
                        ye ? st.active : null,
                        U ? st.disabled : null
                      ].filter(Boolean).join(" "),
                      onClick: () => $t(Q),
                      children: wo(j)
                    },
                    be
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
              "aria-disabled": k.filter((j) => !j.disabled).length === 0 || void 0,
              disabled: k.filter((j) => !j.disabled).length === 0,
              onClick: qe,
              children: "»"
            }
          ),
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: st.btn,
              "aria-label": "Move all",
              "aria-disabled": k.filter((j) => !j.disabled).length === 0 || void 0,
              disabled: k.filter((j) => !j.disabled).length === 0,
              onClick: qe,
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
              "aria-disabled": A.filter((j) => !j.disabled).length === 0 || void 0,
              disabled: A.filter((j) => !j.disabled).length === 0,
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
              children: A.length === 0 ? (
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
              ) : A.map((j, Q) => {
                const be = Lt(j, x), Oe = te.has(be), ye = Q === ie, U = !!j.disabled;
                return (
                  // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- Enter/Space handled by handleTargetKeyDown on the list container
                  /* @__PURE__ */ o(
                    "div",
                    {
                      role: "option",
                      "aria-selected": Oe,
                      "aria-disabled": U || void 0,
                      tabIndex: -1,
                      "data-active": ye || void 0,
                      className: [
                        st.option,
                        Oe ? st.selected : null,
                        ye ? st.active : null,
                        U ? st.disabled : null
                      ].filter(Boolean).join(" "),
                      onClick: () => re(Q),
                      children: wo(j)
                    },
                    be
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
                children: /* @__PURE__ */ o(Te, { icon: "keyboard_arrow_up", size: "sm" })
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
                children: /* @__PURE__ */ o(Te, { icon: "keyboard_arrow_down", size: "sm" })
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const tN = "_root_1qxsp_1", nN = "_header_1qxsp_8", rN = "_title_1qxsp_15", oN = "_navBtn_1qxsp_20", sN = "_resources_1qxsp_39", aN = "_resource_1qxsp_39", lN = "_grid_1qxsp_50", iN = "_timeCol_1qxsp_55", cN = "_timeCell_1qxsp_61", dN = "_dayCol_1qxsp_66", uN = "_dayHeader_1qxsp_73", fN = "_slot_1qxsp_81", pN = "_event_1qxsp_91", Vt = {
  root: tN,
  header: nN,
  title: rN,
  navBtn: oN,
  resources: sN,
  resource: aN,
  grid: lN,
  timeCol: iN,
  timeCell: cN,
  dayCol: dN,
  dayHeader: uN,
  slot: fN,
  event: pN
};
function Sa(e) {
  return e.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
function kO({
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
  const [c, f] = K(
    n ?? /* @__PURE__ */ new Date()
  ), p = n ?? c, g = (m) => {
    n || f(m), r?.(m);
  }, h = t === "day" ? [p] : t === "week" ? Array.from({ length: 7 }, (m, v) => {
    const _ = new Date(p);
    return _.setDate(p.getDate() - p.getDay() + v), _;
  }) : Array.from({ length: 30 }, (m, v) => {
    const _ = new Date(p);
    return _.setDate(1 + v), _;
  }), y = Array.from({ length: 12 }, (m, v) => 8 + v);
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
                const m = new Date(p);
                m.setDate(m.getDate() - 7), g(m);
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
                const m = new Date(p);
                m.setDate(m.getDate() + 7), g(m);
              },
              children: "›"
            }
          )
        ] }),
        a && /* @__PURE__ */ o("div", { className: Vt.resources, children: a.map((m) => /* @__PURE__ */ o("div", { className: Vt.resource, children: m.name }, m.id)) }),
        /* @__PURE__ */ z("div", { className: Vt.grid, role: "presentation", children: [
          /* @__PURE__ */ o("div", { className: Vt.timeCol, role: "presentation", children: y.map((m) => /* @__PURE__ */ z("div", { className: Vt.timeCell, children: [
            m,
            ":00"
          ] }, m)) }),
          h.map((m) => (
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- day-level create affordance for the pointer; hour slots refine it and event buttons inside are the keyboard path
            /* @__PURE__ */ z(
              "div",
              {
                className: Vt.dayCol,
                role: "group",
                title: m.toLocaleDateString(),
                onClick: () => d?.({ date: m }),
                "aria-label": m.toLocaleDateString(),
                children: [
                  /* @__PURE__ */ o("div", { className: Vt.dayHeader, children: m.toLocaleDateString(void 0, {
                    weekday: "short",
                    month: "short",
                    day: "numeric"
                  }) }),
                  y.map((v) => (
                    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- hour slots refine the day-column click for the mouse; event buttons inside are native buttons
                    /* @__PURE__ */ o(
                      "div",
                      {
                        className: Vt.slot,
                        tabIndex: -1,
                        onClick: (_) => {
                          _.stopPropagation();
                          const u = new Date(m);
                          u.setHours(v), d?.({ date: u });
                        }
                      },
                      v
                    )
                  )),
                  e.filter((v) => v.start.toDateString() === m.toDateString()).map((v) => /* @__PURE__ */ o(
                    "button",
                    {
                      type: "button",
                      className: Vt.event,
                      "aria-label": `${v.title} ${Sa(v.start)} - ${Sa(v.end)}`,
                      "aria-pressed": !1,
                      onClick: () => i?.({ event: v }),
                      children: v.title
                    },
                    v.id
                  ))
                ]
              },
              m.toISOString()
            )
          ))
        ] })
      ]
    }
  );
}
const hN = "_root_dj5ne_1", mN = "_header_dj5ne_8", _N = "_headerCell_dj5ne_15", gN = "_timeline_dj5ne_21", yN = "_row_dj5ne_26", bN = "_taskName_dj5ne_32", xN = "_timelineCell_dj5ne_37", vN = "_bar_dj5ne_43", wN = "_progress_dj5ne_56", kN = "_dep_dj5ne_61", Mn = {
  root: hN,
  header: mN,
  headerCell: _N,
  timeline: gN,
  row: yN,
  taskName: bN,
  timelineCell: xN,
  bar: vN,
  progress: wN,
  dep: kN
};
function NO({
  tasks: e,
  view: t = "week",
  onTaskClick: n,
  ariaLabel: r = "Gantt",
  className: a
}) {
  const [i, d] = K(null);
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
const NN = "_root_4b64f_1", $N = "_fields_4b64f_6", SN = "_chip_4b64f_13", ON = "_table_4b64f_35", EN = "_totalRow_4b64f_55", CN = "_total_4b64f_55", Nr = {
  root: NN,
  fields: $N,
  chip: SN,
  table: ON,
  totalRow: EN,
  total: CN
}, TN = {
  Sum: (e) => e.reduce((t, n) => t + n, 0),
  Average: (e) => e.length ? e.reduce((t, n) => t + n, 0) / e.length : 0,
  Count: (e) => e.length,
  Min: (e) => Math.min(...e),
  Max: (e) => Math.max(...e),
  First: (e) => e[0] ?? 0,
  Last: (e) => e[e.length - 1] ?? 0
};
function MN(e) {
  return Number.isInteger(e) ? String(e) : e.toFixed(2);
}
function $O({
  data: e,
  rowFields: t = [],
  columnFields: n = [],
  aggregateFields: r = [],
  onFieldsChange: a,
  ariaLabel: i = "Pivot table",
  className: d
}) {
  const s = t, l = n, c = r, f = (u, b, E) => {
    const x = u === "row" ? s.filter(($) => $.property !== b) : s, N = u === "col" ? l.filter(($) => $.property !== b) : l, w = u === "agg" ? c.filter(($) => !($.property === b && $.aggregate === E)) : c;
    a?.({
      rowFields: x,
      columnFields: N,
      aggregateFields: w
    });
  }, p = (u, b) => b.length === 0 ? "" : b.length === 1 ? String(u[b[0].property]) : b.map(
    (E) => String(u[E.property]).replace(/\\/g, "\\\\").split("").join("\\x01")
  ).join(""), g = [
    ...new Set(s.length ? e.map((u) => p(u, s)) : [""])
  ].sort(), h = [
    ...new Set(l.length ? e.map((u) => p(u, l)) : [""])
  ].sort(), y = (u, b) => e.filter(
    (E) => (u == null || p(E, s) === u) && (b == null || p(E, l) === b)
  ), m = (u, b) => {
    if (b.aggregate === "Count") return u.length;
    const E = u.map((x) => Number(x[b.property])).filter((x) => !Number.isNaN(x));
    return E.length ? TN[b.aggregate](E) : 0;
  }, v = (u) => {
    const b = c.length > 1;
    return c.map((E) => {
      const x = MN(m(u, E));
      return b ? `${x} (${E.aggregate})` : x;
    }).join(", ");
  }, _ = (u, b, E, x) => /* @__PURE__ */ z(
    "button",
    {
      type: "button",
      className: Nr.chip,
      "aria-label": `Remove ${u} field ${E}`,
      onClick: () => f(u, b, x),
      children: [
        E,
        x ? ` (${x})` : ""
      ]
    },
    `${u}-${E}-${x ?? ""}`
  );
  return /* @__PURE__ */ z("div", { className: [Nr.root, d].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ z("div", { className: Nr.fields, children: [
      s.map((u) => _("row", u.property, u.title ?? u.property)),
      l.map((u) => _("col", u.property, u.title ?? u.property)),
      c.map(
        (u) => _("agg", u.property, u.title ?? u.property, u.aggregate)
      )
    ] }),
    /* @__PURE__ */ z("table", { className: Nr.table, role: "grid", "aria-label": i, children: [
      /* @__PURE__ */ o("thead", { children: /* @__PURE__ */ z("tr", { children: [
        /* @__PURE__ */ o("th", { scope: "col", children: s.map((u) => u.title ?? u.property).join(" / ") || "Total" }),
        h.map((u) => /* @__PURE__ */ o("th", { scope: "col", children: u || "—" }, u)),
        /* @__PURE__ */ o("th", { scope: "col", children: "Total" })
      ] }) }),
      /* @__PURE__ */ z("tbody", { children: [
        g.map((u) => /* @__PURE__ */ z("tr", { children: [
          /* @__PURE__ */ o("th", { scope: "row", children: u || "—" }),
          h.map((b) => /* @__PURE__ */ o(
            "td",
            {
              title: c.length ? v(y(u, b)) : void 0,
              children: c.length ? v(y(u, b)) : ""
            },
            b
          )),
          /* @__PURE__ */ o("td", { className: Nr.total, children: c.length ? v(y(u)) : "" })
        ] }, u)),
        /* @__PURE__ */ z("tr", { className: Nr.totalRow, children: [
          /* @__PURE__ */ o("th", { scope: "row", children: "Total" }),
          h.map((u) => /* @__PURE__ */ o("td", { children: c.length ? v(y(void 0, u)) : "" }, u)),
          /* @__PURE__ */ o("td", { children: c.length ? v(e) : "" })
        ] })
      ] })
    ] })
  ] });
}
const AN = "_root_1r7co_1", DN = "_reverse_1r7co_10", IN = "_item_1r7co_14", zN = "_marker_1r7co_35", LN = "_body_1r7co_46", PN = "_label_1r7co_50", RN = "_content_1r7co_56", ar = {
  root: AN,
  reverse: DN,
  item: IN,
  marker: zN,
  body: LN,
  label: PN,
  content: RN
};
function SO({
  items: e,
  reverse: t = !1,
  ariaLabel: n = "Timeline",
  className: r
}) {
  const a = t ? [...e].reverse() : e;
  return /* @__PURE__ */ o(
    "ol",
    {
      className: [ar.root, t ? ar.reverse : "", r].filter(Boolean).join(" "),
      "aria-label": n,
      children: a.map((i, d) => /* @__PURE__ */ z("li", { className: ar.item, children: [
        /* @__PURE__ */ o("span", { className: ar.marker, "aria-hidden": "true" }),
        /* @__PURE__ */ z("div", { className: ar.body, children: [
          /* @__PURE__ */ o("div", { className: ar.label, children: i.label }),
          i.content !== void 0 && /* @__PURE__ */ o("div", { className: ar.content, children: i.content })
        ] })
      ] }, d))
    }
  );
}
const jN = "_root_rm4d8_1", BN = "_header_rm4d8_13", FN = "_headCell_rm4d8_22", HN = "_row_rm4d8_32", UN = "_cell_rm4d8_37", Vr = {
  root: jN,
  header: BN,
  headCell: FN,
  row: HN,
  cell: UN
};
function OO({
  count: e,
  rowHeight: t = 40,
  height: n = 320,
  loadData: r,
  columns: a = [],
  ariaLabel: i = "Virtual grid",
  className: d
}) {
  const [s, l] = K(
    /* @__PURE__ */ new Map()
  ), [c, f] = K(0), p = ae(/* @__PURE__ */ new Set()), g = Math.ceil(n / t), h = Math.max(0, Math.floor(c / t) - 3), y = Math.min(e, h + g + 6), m = q(
    (_, u) => {
      let b = !1;
      for (let E = _; E < u; E++)
        !s.has(E) && !p.current.has(E) && (b = !0);
      if (b) {
        for (let E = _; E < u; E++) p.current.add(E);
        r({ skip: _, top: u }).then((E) => {
          l((x) => {
            const N = new Map(x);
            return E.forEach((w, $) => N.set(_ + $, w)), N;
          });
          for (let x = _; x < u; x++) p.current.delete(x);
        });
      }
    },
    [s, r]
  );
  we(() => {
    m(h, y);
  }, [h, y, m]);
  const v = [];
  for (let _ = h; _ < y; _++) {
    const u = s.get(_) ?? {};
    v.push(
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
              children: String(u[b.property] ?? "")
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
      onScroll: (_) => f(_.target.scrollTop),
      onKeyDown: (_) => {
        const u = _.currentTarget;
        _.key === "ArrowDown" ? (_.preventDefault(), u.scrollTop += t) : _.key === "ArrowUp" ? (_.preventDefault(), u.scrollTop -= t) : _.key === "PageDown" ? (_.preventDefault(), u.scrollTop += n) : _.key === "PageUp" && (_.preventDefault(), u.scrollTop -= n);
      },
      children: [
        /* @__PURE__ */ o("div", { style: { height: h * t }, "aria-hidden": "true" }),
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
        v,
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
    constructor(s, l, c, f) {
      if (this.version = s, this.errorCorrectionLevel = l, s < t.MIN_VERSION || s > t.MAX_VERSION)
        throw new RangeError("Version value out of range");
      if (f < -1 || f > 7) throw new RangeError("Mask value out of range");
      this.size = s * 4 + 17;
      let p = [];
      for (let h = 0; h < this.size; h++) p.push(!1);
      for (let h = 0; h < this.size; h++)
        this.modules.push(p.slice()), this.isFunction.push(p.slice());
      this.drawFunctionPatterns();
      const g = this.addEccAndInterleave(c);
      if (this.drawCodewords(g), f == -1) {
        let h = 1e9;
        for (let y = 0; y < 8; y++) {
          this.applyMask(y), this.drawFormatBits(y);
          const m = this.getPenaltyScore();
          m < h && (f = y, h = m), this.applyMask(y);
        }
      }
      a(0 <= f && f <= 7), this.mask = f, this.applyMask(f), this.drawFormatBits(f), this.isFunction = [];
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
    static encodeSegments(s, l, c = 1, f = 40, p = -1, g = !0) {
      if (!(t.MIN_VERSION <= c && c <= f && f <= t.MAX_VERSION) || p < -1 || p > 7)
        throw new RangeError("Invalid value");
      let h, y;
      for (h = c; ; h++) {
        const u = t.getNumDataCodewords(h, l) * 8, b = i.getTotalBits(s, h);
        if (b <= u) {
          y = b;
          break;
        }
        if (h >= f)
          throw new RangeError("Data too long");
      }
      for (const u of [
        t.Ecc.MEDIUM,
        t.Ecc.QUARTILE,
        t.Ecc.HIGH
      ])
        g && y <= t.getNumDataCodewords(h, u) * 8 && (l = u);
      let m = [];
      for (const u of s) {
        n(u.mode.modeBits, 4, m), n(u.numChars, u.mode.numCharCountBits(h), m);
        for (const b of u.getData()) m.push(b);
      }
      a(m.length == y);
      const v = t.getNumDataCodewords(h, l) * 8;
      a(m.length <= v), n(0, Math.min(4, v - m.length), m), n(0, (8 - m.length % 8) % 8, m), a(m.length % 8 == 0);
      for (let u = 236; m.length < v; u ^= 253)
        n(u, 8, m);
      let _ = [];
      for (; _.length * 8 < m.length; ) _.push(0);
      return m.forEach(
        (u, b) => _[b >>> 3] |= u << 7 - (b & 7)
      ), new t(h, l, _, p);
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
        for (let f = 0; f < l; f++)
          c == 0 && f == 0 || c == 0 && f == l - 1 || c == l - 1 && f == 0 || this.drawAlignmentPattern(s[c], s[f]);
      this.drawFormatBits(0), this.drawVersion();
    }
    // Draws two copies of the format bits (with its own error correction code)
    // based on the given mask and this object's error correction level field.
    drawFormatBits(s) {
      const l = this.errorCorrectionLevel.formatBits << 3 | s;
      let c = l;
      for (let p = 0; p < 10; p++) c = c << 1 ^ (c >>> 9) * 1335;
      const f = (l << 10 | c) ^ 21522;
      a(f >>> 15 == 0);
      for (let p = 0; p <= 5; p++)
        this.setFunctionModule(8, p, r(f, p));
      this.setFunctionModule(8, 7, r(f, 6)), this.setFunctionModule(8, 8, r(f, 7)), this.setFunctionModule(7, 8, r(f, 8));
      for (let p = 9; p < 15; p++)
        this.setFunctionModule(14 - p, 8, r(f, p));
      for (let p = 0; p < 8; p++)
        this.setFunctionModule(this.size - 1 - p, 8, r(f, p));
      for (let p = 8; p < 15; p++)
        this.setFunctionModule(8, this.size - 15 + p, r(f, p));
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
        const f = r(l, c), p = this.size - 11 + c % 3, g = Math.floor(c / 3);
        this.setFunctionModule(p, g, f), this.setFunctionModule(g, p, f);
      }
    }
    // Draws a 9*9 finder pattern including the border separator,
    // with the center module at (x, y). Modules can be out of bounds.
    drawFinderPattern(s, l) {
      for (let c = -4; c <= 4; c++)
        for (let f = -4; f <= 4; f++) {
          const p = Math.max(Math.abs(f), Math.abs(c)), g = s + f, h = l + c;
          0 <= g && g < this.size && 0 <= h && h < this.size && this.setFunctionModule(g, h, p != 2 && p != 4);
        }
    }
    // Draws a 5*5 alignment pattern, with the center module
    // at (x, y). All modules must be in bounds.
    drawAlignmentPattern(s, l) {
      for (let c = -2; c <= 2; c++)
        for (let f = -2; f <= 2; f++)
          this.setFunctionModule(
            s + f,
            l + c,
            Math.max(Math.abs(f), Math.abs(c)) != 1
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
      const f = t.NUM_ERROR_CORRECTION_BLOCKS[c.ordinal][l], p = t.ECC_CODEWORDS_PER_BLOCK[c.ordinal][l], g = Math.floor(
        t.getNumRawDataModules(l) / 8
      ), h = f - g % f, y = Math.floor(g / f);
      let m = [];
      const v = t.reedSolomonComputeDivisor(p);
      for (let u = 0, b = 0; u < f; u++) {
        let E = s.slice(
          b,
          b + y - p + (u < h ? 0 : 1)
        );
        b += E.length;
        const x = t.reedSolomonComputeRemainder(E, v);
        u < h && E.push(0), m.push(E.concat(x));
      }
      let _ = [];
      for (let u = 0; u < m[0].length; u++)
        m.forEach((b, E) => {
          (u != y - p || E >= h) && _.push(b[u]);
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
        for (let f = 0; f < this.size; f++)
          for (let p = 0; p < 2; p++) {
            const g = c - p, y = (c + 1 & 2) == 0 ? this.size - 1 - f : f;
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
          let f;
          switch (s) {
            case 0:
              f = (c + l) % 2 == 0;
              break;
            case 1:
              f = l % 2 == 0;
              break;
            case 2:
              f = c % 3 == 0;
              break;
            case 3:
              f = (c + l) % 3 == 0;
              break;
            case 4:
              f = (Math.floor(c / 3) + Math.floor(l / 2)) % 2 == 0;
              break;
            case 5:
              f = c * l % 2 + c * l % 3 == 0;
              break;
            case 6:
              f = (c * l % 2 + c * l % 3) % 2 == 0;
              break;
            case 7:
              f = ((c + l) % 2 + c * l % 3) % 2 == 0;
              break;
            default:
              throw new Error("Unreachable");
          }
          !this.isFunction[l][c] && f && (this.modules[l][c] = !this.modules[l][c]);
        }
    }
    // Calculates and returns the penalty score based on state of this QR Code's current modules.
    // This is used by the automatic mask choice algorithm to find the mask pattern that yields the lowest score.
    getPenaltyScore() {
      let s = 0;
      for (let p = 0; p < this.size; p++) {
        let g = !1, h = 0, y = [0, 0, 0, 0, 0, 0, 0];
        for (let m = 0; m < this.size; m++)
          this.modules[p][m] == g ? (h++, h == 5 ? s += t.PENALTY_N1 : h > 5 && s++) : (this.finderPenaltyAddHistory(h, y), g || (s += this.finderPenaltyCountPatterns(y) * t.PENALTY_N3), g = this.modules[p][m], h = 1);
        s += this.finderPenaltyTerminateAndCount(g, h, y) * t.PENALTY_N3;
      }
      for (let p = 0; p < this.size; p++) {
        let g = !1, h = 0, y = [0, 0, 0, 0, 0, 0, 0];
        for (let m = 0; m < this.size; m++)
          this.modules[m][p] == g ? (h++, h == 5 ? s += t.PENALTY_N1 : h > 5 && s++) : (this.finderPenaltyAddHistory(h, y), g || (s += this.finderPenaltyCountPatterns(y) * t.PENALTY_N3), g = this.modules[m][p], h = 1);
        s += this.finderPenaltyTerminateAndCount(g, h, y) * t.PENALTY_N3;
      }
      for (let p = 0; p < this.size - 1; p++)
        for (let g = 0; g < this.size - 1; g++) {
          const h = this.modules[p][g];
          h == this.modules[p][g + 1] && h == this.modules[p + 1][g] && h == this.modules[p + 1][g + 1] && (s += t.PENALTY_N2);
        }
      let l = 0;
      for (const p of this.modules)
        l = p.reduce((g, h) => g + (h ? 1 : 0), l);
      const c = this.size * this.size, f = Math.ceil(Math.abs(l * 20 - c * 10) / c) - 1;
      return a(0 <= f && f <= 9), s += f * t.PENALTY_N4, a(0 <= s && s <= 2568888), s;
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
        for (let f = this.size - 7; c.length < s; f -= l)
          c.splice(1, 0, f);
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
      for (let f = 0; f < s - 1; f++) l.push(0);
      l.push(1);
      let c = 1;
      for (let f = 0; f < s; f++) {
        for (let p = 0; p < l.length; p++)
          l[p] = t.reedSolomonMultiply(l[p], c), p + 1 < l.length && (l[p] ^= l[p + 1]);
        c = t.reedSolomonMultiply(c, 2);
      }
      return l;
    }
    // Returns the Reed-Solomon error correction codeword for the given data and divisor polynomials.
    static reedSolomonComputeRemainder(s, l) {
      let c = l.map((f) => 0);
      for (const f of s) {
        const p = f ^ c.shift();
        c.push(0), l.forEach(
          (g, h) => c[h] ^= t.reedSolomonMultiply(g, p)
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
      for (let f = 7; f >= 0; f--)
        c = c << 1 ^ (c >>> 7) * 285, c ^= (l >>> f & 1) * s;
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
        const f = Math.min(s.length - c, 3);
        n(parseInt(s.substring(c, c + f), 10), f * 3 + 1, l), c += f;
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
        let f = i.ALPHANUMERIC_CHARSET.indexOf(s.charAt(c)) * 45;
        f += i.ALPHANUMERIC_CHARSET.indexOf(s.charAt(c + 1)), n(f, 11, l);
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
      for (const f of s) {
        const p = f.mode.numCharCountBits(l);
        if (f.numChars >= 1 << p) return 1 / 0;
        c += 4 + p + f.bitData.length;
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
const qN = "_root_1leml_1", WN = {
  root: qN
}, KN = {
  low: wn.QrCode.Ecc.LOW,
  medium: wn.QrCode.Ecc.MEDIUM,
  quartile: wn.QrCode.Ecc.QUARTILE,
  high: wn.QrCode.Ecc.HIGH
};
function EO({
  value: e,
  size: t = 128,
  render: n = "svg",
  errorCorrection: r = "medium",
  margin: a = 4,
  ariaLabel: i,
  className: d,
  onError: s
}) {
  const l = i ?? `QR code for ${e}`, c = ae(null), f = zo("(prefers-color-scheme: dark)"), [p, g] = K(
    () => document.documentElement.dataset.theme ?? null
  );
  we(() => {
    const E = document.documentElement, x = new MutationObserver(() => {
      g(E.dataset.theme ?? null);
    });
    return x.observe(E, {
      attributes: !0,
      attributeFilter: ["data-theme"]
    }), () => x.disconnect();
  }, []);
  const h = Ee(() => {
    try {
      return wn.QrCode.encodeText(e, KN[r]);
    } catch {
      return null;
    }
  }, [e, r]), y = ae(null);
  we(() => {
    if (h !== null) {
      y.current = null;
      return;
    }
    const E = `[QRCode] value too long to encode (${e.length} chars)`;
    (y.current?.value !== e || y.current?.onError !== s) && (y.current = { value: e, onError: s }, s?.(E));
  }, [h, e, s]);
  const m = Math.max(0, Math.floor(a)), v = [WN.root, d].filter(Boolean).join(" ");
  if (we(() => {
    if (n !== "canvas" || h === null) return;
    const E = c.current, x = E?.getContext("2d");
    if (!E || !x) return;
    const N = getComputedStyle(E), w = N.getPropertyValue("--dx-text-color").trim() || "#000", $ = N.getPropertyValue("--dx-surface-color").trim() || "#fff";
    GN(x, h, t, m, w, $);
  }, [n, h, t, m, f, p]), h === null)
    return /* @__PURE__ */ o("div", { className: v, role: "img", "aria-label": l, "data-qr-error": "true" });
  const _ = h.size + m * 2, u = t / _;
  if (n === "canvas")
    return /* @__PURE__ */ o(
      "canvas",
      {
        ref: c,
        className: v,
        width: t,
        height: t,
        role: "img",
        "aria-label": l,
        "data-value": e
      }
    );
  const b = [];
  for (let E = 0; E < h.size; E++)
    for (let x = 0; x < h.size; x++)
      h.getModule(x, E) && b.push(
        /* @__PURE__ */ o(
          "rect",
          {
            x: (x + m) * u,
            y: (E + m) * u,
            width: u + 0.5,
            height: u + 0.5
          },
          `${x}-${E}`
        )
      );
  return /* @__PURE__ */ z(
    "svg",
    {
      className: v,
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
function GN(e, t, n, r, a, i) {
  const d = n / (t.size + r * 2);
  e.fillStyle = i, e.fillRect(0, 0, n, n), e.fillStyle = a;
  for (let s = 0; s < t.size; s++)
    for (let l = 0; l < t.size; l++)
      t.getModule(l, s) && e.fillRect((l + r) * d, (s + r) * d, d + 0.5, d + 0.5);
}
const VN = "_root_1v9la_1", YN = "_value_1v9la_9", Oa = {
  root: VN,
  value: YN
}, Ea = [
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
], Ca = 104, XN = 106;
function ZN(e) {
  const t = [Ca];
  for (let r = 0; r < e.length; r++) {
    const a = e.charCodeAt(r);
    t.push(a >= 32 && a <= 126 ? a - 32 : 0);
  }
  let n = Ca;
  for (let r = 1; r < t.length; r++) n += r * t[r];
  return t.push(n % 103, XN), t;
}
function CO({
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
    for (const f of ZN(e)) {
      const p = Ea[f] ?? Ea[0];
      for (let g = 0; g < p.length; g++) {
        const h = Number(p[g]);
        g % 2 === 0 && l.push({ x: c, w: h }), c += h;
      }
    }
    return { modules: l, total: c };
  }, [e]);
  return /* @__PURE__ */ z("span", { className: [Oa.root, i].filter(Boolean).join(" "), children: [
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
    r && /* @__PURE__ */ o("span", { className: Oa.value, children: e })
  ] });
}
const JN = "_root_16i43_1", QN = "_svg_16i43_10", e$ = "_gridline_16i43_15", t$ = "_tickLabel_16i43_21", n$ = "_axisTitle_16i43_27", r$ = "_dataLabel_16i43_34", o$ = "_gaugeValue_16i43_40", s$ = "_legend_16i43_47", a$ = "_legendItem_16i43_55", l$ = "_swatch_16i43_63", i$ = "_tooltip_16i43_70", c$ = "_visuallyHidden_16i43_84", Je = {
  root: JN,
  svg: QN,
  gridline: e$,
  tickLabel: t$,
  axisTitle: n$,
  dataLabel: r$,
  gaugeValue: o$,
  legend: s$,
  legendItem: a$,
  swatch: l$,
  tooltip: i$,
  visuallyHidden: c$
}, Mo = [
  "var(--dx-palette-0-color)",
  "var(--dx-palette-1-color)",
  "var(--dx-palette-2-color)",
  "var(--dx-palette-3-color)",
  "var(--dx-palette-4-color)",
  "var(--dx-palette-5-color)"
];
function nl(e, t) {
  return e.color ?? Mo[t % Mo.length];
}
const rl = /* @__PURE__ */ new Set([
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
]), d$ = /* @__PURE__ */ new Set([...rl, "heatmap"]), u$ = /* @__PURE__ */ new Set(["bar", "column", "area"]);
function f$(e) {
  const t = Math.pow(10, Math.floor(Math.log10(e))), n = e / t;
  return (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * t;
}
const p$ = 100, h$ = (e) => Math.max(1, Math.ceil(Math.abs(e) / p$));
function m$(e, t, n, r = 4) {
  const a = t - e || 1, i = n ?? f$(a / Math.max(1, r)), d = Math.floor(e / i) * i, s = Math.ceil(t / i) * i, l = Math.round((s - d) / i), c = [];
  for (let f = 0; f <= l; f++)
    c.push(Number((d + f * i).toFixed(6)));
  return { min: d, max: s, step: i, ticks: c };
}
function Ao(e) {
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
function Lo(e, t, n, r, a) {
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
function ol(e) {
  if (e != null)
    return typeof e == "string" ? e : e.join(" ");
}
function jt(e, t) {
  return e.percent ? `${e.fmt(t)}%` : e.fmt(t);
}
const _$ = /* @__PURE__ */ new Set([
  "line",
  "area",
  "bar",
  "column",
  "scatter",
  "bubble"
]);
function g$(e, t, n) {
  if (t.source)
    return e.series.find(
      (a, i) => i !== n && a.title === t.source
    ) ?? null;
  for (let r = n - 1; r >= 0; r--) {
    const a = e.series[r];
    if (a && _$.has(a.type)) return a;
  }
  return null;
}
function y$(e, t, n, r) {
  const a = g$(e, t, n);
  if (!a) return null;
  const i = Ao(a).filter((f) => !Number.isNaN(f.val));
  if (i.length === 0) return null;
  const d = i.map((f) => f.cat);
  let s;
  if (t.type === "trendline") {
    const f = i.length, p = i.map((u, b) => b), g = i.map((u) => u.val), h = p.reduce((u, b) => u + b, 0) / f, y = g.reduce((u, b) => u + b, 0) / f;
    let m = 0, v = 0;
    for (let u = 0; u < f; u++)
      m += (p[u] - h) * (g[u] - y), v += (p[u] - h) * (p[u] - h);
    const _ = v === 0 ? 0 : m / v;
    s = d.map((u, b) => ({
      cat: u,
      val: y + _ * (b - h)
    }));
  } else {
    const f = Math.max(1, Math.floor(t.period ?? 3));
    s = i.map((p, g) => {
      if (g + 1 < f) return null;
      const h = i.slice(g + 1 - f, g + 1);
      return {
        cat: p.cat,
        val: h.reduce((y, m) => y + m.val, 0) / f
      };
    }).filter((p) => p != null);
  }
  if (s.length === 0) return null;
  const l = {
    ...t,
    stack: void 0,
    categoryProperty: "__cat",
    valueProperty: "__val",
    data: s.map((f, p) => ({
      __cat: f.cat,
      __val: f.val,
      __item: i[p + (i.length - s.length)]?.item
    })),
    markers: { ...t.markers ?? {}, visible: t.markers?.visible ?? !1 }
  }, c = Ao(l).map((f) => ({
    ...f,
    item: f.item.__item ?? f.item
  }));
  return sl(e, l, n, c, r);
}
function b$(e, t, n) {
  if (n.length === 0) return null;
  const { xFor: r, yFor: a, categories: i } = e, d = new Map(i.map((p, g) => [p, g])), s = n.map((p) => {
    const g = d.get(p.cat) ?? 0, h = p.min, y = p.max;
    return typeof h != "number" || Number.isNaN(h) || typeof y != "number" || Number.isNaN(y) ? null : { x: r(g), lo: a(h), hi: a(y) };
  });
  if (s.some((p) => p == null)) return null;
  const l = s.map((p) => `L ${p.x} ${p.hi}`).join(" "), c = [...s].reverse().map((p) => `L ${p.x} ${p.lo}`).join(" "), f = s[0];
  return /* @__PURE__ */ o(
    "path",
    {
      d: `M ${f.x} ${f.hi} ${l} ${c} Z`,
      fill: e.colorFor(0, t),
      fillOpacity: 0.35,
      stroke: "none"
    }
  );
}
function x$(e, t, n, r) {
  const { pad: a, plotW: i, plotH: d } = e, s = a.l + i / 2, l = a.t + d / 2, c = Math.min(i, d) / 3, f = t.type === "donut" ? t.innerRadius ?? c * 0.5 : 0, p = r.reduce((h, y) => h + (Number(y.val) || 0), 0);
  let g = -90;
  return Zt(
    n,
    t,
    r.map((h, y) => {
      const m = p ? h.val / p * 360 : 0, v = g, _ = g + m;
      g = _;
      const u = m > 180 ? 1 : 0, b = s + c * Math.cos(Ut(v)), E = l + c * Math.sin(Ut(v)), x = s + c * Math.cos(Ut(_)), N = l + c * Math.sin(Ut(_)), w = s + f * Math.cos(Ut(_)), $ = l + f * Math.sin(Ut(_)), k = s + f * Math.cos(Ut(v)), P = l + f * Math.sin(Ut(v)), A = f ? `M ${b} ${E} A ${c} ${c} 0 ${u} 1 ${x} ${N} L ${w} ${$} A ${f} ${f} 0 ${u} 0 ${k} ${P} Z` : `M ${s} ${l} L ${b} ${E} A ${c} ${c} 0 ${u} 1 ${x} ${N} Z`, L = (v + _) / 2, D = s + (c + 12) * Math.cos(Ut(L)), S = l + (c + 12) * Math.sin(Ut(L)), T = nl(t, y);
      return /* @__PURE__ */ z("g", { role: "listitem", children: [
        /* @__PURE__ */ o(
          "path",
          {
            d: A,
            fill: T,
            stroke: "var(--dx-surface-color)",
            strokeWidth: 1,
            onMouseEnter: () => e.tooltipVisible && e.showTip(
              D,
              S,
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
            x: D,
            y: S,
            textAnchor: "middle",
            className: Je.dataLabel,
            children: jt(e, h.val)
          }
        )
      ] }, y);
    })
  );
}
function v$(e, t, n, r, a) {
  const { pad: i, plotW: d, scale: s, xFor: l, yFor: c, categories: f } = e, p = new Map(f.map((g, h) => [g, h]));
  return Zt(
    n,
    t,
    r.map((g, h) => {
      const y = p.get(g.cat) ?? 0, m = Number(r[h].cat), v = Number.isNaN(m) ? l(y) : i.l + (m - s.min) / (s.max - s.min || 1) * d, _ = c(g.val), u = t.type === "bubble" && g.size !== void 0 ? Math.max(4, Math.min(12, g.size / 10)) : 4;
      return /* @__PURE__ */ z("g", { role: "listitem", children: [
        Lo(v, _, a, t, u),
        /* @__PURE__ */ o(
          "circle",
          {
            cx: v,
            cy: _,
            r: 12,
            fill: "transparent",
            onMouseEnter: () => e.tooltipVisible && e.showTip(v, _, `${t.title ?? g.cat}: ${jt(e, g.val)}`),
            onMouseLeave: () => e.hideTip(),
            onClick: () => e.handleClick(t, g.cat, g.val, g.item),
            style: { cursor: "pointer" }
          }
        )
      ] }, h);
    })
  );
}
function sl(e, t, n, r, a) {
  const { scale: i, xFor: d, yFor: s, categories: l, series: c } = e, f = new Map(l.map((y, m) => [y, m])), p = (y) => {
    if (!t.stack) return i.min;
    let m = 0;
    for (let v = 0; v < n; v++) {
      const _ = c[v];
      if (_?.stack !== t.stack) continue;
      const u = _.data.find(
        (b) => String(b[_.categoryProperty] ?? "") === y
      );
      u && (m += Number(u[_.valueProperty]) || 0);
    }
    return m;
  }, g = r.map((y, m) => {
    const v = f.get(y.cat) ?? 0, _ = p(y.cat);
    return `${m === 0 ? "M" : "L"} ${d(v)} ${s(_ + y.val)}`;
  }).join(" "), h = r.map((y, m) => {
    const v = f.get(y.cat) ?? 0, _ = p(y.cat);
    return `${m === 0 ? "M" : "L"} ${d(v)} ${s(_)}`;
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
      b$(e, t, r),
      /* @__PURE__ */ o(
        "path",
        {
          d: g,
          fill: "none",
          stroke: a,
          strokeWidth: t.lineWidth ?? 2,
          strokeDasharray: ol(t.dash)
        }
      ),
      t.stack && /* @__PURE__ */ o("path", { d: h, fill: "none", stroke: "transparent" }),
      r.map((y, m) => {
        const v = f.get(y.cat) ?? 0, _ = p(y.cat), u = d(v), b = s(_ + y.val);
        return /* @__PURE__ */ z("g", { role: "listitem", children: [
          Lo(u, b, a, t, 4),
          /* @__PURE__ */ o(
            "rect",
            {
              x: u - 12,
              y: b - 12,
              width: 24,
              height: 24,
              fill: "transparent",
              onMouseEnter: () => e.tooltipVisible && e.showTip(
                u,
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
              x: u,
              y: b - 8,
              textAnchor: "middle",
              className: Je.dataLabel,
              children: jt(e, y.val)
            }
          )
        ] }, m);
      })
    ] })
  );
}
function w$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, scale: l, xFor: c, yFor: f, categories: p, series: g } = e, h = new Map(p.map((m, v) => [m, v])), y = t.type === "bar";
  return Zt(
    n,
    t,
    r.map((m, v) => {
      const _ = h.get(m.cat) ?? 0;
      let u = 0;
      if (t.stack)
        for (let M = 0; M < n; M++) {
          const C = g[M];
          if (C?.stack !== t.stack) continue;
          const I = C.data.find(
            (R) => String(R[C.categoryProperty] ?? "") === m.cat
          );
          I && (u += Number(I[C.valueProperty]) || 0);
        }
      const b = u + m.val, E = typeof m.min == "number" && !Number.isNaN(m.min) && typeof m.max == "number" && !Number.isNaN(m.max), x = g.filter(
        (M) => !M.stack || M.stack === t.stack
      ).length, N = d / Math.max(1, p.length), w = y ? 18 : Math.max(12, N / (t.stack ? 1 : x)), $ = Math.max(1, w - 4), k = t.stack ? 1 : x, P = y ? i.l + u / (l.max - l.min || 1) * d : (
        // Grouped columns are centred as a block in the band: anchoring on the
        // first bar's left edge pushed the whole group right of its category.
        c(_) - k * w / 2 + n % k * w + (w - $) / 2
      ), A = y ? i.t + _ * s / Math.max(1, p.length) + 4 : f(E ? u + m.max : b), L = y ? E ? (m.max - m.min) / (l.max - l.min || 1) * d : m.val / (l.max - l.min || 1) * d : $, D = y ? 16 : E ? f(u + m.min) - f(u + m.max) : f(u) - f(b), S = y ? i.l + (u + (E ? m.min : 0)) / (l.max - l.min || 1) * d : P, T = y ? i.t + _ * s / Math.max(1, p.length) + 4 : A;
      return /* @__PURE__ */ z("g", { role: "listitem", children: [
        /* @__PURE__ */ o(
          "rect",
          {
            x: S,
            y: T,
            width: L,
            height: D,
            fill: a,
            rx: 2,
            onMouseEnter: () => e.tooltipVisible && e.showTip(
              S + L / 2,
              T,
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
            x: S + L / 2,
            y: T - 4,
            textAnchor: "middle",
            className: Je.dataLabel,
            children: jt(e, m.val)
          }
        )
      ] }, v);
    })
  );
}
function k$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, scale: l, tooltipVisible: c, showTip: f, hideTip: p } = e, g = i.l + d / 2, h = i.t + s * 0.78, y = Math.min(d, s) * 0.36, m = 135, v = 270, _ = r.reduce((N, w) => N + (Number(w.val) || 0), 0), u = l.max - l.min || 1, b = Math.min(1, Math.max(0, (_ - l.min) / u)), E = (N, w) => {
    const [$, k] = [
      g + y * Math.cos(Ut(N)),
      h + y * Math.sin(Ut(N))
    ], [P, A] = [
      g + y * Math.cos(Ut(w)),
      h + y * Math.sin(Ut(w))
    ], L = w - N > 180 ? 1 : 0;
    return `M ${$} ${k} A ${y} ${y} 0 ${L} 1 ${P} ${A}`;
  }, x = Number(_.toFixed(2));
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
          d: E(m, m + v),
          fill: "none",
          stroke: "var(--dx-border-color)",
          strokeWidth: 14,
          strokeLinecap: "round"
        }
      ),
      b > 0 && /* @__PURE__ */ o(
        "path",
        {
          d: E(m, m + v * b),
          fill: "none",
          stroke: a,
          strokeWidth: 14,
          strokeLinecap: "round"
        }
      ),
      /* @__PURE__ */ o("text", { x: g, y: h - 4, textAnchor: "middle", className: Je.gaugeValue, children: x }),
      /* @__PURE__ */ o(
        "path",
        {
          d: E(m, m + v),
          fill: "none",
          stroke: "transparent",
          strokeWidth: 22,
          onMouseEnter: () => c && f(g, h - y, `${t.title ?? "Value"}: ${x}`),
          onMouseLeave: () => p(),
          onClick: () => e.handleClick(t, r[0]?.cat ?? "", _, r[0]?.item ?? {}),
          style: { cursor: "pointer" }
        }
      ),
      t.labels?.visible && /* @__PURE__ */ o(
        "text",
        {
          x: g,
          y: h + y + 18,
          textAnchor: "middle",
          className: Je.dataLabel,
          children: t.title ?? ""
        }
      )
    ] })
  );
}
function ks(e) {
  const { pad: t, plotW: n, plotH: r, categories: a } = e, i = t.l + n / 2, d = t.t + r / 2, s = Math.min(n, r) / 2 - 24, l = Math.max(3, a.length), c = (p) => Ut(-90 + 360 * p / l);
  return { cx: i, cy: d, radius: s, angleFor: c, vertexFor: (p, g) => {
    const h = c(p);
    return [
      i + s * g * Math.cos(h),
      d + s * g * Math.sin(h)
    ];
  } };
}
function N$(e) {
  const { categories: t } = e, { cx: n, cy: r, vertexFor: a } = ks(e);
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
function $$(e, t, n, r, a) {
  const { categories: i, tooltipVisible: d, showTip: s, hideTip: l } = e, { cx: c, cy: f, radius: p, angleFor: g, vertexFor: h } = ks(e), y = e.scale.max || 1, m = (_) => r.find((u) => u.cat === _)?.val ?? 0, v = i.map((_, u) => {
    const b = Math.min(1, Math.max(0, m(_) / y)), [E, x] = h(u, b);
    return `${E},${x}`;
  }).join(" ");
  return Zt(
    n,
    t,
    /* @__PURE__ */ z(tt, { children: [
      /* @__PURE__ */ o(
        "polygon",
        {
          points: v,
          fill: a,
          fillOpacity: 0.25,
          stroke: a,
          strokeWidth: 2
        }
      ),
      i.map((_, u) => {
        const b = Math.min(1, Math.max(0, m(_) / y)), [E, x] = h(u, b), [N, w] = h(u, 1);
        return /* @__PURE__ */ z("g", { role: "listitem", children: [
          /* @__PURE__ */ o(
            "circle",
            {
              cx: E,
              cy: x,
              r: 3.5,
              fill: a,
              stroke: "var(--dx-surface-color)",
              strokeWidth: 1
            }
          ),
          /* @__PURE__ */ o(
            "circle",
            {
              cx: E,
              cy: x,
              r: 12,
              fill: "transparent",
              onMouseEnter: () => d && s(N, w, `${t.title ?? _}: ${m(_)}`),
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
              x: c + (p + 14) * Math.cos(g(u)),
              y: f + (p + 14) * Math.sin(g(u)) + 4,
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
function S$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, tooltipVisible: l, showTip: c, hideTip: f } = e, p = r, g = Math.max(1, ...p.map((m) => Number(m.val) || 0)), h = s / Math.max(1, p.length), y = i.l + d / 2;
  return Zt(
    n,
    t,
    p.map((m, v) => {
      const u = Math.max(0, Number(m.val) || 0) / g * d, b = p[v + 1], E = b ? Math.max(0, Number(b.val) || 0) / g * d : u * 0.7, x = i.t + v * h + 2, N = Math.max(4, h - 6), w = 1 - v * (0.45 / Math.max(1, p.length));
      return /* @__PURE__ */ z("g", { role: "listitem", children: [
        /* @__PURE__ */ o(
          "path",
          {
            d: `M ${y - u / 2} ${x} L ${y + u / 2} ${x} L ${y + E / 2} ${x + N} L ${y - E / 2} ${x + N} Z`,
            fill: a,
            fillOpacity: w,
            stroke: "var(--dx-surface-color)",
            strokeWidth: 1,
            onMouseEnter: () => l && c(y, x, `${t.title ?? m.cat}: ${jt(e, m.val)}`),
            onMouseLeave: () => f(),
            onClick: () => e.handleClick(t, m.cat, m.val, m.item),
            style: { cursor: "pointer" }
          }
        ),
        /* @__PURE__ */ z(
          "text",
          {
            x: y,
            y: x + N / 2 + 4,
            textAnchor: "middle",
            className: Je.dataLabel,
            children: [
              m.cat,
              " · ",
              jt(e, m.val)
            ]
          }
        )
      ] }, v);
    })
  );
}
function O$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, categories: l, tooltipVisible: c, showTip: f, hideTip: p } = e, g = [];
  t.data.forEach((b) => {
    const E = t.rowProperty ? String(b[t.rowProperty] ?? "") : "All";
    g.includes(E) || g.push(E);
  });
  const h = r.map((b) => b.val).filter((b) => Number.isFinite(b)), y = h.length ? Math.min(...h) : 0, m = h.length ? Math.max(...h) : 1, v = d / Math.max(1, l.length), _ = s / Math.max(1, g.length), u = (b) => Number.isFinite(b) ? m === y ? 0.6 : 0.15 + 0.85 * ((b - y) / (m - y)) : 0.06;
  return Zt(
    n,
    t,
    /* @__PURE__ */ z(tt, { children: [
      g.map((b, E) => /* @__PURE__ */ o(
        "text",
        {
          x: i.l - 8,
          y: i.t + E * _ + _ / 2 + 4,
          textAnchor: "end",
          className: Je.tickLabel,
          children: b
        },
        b
      )),
      r.map((b, E) => {
        const x = t.data[E], N = l.indexOf(b.cat), w = g.indexOf(
          t.rowProperty && x ? String(x[t.rowProperty] ?? "") : "All"
        );
        if (N < 0 || w < 0) return null;
        const $ = i.l + N * v, k = i.t + w * _;
        return /* @__PURE__ */ z("g", { role: "listitem", children: [
          /* @__PURE__ */ o(
            "rect",
            {
              x: $ + 1,
              y: k + 1,
              width: Math.max(1, v - 2),
              height: Math.max(1, _ - 2),
              fill: a,
              fillOpacity: u(b.val),
              onMouseEnter: () => c && f(
                $ + v / 2,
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
              x: $ + v / 2,
              y: k + _ / 2 + 4,
              textAnchor: "middle",
              className: Je.dataLabel,
              children: jt(e, b.val)
            }
          )
        ] }, E);
      })
    ] })
  );
}
function E$(e, t, n, r, a) {
  const { xFor: i, yFor: d, categories: s } = e, l = new Map(s.map((h, y) => [h, y])), c = e.plotW / Math.max(1, s.length), f = Math.max(8, Math.min(28, c / 2 - 4)), p = t.upColor ?? a, g = t.downColor ?? "var(--dx-danger-color)";
  return Zt(
    n,
    t,
    r.map((h, y) => {
      const m = l.get(h.cat) ?? 0, v = i(m), _ = h.close ?? h.val, u = typeof h.open == "number" && !Number.isNaN(h.open) && typeof h.high == "number" && !Number.isNaN(h.high) && typeof h.low == "number" && !Number.isNaN(h.low) && typeof _ == "number" && !Number.isNaN(_), b = u && _ >= h.open, E = `${t.title ?? h.cat}: O ${h.open ?? "–"} H ${h.high ?? "–"} L ${h.low ?? "–"} C ${_}`;
      return /* @__PURE__ */ z("g", { role: "listitem", children: [
        u && t.type === "candlestick" && /* @__PURE__ */ z(tt, { children: [
          /* @__PURE__ */ o(
            "line",
            {
              x1: v,
              y1: d(h.high),
              x2: v,
              y2: d(h.low),
              stroke: b ? p : g,
              strokeWidth: 1.5
            }
          ),
          /* @__PURE__ */ o(
            "rect",
            {
              x: v - f / 2,
              y: d(Math.max(h.open, _)),
              width: f,
              height: Math.max(
                2,
                d(Math.min(h.open, _)) - d(Math.max(h.open, _))
              ),
              fill: b ? p : "none",
              stroke: b ? p : g,
              strokeWidth: 1.5
            }
          )
        ] }),
        u && t.type === "ohlc" && /* @__PURE__ */ z(tt, { children: [
          /* @__PURE__ */ o(
            "line",
            {
              x1: v,
              y1: d(h.high),
              x2: v,
              y2: d(h.low),
              stroke: a,
              strokeWidth: 1.5
            }
          ),
          /* @__PURE__ */ o(
            "line",
            {
              x1: v - f / 2,
              y1: d(h.open),
              x2: v,
              y2: d(h.open),
              stroke: a,
              strokeWidth: 1.5
            }
          ),
          /* @__PURE__ */ o(
            "line",
            {
              x1: v,
              y1: d(_),
              x2: v + f / 2,
              y2: d(_),
              stroke: a,
              strokeWidth: 1.5
            }
          )
        ] }),
        u && t.type === "highlow" && /* @__PURE__ */ o(
          "line",
          {
            x1: v,
            y1: d(h.high),
            x2: v,
            y2: d(h.low),
            stroke: a,
            strokeWidth: 2
          }
        ),
        !u && Lo(v, d(_), a, t, 4),
        /* @__PURE__ */ o(
          "rect",
          {
            x: v - 14,
            y: d(_) - 14,
            width: 28,
            height: 28,
            fill: "transparent",
            onMouseEnter: () => e.tooltipVisible && e.showTip(v, d(_), E),
            onMouseLeave: () => e.hideTip(),
            onClick: () => e.handleClick(t, h.cat, _, h.item),
            style: { cursor: "pointer" }
          }
        ),
        t.labels?.visible && /* @__PURE__ */ o(
          "text",
          {
            x: v,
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
function C$(e, t, n, r, a) {
  const i = e.reduce((y, m) => y + Math.max(0, m.val), 0);
  if (e.length === 0 || i <= 0 || r <= 0 || a <= 0)
    return e.map(() => ({ x: t, y: n, w: 0, h: 0 }));
  const d = r * a / i, s = [], l = e.map((y, m) => ({ ...y, i: m }));
  let c = t, f = n, p = r, g = a;
  const h = (y, m) => {
    const v = y.reduce((b, E) => b + Math.max(0, E.val), 0) * d;
    if (v <= 0) return Number.POSITIVE_INFINITY;
    const _ = Math.max(...y.map((b) => Math.max(0, b.val))) * d, u = Math.min(...y.map((b) => Math.max(0, b.val))) * d;
    return Math.max(
      m * m * _ / (v * v),
      v * v / (m * m * (u || 1e-9))
    );
  };
  for (; l.length > 0; ) {
    const y = Math.min(p, g), m = [];
    let v = Number.POSITIVE_INFINITY;
    for (; l.length > 0; ) {
      const u = [...m, l[0]], b = h(u, y);
      if (b <= v)
        v = b, m.push(l.shift());
      else break;
    }
    m.length === 0 && m.push(l.shift());
    const _ = m.reduce((u, b) => u + Math.max(0, b.val), 0) * d;
    if (p >= g) {
      const u = _ / g;
      let b = f;
      for (const E of m) {
        const x = Math.max(0, E.val) * d / u;
        s[E.i] = { x: c, y: b, w: u, h: x }, b += x;
      }
      c += u, p -= u;
    } else {
      const u = _ / p;
      let b = c;
      for (const E of m) {
        const x = Math.max(0, E.val) * d / u;
        s[E.i] = { x: b, y: f, w: x, h: u }, b += x;
      }
      f += u, g -= u;
    }
  }
  return s;
}
function al(e, t, n, r, a, i, d, s, l, c, f) {
  const p = e.colorFor, g = s.map((m) => ({
    cat: String(m[t.categoryProperty] ?? ""),
    val: Number(m[t.valueProperty]),
    item: m
  })), h = C$(g, r, a, i, d), y = t.childrenProperty ?? "children";
  g.forEach((m, v) => {
    const _ = h[v], u = s[v]?.[y], b = Array.isArray(u) ? u : [];
    if (b.length > 0 && l < 8) {
      al(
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
        f
      );
      return;
    }
    const E = c.n++;
    f.push({
      ...m,
      color: p(n + E, t),
      x: _.x,
      y: _.y,
      w: _.w,
      h: _.h
    });
  });
}
function T$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, tooltipVisible: l, showTip: c, hideTip: f } = e, p = { n: 0 }, g = [];
  return al(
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
      (h, y) => (
        // A zero or negative leaf still carries a stroke, so it painted as a
        // full-height line at the right edge of the grid rather than nothing.
        h.w < 1 || h.h < 1 ? null : /* @__PURE__ */ z("g", { role: "listitem", children: [
          /* @__PURE__ */ o(
            "rect",
            {
              x: h.x,
              y: h.y,
              width: Math.max(0, h.w),
              height: Math.max(0, h.h),
              fill: h.color,
              stroke: "var(--dx-surface-color)",
              strokeWidth: 1,
              onMouseEnter: () => l && c(
                h.x + h.w / 2,
                h.y,
                `${t.title ?? h.cat}: ${jt(e, h.val)}`
              ),
              onMouseLeave: () => f(),
              onClick: () => e.handleClick(t, h.cat, h.val, h.item),
              style: { cursor: "pointer" }
            }
          ),
          h.w > 28 && h.h > 18 && /* @__PURE__ */ o(
            "text",
            {
              x: h.x + h.w / 2,
              y: h.y + h.h / 2 + 4,
              textAnchor: "middle",
              className: Je.dataLabel,
              children: h.cat
            }
          )
        ] }, y)
      )
    )
  );
}
function M$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, tooltipVisible: l, showTip: c, hideTip: f } = e, p = r, g = (v) => Number.isFinite(v) ? Math.max(0, v) : 0, h = Math.max(1, ...p.map((v) => g(v.val))), y = s / Math.max(1, p.length), m = i.l + d / 2;
  return Zt(
    n,
    t,
    p.map((v, _) => {
      const u = g(v.val), b = u / h * d, E = p[_ + 1], x = E ? g(E.val) / h * d : b, N = i.t + _ * y + 2, w = Math.max(4, y - 6);
      return /* @__PURE__ */ z("g", { role: "listitem", children: [
        /* @__PURE__ */ o(
          "path",
          {
            d: `M ${m - b / 2} ${N} L ${m + b / 2} ${N} L ${m + x / 2} ${N + w} L ${m - x / 2} ${N + w} Z`,
            fill: a,
            fillOpacity: 0.9,
            stroke: "var(--dx-surface-color)",
            strokeWidth: 1,
            onMouseEnter: () => l && c(m, N, `${t.title ?? v.cat}: ${jt(e, u)}`),
            onMouseLeave: () => f(),
            onClick: () => e.handleClick(t, v.cat, v.val, v.item),
            style: { cursor: "pointer" }
          }
        ),
        /* @__PURE__ */ z(
          "text",
          {
            x: m,
            y: N + w / 2 + 4,
            textAnchor: "middle",
            className: Je.dataLabel,
            children: [
              v.cat,
              " · ",
              jt(e, u)
            ]
          }
        )
      ] }, _);
    })
  );
}
function A$(e, t, n, r, a) {
  const { categories: i, tooltipVisible: d, showTip: s, hideTip: l, series: c } = e, { vertexFor: f } = ks(e), p = (y) => {
    let m = 0;
    for (const v of c)
      if (v.type === "spider") {
        for (const _ of v.data)
          if (String(_[v.categoryProperty] ?? "") === y) {
            const u = Number(_[v.valueProperty]);
            Number.isNaN(u) || (m = Math.max(m, u));
          }
      }
    return m || 1;
  }, g = (y) => r.find((m) => m.cat === y)?.val ?? 0, h = i.map((y, m) => {
    const v = Math.min(1, Math.max(0, g(y) / p(y))), [_, u] = f(m, v);
    return `${_},${u}`;
  }).join(" ");
  return Zt(
    n,
    t,
    /* @__PURE__ */ z(tt, { children: [
      /* @__PURE__ */ o(
        "polygon",
        {
          points: h,
          fill: a,
          fillOpacity: 0.25,
          stroke: a,
          strokeWidth: t.lineWidth ?? 2,
          strokeDasharray: ol(t.dash)
        }
      ),
      i.map((y, m) => {
        const v = Math.min(1, Math.max(0, g(y) / p(y))), [_, u] = f(m, v), [b, E] = f(m, 1);
        return /* @__PURE__ */ z("g", { role: "listitem", children: [
          Lo(_, u, a, t, 3.5),
          /* @__PURE__ */ o(
            "circle",
            {
              cx: _,
              cy: u,
              r: 12,
              fill: "transparent",
              onMouseEnter: () => d && s(b, E, `${t.title ?? y}: ${g(y)}`),
              onMouseLeave: () => l(),
              onClick: () => {
                const x = r.find((N) => N.cat === y);
                x && e.handleClick(t, x.cat, x.val, x.item);
              },
              style: { cursor: "pointer" }
            }
          ),
          t.labels?.visible && /* @__PURE__ */ o(
            "text",
            {
              x: b,
              y: E + 16,
              textAnchor: "middle",
              className: Je.dataLabel,
              children: jt(e, g(y))
            }
          ),
          /* @__PURE__ */ o(
            "text",
            {
              x: b,
              y: E + 4,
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
function D$(e, t, n) {
  const { pad: r, plotW: a, plotH: i } = e, d = t.sourceProperty ?? "source", s = t.targetProperty ?? "target", l = t.data.map((S) => ({
    source: String(S[d] ?? ""),
    target: String(S[s] ?? ""),
    value: Number(S[t.valueProperty]),
    item: S
  })).filter(
    (S) => S.source && S.target && S.source !== S.target && S.value > 0
  ), c = [];
  for (const S of l)
    c.includes(S.source) || c.push(S.source), c.includes(S.target) || c.push(S.target);
  const f = /* @__PURE__ */ new Map();
  for (const S of l)
    f.has(S.target) || f.set(S.target, []), f.get(S.target).push(S.source);
  const p = /* @__PURE__ */ new Map(), g = (S, T) => {
    if (p.has(S)) return p.get(S);
    if (T.has(S)) return 0;
    T.add(S);
    const M = f.get(S) ?? [], C = M.length === 0 ? 0 : 1 + Math.max(...M.map((I) => g(I, T)));
    return T.delete(S), p.set(S, C), C;
  }, h = /* @__PURE__ */ new Map();
  for (const S of c) h.set(S, g(S, /* @__PURE__ */ new Set()));
  const y = Math.max(0, ...h.values()), m = Math.max(
    12,
    Math.min(28, a / Math.max(1, (y + 1) * 8))
  ), v = 10, _ = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  for (const S of l)
    u.set(S.source, (u.get(S.source) ?? 0) + S.value), _.set(S.target, (_.get(S.target) ?? 0) + S.value);
  const b = (S) => Math.max(_.get(S) ?? 0, u.get(S) ?? 0), E = /* @__PURE__ */ new Map();
  for (const S of c) {
    const T = h.get(S);
    E.set(T, (E.get(T) ?? 0) + b(S));
  }
  const x = Math.max(1, ...E.values()), N = (i - v * Math.max(0, c.length - 1)) / x, w = (S) => y === 0 ? r.l : r.l + S / y * (a - m), $ = [], k = /* @__PURE__ */ new Map(), P = /* @__PURE__ */ new Map();
  for (const S of c) {
    const T = h.get(S);
    P.has(T) || P.set(T, []), P.get(T).push(S);
  }
  for (const [S, T] of [...P.entries()].sort(
    (M, C) => M[0] - C[0]
  )) {
    let M = r.t;
    for (const C of T) {
      const I = Math.max(4, b(C) * N), R = {
        id: C,
        depth: S,
        total: b(C),
        x: w(S),
        w: m,
        y: M,
        h: I,
        color: e.colorFor(n + $.length, t)
      };
      $.push(R), k.set(C, R), M += I + v;
    }
  }
  const A = /* @__PURE__ */ new Map(), L = /* @__PURE__ */ new Map(), D = [];
  for (const S of l) {
    const T = k.get(S.source), M = k.get(S.target), C = Math.max(1, S.value * N), I = T.y + (A.get(S.source) ?? 0), R = M.y + (L.get(S.target) ?? 0);
    A.set(S.source, (A.get(S.source) ?? 0) + C), L.set(S.target, (L.get(S.target) ?? 0) + C), D.push({ source: T, target: M, value: S.value, y0: I, y1: R, h: C });
  }
  return { nodes: $, links: D };
}
function I$(e) {
  const t = e.source.x + e.source.w, n = e.target.x, r = (t + n) / 2;
  return `M ${t} ${e.y0} C ${r} ${e.y0}, ${r} ${e.y1}, ${n} ${e.y1} L ${n} ${e.y1 + e.h} C ${r} ${e.y1 + e.h}, ${r} ${e.y0 + e.h}, ${t} ${e.y0 + e.h} Z`;
}
function z$(e, t, n, r, a) {
  const { tooltipVisible: i, showTip: d, hideTip: s } = e, { nodes: l, links: c } = D$(e, t, n);
  return Zt(
    n,
    t,
    /* @__PURE__ */ z(tt, { children: [
      c.map((f, p) => /* @__PURE__ */ o(
        "path",
        {
          d: I$(f),
          fill: f.source.color,
          fillOpacity: 0.45,
          stroke: "none",
          onMouseEnter: () => i && d(
            (f.source.x + f.source.w + f.target.x) / 2,
            (f.y0 + f.y1) / 2,
            `${f.source.id} → ${f.target.id}: ${f.value}`
          ),
          onMouseLeave: () => s(),
          onClick: () => e.handleClick(
            t,
            `${f.source.id} → ${f.target.id}`,
            f.value,
            {
              source: f.source.id,
              target: f.target.id,
              value: f.value
            }
          ),
          style: { cursor: "pointer" }
        },
        `link-${p}`
      )),
      l.map((f) => /* @__PURE__ */ z("g", { role: "listitem", children: [
        /* @__PURE__ */ o(
          "rect",
          {
            x: f.x,
            y: f.y,
            width: f.w,
            height: f.h,
            fill: f.color,
            onMouseEnter: () => i && d(f.x + f.w / 2, f.y, `${f.id}: ${f.total}`),
            onMouseLeave: () => s(),
            onClick: () => e.handleClick(t, f.id, f.total, { id: f.id }),
            style: { cursor: "pointer" }
          }
        ),
        /* @__PURE__ */ o(
          "text",
          {
            x: f.depth === 0 ? f.x - 6 : f.x + f.w + 6,
            y: f.y + f.h / 2 + 4,
            textAnchor: f.depth === 0 ? "end" : "start",
            className: Je.dataLabel,
            children: f.id
          }
        )
      ] }, f.id))
    ] })
  );
}
function L$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, tooltipVisible: l, showTip: c, hideTip: f } = e, p = r.map((P) => ({ x: Number(P.cat), y: P.val })).filter((P) => !Number.isNaN(P.x) && !Number.isNaN(P.y));
  if (p.length === 0) return null;
  let g = Math.min(...p.map((P) => P.x)), h = Math.max(...p.map((P) => P.x)), y = Math.min(...p.map((P) => P.y)), m = Math.max(...p.map((P) => P.y));
  g === h && (g -= 0.5, h += 0.5), y === m && (y -= 0.5, m += 0.5);
  const v = Math.max(4, Math.floor(t.resolution ?? 28)), _ = Array.from(
    { length: v + 1 },
    () => Array.from({ length: v + 1 }, () => 0)
  );
  for (const P of p) {
    const A = Math.max(
      0,
      Math.min(v, Math.round((P.x - g) / (h - g) * v))
    ), L = Math.max(
      0,
      Math.min(v, Math.round((P.y - y) / (m - y) * v))
    );
    _[L][A] += 1;
  }
  let u = 0;
  for (const P of _) for (const A of P) u = Math.max(u, A);
  if (u <= 0) return null;
  const b = Math.max(1, Math.floor(t.levels ?? 5)), E = Array.from(
    { length: b },
    (P, A) => u * (A + 1) / (b + 1)
  ), x = d / v, N = s / v, w = i.l, $ = i.t, k = (P) => {
    const A = [], L = (S, T) => _[T]?.[S] ?? 0, D = (S, T, M, C) => C === M ? (S + T) / 2 : S + (P - M) / (C - M) * (T - S);
    for (let S = 0; S < v; S++)
      for (let T = 0; T < v; T++) {
        const M = L(T, S), C = L(T + 1, S), I = L(T, S + 1), R = L(T + 1, S + 1), G = w + T * x, te = $ + S * N, ne = D(G, G + x, M, C), F = D(G, G + x, I, R), H = D(te, te + N, M, I), ie = D(te, te + N, C, R), Y = (M >= P ? 8 : 0) | (C >= P ? 4 : 0) | (R >= P ? 2 : 0) | (I >= P ? 1 : 0), V = [ne, te], Z = [F, te + N], _e = [G, H], oe = [G + x, ie], ge = (J, xe) => {
          A.push([J[0], J[1], xe[0], xe[1]]);
        };
        switch (Y) {
          case 1:
          case 14:
            ge(_e, Z);
            break;
          case 2:
          case 13:
            ge(Z, oe);
            break;
          case 3:
          case 12:
            ge(_e, oe);
            break;
          case 4:
          case 11:
            ge(V, oe);
            break;
          case 6:
          case 9:
            ge(V, Z);
            break;
          case 7:
          case 8:
            ge(V, _e);
            break;
          case 5: {
            (M + C + I + R) / 4 >= P ? (ge(V, _e), ge(Z, oe)) : (ge(V, oe), ge(_e, Z));
            break;
          }
          case 10: {
            (M + C + I + R) / 4 >= P ? (ge(V, oe), ge(_e, Z)) : (ge(V, _e), ge(Z, oe));
            break;
          }
        }
      }
    return A;
  };
  return Zt(
    n,
    t,
    E.map((P, A) => {
      const L = k(P);
      if (L.length === 0) return null;
      const D = L.map(([T, M, C, I]) => `M ${T} ${M} L ${C} ${I}`).join(" "), S = e.colorFor(n + A, t);
      return /* @__PURE__ */ z("g", { role: "listitem", children: [
        /* @__PURE__ */ o("path", { d: D, fill: "none", stroke: S, strokeWidth: 1.5 }),
        /* @__PURE__ */ o(
          "path",
          {
            d: D,
            fill: "none",
            stroke: "transparent",
            strokeWidth: 12,
            onMouseEnter: () => l && c(
              w + d / 2,
              $ + 8,
              `${t.title ?? "Density"} ≥ ${Math.round(P * 100) / 100}`
            ),
            onMouseLeave: () => f(),
            onClick: () => e.handleClick(t, `level ${A + 1}`, P, { threshold: P }),
            style: { cursor: "pointer" }
          }
        )
      ] }, A);
    })
  );
}
function P$(e, t, n) {
  const r = Ao(t), a = e.colorFor(n, t);
  switch (t.type) {
    case "pie":
    case "donut":
      return x$(e, t, n, r);
    case "scatter":
    case "bubble":
      return v$(e, t, n, r, a);
    case "line":
    case "area":
      return sl(e, t, n, r, a);
    case "gauge":
      return k$(e, t, n, r, a);
    case "radar":
      return $$(e, t, n, r, a);
    case "funnel":
      return S$(e, t, n, r, a);
    case "heatmap":
      return O$(e, t, n, r, a);
    case "candlestick":
    case "ohlc":
    case "highlow":
      return E$(e, t, n, r, a);
    case "trendline":
    case "movingaverage":
      return y$(e, t, n, a);
    case "treemap":
      return T$(e, t, n);
    case "pyramid":
      return M$(e, t, n, r, a);
    case "spider":
      return A$(e, t, n, r, a);
    case "sankey":
      return z$(e, t, n);
    case "contour":
      return L$(e, t, n, r);
    default:
      return w$(e, t, n, r, a);
  }
}
function TO({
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
  className: f
}) {
  const [p, g] = K(
    null
  ), h = ae(null), y = typeof t == "string" || typeof n == "string", [m, v] = K({
    w: typeof t == "number" ? t : 600,
    h: typeof n == "number" ? n : 400
  });
  we(() => {
    if (!y || !h.current) return;
    const F = h.current, H = () => {
      const Y = F.clientWidth || 600, V = F.clientHeight || 400;
      v({ w: Y, h: V });
    };
    H();
    const ie = new ResizeObserver(H);
    return ie.observe(F), () => ie.disconnect();
  }, [y]);
  const _ = typeof t == "number" ? t : m.w, u = typeof n == "number" ? n : m.h, b = Ee(() => {
    const F = /* @__PURE__ */ new Set();
    for (const H of e)
      for (const ie of H.data) F.add(String(ie[H.categoryProperty] ?? ""));
    return [...F];
  }, [e]), E = Ee(() => {
    if (!d) return e;
    const F = /* @__PURE__ */ new Map();
    for (const H of e)
      if (H.stack)
        for (const ie of H.data) {
          const Y = `${H.stack}\0${String(ie[H.categoryProperty] ?? "")}`, V = Number(ie[H.valueProperty]);
          Number.isNaN(V) || F.set(Y, (F.get(Y) ?? 0) + V);
        }
    return e.map((H) => H.stack ? {
      ...H,
      data: H.data.map((ie) => {
        const Y = `${H.stack}\0${String(ie[H.categoryProperty] ?? "")}`, V = F.get(Y) ?? 0, Z = Number(ie[H.valueProperty]);
        return {
          ...ie,
          [H.valueProperty]: V > 0 && !Number.isNaN(Z) ? Z / V * 100 : 0
        };
      })
    } : H);
  }, [e, d]), x = Ee(() => {
    const F = E.flatMap(
      (ie) => ie.data.flatMap((Y) => [
        Number(Y[ie.valueProperty]),
        ...ie.openProperty ? [Number(Y[ie.openProperty])] : [],
        ...ie.highProperty ? [Number(Y[ie.highProperty])] : [],
        ...ie.lowProperty ? [Number(Y[ie.lowProperty])] : [],
        ...ie.closeProperty ? [Number(Y[ie.closeProperty])] : [],
        // A range series is drawn between min and max, so both ends belong to
        // the domain — Radzen merges them (`RadzenRangeColumnSeries.razor.cs`).
        ...ie.minProperty ? [Number(Y[ie.minProperty])] : [],
        ...ie.maxProperty ? [Number(Y[ie.maxProperty])] : []
      ])
    ).filter((ie) => !Number.isNaN(ie)), H = /* @__PURE__ */ new Map();
    for (const ie of E) {
      if (!ie.stack) continue;
      let Y = H.get(ie.stack);
      Y || H.set(ie.stack, Y = /* @__PURE__ */ new Map());
      for (const V of ie.data) {
        const Z = String(V[ie.categoryProperty] ?? ""), _e = Number(V[ie.valueProperty]);
        Number.isNaN(_e) || Y.set(Z, (Y.get(Z) ?? 0) + _e);
      }
    }
    for (const ie of H.values()) F.push(...ie.values());
    return F;
  }, [E]), N = { t: 16, r: 16, b: 40, l: 56 }, w = _ - N.l - N.r, $ = u - N.t - N.b, k = E.some((F) => F.stack ? !0 : F.minProperty && F.maxProperty ? !1 : u$.has(F.type)), P = r?.min ?? (x.length ? k ? Math.min(0, ...x) : Math.min(...x) : 0), A = r?.max ?? (x.length ? Math.max(...x) : 10), L = Ee(
    () => m$(P, A, r?.step, h$($)),
    [P, A, r?.step, $]
  ), D = w / Math.max(1, b.length), S = (F) => N.l + (F + 0.5) * D, T = (F) => N.t + (1 - (F - L.min) / (L.max - L.min || 1)) * $, M = (F, H) => H.color ?? Mo[F % Mo.length], C = r?.format ?? So, I = a?.format ?? ((F) => F), R = e.flatMap(
    (F, H) => F.type === "pie" || F.type === "donut" ? Ao(F).map((ie, Y) => ({
      key: `${H}-${Y}`,
      label: ie.cat,
      color: nl(F, Y)
    })) : [
      {
        key: `${H}`,
        label: F.title ?? `Series ${H + 1}`,
        color: M(H, F)
      }
    ]
  ), G = e.some((F) => rl.has(F.type)), te = e.some((F) => d$.has(F.type)), ne = {
    categories: b,
    scale: L,
    pad: N,
    plotW: w,
    plotH: $,
    xFor: S,
    yFor: T,
    fmt: C,
    colorFor: M,
    tooltipVisible: s,
    percent: d,
    showTip: (F, H, ie) => g({ x: F, y: H, text: ie }),
    hideTip: () => g(null),
    handleClick: (F, H, ie, Y) => l?.({
      seriesTitle: F.title ?? "",
      category: H,
      value: ie,
      item: Y
    }),
    series: E
  };
  return /* @__PURE__ */ o(
    "div",
    {
      ref: h,
      style: {
        width: typeof t == "string" ? t : void 0,
        height: typeof n == "string" ? n : void 0
      },
      children: /* @__PURE__ */ z(
        "figure",
        {
          className: [Je.root, f].filter(Boolean).join(" "),
          role: "img",
          "aria-label": c,
          "aria-describedby": `${c.replace(/\s+/g, "-")}-table`,
          children: [
            /* @__PURE__ */ z(
              "svg",
              {
                width: _,
                height: u,
                className: Je.svg,
                role: "presentation",
                children: [
                  G && r?.gridlines !== !1 && L.ticks.map((F) => /* @__PURE__ */ o(
                    "line",
                    {
                      x1: N.l,
                      x2: N.l + w,
                      y1: T(F),
                      y2: T(F),
                      className: Je.gridline
                    },
                    F
                  )),
                  te && a?.gridlines && b.map((F, H) => /* @__PURE__ */ o(
                    "line",
                    {
                      x1: S(H),
                      x2: S(H),
                      y1: N.t,
                      y2: N.t + $,
                      className: Je.gridline
                    },
                    H
                  )),
                  G && L.ticks.map((F) => /* @__PURE__ */ o(
                    "text",
                    {
                      x: N.l - 8,
                      y: T(F) + 4,
                      textAnchor: "end",
                      className: Je.tickLabel,
                      children: d ? `${C(F)}%` : C(F)
                    },
                    F
                  )),
                  te && b.map((F, H) => /* @__PURE__ */ o(
                    "text",
                    {
                      x: S(H),
                      y: N.t + $ + 16,
                      textAnchor: "middle",
                      className: Je.tickLabel,
                      children: I(F)
                    },
                    F
                  )),
                  G && r?.title && /* @__PURE__ */ o(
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
                      y: u - 4,
                      textAnchor: "middle",
                      className: Je.axisTitle,
                      children: a.title
                    }
                  ),
                  (e.some((F) => F.type === "radar") || e.some((F) => F.type === "spider")) && N$(ne),
                  E.map((F, H) => P$(ne, F, H))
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
                    (F) => F.data.map((H, ie) => /* @__PURE__ */ z("tr", { children: [
                      /* @__PURE__ */ o("td", { children: F.title ?? "" }),
                      /* @__PURE__ */ o("td", { children: F.rowProperty ? `${String(H[F.rowProperty] ?? "")} / ${String(H[F.categoryProperty] ?? "")}` : String(H[F.categoryProperty] ?? "") }),
                      /* @__PURE__ */ o("td", { children: String(H[F.valueProperty] ?? "") })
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
function MO({ query: e, children: t }) {
  return zo(e) ? /* @__PURE__ */ o(tt, { children: t }) : null;
}
function AO({ children: e, className: t }) {
  return /* @__PURE__ */ o("div", { role: "status", "aria-live": "polite", className: t, children: e });
}
function DO() {
  const e = ae(null);
  return we(() => {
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
  }, []), q((t) => {
    const n = e.current;
    n && (n.textContent = t);
  }, []);
}
export {
  vS as AIChat,
  Nh as ALERT_ICON,
  US as Accordion,
  OS as Alert,
  yS as ArcGauge,
  KS as AutoComplete,
  AS as AutoGrid,
  FS as Avatar,
  F$ as Badge,
  CO as Barcode,
  IS as Body,
  mO as Breadcrumb,
  cn as Button,
  B$ as Card,
  xO as Carousel,
  TO as Chart,
  gu as CheckBox,
  VS as CheckBoxList,
  U$ as Chip,
  eO as ColorPicker,
  TS as Column,
  dO as ContextMenuProvider,
  zr as DEFAULT_OPERATOR_BY_TYPE,
  Ov as DEFAULT_PALETTE,
  lS as DataFilter,
  iS as DataGrid,
  cS as DataList,
  tO as DatePicker,
  za as Dialog,
  hS as DialogProvider,
  WS as DropDown,
  iO as DropZone,
  K$ as EmptyState,
  Ma as FILTER_OPERATORS,
  hO as FabMenu,
  cr as Field,
  V$ as Fieldset,
  py as Footer,
  X$ as Form,
  G$ as FormField,
  NO as Gantt,
  _y as Header,
  NS as HtmlEditor,
  Te as Icon,
  co as Input,
  dS as Label,
  DS as Layout,
  xS as LinearGauge,
  _O as Link,
  GS as ListBox,
  AO as LiveRegion,
  wS as Login,
  kS as Markdown,
  JS as Mask,
  MO as MediaQuery,
  Lw as Menu,
  Qa as MenuItem,
  QS as Numeric,
  Yc as Pager,
  fO as PanelMenu,
  uO as PanelMenuItem,
  Kf as Password,
  wO as PickList,
  $O as Pivot,
  SS as PopupProvider,
  pO as ProfileMenu,
  LS as Progress,
  EO as QRCode,
  bS as RadialGauge,
  YS as RadioButtonList,
  gS as RangeNavigator,
  nO as Rating,
  CS as Row,
  kO as Scheduler,
  sO as SecurityCode,
  Sr as Select,
  XS as SelectBar,
  Ey as Sidebar,
  zS as SidebarToggle,
  aO as SignaturePad,
  ES as Skeleton,
  rO as Slider,
  ZS as SplitButton,
  yO as Splitter,
  MS as Stack,
  q$ as Stat,
  gO as Steps,
  uS as Switch,
  W$ as Table,
  HS as Tabs,
  La as Text,
  qS as TextArea,
  ys as TextBox,
  PS as ThemeToggle,
  oO as TimeSpanPicker,
  SO as Timeline,
  _S as ToastProvider,
  bO as Toc,
  Wy as ToggleButton,
  fS as Tooltip,
  vO as Tree,
  lO as Upload,
  OO as VirtualGrid,
  rd as aggregateValue,
  Da as applyFilters,
  nd as applyGridState,
  Is as collectGroupKeys,
  lr as columnValue,
  rS as compare,
  sS as custom,
  Qc as cycleSort,
  Ls as defaultOperatorForType,
  J$ as email,
  ga as formatMasked,
  $o as formatValue,
  jS as getAppearance,
  No as getByPath,
  RS as getTheme,
  Xc as groupItems,
  H$ as iconNames,
  Aa as matchesFilters,
  tS as maxLength,
  eS as minLength,
  td as paginate,
  Q$ as pattern,
  nS as range,
  zp as renderMarkdown,
  Z$ as required,
  oS as requiredTrue,
  Ta as resolveVariant,
  Os as runValidators,
  Xy as setAppearance,
  Yy as setTheme,
  eo as shadeClass,
  bc as sortItems,
  ed as sortedItems,
  ma as subscribe,
  od as toCsv,
  hc as toFilterString,
  yc as toODataFilterString,
  cO as useContextMenu,
  pS as useDialog,
  Y$ as useFormContext,
  aS as useFormField,
  DO as useLiveRegion,
  zo as useMediaQuery,
  $S as usePopup,
  BS as useThemeService,
  mS as useToast
};
