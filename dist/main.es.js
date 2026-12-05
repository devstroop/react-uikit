import { jsx as o, jsxs as z, Fragment as ot } from "react/jsx-runtime";
import { forwardRef as at, useId as ct, isValidElement as Kt, cloneElement as is, useState as W, useRef as ae, useEffect as we, useCallback as q, useMemo as Se, useContext as An, createContext as dr, Fragment as cs, useLayoutEffect as Yr, useImperativeHandle as Oo, Children as Jr } from "react";
function Zr(e) {
  return e == null || e === "default" || e === "medium" ? null : `shade-${e}`;
}
const cl = "_button_1lck5_1", dl = "_filled_1lck5_36", ul = "_flat_1lck5_55", fl = "_outlined_1lck5_58", pl = "_text_1lck5_63", hl = "_loading_1lck5_506", _l = "_spinner_1lck5_509", ml = "_xs_1lck5_525", gl = "_sm_1lck5_531", yl = "_md_1lck5_537", bl = "_lg_1lck5_543", xl = "_xl_1lck5_549", vl = "_iconOnly_1lck5_555", wl = "_fullWidth_1lck5_585", Dn = {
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
  spinner: _l,
  "dx-spin": "_dx-spin_1lck5_1",
  xs: ml,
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
const dn = at(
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
    const _ = kl(r, a), m = _.style === "light" || _.style === "dark" ? null : Zr(i), u = [
      Dn.button,
      Dn[_.variant],
      Dn[`style-${_.style}`],
      m ? Dn[m] : null,
      Dn[d],
      s ? Dn.fullWidth : null,
      l ? Dn.iconOnly : null,
      c ? Dn.loading : null,
      // Press feedback on every button (Radzen material parity).
      "dx-ripple",
      p
    ].filter(Boolean).join(" "), b = /* @__PURE__ */ z(ot, { children: [
      c ? /* @__PURE__ */ o("span", { "aria-hidden": "true", className: Dn.spinner }) : null,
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
), Nl = "_card_d1fpm_1", $l = "_elevated_d1fpm_8", Sl = "_filled_d1fpm_12", Ol = "_outlined_d1fpm_17", El = "_interactive_d1fpm_21", Tl = "_text_d1fpm_29", Cl = "_header_d1fpm_45", Ml = "_body_d1fpm_52", Al = "_footer_d1fpm_62", Er = {
  card: Nl,
  elevated: $l,
  filled: Sl,
  outlined: Ol,
  interactive: El,
  text: Tl,
  header: Cl,
  body: Ml,
  footer: Al
}, L$ = at(function({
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
        className: [Er.card, Er[t], a].filter(Boolean).join(" "),
        ...l,
        children: [
          n != null && /* @__PURE__ */ o("div", { className: Er.header, children: n }),
          /* @__PURE__ */ o("div", { className: Er.body, children: d }),
          r != null && /* @__PURE__ */ o("div", { className: Er.footer, children: r })
        ]
      }
    )
  );
});
function Ea(e, t = "filled") {
  return e === "filled" || e === "flat" || e === "outlined" || e === "text" ? e : t;
}
const Dl = "_badge_1t0as_1", Il = "_xs_1t0as_21", zl = "_sm_1t0as_26", Ll = "_md_1t0as_31", Pl = "_lg_1t0as_36", Rl = "_xl_1t0as_41", jl = "_neutral_1t0as_47", Bl = "_primary_1t0as_52", Fl = "_secondary_1t0as_61", Hl = "_light_1t0as_66", Ul = "_base_1t0as_71", ql = "_dark_1t0as_76", Wl = "_info_1t0as_81", Kl = "_success_1t0as_86", Gl = "_warning_1t0as_95", Vl = "_danger_1t0as_104", Yl = "_filled_1t0as_111", Xl = "_outlined_1t0as_161", Zl = "_text_1t0as_213", Tr = {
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
}, P$ = at(function({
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
  const f = t, p = Ea(n, "filled"), g = Zr(r);
  return /* @__PURE__ */ o(
    "span",
    {
      ref: c,
      className: [
        Tr.badge,
        Tr[a],
        Tr[f],
        Tr[p],
        g ? Tr[g] : null,
        i
      ].filter(Boolean).join(" "),
      ...l,
      children: s
    }
  );
}), Jl = "_icon_vn4jx_5", Ql = "_xs_vn4jx_24", ei = "_sm_vn4jx_28", ti = "_md_vn4jx_23", ni = "_lg_vn4jx_36", ri = "_xl_vn4jx_40", Ns = {
  icon: Jl,
  xs: Ql,
  sm: ei,
  md: ti,
  lg: ni,
  xl: ri
}, R$ = [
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
], Te = at(function({ icon: t, size: n, color: r, className: a, style: i, ...d }, s) {
  const l = typeof n == "string";
  return /* @__PURE__ */ o(
    "span",
    {
      ref: s,
      className: [Ns.icon, l ? Ns[n] : null, a].filter(Boolean).join(" "),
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
}), oi = "_chip_pwkl6_1", si = "_disabled_pwkl6_16", ai = "_remove_pwkl6_20", Lo = {
  chip: oi,
  disabled: si,
  remove: ai
};
function j$({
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
      className: [Lo.chip, r ? Lo.disabled : null, a].filter(Boolean).join(" "),
      children: [
        t ? /* @__PURE__ */ o(Te, { icon: t, size: 14 }) : null,
        /* @__PURE__ */ o("span", { children: e }),
        n ? /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Lo.remove,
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
const li = "_stat_sjin9_1", ii = "_label_sjin9_8", ci = "_row_sjin9_16", di = "_value_sjin9_22", ui = "_delta_sjin9_28", fi = "_success_sjin9_33", pi = "_danger_sjin9_37", hi = "_neutral_sjin9_41", _i = "_hint_sjin9_45", er = {
  stat: li,
  label: ii,
  row: ci,
  value: di,
  delta: ui,
  success: fi,
  danger: pi,
  neutral: hi,
  hint: _i
}, B$ = at(function({ label: t, value: n, delta: r, deltaTone: a = "neutral", hint: i, className: d, ...s }, l) {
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
}), mi = "_wrap_1s5ww_1", gi = "_table_1s5ww_8", yi = "_caption_1s5ww_14", bi = "_selected_1s5ww_51", xi = "_none_1s5ww_55", vi = "_horizontal_1s5ww_61", wi = "_vertical_1s5ww_71", ki = "_alternating_1s5ww_89", Ni = "_start_1s5ww_93", $i = "_center_1s5ww_97", Si = "_end_1s5ww_101", Oi = "_empty_1s5ww_105", In = {
  wrap: mi,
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
function F$({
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
  const p = i === "default" || i === "both" ? "" : In[i];
  return /* @__PURE__ */ z("div", { className: [In.wrap, s].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ z(
      "table",
      {
        className: [
          In.table,
          p,
          d ? In.alternating : ""
        ].filter(Boolean).join(" "),
        children: [
          a != null && /* @__PURE__ */ o("caption", { className: In.caption, children: a }),
          /* @__PURE__ */ o("thead", { children: /* @__PURE__ */ o("tr", { children: e.map((g) => /* @__PURE__ */ o(
            "th",
            {
              className: g.align != null ? In[g.align] : void 0,
              scope: "col",
              children: g.header
            },
            g.key
          )) }) }),
          /* @__PURE__ */ o("tbody", { children: t.map((g) => /* @__PURE__ */ o(
            "tr",
            {
              className: c === n(g) ? In.selected : void 0,
              onClick: l ? () => l(g) : void 0,
              style: l ? { cursor: "pointer" } : void 0,
              children: e.map((h) => /* @__PURE__ */ o(
                "td",
                {
                  className: h.align != null ? In[h.align] : void 0,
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
    t.length === 0 && r != null && /* @__PURE__ */ o("div", { className: In.empty, children: r })
  ] });
}
const Ei = "_emptyState_1swxw_1", Ti = "_icon_1swxw_13", Ci = "_title_1swxw_18", Mi = "_description_1swxw_24", Ai = "_action_1swxw_30", Cr = {
  emptyState: Ei,
  icon: Ti,
  title: Ci,
  description: Mi,
  action: Ai
};
function H$({
  icon: e,
  title: t,
  description: n,
  action: r,
  className: a,
  visible: i = !0
}) {
  return i === !1 ? null : /* @__PURE__ */ z("div", { className: [Cr.emptyState, a].filter(Boolean).join(" "), children: [
    e != null && /* @__PURE__ */ o("div", { className: Cr.icon, children: e }),
    /* @__PURE__ */ o("div", { className: Cr.title, children: t }),
    n != null && /* @__PURE__ */ o("div", { className: Cr.description, children: n }),
    r != null && /* @__PURE__ */ o("div", { className: Cr.action, children: r })
  ] });
}
const Di = "_field_149oz_1", Ii = "_label_149oz_8", zi = "_required_149oz_14", Li = "_hint_149oz_19", Pi = "_error_149oz_24", Mr = {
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
  const c = r ?? a, f = ct(), p = ct(), g = ct();
  if (l === !1) return null;
  const h = i != null ? p : c != null ? g : null, y = typeof d == "function" ? d({ inputId: f, hintId: g, errorId: p }) : d, _ = Kt(y) && typeof y.props.id == "string" ? y.props.id : void 0, v = _ ?? t ?? f, m = Kt(y) && (h != null || _ == null && typeof y.type == "string"), u = _ != null || t != null || m, b = m && Kt(y) ? is(y, {
    id: v,
    "aria-describedby": h != null ? [
      y.props["aria-describedby"],
      h
    ].filter((E) => typeof E == "string").join(" ") || void 0 : y.props["aria-describedby"],
    "aria-invalid": i != null ? !0 : y.props["aria-invalid"]
  }) : y;
  return /* @__PURE__ */ z("div", { className: [Mr.field, s].filter(Boolean).join(" "), children: [
    e != null && /* @__PURE__ */ z(
      "label",
      {
        className: Mr.label,
        htmlFor: u ? v : void 0,
        children: [
          e,
          n === !0 && /* @__PURE__ */ o("span", { className: Mr.required, "aria-hidden": "true", children: "*" })
        ]
      }
    ),
    b,
    i != null ? /* @__PURE__ */ o("div", { id: p, className: Mr.error, "aria-live": "polite", children: i }) : c != null ? /* @__PURE__ */ o("div", { id: g, className: Mr.hint, children: c }) : null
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
function U$({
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
  const g = ct(), h = ct();
  if (p === !1) return null;
  const y = a ?? g, _ = typeof c == "function" ? c({
    inputId: y
  }) : c, v = Kt(_) ? _.type : null, m = typeof v == "string", u = Kt(_) && typeof v != "symbol", b = Kt(_) ? _.props : null, E = typeof b?.id == "string" ? b.id : void 0, x = m && Kt(_) ? _.type.toLowerCase() : null, N = x != null && (x === "input" ? typeof b?.type != "string" || b.type.toLowerCase() !== "hidden" : x === "button" || x === "meter" || x === "output" || x === "progress" || x === "select" || x === "textarea"), w = u && (r != null || s || E == null && N), $ = E != null || a != null || w, k = x === "input" && typeof b?.type == "string" ? b.type.toLowerCase() : null, P = x === "textarea" || x === "input" && (k == null || [
    "text",
    "search",
    "url",
    "tel",
    "email",
    "password",
    "number"
  ].includes(k)), A = w && Kt(_) ? is(
    _,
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
  ) : _, L = e != null ? /* @__PURE__ */ z(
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
function q$({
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
  className: _,
  visible: v = !0
}) {
  const m = ct(), [u, b] = W(d);
  if (v === !1) return null;
  const E = i ?? u, x = a ? `${m}-content` : void 0, N = () => {
    const L = !E;
    i === void 0 && b(L), L ? h?.() : g?.();
  }, w = a || e != null || n != null || t != null, $ = a ? E : !1, k = a && E && s != null, P = $ ? l ?? "Expand" : c ?? "Collapse", A = $ ? f ?? "Expand" : p ?? "Collapse";
  return /* @__PURE__ */ z(
    "fieldset",
    {
      className: [tr.fieldset, _].filter(Boolean).join(" "),
      children: [
        w ? /* @__PURE__ */ o("legend", { className: tr.legend, children: a ? /* @__PURE__ */ z(ot, { children: [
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
        ] }) : /* @__PURE__ */ z(ot, { children: [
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
}, ds = dr(null);
function W$() {
  const e = An(ds);
  if (e == null)
    throw new Error("useFormContext must be used within a <Form>");
  return e;
}
function K$({
  model: e,
  onSubmit: t,
  onInvalidSubmit: n,
  action: r,
  method: a,
  children: i,
  className: d
}) {
  const [s, l] = W({}), [c, f] = W(0), [p, g] = W(0), h = ae(s);
  we(() => {
    h.current = s;
  });
  const y = q((N) => {
    l(
      (w) => w[N.name] === N ? w : { ...w, [N.name]: N }
    );
  }, []), _ = q((N) => {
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
  }, []), m = q(() => {
    const N = v();
    f((w) => w + 1), Object.keys(N).length === 0 ? t?.(e) : n?.(N);
  }, [v, e, t, n]), u = (N) => {
    r != null && a != null || (N.preventDefault(), m());
  }, b = q(() => {
    g((N) => N + 1), f(0);
  }, []), E = Se(
    () => ({
      registerField: y,
      unregisterField: _,
      submit: m,
      submitCount: c,
      reset: b,
      resetCount: p
    }),
    [y, _, m, c, b, p]
  ), x = [nc.form, d].filter(Boolean).join(" ");
  return /* @__PURE__ */ o(ds.Provider, { value: E, children: /* @__PURE__ */ o(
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
const ur = (e) => e == null || e === "" || typeof e == "string" && e.trim() === "", G$ = (e = "Required") => (t) => ur(t) ? e : null, V$ = (e = "Invalid email") => (t) => ur(t) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(t)) ? null : e, Y$ = (e, t = "Invalid format") => (n) => {
  if (ur(n)) return null;
  const r = e.lastIndex;
  e.lastIndex = 0;
  const a = e.test(String(n));
  return e.lastIndex = r, a ? null : t;
}, X$ = (e, t = `Minimum ${e} characters`) => (n) => ur(n) || String(n).length >= e ? null : t, Z$ = (e, t = `Maximum ${e} characters`) => (n) => ur(n) || String(n).length <= e ? null : t, J$ = (e, t, n = `Between ${e} and ${t}`) => (r) => {
  if (ur(r)) return null;
  const a = Number(r);
  return !Number.isNaN(a) && a >= e && a <= t ? null : n;
}, Q$ = (e, t = "Values do not match") => (n, r) => {
  if (ur(n)) return null;
  const a = typeof e == "function" ? e(r) : e;
  return n === a ? null : t;
}, eS = (e = "Required") => (t) => t === !0 ? null : e, tS = (e) => (t, n) => e(t, n);
function $s(e, t, n) {
  return e.map((r) => r(t, n)).filter((r) => r != null);
}
function nS(e, t) {
  const n = An(ds), r = n?.registerField, a = n?.unregisterField, i = n?.submitCount ?? 0, d = n?.resetCount ?? 0, [s, l] = W(t?.initialValue), [c, f] = W(!1), [p, g] = W(!1), h = ae(() => []);
  we(() => {
    h.current = () => $s(t?.validate ?? [], s);
  }), we(() => {
    if (!(!r || !a))
      return r({ name: e, validate: () => h.current() }), () => a(e);
  }, [e, r, a]);
  const [y, _] = W(d), [v, m] = W(i);
  d !== y && (_(d), l(t?.initialValue), f(!1), g(!1)), i !== v && (m(i), i > 0 && (f(!0), g(!1)));
  const u = c && !p ? $s(t?.validate ?? [], s) : [];
  return { value: s, setValue: (E) => {
    l(E), g(!0);
  }, errors: u };
}
const rc = "_select_78g0u_1", oc = "_invalid_78g0u_33", sc = "_xs_78g0u_54", ac = "_sm_78g0u_62", lc = "_md_78g0u_70", ic = "_lg_78g0u_76", cc = "_xl_78g0u_82", Po = {
  select: rc,
  invalid: oc,
  xs: sc,
  sm: ac,
  md: lc,
  lg: ic,
  xl: cc
}, kr = at(
  function({ size: t = "md", invalid: n = !1, options: r, children: a, className: i, ...d }, s) {
    return /* @__PURE__ */ o(
      "select",
      {
        ref: s,
        "data-size": t,
        className: [
          Po.select,
          Po[t],
          n ? Po.invalid : null,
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
), Ta = [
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
], Ar = {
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
function yo(e, t) {
  return t.split(".").reduce((n, r) => {
    if (n != null)
      return n[r];
  }, e);
}
function Ss(e) {
  return e instanceof Date ? e.getTime() : typeof e == "string" && !Number.isNaN(Date.parse(e)) && /^\d{4}-\d{2}-\d{2}/.test(e) ? Date.parse(e) : e;
}
function Kr(e, t) {
  const n = Ss(e), r = Ss(t);
  if (typeof n == "number" && typeof r == "number") return n - r;
  const a = String(n ?? ""), i = String(r ?? "");
  return a < i ? -1 : a > i ? 1 : 0;
}
function Eo(e) {
  if (e.secondOperator == null) return !1;
  if (uc(e.secondOperator)) return !0;
  const t = e.secondValue;
  return t != null && t !== "";
}
function Os(e, t, n) {
  const r = yo(t, e.property), a = Es(
    r,
    e.value,
    e.operator,
    n
  );
  if (!Eo(e)) return a;
  const i = Es(
    r,
    e.secondValue,
    e.secondOperator,
    n
  );
  return (e.logicalOperator ?? "And") === "And" ? a && i : a || i;
}
function Es(e, t, n, r) {
  const a = r === "CaseInsensitive", i = (l) => a && typeof l == "string" ? l.toLowerCase() : l, d = i(e), s = i(t);
  switch (n) {
    case "Equals":
      return d === s || Array.isArray(d) && d.some((l) => i(l) === s);
    case "NotEquals":
      return d !== s && !(Array.isArray(d) && d.some((l) => i(l) === s));
    case "LessThan":
      return Kr(d, s) < 0;
    case "LessThanOrEquals":
      return Kr(d, s) <= 0;
    case "GreaterThan":
      return Kr(d, s) > 0;
    case "GreaterThanOrEquals":
      return Kr(d, s) >= 0;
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
function us(e) {
  return "filters" in e;
}
function Ca(e, t, n = {}) {
  const r = n.logicalOperator ?? "And", a = n.caseSensitivity ?? "CaseInsensitive";
  if (us(t)) {
    if (t.filters.length === 0) return !0;
    const i = t.operator ?? r;
    return t.filters[i === "Or" ? "some" : "every"](
      (d) => Ca(e, d, { logicalOperator: i, caseSensitivity: a })
    );
  }
  return t.operator === "Custom", Os(t, e, a);
}
function Ma(e, t, n = {}) {
  return e.filter((r) => Ca(r, t, n));
}
function fc(e) {
  return e.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}
function sn(e) {
  return typeof e == "string" ? `"${fc(e)}"` : typeof e == "number" || typeof e == "boolean" ? String(e) : e instanceof Date ? `"${e.toISOString()}"` : Array.isArray(e) ? `[${e.map(sn).join(", ")}]` : `"${String(e)}"`;
}
function pc(e) {
  const t = (a, i) => {
    switch (a) {
      case "Equals":
        return `${e.property}.Equals(${sn(i)})`;
      case "NotEquals":
        return `!${e.property}.Equals(${sn(i)})`;
      case "LessThan":
        return `${e.property}.LessThan(${sn(i)})`;
      case "LessThanOrEquals":
        return `${e.property}.LessThanOrEquals(${sn(i)})`;
      case "GreaterThan":
        return `${e.property}.GreaterThan(${sn(i)})`;
      case "GreaterThanOrEquals":
        return `${e.property}.GreaterThanOrEquals(${sn(i)})`;
      case "Contains":
        return `${e.property}.Contains(${sn(i)})`;
      case "StartsWith":
        return `${e.property}.StartsWith(${sn(i)})`;
      case "EndsWith":
        return `${e.property}.EndsWith(${sn(i)})`;
      case "DoesNotContain":
        return `!${e.property}.Contains(${sn(i)})`;
      case "In":
        return `${e.property}.In(${sn(i)})`;
      case "NotIn":
        return `!${e.property}.In(${sn(i)})`;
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
  if (!Eo(e))
    return t(e.operator, e.value);
  const n = e.logicalOperator ?? "And", r = e.secondOperator;
  return `(${t(e.operator, e.value)} ${n} ${t(
    r,
    e.secondValue
  )})`;
}
function hc(e) {
  return us(e) ? e.filters.length === 0 ? "" : `(${e.filters.map(hc).filter(Boolean).join(` ${e.operator} `)})` : pc(e);
}
function _c(e) {
  return e.replace(/'/g, "''");
}
const mc = {
  Equals: "eq",
  NotEquals: "ne",
  LessThan: "lt",
  LessThanOrEquals: "le",
  GreaterThan: "gt",
  GreaterThanOrEquals: "ge"
};
function gc(e, t) {
  const n = e.property, r = t === "CaseInsensitive", a = (c) => r ? `tolower(${c})` : c, i = (c) => typeof c == "string" ? `'${_c(c)}'` : c instanceof Date ? `'${c.toISOString()}'` : String(c ?? ""), d = (c, f) => {
    const p = typeof f == "string", g = p && r ? a(n) : n;
    switch (c) {
      case "Equals":
      case "NotEquals":
      case "LessThan":
      case "LessThanOrEquals":
      case "GreaterThan":
      case "GreaterThanOrEquals":
        return `${g} ${mc[c]} ${p && r ? a(i(f)) : i(f)}`;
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
  if (!Eo(e))
    return d(e.operator, e.value);
  const s = (e.logicalOperator ?? "And") === "And" ? "and" : "or", l = e.secondOperator;
  return `(${d(e.operator, e.value)} ${s} ${d(
    l,
    e.secondValue
  )})`;
}
function yc(e, t = {}) {
  const n = t.caseSensitivity ?? "CaseInsensitive";
  if (us(e)) {
    if (e.filters.length === 0) return "";
    const r = e.operator === "Or" ? "or" : "and";
    return `(${e.filters.map((a) => yc(a, { caseSensitivity: n })).filter(Boolean).join(` ${r} `)})`;
  }
  return gc(e, n);
}
function bc(e, t) {
  return t.length === 0 ? [...e] : [...e].sort((n, r) => {
    for (const a of t) {
      const i = a.sortOrder === "Ascending" ? 1 : -1, d = Kr(
        yo(n, a.property),
        yo(r, a.property)
      );
      if (d !== 0) return d * i;
    }
    return 0;
  });
}
const xc = "_filter_1dvqt_1", vc = "_rows_1dvqt_9", wc = "_row_1dvqt_9", kc = "_join_1dvqt_21", Nc = "_property_1dvqt_30", $c = "_operator_1dvqt_34", Sc = "_value_1dvqt_38", Oc = "_remove_1dvqt_42", Ec = "_bar_1dvqt_58", Tc = "_add_1dvqt_64", Cc = "_custom_1dvqt_78", Mc = "_summary_1dvqt_82", Ac = "_second_1dvqt_87", Dc = "_secondAdd_1dvqt_91", Ic = "_addSecond_1dvqt_95", zc = "_joinSelect_1dvqt_109", vt = {
  filter: xc,
  rows: vc,
  row: wc,
  join: kc,
  property: Nc,
  operator: $c,
  value: Sc,
  remove: Oc,
  bar: Ec,
  add: Tc,
  custom: Cc,
  summary: Mc,
  second: Ac,
  secondAdd: Dc,
  addSecond: Ic,
  joinSelect: zc
}, Dr = [
  "IsNull",
  "IsEmpty",
  "IsNotNull",
  "IsNotEmpty"
], Ts = {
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
function Cs({
  property: e,
  value: t,
  onChange: n
}) {
  if (e.editor != null)
    return /* @__PURE__ */ o(ot, { children: e.editor({ value: t, onChange: n }) });
  const r = e.type ?? "string";
  if (r === "enum" && e.values != null)
    return /* @__PURE__ */ o(
      kr,
      {
        "aria-label": e.title ?? e.name,
        className: vt.value,
        options: e.values,
        value: String(t ?? ""),
        onChange: (i) => n(i.target.value)
      }
    );
  if (r === "boolean")
    return /* @__PURE__ */ o(
      kr,
      {
        "aria-label": e.title ?? e.name,
        className: vt.value,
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
      className: vt.value,
      ...a,
      value: t == null ? "" : String(t),
      onChange: (i) => n(
        r === "number" && i.target.value !== "" ? Number(i.target.value) : i.target.value
      )
    }
  );
}
function rS({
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
  const [c, f] = W(
    () => r != null && r.length > 0 ? r.map((m, u) => ({ id: u, ...m })) : [
      {
        id: 0,
        property: e[0]?.name ?? "",
        operator: Ar[e[0]?.type ?? "string"],
        value: void 0
      }
    ]
  ), p = (m, u) => {
    f(
      (b) => b.map((E) => E.id === m ? { ...E, ...u } : E)
    );
  }, g = () => {
    const m = c[c.length - 1], u = Math.max(0, ...c.map((E) => E.id)) + 1, b = e[0];
    f((E) => [
      ...E,
      {
        id: u,
        property: m?.property ?? b?.name ?? "",
        operator: Ar[e.find(
          (x) => x.name === (m?.property ?? b?.name)
        )?.type ?? "string"],
        value: void 0
      }
    ]);
  }, h = (m) => {
    f(
      (u) => u.length > 1 ? u.filter((b) => b.id !== m) : u
    );
  }, y = Se(() => {
    const m = [];
    for (const u of c) {
      if (u.property === "" || (u.value == null || u.value === "") && !Dr.includes(u.operator)) continue;
      const E = {
        property: u.property,
        operator: u.operator,
        value: u.value
      }, { secondOperator: x } = u;
      x != null && Eo(u) && (E.secondOperator = x, E.secondValue = u.secondValue, E.logicalOperator = u.logicalOperator ?? "And"), m.push(E);
    }
    return m;
  }, [c]), _ = Se(() => s == null || y.length === 0 ? s : Ma(s, {
    operator: t,
    filters: y
  }, {
    caseSensitivity: n
  }), [s, y, t, n]);
  we(() => {
    d != null && s != null && d(_ ?? []);
  }, [_]);
  const v = (m) => e.find((u) => u.name === m) ?? { name: m, type: "string" };
  return /* @__PURE__ */ z("div", { className: [vt.filter, i].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ o("div", { className: vt.rows, role: "group", "aria-label": "Filter conditions", children: c.map((m, u) => {
      const b = v(m.property), E = a ? [Ar[b.type ?? "string"]] : Ta, x = !Dr.includes(m.operator), N = m.secondOperator != null;
      return /* @__PURE__ */ z(cs, { children: [
        /* @__PURE__ */ z("div", { className: vt.row, children: [
          u > 0 ? /* @__PURE__ */ o("span", { className: vt.join, "aria-hidden": "true", children: t }) : null,
          /* @__PURE__ */ o(
            kr,
            {
              "aria-label": `Condition ${u + 1} property`,
              className: vt.property,
              value: m.property,
              onChange: (w) => {
                const $ = e.find(
                  (k) => k.name === w.target.value
                );
                p(m.id, {
                  property: w.target.value,
                  operator: Ar[$?.type ?? "string"],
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
            kr,
            {
              "aria-label": `Condition ${u + 1} operator`,
              className: vt.operator,
              value: m.operator,
              onChange: (w) => {
                const $ = w.target.value;
                p(
                  m.id,
                  Dr.includes($) ? {
                    operator: $,
                    secondOperator: void 0,
                    secondValue: void 0,
                    logicalOperator: void 0
                  } : { operator: $ }
                );
              },
              options: E.map((w) => ({
                value: w,
                label: Ts[w]
              }))
            }
          ),
          x ? /* @__PURE__ */ o(
            Cs,
            {
              property: b,
              value: m.value,
              onChange: (w) => p(m.id, { value: w })
            }
          ) : null,
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: vt.remove,
              "aria-label": `Remove condition ${u + 1}`,
              onClick: () => h(m.id),
              children: /* @__PURE__ */ o(Te, { icon: "close", size: "sm" })
            }
          )
        ] }),
        x ? N ? /* @__PURE__ */ z(
          "div",
          {
            className: [vt.row, vt.second].filter(Boolean).join(" "),
            children: [
              /* @__PURE__ */ o(
                kr,
                {
                  "aria-label": `Condition ${u + 1} second-operator logic`,
                  className: vt.joinSelect,
                  value: m.logicalOperator ?? "And",
                  onChange: (w) => p(m.id, {
                    logicalOperator: w.target.value
                  }),
                  options: [
                    { value: "And", label: "And" },
                    { value: "Or", label: "Or" }
                  ]
                }
              ),
              /* @__PURE__ */ o(
                kr,
                {
                  "aria-label": `Condition ${u + 1} second operator`,
                  className: vt.operator,
                  value: m.secondOperator,
                  onChange: (w) => {
                    const $ = w.target.value;
                    p(
                      m.id,
                      Dr.includes($) ? { secondOperator: $, secondValue: void 0 } : { secondOperator: $ }
                    );
                  },
                  options: E.map((w) => ({
                    value: w,
                    label: Ts[w]
                  }))
                }
              ),
              m.secondOperator == null || !Dr.includes(m.secondOperator) ? /* @__PURE__ */ o(
                Cs,
                {
                  property: b,
                  value: m.secondValue,
                  onChange: (w) => p(m.id, { secondValue: w })
                }
              ) : null,
              /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: vt.remove,
                  "aria-label": `Remove second condition ${u + 1}`,
                  onClick: () => p(m.id, {
                    secondOperator: void 0,
                    secondValue: void 0,
                    logicalOperator: void 0
                  }),
                  children: /* @__PURE__ */ o(Te, { icon: "close", size: "sm" })
                }
              )
            ]
          }
        ) : /* @__PURE__ */ o("div", { className: vt.secondAdd, children: /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: vt.addSecond,
            onClick: () => p(m.id, {
              secondOperator: Ar[b.type ?? "string"],
              secondValue: void 0,
              logicalOperator: "And"
            }),
            children: "+ Second condition"
          }
        ) }) : null
      ] }, m.id);
    }) }),
    /* @__PURE__ */ z("div", { className: vt.bar, children: [
      /* @__PURE__ */ o("button", { type: "button", className: vt.add, onClick: g, children: "Add filter" }),
      l != null ? /* @__PURE__ */ o("div", { className: vt.custom, children: l }) : null,
      s != null ? /* @__PURE__ */ z("span", { className: vt.summary, "aria-live": "polite", children: [
        _?.length ?? 0,
        " of ",
        s.length
      ] }) : null
    ] })
  ] });
}
const Lc = "_pager_1du31_1", Pc = "_alignLeft_1du31_10", Rc = "_alignCenter_1du31_14", jc = "_alignRight_1du31_18", Bc = "_alignJustify_1du31_22", Fc = "_summary_1du31_26", Hc = "_controls_1du31_31", Uc = "_button_1du31_37", qc = "_active_1du31_73", Wc = "_ellipsis_1du31_85", Kc = "_size_1du31_91", qt = {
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
function Ms(e, t) {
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
  nextPageTitle: _ = "Next page",
  lastPageTitle: v = "Last page",
  pageTitleFormat: m = "Page {0}",
  pageAriaLabelFormat: u = "Page {0}",
  onPageChange: b,
  onPageSizeChange: E,
  ariaLabel: x = "Pagination",
  className: N,
  visible: w = !0
}) {
  const $ = n ?? r, [k, P] = W($), A = n !== void 0, L = A ? $ : k, D = Math.max(1, Math.ceil(e / t)), S = Math.min(Math.max(1, L), D), C = l ?? !0, M = d || D > 1, T = Vc(S, D, i), I = q(
    (re) => {
      const F = Math.min(Math.max(1, re), D);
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
  ), R = s === "center" ? qt.alignCenter : s === "right" ? qt.alignRight : s === "justify" ? qt.alignJustify : qt.alignLeft, K = {
    count: e,
    pageNumber: S,
    pageSize: t,
    pageCount: D
  }, te = (re) => {
    const F = Array.from(
      re.currentTarget.querySelectorAll(
        "button[data-pager-page]"
      )
    ), H = F.indexOf(document.activeElement);
    H !== -1 && (re.key === "ArrowRight" || re.key === "ArrowDown" ? (re.preventDefault(), (F[H + 1] ?? F[0])?.focus()) : re.key === "ArrowLeft" || re.key === "ArrowUp" ? (re.preventDefault(), (F[H - 1] ?? F[F.length - 1])?.focus()) : re.key === "Home" ? (re.preventDefault(), F[0]?.focus()) : re.key === "End" && (re.preventDefault(), F[F.length - 1]?.focus()));
  };
  return w === !1 || !M ? null : /* @__PURE__ */ z(
    "nav",
    {
      className: [qt.pager, R, N].filter(Boolean).join(" "),
      "aria-label": x,
      children: [
        C && /* @__PURE__ */ o("span", { className: qt.summary, "aria-live": "polite", children: p ? p(K) : Gc(f, S, D, e) }),
        /* @__PURE__ */ z(
          "div",
          {
            className: qt.controls,
            role: "group",
            "aria-label": x,
            onKeyDown: te,
            children: [
              /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: qt.button,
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
                  className: qt.button,
                  disabled: S <= 1,
                  onClick: () => I(S - 1),
                  "aria-label": y,
                  title: y,
                  children: "‹"
                }
              ),
              T.map(
                (re, F) => re === "ellipsis" ? /* @__PURE__ */ o("span", { className: qt.ellipsis, "aria-hidden": "true", children: "…" }, `e${F}`) : /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    "data-pager-page": re,
                    className: [qt.button, re === S ? qt.active : ""].filter(Boolean).join(" "),
                    "aria-current": re === S ? "page" : void 0,
                    "aria-label": Ms(u, re),
                    title: Ms(m, re),
                    onClick: () => I(re),
                    children: re
                  },
                  re
                )
              ),
              /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: qt.button,
                  disabled: S >= D,
                  onClick: () => I(S + 1),
                  "aria-label": _,
                  title: _,
                  children: "›"
                }
              ),
              /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: qt.button,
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
        c && a && a.length > 0 && /* @__PURE__ */ z("label", { className: qt.size, children: [
          /* @__PURE__ */ o("span", { children: g }),
          /* @__PURE__ */ o(
            "select",
            {
              value: t,
              onChange: (re) => E?.(Number(re.target.value)),
              "aria-label": g,
              children: a.map((re) => /* @__PURE__ */ o("option", { value: re, children: re }, re))
            }
          )
        ] })
      ]
    }
  );
}
function Xo(e) {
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
const Aa = "";
function Xc(e, t, n, r, a) {
  if (t.length === 0) return e.map((s) => ({ type: "row", row: s }));
  const i = (s) => n.find((l) => l.property === s), d = (s, l, c) => {
    const f = t[l];
    if (f === void 0)
      return s.map((_) => ({ type: "row", row: _ }));
    const p = i(f), g = /* @__PURE__ */ new Map(), h = [];
    s.forEach((_) => {
      const v = String(a(_, f) ?? ""), m = g.get(v);
      m ? m.push(_) : (g.set(v, [_]), h.push(v));
    });
    const y = [];
    return h.forEach((_) => {
      const v = g.get(_), m = [...c, _].join(Aa), u = v[0], b = u !== void 0 ? a(u, f) : void 0;
      y.push({
        type: "group",
        group: {
          key: m,
          display: bo(b, p?.format),
          property: f,
          title: p?.title ?? f,
          count: v.length,
          level: l
        }
      }), r.has(m) && y.push(...d(v, l + 1, [...c, _]));
    }), y;
  };
  return d(e, 0, []);
}
function As(e, t, n) {
  const r = /* @__PURE__ */ new Set(), a = (i, d, s) => {
    const l = t[d];
    if (l === void 0 || i.length === 0) return;
    const c = /* @__PURE__ */ new Map(), f = [];
    i.forEach((p) => {
      const g = String(n(p, l) ?? ""), h = c.get(g);
      h ? h.push(p) : (c.set(g, [p]), f.push(g));
    }), f.forEach((p) => {
      const g = [...s, p].join(Aa);
      r.add(g), a(c.get(p), d + 1, [...s, p]);
    });
  };
  return a(e, 0, []), r;
}
function no(e, t) {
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
    return yo(e, t);
}
function bo(e, t) {
  if (t == null || t === "") return String(e ?? "");
  const n = /^N(\d+)$/i.exec(t);
  if (n && typeof e == "number") return e.toFixed(Number(n[1]));
  if (t === "d" || t === "D") {
    const r = e instanceof Date ? e : typeof e == "string" ? new Date(e) : null;
    return r != null && !Number.isNaN(r.getTime()) ? r.toLocaleDateString() : String(e ?? "");
  }
  return String(e ?? "");
}
const Ds = [
  "Ascending",
  "Descending",
  null
];
function Qc(e, t, n = {}) {
  const r = e.find((i) => i.property === t), a = Ds[(r ? Ds.indexOf(r.sortOrder) : -1) + 1] ?? null;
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
  ), a = r.length > 0 ? Ma(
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
function Is(e) {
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
      t.map((d) => r(bo(n(i, d.property), d.format))).join(",")
    );
  }), `${a.join(`\r
`)}\r
`;
}
const sd = "_grid_xrf2a_1", ad = "_toolbar_xrf2a_8", ld = "_picker_xrf2a_13", id = "_pickerButton_xrf2a_17", cd = "_pickerPanel_xrf2a_31", dd = "_pickerItem_xrf2a_46", ud = "_groupPanel_xrf2a_55", fd = "_groupPanelActive_xrf2a_66", pd = "_groupPanelText_xrf2a_70", hd = "_groupChip_xrf2a_74", _d = "_groupRemove_xrf2a_85", md = "_groupRow_xrf2a_94", gd = "_groupCell_xrf2a_98", yd = "_groupToggle_xrf2a_104", bd = "_editRow_xrf2a_117", xd = "_editCell_xrf2a_121", vd = "_editInput_xrf2a_127", wd = "_commandCell_xrf2a_137", kd = "_commandButton_xrf2a_144", Nd = "_data_xrf2a_159", $d = "_table_xrf2a_166", Sd = "_header_xrf2a_172", Od = "_center_xrf2a_185", Ed = "_right_xrf2a_189", Td = "_sortButton_xrf2a_193", Cd = "_sortIndicator_xrf2a_211", Md = "_sortIndex_xrf2a_215", Ad = "_cell_xrf2a_226", Dd = "_clickable_xrf2a_241", Id = "_frozen_xrf2a_249", zd = "_selected_xrf2a_255", Ld = "_resizeHandle_xrf2a_263", Pd = "_filterCell_xrf2a_281", Rd = "_filterSelect_xrf2a_292", jd = "_filterInput_xrf2a_303", Bd = "_empty_xrf2a_314", Fd = "_loading_xrf2a_320", Hd = "_visuallyHidden_xrf2a_334", Ud = "_virtualScroller_xrf2a_343", qd = "_spacerRow_xrf2a_348", Wd = "_footerRow_xrf2a_353", Kd = "_footerCell_xrf2a_357", Gd = "_footerValue_xrf2a_364", Ee = {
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
  groupRemove: _d,
  groupRow: md,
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
  sortButton: Td,
  sortIndicator: Cd,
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
  footerValue: Gd
}, Vd = {
  Ascending: "ascending",
  Descending: "descending"
};
function zs(e, t) {
  return e.filterable ?? t;
}
function Yd(e, t) {
  return e.sortable ?? t;
}
function Xd(e) {
  return e instanceof HTMLElement && !!e.closest("button, select, input, a, label, [data-dx-grid-resize]");
}
function oS({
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
  showPageSizeSelector: _ = !0,
  selectionMode: v = "None",
  selectedKeys: m,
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
  onRangeChange: C,
  virtualize: M = !1,
  virtualRowHeight: T = 40,
  virtualHeight: I = 480,
  editMode: R = "None",
  allowRowCreate: K = !1,
  onRowUpdate: te,
  onRowCreate: re,
  onRowDelete: F,
  isLoading: H = !1,
  empty: ce = "No records found",
  ariaLabel: Y,
  className: V,
  onRowClick: X
}) {
  const _e = Y != null ? `${Y} ` : "", [ne, ge] = W([]), [Z, Oe] = W(
    /* @__PURE__ */ new Map()
  ), [le, De] = W(1), [be, We] = W(f), [Je, Ge] = W(
    () => e.map((G, J) => no(G, J))
  ), [Qe, He] = W(
    () => new Set(
      e.map((G, J) => G.visible !== !1 ? no(G, J) : "").filter(Boolean)
    )
  ), [gt, oe] = W({}), [Ce, lt] = W(!1), [ze, st] = W([]), [Xe, Tt] = W(
    null
  ), [yt, it] = W(null), [ft, Ve] = W({}), [Ct, ie] = W(0), [Le, wt] = W(I), Mt = ae(null), bt = ae(null), j = Se(() => {
    const G = /* @__PURE__ */ new Map();
    return e.forEach((J, xe) => G.set(no(J, xe), J)), G;
  }, [e]), Q = Se(
    () => Je.filter((G) => Qe.has(G)).map((G) => ({ key: G, column: j.get(G) })).filter(
      (G) => G.column != null
    ),
    [Je, Qe, j]
  ), ye = Se(
    () => Zc(Q, gt),
    [Q, gt]
  ), Ne = R !== "None" || F != null || K, pe = Se(() => {
    if (D) {
      const G = S ?? t.length, J = Math.max(1, Math.ceil(G / be));
      return {
        items: [...t],
        filtered: [...t],
        total: G,
        pageCount: J,
        pageNumber: le,
        pageSize: be,
        sorts: ne,
        filters: Z
      };
    }
    return nd(
      t,
      {
        sorts: ne,
        filters: Z,
        pageNumber: le,
        // Without a pager the grid shows every row (Radzen parity); the
        // internal slice only applies when paging UI is on.
        pageSize: c ? be : Number.MAX_SAFE_INTEGER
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
    ne,
    Z,
    le,
    be,
    l,
    s,
    e,
    D,
    S,
    c
  ]), U = ae(C);
  we(() => {
    U.current = C;
  });
  const he = Se(
    () => [...Z.entries()].filter(([, G]) => G.value !== "" && G.value !== void 0).map(([G, J]) => ({
      property: G,
      operator: J.operator ?? Is(
        e.find((xe) => xe.property === G)?.type ?? "string"
      ),
      value: J.value ?? ""
    })),
    [Z, e]
  );
  we(() => {
    !D || U.current == null || U.current({
      start: (le - 1) * be,
      count: be,
      pageNumber: le,
      pageSize: be,
      sorts: ne,
      filters: he,
      logicalOperator: l
    });
  }, [
    D,
    le,
    be,
    ne,
    he,
    l
  ]);
  const Re = Se(() => new Set(ze), [ze]), Ie = Se(() => Xe || (k ? As(pe.items, ze, lr) : /* @__PURE__ */ new Set()), [Xe, k, pe.items, ze]), It = Se(
    () => Xc(pe.items, ze, e, Ie, lr),
    [pe.items, ze, e, Ie]
  ), et = Se(
    () => ze.length > 0 ? Q.filter(
      (G) => G.column.property == null || !Re.has(G.column.property)
    ) : Q,
    [Q, ze, Re]
  ), gn = (G) => {
    G !== "" && ge(Qc(ne, G, { multi: a }));
  }, $n = (G, J) => {
    Oe((xe) => {
      const ve = new Map(xe);
      return ve.set(G, J), ve;
    }), De(1);
  }, ee = (G) => {
    We(G), De(1);
  }, de = (G) => {
    if (v === "None") return;
    const J = n(G), xe = m ?? [];
    let ve;
    v === "Single" ? ve = xe.length === 1 && xe[0] === J ? [] : [J] : ve = xe.includes(J) ? xe.filter((nt) => nt !== J) : [...xe, J], u?.(ve);
  }, me = (G) => {
    X?.(G);
  }, $e = (G, J, xe) => {
    Mt.current = { key: G, startX: J, startWidth: xe };
  }, ke = (G) => {
    const J = Mt.current;
    if (!J) return;
    const xe = G - J.startX, ve = Math.max(48, J.startWidth + xe);
    oe((nt) => ({ ...nt, [J.key]: `${ve}px` }));
  }, Ae = () => {
    Mt.current = null;
  }, Ye = (G) => {
    bt.current = G;
  }, Fe = (G) => {
    const J = bt.current;
    bt.current = null, !(!J || J === G) && Ge((xe) => {
      const ve = [...xe], nt = ve.indexOf(J), zt = ve.indexOf(G);
      return nt < 0 || zt < 0 ? xe : (ve.splice(nt, 1), ve.splice(zt, 0, J), ve);
    });
  }, dt = (G) => {
    He((J) => {
      const xe = new Set(J);
      return xe.has(G) ? xe.delete(G) : xe.add(G), xe;
    });
  }, xt = () => {
    const G = bt.current;
    if (bt.current = null, !G || !w) return;
    const xe = j.get(G)?.property;
    xe && (st(
      (ve) => ve.includes(xe) ? ve : [...ve, xe]
    ), Tt(null));
  }, je = (G) => {
    st((J) => J.filter((xe) => xe !== G)), Tt(null);
  }, tt = (G) => {
    Tt((J) => {
      const xe = J ?? (k ? As(pe.items, ze, lr) : /* @__PURE__ */ new Set()), ve = new Set(xe);
      return ve.has(G) ? ve.delete(G) : ve.add(G), ve;
    });
  }, ut = (G) => {
    const J = {};
    e.forEach((xe) => {
      xe.property && (J[xe.property] = lr(G, xe.property));
    }), Ve(J), it(String(n(G)));
  }, Qt = () => {
    const G = {};
    e.forEach((J) => {
      J.property && J.type === "boolean" && (G[J.property] = !1);
    }), Ve(G), it("__new__");
  }, At = () => {
    it(null), Ve({});
  }, un = (G) => {
    if (yt === "__new__") {
      const J = Object.fromEntries(
        e.filter((xe) => xe.property).map((xe) => [xe.property, ft[xe.property]])
      );
      re?.(J);
    } else if (G != null) {
      const J = { ...G, ...ft };
      te?.(G, J);
    }
    At();
  }, Jn = c && (h === "Top" || h === "TopAndBottom"), Qn = c && (h === "Bottom" || h === "TopAndBottom"), Un = d && e.some((G) => zs(G, d)), Mo = (G, J, xe) => G.render ? G.render(J, { index: 0 }) : bo(lr(J, G.property), G.format), Ao = (G) => {
    const J = [Ee.cell];
    return G.align === "center" && J.push(Ee.center), G.align === "right" && J.push(Ee.right), G.frozen && J.push(Ee.frozen), J.join(" ");
  }, yn = D ? t : pe.filtered, Qr = () => {
    const G = od(
      yn,
      et.map((nt) => nt.column)
    ), J = new Blob([`\uFEFF${G}`], {
      type: "text/csv;charset=utf-8"
    }), xe = URL.createObjectURL(J), ve = document.createElement("a");
    ve.href = xe, ve.download = `${L}.csv`, document.body.appendChild(ve), ve.click(), ve.remove(), URL.revokeObjectURL(xe);
  }, bn = It.length, Ht = Se(() => {
    if (!M || bn === 0)
      return { start: 0, end: bn, top: 0, bottom: 0 };
    const G = 5, J = Math.max(
      0,
      Math.floor(Ct / T) - G
    ), xe = Math.ceil(Le / T) + G * 2, ve = Math.min(bn, J + xe), nt = J * T, zt = Math.max(0, (bn - ve) * T);
    return { start: J, end: ve, top: nt, bottom: zt };
  }, [M, bn, Ct, T, Le]), Or = et.length + (Ne ? 1 : 0);
  return /* @__PURE__ */ z("div", { className: [Ee.grid, V].filter(Boolean).join(" "), children: [
    Jn && /* @__PURE__ */ o(
      Xo,
      {
        pageNumber: pe.pageNumber,
        pageSize: pe.pageSize,
        count: pe.total,
        pageSizeOptions: p,
        pageNumbersCount: g,
        showSummary: y,
        showPageSizeSelector: _,
        ariaLabel: `${_e}${Qn ? "Pagination (top)" : "Pagination"}`,
        onPageChange: De,
        onPageSizeChange: ee
      }
    ),
    (w || K || b || A) && /* @__PURE__ */ z("div", { className: Ee.toolbar, children: [
      w && // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- drop target for drag-to-group (pointer affordance)
      /* @__PURE__ */ o(
        "div",
        {
          className: [
            Ee.groupPanel,
            ze.length > 0 ? Ee.groupPanelActive : ""
          ].filter(Boolean).join(" "),
          "data-dx-grid-group-panel": !0,
          onDragOver: w ? (G) => G.preventDefault() : void 0,
          onDrop: w ? xt : void 0,
          children: ze.length > 0 ? ze.map((G) => {
            const J = e.find((xe) => xe.property === G)?.title ?? G;
            return /* @__PURE__ */ z("span", { className: Ee.groupChip, children: [
              J,
              ":",
              " ",
              /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: Ee.groupRemove,
                  onClick: () => je(G),
                  "aria-label": `Remove group by ${J}`,
                  children: /* @__PURE__ */ o(Te, { icon: "close", size: "sm" })
                }
              )
            ] }, G);
          }) : /* @__PURE__ */ o("span", { className: Ee.groupPanelText, children: $ })
        }
      ),
      K && /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          className: Ee.pickerButton,
          onClick: Qt,
          children: "Add row"
        }
      ),
      b && /* @__PURE__ */ z("div", { className: Ee.picker, children: [
        /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Ee.pickerButton,
            "aria-haspopup": "menu",
            "aria-expanded": Ce,
            onClick: () => lt((G) => !G),
            children: E
          }
        ),
        Ce && /* @__PURE__ */ o(
          "div",
          {
            className: Ee.pickerPanel,
            role: "menu",
            "aria-label": E,
            children: e.map((G, J) => {
              const xe = no(G, J);
              return /* @__PURE__ */ z("label", { className: Ee.pickerItem, children: [
                /* @__PURE__ */ o(
                  "input",
                  {
                    type: "checkbox",
                    checked: Qe.has(xe),
                    onChange: () => dt(xe)
                  }
                ),
                G.title ?? G.property
              ] }, xe);
            })
          }
        )
      ] }),
      A && /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          className: Ee.pickerButton,
          onClick: Qr,
          children: "Export CSV"
        }
      )
    ] }),
    /* @__PURE__ */ z(
      "div",
      {
        className: [Ee.data, M ? Ee.virtualScroller : ""].filter(Boolean).join(" "),
        style: M ? { maxHeight: I } : void 0,
        onScroll: M ? (G) => {
          ie(G.currentTarget.scrollTop), wt(G.currentTarget.clientHeight);
        } : void 0,
        children: [
          /* @__PURE__ */ z(
            "table",
            {
              className: Ee.table,
              role: "grid",
              "aria-rowcount": (M ? bn : pe.total) + 1,
              "aria-label": Y,
              "aria-busy": H || void 0,
              children: [
                /* @__PURE__ */ z("colgroup", { children: [
                  et.map(({ key: G, column: J }) => /* @__PURE__ */ o(
                    "col",
                    {
                      style: {
                        width: gt[G] ?? J.width,
                        minWidth: J.minWidth,
                        maxWidth: J.maxWidth
                      }
                    },
                    G
                  )),
                  Ne && /* @__PURE__ */ o("col", { style: { width: "8rem" } })
                ] }),
                /* @__PURE__ */ z("thead", { children: [
                  /* @__PURE__ */ z("tr", { children: [
                    et.map(({ key: G, column: J }) => {
                      const xe = Yd(J, r), ve = ne.find(($t) => $t.property === J.property), nt = ve ? ne.indexOf(ve) + 1 : 0, zt = J.align ?? "left";
                      return /* @__PURE__ */ z(
                        "th",
                        {
                          "aria-sort": xe && ve ? Vd[ve.sortOrder] : "none",
                          className: [
                            Ee.header,
                            zt === "center" ? Ee.center : "",
                            zt === "right" ? Ee.right : "",
                            J.frozen ? Ee.frozen : ""
                          ].filter(Boolean).join(" "),
                          style: J.frozen ? { left: ye[G] } : void 0,
                          scope: "col",
                          draggable: N || w || void 0,
                          onDragStart: N || w ? ($t) => {
                            $t.dataTransfer && ($t.dataTransfer.effectAllowed = "move"), Ye(G);
                          } : void 0,
                          onDragOver: N ? ($t) => $t.preventDefault() : void 0,
                          onDrop: N ? () => Fe(G) : void 0,
                          children: [
                            xe ? /* @__PURE__ */ z(
                              "button",
                              {
                                type: "button",
                                className: Ee.sortButton,
                                onClick: () => J.property != null && gn(J.property),
                                "aria-label": ve ? ve.sortOrder === "Ascending" ? `Sort ${J.title ?? J.property} descending` : `Sort ${J.title ?? J.property} ascending` : `Sort ${J.title ?? J.property} ascending`,
                                children: [
                                  J.title ?? J.property,
                                  ve && /* @__PURE__ */ o(
                                    "span",
                                    {
                                      className: Ee.sortIndicator,
                                      "aria-hidden": "true",
                                      children: ve.sortOrder === "Ascending" ? "▲" : "▼"
                                    }
                                  ),
                                  nt > 1 && i && /* @__PURE__ */ o("span", { className: Ee.sortIndex, children: nt })
                                ]
                              }
                            ) : J.title ?? J.property,
                            x && // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- pointer-drag column resize; keyboard column resize is not implemented
                            /* @__PURE__ */ o(
                              "span",
                              {
                                className: Ee.resizeHandle,
                                "data-dx-grid-resize": !0,
                                role: "separator",
                                "aria-orientation": "vertical",
                                "aria-label": `Resize ${J.title ?? J.property}`,
                                onMouseDown: ($t) => {
                                  $t.preventDefault(), $t.stopPropagation();
                                  const xn = gt[G] ?? J.width, Dt = xn ? parseFloat(xn) : 96;
                                  $e(
                                    G,
                                    $t.clientX,
                                    Number.isFinite(Dt) ? Dt : 96
                                  );
                                },
                                onMouseMove: ($t) => {
                                  Mt.current?.key === G && ke($t.clientX);
                                },
                                onMouseUp: Ae,
                                onMouseLeave: () => {
                                  Mt.current?.key === G && Ae();
                                }
                              }
                            )
                          ]
                        },
                        G
                      );
                    }),
                    Ne && /* @__PURE__ */ o("th", { className: Ee.header, scope: "col", children: "Actions" })
                  ] }),
                  Un && /* @__PURE__ */ o("tr", { children: et.map(({ key: G, column: J }) => {
                    if (!zs(J, d))
                      return /* @__PURE__ */ o("td", { className: Ee.filterCell }, G);
                    const xe = Z.get(J.property ?? "");
                    return /* @__PURE__ */ z("td", { className: Ee.filterCell, children: [
                      /* @__PURE__ */ z(
                        "label",
                        {
                          className: Ee.visuallyHidden,
                          htmlFor: `df-${J.property}`,
                          children: [
                            "Filter ",
                            J.title ?? J.property
                          ]
                        }
                      ),
                      /* @__PURE__ */ o(
                        "select",
                        {
                          id: `df-${J.property}`,
                          className: Ee.filterSelect,
                          value: xe?.operator ?? Is(J.type ?? "string"),
                          onChange: (ve) => $n(J.property ?? "", {
                            ...xe,
                            operator: ve.target.value
                          }),
                          "aria-label": `${J.title ?? J.property} operator`,
                          children: Ta.filter((ve) => ve !== "Custom").map(
                            (ve) => /* @__PURE__ */ o("option", { value: ve, children: ve }, ve)
                          )
                        }
                      ),
                      /* @__PURE__ */ o(
                        "input",
                        {
                          className: Ee.filterInput,
                          value: xe?.value ?? "",
                          onChange: (ve) => $n(J.property ?? "", {
                            ...xe,
                            value: ve.target.value
                          }),
                          placeholder: `Filter ${J.title ?? J.property}`,
                          "aria-label": `${J.title ?? J.property} value`
                        }
                      )
                    ] }, G);
                  }) })
                ] }),
                /* @__PURE__ */ z("tbody", { children: [
                  yt === "__new__" && /* @__PURE__ */ z("tr", { className: Ee.editRow, children: [
                    et.map(({ key: G, column: J }) => /* @__PURE__ */ o("td", { className: Ee.editCell, children: J.property && /* @__PURE__ */ o(
                      "input",
                      {
                        className: Ee.editInput,
                        type: J.type === "number" ? "number" : J.type === "boolean" ? "checkbox" : "text",
                        checked: J.type === "boolean" ? !!ft[J.property] : void 0,
                        value: J.type === "boolean" ? void 0 : String(ft[J.property] ?? ""),
                        onChange: (xe) => Ve((ve) => ({
                          ...ve,
                          [J.property]: J.type === "boolean" ? xe.target.checked : xe.target.value
                        })),
                        "aria-label": `${J.title ?? J.property} (new)`
                      }
                    ) }, G)),
                    Ne && /* @__PURE__ */ z("td", { className: Ee.editCell, children: [
                      /* @__PURE__ */ o(
                        "button",
                        {
                          type: "button",
                          className: Ee.commandButton,
                          onClick: () => un(),
                          children: "Save"
                        }
                      ),
                      /* @__PURE__ */ o(
                        "button",
                        {
                          type: "button",
                          className: Ee.commandButton,
                          onClick: At,
                          children: "Cancel"
                        }
                      )
                    ] })
                  ] }),
                  Ht.top > 0 && /* @__PURE__ */ o("tr", { className: Ee.spacerRow, "aria-hidden": "true", children: /* @__PURE__ */ o(
                    "td",
                    {
                      colSpan: Or,
                      style: { height: Ht.top }
                    }
                  ) }),
                  It.slice(Ht.start, Ht.end).map((G, J) => {
                    const xe = Ht.start + J, ve = M ? xe + 2 : void 0;
                    if (G.type === "group" && G.group) {
                      const Dt = Ie.has(G.group.key);
                      return /* @__PURE__ */ o(
                        "tr",
                        {
                          className: Ee.groupRow,
                          "aria-rowindex": ve,
                          children: /* @__PURE__ */ o("td", { colSpan: Or, className: Ee.groupCell, children: /* @__PURE__ */ z(
                            "button",
                            {
                              type: "button",
                              className: Ee.groupToggle,
                              "aria-expanded": Dt,
                              style: {
                                paddingInlineStart: `${G.group.level * 16}px`
                              },
                              onClick: () => tt(G.group.key),
                              children: [
                                /* @__PURE__ */ o("span", { "aria-hidden": "true", children: Dt ? "▼" : "▶" }),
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
                    const nt = G.row, zt = n(nt), $t = (m ?? []).includes(zt), xn = yt != null && yt === String(zt);
                    return /* @__PURE__ */ z(
                      "tr",
                      {
                        "aria-rowindex": ve,
                        className: [
                          X || v !== "None" ? Ee.clickable : "",
                          $t ? Ee.selected : "",
                          xn ? Ee.editRow : ""
                        ].filter(Boolean).join(" "),
                        "aria-selected": v !== "None" ? $t : void 0,
                        onClick: X || v !== "None" ? (Dt) => {
                          Xd(Dt.target) || (me(nt), de(nt));
                        } : void 0,
                        children: [
                          et.map(({ key: Dt, column: kt }) => /* @__PURE__ */ o(
                            "td",
                            {
                              className: Ao(kt),
                              style: kt.frozen ? { left: ye[Dt] } : void 0,
                              children: xn && kt.property ? /* @__PURE__ */ o(
                                "input",
                                {
                                  className: Ee.editInput,
                                  type: kt.type === "number" ? "number" : kt.type === "boolean" ? "checkbox" : "text",
                                  checked: kt.type === "boolean" ? !!ft[kt.property] : void 0,
                                  value: kt.type === "boolean" ? void 0 : String(ft[kt.property] ?? ""),
                                  onChange: (en) => Ve((Do) => ({
                                    ...Do,
                                    [kt.property]: kt.type === "boolean" ? en.target.checked : en.target.value
                                  })),
                                  "aria-label": `${kt.title ?? kt.property} (edit)`
                                }
                              ) : Mo(kt, nt)
                            },
                            Dt
                          )),
                          Ne && /* @__PURE__ */ o("td", { className: Ee.commandCell, children: xn ? /* @__PURE__ */ z(ot, { children: [
                            /* @__PURE__ */ o(
                              "button",
                              {
                                type: "button",
                                className: Ee.commandButton,
                                onClick: () => un(nt),
                                children: "Save"
                              }
                            ),
                            /* @__PURE__ */ o(
                              "button",
                              {
                                type: "button",
                                className: Ee.commandButton,
                                onClick: At,
                                children: "Cancel"
                              }
                            )
                          ] }) : /* @__PURE__ */ z(ot, { children: [
                            R !== "None" && /* @__PURE__ */ o(
                              "button",
                              {
                                type: "button",
                                className: Ee.commandButton,
                                onClick: () => ut(nt),
                                children: "Edit"
                              }
                            ),
                            F && /* @__PURE__ */ o(
                              "button",
                              {
                                type: "button",
                                className: Ee.commandButton,
                                onClick: () => F(nt),
                                children: "Delete"
                              }
                            )
                          ] }) })
                        ]
                      },
                      zt
                    );
                  }),
                  Ht.bottom > 0 && /* @__PURE__ */ o("tr", { className: Ee.spacerRow, "aria-hidden": "true", children: /* @__PURE__ */ o(
                    "td",
                    {
                      colSpan: Or,
                      style: { height: Ht.bottom }
                    }
                  ) })
                ] }),
                P && P.length > 0 && /* @__PURE__ */ o("tfoot", { children: /* @__PURE__ */ z("tr", { className: Ee.footerRow, children: [
                  et.map(({ key: G, column: J }) => {
                    const xe = P.filter(
                      (ve) => ve.property === J.property
                    );
                    return /* @__PURE__ */ o(
                      "td",
                      {
                        className: [
                          Ee.footerCell,
                          J.align === "right" ? Ee.right : "",
                          J.align === "center" ? Ee.center : ""
                        ].filter(Boolean).join(" "),
                        children: xe.map((ve, nt) => /* @__PURE__ */ z(
                          "div",
                          {
                            className: Ee.footerValue,
                            children: [
                              ve.title ? `${ve.title}: ` : "",
                              bo(
                                rd(yn, ve, lr),
                                ve.format
                              )
                            ]
                          },
                          `${ve.property}-${ve.type}-${nt}`
                        ))
                      },
                      G
                    );
                  }),
                  Ne && /* @__PURE__ */ o("td", { className: Ee.footerCell })
                ] }) })
              ]
            }
          ),
          pe.items.length === 0 && !H && /* @__PURE__ */ o("div", { className: Ee.empty, children: ce }),
          H && /* @__PURE__ */ o("div", { className: Ee.loading, role: "status", children: "Loading…" })
        ]
      }
    ),
    Qn && /* @__PURE__ */ o(
      Xo,
      {
        pageNumber: pe.pageNumber,
        pageSize: pe.pageSize,
        count: pe.total,
        pageSizeOptions: p,
        pageNumbersCount: g,
        showSummary: y,
        showPageSizeSelector: _,
        ariaLabel: `${_e}${Jn ? "Pagination (bottom)" : "Pagination"}`,
        onPageChange: De,
        onPageSizeChange: ee
      }
    )
  ] });
}
const Zd = "_wrap_avqds_1", Jd = "_grid_avqds_7", Qd = "_stacked_avqds_13", eu = "_item_avqds_19", tu = "_empty_avqds_25", Ir = {
  wrap: Zd,
  grid: Jd,
  stacked: Qd,
  item: eu,
  empty: tu
};
function sS({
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
  const [g, h] = W(1), [y, _] = W(t), v = e.length, m = Math.max(1, Math.ceil(v / y)), u = Math.min(Math.max(1, g), m), b = Se(() => {
    const x = (u - 1) * y;
    return e.slice(x, x + y);
  }, [e, u, y]), E = r ? Ir.grid : Ir.stacked;
  return /* @__PURE__ */ z(
    "div",
    {
      className: [Ir.wrap, f].filter(Boolean).join(" "),
      "aria-label": p,
      children: [
        l && s != null ? s : v === 0 ? d ?? /* @__PURE__ */ o("div", { className: Ir.empty, children: i }) : /* @__PURE__ */ o("div", { className: E, children: b.map((x, N) => /* @__PURE__ */ o("div", { className: Ir.item, children: a ? a(x, N) : String(x) }, N)) }),
        /* @__PURE__ */ o(
          Xo,
          {
            ariaLabel: `${p} Pagination`,
            pageNumber: u,
            pageSize: y,
            count: v,
            pageSizeOptions: n,
            showPageSizeSelector: c,
            onPageChange: h,
            onPageSizeChange: (x) => {
              _(x), h(1);
            }
          }
        )
      ]
    }
  );
}
const nu = "_label_1qfpw_1", ru = {
  label: nu
}, aS = at(function({ className: t, children: n, ...r }, a) {
  return /* @__PURE__ */ o(
    "label",
    {
      ref: a,
      className: [ru.label, t].filter(Boolean).join(" "),
      ...r,
      children: n
    }
  );
}), ou = "_textbox_162vt_1", su = "_invalid_162vt_37", au = "_xs_162vt_58", lu = "_sm_162vt_64", iu = "_md_162vt_70", cu = "_lg_162vt_76", du = "_xl_162vt_82", Ro = {
  textbox: ou,
  invalid: su,
  xs: au,
  sm: lu,
  md: iu,
  lg: cu,
  xl: du
}, fs = at(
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
          Ro.textbox,
          Ro[t],
          n ? Ro.invalid : null,
          r
        ].filter(Boolean).join(" "),
        "aria-invalid": n || void 0,
        ...d
      }
    );
  }
), ro = fs, uu = "_checkbox_1bb6c_1", fu = {
  checkbox: uu
}, pu = at(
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
        className: [fu.checkbox, t].filter(Boolean).join(" "),
        ...r
      }
    );
  }
), hu = {
  switch: "_switch_19gf1_1"
}, lS = at(function({ className: t, ...n }, r) {
  const [a, i] = W(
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
      className: [hu.switch, t].filter(Boolean).join(" "),
      ...n,
      onChange: (s) => {
        n.checked === void 0 && i(s.target.checked), n.onChange?.(s);
      }
    }
  );
}), _u = "_trigger_1degz_1", mu = "_tooltip_1degz_7", gu = "_top_1degz_37", yu = "_right_1degz_43", bu = "_bottom_1degz_49", xu = "_left_1degz_55", vu = "_arrow_1degz_61", wu = "_floating_1degz_73", qn = {
  trigger: _u,
  tooltip: mu,
  "se-tooltip-in": "_se-tooltip-in_1degz_1",
  top: gu,
  right: yu,
  bottom: bu,
  left: xu,
  arrow: vu,
  floating: wu,
  "se-floating-tooltip-in": "_se-floating-tooltip-in_1degz_1"
}, oo = 8;
function ku(e, t) {
  switch (t) {
    case "bottom":
      return {
        top: e.bottom + oo,
        left: e.left + e.width / 2,
        transform: "translate(-50%, 0)"
      };
    case "left":
      return {
        top: e.top + e.height / 2,
        left: e.left - oo,
        transform: "translate(-100%, -50%)"
      };
    case "right":
      return {
        top: e.top + e.height / 2,
        left: e.right + oo,
        transform: "translate(0, -50%)"
      };
    default:
      return {
        top: e.top - oo,
        left: e.left + e.width / 2,
        transform: "translate(-50%, -100%)"
      };
  }
}
function iS({
  content: e,
  children: t,
  placement: n = "top",
  delayMs: r = 300,
  durationMs: a,
  targetSelector: i,
  className: d
}) {
  const s = ct(), l = ae(null), c = ae(null), f = ae(null), p = ae(!1), g = ae(() => {
  }), [h, y] = W(!1), [_, v] = W(n), [m, u] = W(n);
  n !== m && (u(n), v(n));
  const [b, E] = W(null), x = () => {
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
  }, [i, h, n]), Yr(() => {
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
    }, S = (R) => R instanceof Element ? R.closest(i) : null, C = (R) => {
      const K = S(R.target);
      !K || K === P || D(K);
    }, M = (R) => {
      const K = S(R.target);
      if (!K || K !== P) return;
      const te = R.relatedTarget;
      te instanceof Element && K.contains(te) || L();
    }, T = (R) => {
      R.key === "Escape" && L();
    }, I = () => L();
    return document.addEventListener("mouseover", C), document.addEventListener("mouseout", M), document.addEventListener("focusin", C), document.addEventListener("focusout", M), document.addEventListener("keydown", T), document.addEventListener("scroll", I, !0), window.addEventListener("resize", I), () => {
      A(), document.removeEventListener("mouseover", C), document.removeEventListener("mouseout", M), document.removeEventListener("focusin", C), document.removeEventListener("focusout", M), document.removeEventListener("keydown", T), document.removeEventListener("scroll", I, !0), window.removeEventListener("resize", I), P = null, E(null);
    };
  }, [i, r]), we(() => {
    if (!i || b === null || a == null) return;
    const k = window.setTimeout(() => g.current(), a);
    return () => window.clearTimeout(k);
  }, [i, b, a]), Yr(() => {
    const k = b;
    if (!k) return;
    const P = k.getAttribute("aria-describedby");
    return k.setAttribute(
      "aria-describedby",
      [P, s].filter(Boolean).join(" ")
    ), () => {
      P == null ? k.removeAttribute("aria-describedby") : k.setAttribute("aria-describedby", P);
    };
  }, [b, s]), Yr(() => {
    const k = c.current, P = b;
    if (!k || !P) return;
    if (p.current = !1, typeof k.showPopover == "function")
      try {
        k.showPopover();
      } catch {
      }
    const A = P.getBoundingClientRect(), L = k.getBoundingClientRect(), D = A.top, S = window.innerHeight - A.bottom, C = A.left, M = window.innerWidth - A.right;
    let T = n;
    return n === "top" && D < L.height + 8 && S > D ? T = "bottom" : n === "bottom" && S < L.height + 8 && D > S ? T = "top" : n === "left" && C < L.width + 8 && M > C ? T = "right" : n === "right" && M < L.width + 8 && C > M && (T = "left"), v(T), Object.assign(k.style, ku(A, T)), () => {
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
          qn[_],
          qn.floating,
          d
        ].filter(Boolean).join(" "),
        children: [
          e,
          /* @__PURE__ */ o("span", { className: qn.arrow, "aria-hidden": "true" })
        ]
      }
    ) : null;
  const $ = Kt(t) ? is(t, {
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
        className: [qn.trigger, d].filter(Boolean).join(" "),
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
              className: [qn.tooltip, qn[_]].filter(Boolean).join(" "),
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
const Nu = "_dialog_1t7pw_1", $u = "_sm_1t7pw_104", Su = "_resizable_1t7pw_110", Ou = "_md_1t7pw_113", Eu = "_lg_1t7pw_117", Tu = "_header_1t7pw_121", Cu = "_title_1t7pw_132", Mu = "_description_1t7pw_139", Au = "_close_1t7pw_146", Du = "_body_1t7pw_176", Iu = "_footer_1t7pw_188", vn = {
  dialog: Nu,
  "se-dialog-in": "_se-dialog-in_1t7pw_1",
  "side-right": "_side-right_1t7pw_63",
  "side-left": "_side-left_1t7pw_69",
  "side-top": "_side-top_1t7pw_75",
  "side-bottom": "_side-bottom_1t7pw_81",
  "no-mask": "_no-mask_1t7pw_89",
  sm: $u,
  resizable: Su,
  md: Ou,
  lg: Eu,
  header: Tu,
  title: Cu,
  description: Mu,
  close: Au,
  body: Du,
  footer: Iu
};
function Da({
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
  canClose: _,
  className: v
}) {
  const m = ae(null), u = ct(), b = ct(), E = ae(t);
  we(() => {
    E.current = t;
  });
  const x = ae(_);
  we(() => {
    x.current = _;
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
      if (L.key !== "Tab" || !m.current) return;
      const D = Array.from(
        m.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(
        (C) => C.offsetWidth > 0 || C.offsetHeight > 0 || C === document.activeElement
      );
      if (D.length === 0) {
        L.preventDefault();
        return;
      }
      const S = D.indexOf(document.activeElement);
      if (L.shiftKey) {
        if (S <= 0) {
          L.preventDefault();
          const C = D[D.length - 1];
          C && C.focus();
        }
      } else if (S === -1 || S === D.length - 1) {
        L.preventDefault();
        const C = D[0];
        C && C.focus();
      }
    },
    []
  );
  return we(() => {
    const L = m.current;
    if (L)
      if (e && !L.open) {
        const D = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        L.showModal(), (L.querySelector(
          'button[aria-label="Close dialog"]'
        ) ?? L.querySelector("button"))?.focus();
        const C = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const M = (T) => {
          T.preventDefault(), N.current && k();
        };
        return L.addEventListener("cancel", M), () => {
          L.removeEventListener("cancel", M), document.body.style.overflow = C, D?.focus({ preventScroll: !0 });
        };
      } else !e && L.open && ($.current = w.current, w.current = !1, L.close());
  }, [e, k]), // Backdrop dismissal is mouse-only by design; keyboard users close
  // via ESC (cancel path above) or the X button. The dialog's own
  // onKeyDown={keepFocusInside} satisfies the keyboard-listener rules.
  // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- backdrop click closes the dialog; ESC and the close button are the keyboard paths
  /* @__PURE__ */ z(
    "dialog",
    {
      ref: m,
      className: [
        vn.dialog,
        vn[d],
        p ? vn.resizable : null,
        g ? vn[`side-${g}`] : null,
        y === !1 ? vn["no-mask"] : null,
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
        L.target === m.current && c && k();
      },
      "aria-modal": "true",
      "aria-labelledby": n ? u : void 0,
      "aria-describedby": r ? b : void 0,
      onKeyDown: A,
      children: [
        n && /* @__PURE__ */ z("header", { className: vn.header, children: [
          /* @__PURE__ */ z("div", { children: [
            /* @__PURE__ */ o("h2", { id: u, className: vn.title, children: n }),
            r && /* @__PURE__ */ o("p", { id: b, className: vn.description, children: r })
          ] }),
          h !== !1 && /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: vn.close,
              onClick: () => {
                k();
              },
              "aria-label": "Close dialog",
              children: /* @__PURE__ */ o(Te, { icon: "close", size: "sm" })
            }
          )
        ] }),
        a && /* @__PURE__ */ o("div", { className: vn.body, children: a }),
        i && /* @__PURE__ */ o("footer", { className: vn.footer, children: i })
      ]
    }
  );
}
const zu = "_typography_1jy8x_1", Lu = "_h1_1jy8x_39", Pu = "_h2_1jy8x_45", Ru = "_h3_1jy8x_51", ju = "_h4_1jy8x_57", Bu = "_h5_1jy8x_63", Fu = "_h6_1jy8x_69", Hu = "_button_1jy8x_99", Uu = "_caption_1jy8x_106", qu = "_overline_1jy8x_112", jo = {
  typography: zu,
  "display-1": "_display-1_1jy8x_8",
  "display-2": "_display-2_1jy8x_13",
  "display-3": "_display-3_1jy8x_18",
  "display-4": "_display-4_1jy8x_23",
  "display-5": "_display-5_1jy8x_28",
  "display-6": "_display-6_1jy8x_33",
  h1: Lu,
  h2: Pu,
  h3: Ru,
  h4: ju,
  h5: Bu,
  h6: Fu,
  "subtitle-1": "_subtitle-1_1jy8x_75",
  "subtitle-2": "_subtitle-2_1jy8x_81",
  "body-1": "_body-1_1jy8x_87",
  "body-2": "_body-2_1jy8x_92",
  button: Hu,
  caption: Uu,
  overline: qu,
  "align-left": "_align-left_1jy8x_121",
  "align-center": "_align-center_1jy8x_125",
  "align-right": "_align-right_1jy8x_129",
  "align-justify": "_align-justify_1jy8x_133"
}, Wu = {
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
}, Ku = {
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
}, Gu = {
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
}, Vu = {
  left: "align-left",
  right: "align-right",
  center: "align-center",
  justify: "align-justify",
  start: "align-left",
  end: "align-right",
  justifyAll: "align-justify"
}, Ia = at(function({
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
  const f = n === "auto" ? Wu[t] : Gu[n];
  return /* @__PURE__ */ o(
    f,
    {
      ref: c,
      className: [
        jo.typography,
        jo[Ku[t]],
        r ? jo[Vu[r]] : null,
        d
      ].filter(Boolean).join(" "),
      ...l,
      children: a ?? s
    }
  );
}), za = dr(null);
function cS() {
  const e = An(za);
  if (!e)
    throw new Error("useDialog must be used within a <DialogProvider>");
  return e;
}
function dS({ children: e }) {
  const [t, n] = W([]), [, r] = W(0), a = ae(0), i = () => (a.current += 1, a.current), d = ae([]);
  we(() => {
    d.current = t;
  });
  const s = (g) => {
    const h = d.current[0];
    h && (h.kind === "confirm" ? h.resolve(!!g) : h.kind === "alert" ? h.resolve() : h.resolve(g), n((y) => y.slice(1)));
  }, l = Se(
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
      openSide: ({ position: g, showMask: h = !0, ...y }) => new Promise((_) => {
        n((v) => [
          ...v,
          {
            seq: i(),
            kind: "custom",
            options: { ...y, side: g, showMask: h },
            resolve: _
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
  return /* @__PURE__ */ z(za.Provider, { value: l, children: [
    e,
    /* @__PURE__ */ o(
      Da,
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
        footer: c?.kind === "confirm" ? /* @__PURE__ */ z(ot, { children: [
          /* @__PURE__ */ o(dn, { variant: "text", onClick: () => f(!1), children: c.options.cancelText ?? "Cancel" }),
          /* @__PURE__ */ o(
            dn,
            {
              severity: c.options.tone ?? "primary",
              onClick: () => f(!0),
              children: c.options.confirmText ?? "Confirm"
            }
          )
        ] }) : c?.kind === "custom" ? p?.footer ?? /* @__PURE__ */ o(dn, { variant: "text", onClick: () => f(void 0), children: "Close" }) : /* @__PURE__ */ o(dn, { onClick: () => f(!0), children: c?.kind === "alert" ? c.options.okText ?? "OK" : "OK" }),
        children: c?.kind === "custom" ? p?.content : c?.options.message != null && /* @__PURE__ */ o(Ia, { textStyle: "body1", children: c.options.message })
      },
      c?.seq ?? 0
    )
  ] });
}
const Yu = "_viewport_11t1p_1", Xu = "_topLeft_11t1p_13", Zu = "_topRight_11t1p_20", Ju = "_bottomLeft_11t1p_25", Qu = "_toast_11t1p_30", ef = "_leaving_11t1p_61", tf = "_info_11t1p_77", nf = "_success_11t1p_86", rf = "_warning_11t1p_95", of = "_danger_11t1p_104", sf = "_content_11t1p_113", af = "_title_11t1p_118", lf = "_description_11t1p_141", cf = "_dismiss_11t1p_148", df = "_actions_11t1p_169", uf = "_action_11t1p_169", ff = "_cancel_11t1p_177", pf = "_progress_11t1p_215", nn = {
  viewport: Yu,
  topLeft: Xu,
  topRight: Zu,
  bottomLeft: Ju,
  toast: Qu,
  "se-toast-in": "_se-toast-in_11t1p_1",
  leaving: ef,
  "se-toast-out": "_se-toast-out_11t1p_1",
  info: tf,
  success: nf,
  warning: rf,
  danger: of,
  content: sf,
  title: af,
  description: lf,
  dismiss: cf,
  actions: df,
  action: uf,
  cancel: ff,
  progress: pf,
  "se-toast-progress": "_se-toast-progress_11t1p_1"
}, La = dr(null);
function uS() {
  const e = An(La);
  if (!e)
    throw new Error("useToast must be used within a <ToastProvider>");
  return e;
}
const hf = 200, _f = {
  "top-left": "topLeft",
  "top-right": "topRight",
  "bottom-left": "bottomLeft",
  "bottom-right": "bottomRight"
};
function fS({
  children: e,
  durationMs: t = 4e3,
  position: n = "bottom-right",
  pauseOnHover: r = !0,
  className: a
}) {
  const [i, d] = W([]), [s, l] = W(!1), c = ae([]), f = ae(/* @__PURE__ */ new Map()), p = ae(!1), g = ae(0), h = (S) => {
    p.current = S, l(S);
  }, y = q((S) => {
    const C = f.current.get(S);
    C && (window.clearTimeout(C.timeoutId), C.remaining = Math.max(
      0,
      C.remaining - (Date.now() - C.startedAt)
    ));
  }, []), _ = q((S) => {
    const C = f.current.get(S);
    C && (window.clearTimeout(C.timeoutId), f.current.delete(S));
  }, []), v = q(
    (S) => {
      _(S), d((C) => {
        const M = C.filter((T) => T.id !== S);
        return c.current = M, M;
      });
    },
    [_]
  ), m = q(
    (S) => {
      const C = c.current.find((M) => M.id === S);
      !C || C.leaving || (C.onAutoClose?.(), v(S));
    },
    [v]
  ), u = q(
    (S) => {
      const C = f.current.get(S);
      !C || C.remaining <= 0 || (C.startedAt = Date.now(), C.timeoutId = window.setTimeout(() => m(S), C.remaining));
    },
    [m]
  ), b = q(() => {
    p.current || f.current.forEach((S, C) => y(C)), h(!0);
  }, [y]), E = q(() => {
    f.current.forEach((S, C) => u(C)), h(!1);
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
      const C = c.current.find((M) => M.id === S);
      !C || C.leaving || (C.onDismiss?.(), d((M) => {
        const T = M.map(
          (I) => I.id === S ? { ...I, leaving: !0 } : I
        );
        return c.current = T, T;
      }), window.setTimeout(() => v(S), hf));
    },
    [v]
  ), N = q(
    (S) => {
      if (S.durationMs <= 0) return;
      const C = {
        remaining: S.durationMs,
        startedAt: Date.now(),
        timeoutId: 0
      };
      f.current.set(S.id, C), p.current || u(S.id);
    },
    [u]
  ), w = q(
    (S) => {
      const C = c.current.find((T) => T.id === S.id), M = {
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
      d((T) => {
        const I = C ? T.map(
          (R) => R.id === M.id ? { ...M, leaving: !1 } : R
        ) : [...T, M];
        return c.current = I, I;
      }), C && _(M.id), N(M);
    },
    [t, n, N, _]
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
    (S) => (C, M) => $({ severity: S, summary: C, detail: M }),
    [$]
  ), P = Se(
    () => ({
      toast: w,
      notify: $,
      notifyInfo: k("info"),
      notifySuccess: k("success"),
      notifyWarning: k("warning"),
      notifyError: k("danger")
    }),
    [w, $, k]
  ), A = Se(
    () => Array.from(/* @__PURE__ */ new Set([n, ...i.map((S) => S.position)])),
    [n, i]
  ), L = r ? b : void 0, D = r ? E : void 0;
  return /* @__PURE__ */ z(La.Provider, { value: P, children: [
    e,
    A.map((S) => (
      // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- hover listeners pause auto-dismiss; the live region itself is not interactive
      /* @__PURE__ */ o(
        "div",
        {
          className: [nn.viewport, nn[_f[S]], a].filter(Boolean).join(" "),
          "aria-live": "polite",
          "aria-atomic": "false",
          onMouseEnter: L,
          onMouseLeave: D,
          children: i.filter((C) => C.position === S).map((C) => (
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- click-to-close is a pointer affordance; the dismiss button provides the keyboard path
            /* @__PURE__ */ z(
              "div",
              {
                role: C.severity === "danger" ? "alert" : "status",
                "data-paused": s ? "true" : "false",
                "data-clickable": C.closeOnClick ? "true" : "false",
                className: [
                  nn.toast,
                  nn[C.severity],
                  C.leaving ? nn.leaving : ""
                ].filter(Boolean).join(" "),
                onClick: C.click || C.closeOnClick ? () => {
                  C.click?.(C.payload), C.closeOnClick && x(C.id);
                } : void 0,
                children: [
                  /* @__PURE__ */ z("div", { className: nn.content, children: [
                    /* @__PURE__ */ o("div", { className: nn.title, children: C.title }),
                    C.description && /* @__PURE__ */ o("div", { className: nn.description, children: C.description }),
                    (C.action || C.cancel) && /* @__PURE__ */ z("div", { className: nn.actions, children: [
                      C.action && /* @__PURE__ */ o(
                        "button",
                        {
                          type: "button",
                          className: nn.action,
                          onClick: () => {
                            C.action?.onClick?.(), x(C.id);
                          },
                          children: C.action.label
                        }
                      ),
                      C.cancel && /* @__PURE__ */ o(
                        "button",
                        {
                          type: "button",
                          className: nn.cancel,
                          onClick: () => {
                            C.cancel?.onClick?.(), x(C.id);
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
                      className: nn.dismiss,
                      onClick: () => x(C.id),
                      "aria-label": "Dismiss notification",
                      children: /* @__PURE__ */ o(Te, { icon: "close", size: "sm" })
                    }
                  ),
                  C.showProgress && C.durationMs > 0 && /* @__PURE__ */ o(
                    "div",
                    {
                      className: nn.progress,
                      style: { animationDuration: `${C.durationMs}ms` }
                    }
                  )
                ]
              },
              C.id
            )
          ))
        },
        S
      )
    ))
  ] });
}
const mf = "_navigator_1yt5f_3", gf = "_track_1yt5f_9", yf = "_spark_1yt5f_19", bf = "_window_1yt5f_28", xf = "_handle_1yt5f_37", Wn = {
  navigator: mf,
  track: gf,
  spark: yf,
  window: bf,
  handle: xf
};
function Ls(e, t, n, r, a) {
  let i = Math.max(n, Math.min(r, e)), d = Math.max(n, Math.min(r, t));
  if (d - i < a) {
    const s = (i + d) / 2;
    i = Math.max(n, s - a / 2), d = Math.min(r, i + a), i = Math.max(n, d - a);
  }
  return i > d && ([i, d] = [d, i]), { start: i, end: d };
}
function pS({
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
  const c = n !== void 0, [f, p] = W(
    () => r && Ls(
      r.start,
      r.end,
      e,
      t,
      d
    ) || {
      start: e,
      end: t
    }
  ), g = c && n ? n : f, h = ae(null), y = ae(null), _ = q(
    ($) => {
      const k = Ls($.start, $.end, e, t, d);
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
  ), m = q(
    ($) => (Math.max(e, Math.min(t, $)) - e) / (t - e || 1) * 100,
    [e, t]
  );
  we(() => {
    const $ = (P) => {
      const A = h.current;
      if (!A) return;
      const L = v(P.clientX);
      if (A.mode === "start") _({ start: L, end: g.end });
      else if (A.mode === "end") _({ start: g.start, end: L });
      else {
        const D = g.end - g.start, S = L - A.grabOffset;
        _({ start: S, end: S + D });
      }
    }, k = () => {
      h.current = null;
    };
    return document.addEventListener("pointermove", $), document.addEventListener("pointerup", k), () => {
      document.removeEventListener("pointermove", $), document.removeEventListener("pointerup", k);
    };
  }, [_, v, g]);
  const u = ($, k) => {
    k.preventDefault(), k.target.focus?.(), h.current = { mode: $, grabOffset: 0 };
  }, b = ($) => {
    const k = v($.clientX);
    if (k >= g.start && k <= g.end)
      h.current = { mode: "pan", grabOffset: k - g.start };
    else {
      const P = Math.abs(k - g.start), A = Math.abs(k - g.end);
      P <= A ? _({ start: k, end: g.end }) : _({ start: g.start, end: k });
    }
  }, E = (t - e || 1) / 100, x = ($) => (k) => {
    const P = k.shiftKey ? E * 10 : E;
    k.key === "ArrowLeft" || k.key === "ArrowDown" ? (k.preventDefault(), _(
      $ === "start" ? { start: g.start - P, end: g.end } : { start: g.start, end: g.end - P }
    )) : k.key === "ArrowRight" || k.key === "ArrowUp" ? (k.preventDefault(), _(
      $ === "start" ? { start: g.start + P, end: g.end } : { start: g.start, end: g.end + P }
    )) : k.key === "Home" ? (k.preventDefault(), _(
      $ === "start" ? { start: e, end: g.end } : { start: g.start, end: t }
    )) : k.key === "End" && (k.preventDefault(), _(
      $ === "start" ? { start: g.end - d, end: g.end } : { start: g.start, end: t }
    ));
  }, N = m(g.start), w = Math.max(0, m(g.end) - N);
  return /* @__PURE__ */ o(
    "div",
    {
      className: [Wn.navigator, l].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      children: /* @__PURE__ */ z("div", { ref: y, className: Wn.track, onPointerDown: b, children: [
        i && i.length > 1 && /* @__PURE__ */ o(
          "svg",
          {
            className: Wn.spark,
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
            className: Wn.window,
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
            className: [Wn.handle, Wn.handleStart].filter(Boolean).join(" "),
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
            className: [Wn.handle, Wn.handleEnd].filter(Boolean).join(" "),
            style: { left: `${N + w}%` },
            onPointerDown: ($) => u("end", $),
            onKeyDown: x("end")
          }
        )
      ] })
    }
  );
}
const vf = "_gauge_pyq6q_3", wf = "_value_pyq6q_11", kf = "_tick_pyq6q_16", Bn = {
  gauge: vf,
  value: wf,
  tick: kf
}, so = 150, Ps = 240;
function Rs(e, t, n, r) {
  const a = (r - 90) * Math.PI / 180;
  return [e + n * Math.cos(a), t + n * Math.sin(a)];
}
function js(e, t, n, r, a) {
  const [i, d] = Rs(e, t, n, r), [s, l] = Rs(e, t, n, a), c = a - r > 180 ? 1 : 0;
  return `M ${i} ${d} A ${n} ${n} 0 ${c} 1 ${s} ${l}`;
}
function Nf(e, t, n) {
  if (!t || t.length === 0) return n;
  let r = n;
  for (const a of t)
    e >= a.offset && (r = a.color);
  return r;
}
function hS({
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
  const p = n - t || 1, g = Math.max(0, Math.min(1, (e - t) / p)), h = "var(--dx-border-color)", y = a ?? "var(--dx-primary-color)", _ = 100, v = 96, m = 80, u = so + Ps * g;
  return /* @__PURE__ */ z(
    "div",
    {
      role: "meter",
      "aria-label": c,
      "aria-valuenow": e,
      "aria-valuemin": t,
      "aria-valuemax": n,
      className: [Bn.gauge, f].filter(Boolean).join(" "),
      style: { width: d },
      children: [
        /* @__PURE__ */ z("svg", { viewBox: "0 0 200 130", width: "100%", "aria-hidden": "true", children: [
          /* @__PURE__ */ o(
            "path",
            {
              d: js(_, v, m, so, so + Ps),
              fill: "none",
              stroke: h,
              strokeWidth: r,
              strokeLinecap: "round"
            }
          ),
          g > 0 && /* @__PURE__ */ o(
            "path",
            {
              d: js(_, v, m, so, u),
              fill: "none",
              stroke: Nf(g, i, y),
              strokeWidth: r,
              strokeLinecap: "round"
            }
          )
        ] }),
        s && /* @__PURE__ */ o("div", { className: Bn.value, children: l(e) })
      ]
    }
  );
}
function Pa(e, t, n, r) {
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
const xo = (e) => new Intl.NumberFormat(void 0, { maximumFractionDigits: 2 }).format(e);
function Nr(e, t, n, r) {
  const a = (r - 90) * Math.PI / 180;
  return [e + n * Math.cos(a), t + n * Math.sin(a)];
}
function Bs(e, t, n, r, a) {
  const [i, d] = Nr(e, t, n, r), [s, l] = Nr(e, t, n, a), c = a - r > 180 ? 1 : 0;
  return `M ${i} ${d} A ${n} ${n} 0 ${c} 1 ${s} ${l}`;
}
function _S({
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
  const y = n - t || 1, _ = (L) => Math.max(0, Math.min(1, (L - t) / y)), m = a - r >= 360 ? r + 359.999 : a, u = (L) => r + (m - r) * _(L), b = l ?? "var(--dx-primary-color)", E = "var(--dx-border-color)", { count: x = 8, step: N, showLabels: w = !0 } = i, $ = 100, k = 100, P = 78, A = (L, D, S) => {
    const [C, M] = Nr($, k, P - 14, u(L));
    return /* @__PURE__ */ o("g", { children: /* @__PURE__ */ o(
      "line",
      {
        x1: $,
        y1: k,
        x2: C,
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
      className: [Bn.gauge, h].filter(Boolean).join(" "),
      style: { width: c },
      children: [
        /* @__PURE__ */ z("svg", { viewBox: "0 0 200 200", width: "100%", "aria-hidden": "true", children: [
          /* @__PURE__ */ o(
            "path",
            {
              d: Bs($, k, P, r, m),
              fill: "none",
              stroke: E,
              strokeWidth: 12,
              strokeLinecap: "round"
            }
          ),
          d.map((L, D) => /* @__PURE__ */ o(
            "path",
            {
              d: Bs(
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
          Pa(t, n, x, N).map((L, D) => {
            const [S, C] = Nr($, k, P - 10, u(L)), [M, T] = Nr($, k, P - 16, u(L)), [I, R] = Nr($, k, P - 26, u(L));
            return /* @__PURE__ */ z("g", { children: [
              /* @__PURE__ */ o(
                "line",
                {
                  x1: S,
                  y1: C,
                  x2: M,
                  y2: T,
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
                  className: Bn.tick,
                  children: xo(L)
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
        f && /* @__PURE__ */ o("div", { className: Bn.value, children: p(e) })
      ]
    }
  );
}
function mS({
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
  const h = n - t || 1, y = r === "vertical", _ = s ?? (y ? 220 : 280), { count: v = 5, step: m, showLabels: u = !0 } = a, b = d ?? "var(--dx-primary-color)", E = "var(--dx-border-color)", x = 8, N = (A) => {
    const D = (Math.max(t, Math.min(n, A)) - t) / h;
    return y ? _ - x - D * (_ - x * 2) : x + D * (_ - x * 2);
  }, w = () => Pa(t, n, v, m).map((A, L) => {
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
      u && (y ? /* @__PURE__ */ o("text", { x: -10, y: D + 4, textAnchor: "end", className: Bn.tick, children: xo(A) }) : /* @__PURE__ */ o("text", { x: D, y: -10, textAnchor: "middle", className: Bn.tick, children: xo(A) }))
    ] }, L);
  }), $ = () => i.map((A, L) => {
    const D = N(A.from), S = N(A.to), C = Math.min(D, S), M = Math.abs(S - D);
    return y ? /* @__PURE__ */ o(
      "rect",
      {
        x: -l / 2,
        y: C,
        width: l,
        height: M,
        fill: A.color,
        opacity: 0.35
      },
      L
    ) : /* @__PURE__ */ o(
      "rect",
      {
        x: C,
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
        height: _ - x * 2,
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
        width: _ - x * 2,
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
        height: _ - x - k,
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
      className: [Bn.gauge, g].filter(Boolean).join(" "),
      children: [
        y ? /* @__PURE__ */ o(
          "svg",
          {
            width: l + 64,
            height: _ + 8,
            viewBox: `${-l / 2 - 56} -16 ${l + 64} ${_ + 24}`,
            "aria-hidden": "true",
            children: P
          }
        ) : /* @__PURE__ */ o(
          "svg",
          {
            width: _,
            height: l + 48,
            viewBox: `0 -24 ${_} ${l + 56}`,
            "aria-hidden": "true",
            children: P
          }
        ),
        c && /* @__PURE__ */ o("div", { className: Bn.value, children: f(e) })
      ]
    }
  );
}
const $f = "_chat_fk1x7_3", Sf = "_messages_fk1x7_9", Of = "_message_fk1x7_9", Ef = "_user_fk1x7_29", Tf = "_assistant_fk1x7_35", Cf = "_system_fk1x7_40", Mf = "_typing_fk1x7_46", Af = "_inputRow_fk1x7_51", hr = {
  chat: $f,
  messages: Sf,
  message: Of,
  user: Ef,
  assistant: Tf,
  system: Cf,
  typing: Mf,
  inputRow: Af
};
function gS({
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
  const [p, g] = W(""), h = l || c, y = p.trim().length > 0 && !h, _ = (m) => {
    m.preventDefault();
    const u = p.trim();
    !u || h || (g(""), t?.(u));
  }, v = /* @__PURE__ */ z("form", { className: hr.inputRow, onSubmit: (m) => {
    _(m);
  }, children: [
    /* @__PURE__ */ o(
      fs,
      {
        value: p,
        placeholder: n,
        "aria-label": a,
        disabled: h,
        onChange: (m) => g(m.target.value)
      }
    ),
    /* @__PURE__ */ o(dn, { type: "submit", disabled: !y, loading: l, children: r })
  ] });
  return /* @__PURE__ */ z(
    "div",
    {
      className: [hr.chat, f].filter(Boolean).join(" "),
      role: "log",
      "aria-label": i,
      "aria-live": "polite",
      children: [
        /* @__PURE__ */ z("div", { className: hr.messages, children: [
          e.map(
            (m, u) => d ? /* @__PURE__ */ o("div", { children: d(m, u) }, u) : /* @__PURE__ */ o(
              "div",
              {
                className: [hr.message, hr[m.role]].filter(Boolean).join(" "),
                children: m.content
              },
              u
            )
          ),
          l && /* @__PURE__ */ o("div", { className: hr.typing, children: "…" })
        ] }),
        s ? s(v) : v
      ]
    }
  );
}
const Df = "_wrapper_1wk1k_1", If = "_input_1wk1k_8", zf = "_invalid_1wk1k_38", Lf = "_toggle_1wk1k_59", Pf = "_xs_1wk1k_94", Rf = "_sm_1wk1k_100", jf = "_md_1wk1k_106", Bf = "_lg_1wk1k_112", Ff = "_xl_1wk1k_118", zr = {
  wrapper: Df,
  input: If,
  invalid: zf,
  toggle: Lf,
  xs: Pf,
  sm: Rf,
  md: jf,
  lg: Bf,
  xl: Ff
}, Hf = at(
  function({
    size: t = "md",
    invalid: n = !1,
    className: r,
    disabled: a,
    showLabel: i = "Show password",
    hideLabel: d = "Hide password",
    ...s
  }, l) {
    const [c, f] = W(!1);
    return (
      // Size hook for containers (FormField reads it to size the box).
      /* @__PURE__ */ z("div", { className: zr.wrapper, "data-size": t, children: [
        /* @__PURE__ */ o(
          "input",
          {
            ref: l,
            type: c ? "text" : "password",
            disabled: a,
            className: [
              zr.input,
              zr[t],
              n ? zr.invalid : null,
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
            className: zr.toggle,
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
), Uf = "_login_30qie_3", qf = "_title_30qie_9", Wf = "_remember_30qie_14", Kf = "_link_30qie_21", Lr = {
  login: Uf,
  title: qf,
  remember: Wf,
  link: Kf
}, ps = "dx-login-username";
function Gf(e) {
  const t = e === void 0 ? ps : e;
  if (t !== null)
    try {
      return typeof localStorage > "u" ? void 0 : localStorage.getItem(t) ?? void 0;
    } catch {
      return;
    }
}
function Vf(e, t) {
  const n = e === void 0 ? ps : e;
  if (n !== null)
    try {
      if (typeof localStorage > "u") return;
      localStorage.setItem(n, t);
    } catch {
    }
}
function Yf(e) {
  const t = e === void 0 ? ps : e;
  if (t !== null)
    try {
      if (typeof localStorage > "u") return;
      localStorage.removeItem(t);
    } catch {
    }
}
function yS({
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
  const [_, v] = W(() => Gf(h) ?? ""), [m, u] = W(""), [b, E] = W(!1), [x, N] = W(!1), [w, $] = W({}), k = l || x, P = e != null && n == null, A = async (L) => {
    P || L.preventDefault();
    const D = {};
    if (_.trim() || (D.username = "Username is required."), m || (D.password = "Password is required."), $(D), !(D.username || D.password || !n)) {
      N(!0);
      try {
        await n({
          username: _.trim(),
          password: m,
          rememberMe: b
        }), b ? Vf(h, _.trim()) : Yf(h);
      } finally {
        N(!1);
      }
    }
  };
  return /* @__PURE__ */ z(
    "form",
    {
      className: [Lr.login, y].filter(Boolean).join(" "),
      action: P ? e : void 0,
      method: P ? t : void 0,
      noValidate: !0,
      onSubmit: (L) => {
        A(L);
      },
      children: [
        c != null && /* @__PURE__ */ o("div", { className: Lr.title, children: c }),
        /* @__PURE__ */ o(cr, { label: f, required: !0, error: w.username, children: ({ inputId: L }) => /* @__PURE__ */ o(
          fs,
          {
            id: L,
            value: _,
            autoComplete: "username",
            disabled: k,
            "aria-invalid": w.username ? !0 : void 0,
            onChange: (D) => {
              v(D.target.value), $((S) => ({ ...S, username: void 0 }));
            }
          }
        ) }),
        /* @__PURE__ */ o(cr, { label: p, required: !0, error: w.password, children: ({ inputId: L }) => /* @__PURE__ */ o(
          Hf,
          {
            id: L,
            value: m,
            autoComplete: "current-password",
            disabled: k,
            "aria-invalid": w.password ? !0 : void 0,
            onChange: (D) => {
              u(D.target.value), $((S) => ({ ...S, password: void 0 }));
            }
          }
        ) }),
        s && /* @__PURE__ */ z("label", { className: Lr.remember, children: [
          /* @__PURE__ */ o(
            pu,
            {
              checked: b,
              disabled: k,
              onChange: (L) => E(L.target.checked)
            }
          ),
          " ",
          "Remember me"
        ] }),
        /* @__PURE__ */ o(dn, { type: "submit", loading: k, disabled: k, children: g }),
        (d ?? a) && /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Lr.link,
            onClick: () => a?.(),
            children: d ?? "Forgot password?"
          }
        ),
        (i ?? r) && /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Lr.link,
            onClick: () => r?.(),
            children: i ?? "Create account"
          }
        )
      ]
    }
  );
}
function Fs(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Xf(e) {
  if (Array.isArray(e)) return e;
}
function Zf(e, t) {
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
function Jf() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Qf(e, t) {
  return Xf(e) || Zf(e, t) || ep(e, t) || Jf();
}
function ep(e, t) {
  if (e) {
    if (typeof e == "string") return Fs(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Fs(e, t) : void 0;
  }
}
const Ra = Object.entries, Hs = Object.setPrototypeOf, tp = Object.isFrozen, np = Object.getPrototypeOf, rp = Object.getOwnPropertyDescriptor;
let St = Object.freeze, Et = Object.seal, wr = Object.create, ja = typeof Reflect < "u" && Reflect, Zo = ja.apply, Jo = ja.construct;
St || (St = function(t) {
  return t;
});
Et || (Et = function(t) {
  return t;
});
Zo || (Zo = function(t, n) {
  for (var r = arguments.length, a = new Array(r > 2 ? r - 2 : 0), i = 2; i < r; i++) a[i - 2] = arguments[i];
  return t.apply(n, a);
});
Jo || (Jo = function(t) {
  for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), a = 1; a < n; a++) r[a - 1] = arguments[a];
  return new t(...r);
});
const ir = Nt(Array.prototype.forEach), op = Nt(Array.prototype.lastIndexOf), Us = Nt(Array.prototype.pop), Pr = Nt(Array.prototype.push), sp = Nt(Array.prototype.splice), $r = Array.isArray, Gr = Nt(String.prototype.toLowerCase), Bo = Nt(String.prototype.toString), qs = Nt(String.prototype.match), Rr = Nt(String.prototype.replace), Ws = Nt(String.prototype.indexOf), ap = Nt(String.prototype.trim), lp = Nt(Number.prototype.toString), ip = Nt(Boolean.prototype.toString), Ks = typeof BigInt > "u" ? null : Nt(BigInt.prototype.toString), Gs = typeof Symbol > "u" ? null : Nt(Symbol.prototype.toString), Xt = Nt(Object.prototype.hasOwnProperty), jr = Nt(Object.prototype.toString), jt = Nt(RegExp.prototype.test), Kn = cp(TypeError);
function Nt(e) {
  return function(t) {
    t instanceof RegExp && (t.lastIndex = 0);
    for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), a = 1; a < n; a++) r[a - 1] = arguments[a];
    return Zo(e, t, r);
  };
}
function cp(e) {
  return function() {
    for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++) n[r] = arguments[r];
    return Jo(e, n);
  };
}
function Ke(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Gr;
  if (Hs && Hs(e, null), !$r(t)) return e;
  let r = t.length;
  for (; r--; ) {
    let a = t[r];
    if (typeof a == "string") {
      const i = n(a);
      i !== a && (tp(t) || (t[r] = i), a = i);
    }
    e[a] = !0;
  }
  return e;
}
function dp(e) {
  for (let t = 0; t < e.length; t++) Xt(e, t) || (e[t] = null);
  return e;
}
function an(e) {
  const t = wr(null);
  for (const r of Ra(e)) {
    var n = Qf(r, 2);
    const a = n[0], i = n[1];
    Xt(e, a) && ($r(i) ? t[a] = dp(i) : i && typeof i == "object" && i.constructor === Object ? t[a] = an(i) : t[a] = i);
  }
  return t;
}
function up(e) {
  switch (typeof e) {
    case "string":
      return e;
    case "number":
      return lp(e);
    case "boolean":
      return ip(e);
    case "bigint":
      return Ks ? Ks(e) : "0";
    case "symbol":
      return Gs ? Gs(e) : "Symbol()";
    case "undefined":
      return jr(e);
    case "function":
    case "object": {
      if (e === null) return jr(e);
      const t = e, n = mn(t, "toString");
      if (typeof n == "function") {
        const r = n(t);
        return typeof r == "string" ? r : jr(r);
      }
      return jr(e);
    }
    default:
      return jr(e);
  }
}
function mn(e, t) {
  for (; e !== null; ) {
    const r = rp(e, t);
    if (r) {
      if (r.get) return Nt(r.get);
      if (typeof r.value == "function") return Nt(r.value);
    }
    e = np(e);
  }
  function n() {
    return null;
  }
  return n;
}
function fp(e) {
  try {
    return jt(e, ""), !0;
  } catch {
    return !1;
  }
}
const Vs = St([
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
]), Fo = St([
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
]), Ho = St([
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
]), pp = St([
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
]), Uo = St([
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
]), hp = St([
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
]), Ys = St(["#text"]), Xs = St([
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
]), qo = St([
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
]), Zs = St([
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
]), ao = St([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), _p = Et(/{{[\w\W]*|^[\w\W]*}}/g), mp = Et(/<%[\w\W]*|^[\w\W]*%>/g), gp = Et(/\${[\w\W]*/g), yp = Et(/^data-[\-\w.\u00B7-\uFFFF]+$/), bp = Et(/^aria-[\-\w]+$/), Js = Et(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), xp = Et(/^(?:\w+script|data):/i), vp = Et(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), wp = Et(/^html$/i), kp = Et(/^[a-z][.\w]*(-[.\w]+)+$/i), Qs = Et(/<[/\w!]/g), ea = Et(/<[/\w]/g), Np = Et(/<\/no(script|embed|frames)/i), $p = Et(/\/>/i), rn = {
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
}, Ba = [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
], Sp = St(Ke({}, Ba)), Op = (function() {
  const e = {};
  return ir(Ba, (t) => {
    e[t] = Et(new RegExp("</" + t + "(?=[\\t\\n\\f\\r />])", "i"));
  }), St(e);
})(), Ep = function() {
  return typeof window > "u" ? null : window;
}, Tp = function(t, n) {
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
}, ta = function() {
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
}, Gn = function(t, n, r, a) {
  return Xt(t, n) && $r(t[n]) ? Ke(a.base ? an(a.base) : {}, t[n], a.transform) : r;
}, Wo = function(t, n, r) {
  const a = Xt(t, n) ? t[n] : void 0;
  return a && typeof a == "object" ? an(a) : r();
};
function Fa() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Ep();
  const t = (ue) => Fa(ue);
  if (t.version = "3.4.16", t.removed = [], !e || !e.document || e.document.nodeType !== rn.document || !e.Element)
    return t.isSupported = !1, t;
  let n = e.document;
  const r = n, a = r.currentScript;
  e.DocumentFragment;
  const i = e.HTMLTemplateElement, d = e.Node, s = e.Element, l = e.NodeFilter;
  e.NamedNodeMap === void 0 && (e.NamedNodeMap || e.MozNamedAttrMap), e.HTMLFormElement;
  const c = e.DOMParser, f = e.trustedTypes, p = s.prototype, g = mn(p, "cloneNode"), h = mn(p, "remove"), y = mn(p, "removeAttributeNode"), _ = mn(p, "nextSibling"), v = mn(p, "childNodes"), m = mn(p, "parentNode"), u = mn(p, "shadowRoot"), b = mn(p, "attributes"), E = d && d.prototype ? mn(d.prototype, "nodeType") : null, x = d && d.prototype ? mn(d.prototype, "nodeName") : null, N = d && d.prototype ? mn(d.prototype, "ownerDocument") : null, w = function(O) {
    return E ? E(O) : O.nodeType;
  }, $ = function(O) {
    return x ? x(O) : O.nodeName;
  };
  if (typeof i == "function") {
    const ue = n.createElement("template");
    ue.content && ue.content.ownerDocument && (n = ue.content.ownerDocument);
  }
  let k, P = "", A, L = !1, D = 0;
  const S = function() {
    if (D > 0) throw Kn('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, C = function(O) {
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
  }, T = function() {
    return L || (A = Tp(f, a), L = !0), A;
  }, I = n, R = I.implementation, K = I.createNodeIterator, te = I.createDocumentFragment, re = I.getElementsByTagName, F = r.importNode;
  let H = ta();
  t.isSupported = typeof Ra == "function" && typeof m == "function" && R && R.createHTMLDocument !== void 0;
  const ce = _p, Y = mp, V = gp, X = yp, _e = bp, ne = xp, ge = vp, Z = kp;
  let Oe = Js, le = null;
  const De = Ke({}, [
    ...Vs,
    ...Fo,
    ...Ho,
    ...Uo,
    ...Ys
  ]);
  let be = null;
  const We = Ke({}, [
    ...Xs,
    ...qo,
    ...Zs,
    ...ao
  ]);
  let Je = Object.seal(wr(null, {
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
  })), Ge = null, Qe = null;
  const He = Object.seal(wr(null, {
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
  let gt = !0, oe = !0, Ce = !1, lt = !0, ze = !1, st = !0, Xe = !1, Tt = !1, yt = null, it = null, ft = !1, Ve = !1, Ct = !1, ie = !1, Le = !0, wt = !1;
  const Mt = "user-content-";
  let bt = !0, j = !1, Q = {}, ye = null;
  const Ne = Ke({}, [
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
  let pe = null;
  const U = Ke({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let he = null;
  const Re = Ke({}, [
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
  ]), Ie = "http://www.w3.org/1998/Math/MathML", It = "http://www.w3.org/2000/svg", et = "http://www.w3.org/1999/xhtml";
  let gn = et, $n = !1, ee = null;
  const de = Ke({}, [
    Ie,
    It,
    et
  ], Bo), me = St([
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]);
  let $e = Ke({}, me);
  const ke = St(["annotation-xml"]);
  let Ae = Ke({}, ke);
  const Ye = Ke({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let Fe = null;
  const dt = ["application/xhtml+xml", "text/html"], xt = "text/html";
  let je = null, tt = null;
  const ut = n.createElement("form"), Qt = function(O) {
    return O instanceof RegExp || O instanceof Function;
  }, At = function() {
    let O = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (tt && tt === O) return;
    (!O || typeof O != "object") && (O = {}), O = an(O), Fe = dt.indexOf(O.PARSER_MEDIA_TYPE) === -1 ? xt : O.PARSER_MEDIA_TYPE, je = Fe === "application/xhtml+xml" ? Bo : Gr, le = Gn(O, "ALLOWED_TAGS", De, { transform: je }), be = Gn(O, "ALLOWED_ATTR", We, { transform: je }), ee = Gn(O, "ALLOWED_NAMESPACES", de, { transform: Bo }), he = Gn(O, "ADD_URI_SAFE_ATTR", Re, {
      transform: je,
      base: Re
    }), pe = Gn(O, "ADD_DATA_URI_TAGS", U, {
      transform: je,
      base: U
    }), ye = Gn(O, "FORBID_CONTENTS", Ne, { transform: je }), Ge = Gn(O, "FORBID_TAGS", an({}), { transform: je }), Qe = Gn(O, "FORBID_ATTR", an({}), { transform: je }), Q = Xt(O, "USE_PROFILES") ? O.USE_PROFILES && typeof O.USE_PROFILES == "object" ? an(O.USE_PROFILES) : O.USE_PROFILES : !1, gt = O.ALLOW_ARIA_ATTR !== !1, oe = O.ALLOW_DATA_ATTR !== !1, Ce = O.ALLOW_UNKNOWN_PROTOCOLS || !1, lt = O.ALLOW_SELF_CLOSE_IN_ATTR !== !1, ze = O.SAFE_FOR_TEMPLATES || !1, st = O.SAFE_FOR_XML !== !1, Xe = O.WHOLE_DOCUMENT || !1, Ve = O.RETURN_DOM || !1, Ct = O.RETURN_DOM_FRAGMENT || !1, ie = O.RETURN_TRUSTED_TYPE || !1, ft = O.FORCE_BODY || !1, Le = O.SANITIZE_DOM !== !1, wt = O.SANITIZE_NAMED_PROPS || !1, bt = O.KEEP_CONTENT !== !1, j = O.IN_PLACE || !1, Oe = fp(O.ALLOWED_URI_REGEXP) ? O.ALLOWED_URI_REGEXP : Js, gn = typeof O.NAMESPACE == "string" ? O.NAMESPACE : et, $e = Wo(O, "MATHML_TEXT_INTEGRATION_POINTS", () => Ke({}, me)), Ae = Wo(O, "HTML_INTEGRATION_POINTS", () => Ke({}, ke));
    const B = Wo(O, "CUSTOM_ELEMENT_HANDLING", () => wr(null));
    if (Je = wr(null), Xt(B, "tagNameCheck") && Qt(B.tagNameCheck) && (Je.tagNameCheck = B.tagNameCheck), Xt(B, "attributeNameCheck") && Qt(B.attributeNameCheck) && (Je.attributeNameCheck = B.attributeNameCheck), Xt(B, "allowCustomizedBuiltInElements") && typeof B.allowCustomizedBuiltInElements == "boolean" && (Je.allowCustomizedBuiltInElements = B.allowCustomizedBuiltInElements), Et(Je), ze && (oe = !1), Ct && (Ve = !0), Q && (le = Ke({}, Ys), be = wr(null), Q.html === !0 && (Ke(le, Vs), Ke(be, Xs)), Q.svg === !0 && (Ke(le, Fo), Ke(be, qo), Ke(be, ao)), Q.svgFilters === !0 && (Ke(le, Ho), Ke(be, qo), Ke(be, ao)), Q.mathMl === !0 && (Ke(le, Uo), Ke(be, Zs), Ke(be, ao))), He.tagCheck = null, He.attributeCheck = null, Xt(O, "ADD_TAGS") && (typeof O.ADD_TAGS == "function" ? He.tagCheck = O.ADD_TAGS : $r(O.ADD_TAGS) && (le === De && (le = an(le)), Ke(le, O.ADD_TAGS, je))), Xt(O, "ADD_ATTR") && (typeof O.ADD_ATTR == "function" ? He.attributeCheck = O.ADD_ATTR : $r(O.ADD_ATTR) && (be === We && (be = an(be)), Ke(be, O.ADD_ATTR, je))), Xt(O, "ADD_FORBID_CONTENTS") && $r(O.ADD_FORBID_CONTENTS) && (ye === Ne && (ye = an(ye)), Ke(ye, O.ADD_FORBID_CONTENTS, je)), bt && (le["#text"] = !0), Xe && Ke(le, [
      "html",
      "head",
      "body"
    ]), le.table && (Ke(le, ["tbody"]), delete Ge.tbody), O.TRUSTED_TYPES_POLICY) {
      if (typeof O.TRUSTED_TYPES_POLICY.createHTML != "function") throw Kn('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof O.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Kn('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const se = k;
      k = O.TRUSTED_TYPES_POLICY;
      try {
        P = C("");
      } catch (fe) {
        throw k = se, fe;
      }
    } else O.TRUSTED_TYPES_POLICY === null ? (k = void 0, P = "") : (k === void 0 && (k = T()), k && typeof P == "string" && (P = C("")));
    St && St(O), tt = O;
  }, un = Ke({}, [
    ...Fo,
    ...Ho,
    ...pp
  ]), Jn = Ke({}, [...Uo, ...hp]), Qn = function(O, B, se) {
    return B.namespaceURI === et ? O === "svg" : B.namespaceURI === Ie ? O === "svg" && (se === "annotation-xml" || $e[se]) : !!un[O];
  }, Un = function(O, B, se) {
    return B.namespaceURI === et ? O === "math" : B.namespaceURI === It ? O === "math" && Ae[se] : !!Jn[O];
  }, Mo = function(O, B, se) {
    return B.namespaceURI === It && !Ae[se] || B.namespaceURI === Ie && !$e[se] ? !1 : !Jn[O] && (Ye[O] || !un[O]);
  }, Ao = function(O) {
    let B = m(O);
    (!B || !B.tagName) && (B = {
      namespaceURI: gn,
      tagName: "template"
    });
    const se = Gr(O.tagName), fe = Gr(B.tagName);
    return ee[O.namespaceURI] ? O.namespaceURI === It ? Qn(se, B, fe) : O.namespaceURI === Ie ? Un(se, B, fe) : O.namespaceURI === et ? Mo(se, B, fe) : !!(Fe === "application/xhtml+xml" && ee[O.namespaceURI]) : !1;
  }, yn = function(O) {
    Pr(t.removed, { element: O });
    try {
      m(O).removeChild(O);
    } catch {
      if (h(O), !m(O)) throw Kn("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, Qr = function(O, B, se) {
    try {
      y(O, B);
    } catch {
      try {
        O.removeAttribute(se);
      } catch {
      }
    }
  }, bn = function(O) {
    G(O);
    const B = v(O);
    if (B) {
      const fe = [];
      ir(B, (Me) => {
        Pr(fe, Me);
      }), ir(fe, (Me) => {
        try {
          h(Me);
        } catch {
        }
      });
    }
    const se = b(O);
    if (se) for (let fe = se.length - 1; fe >= 0; --fe) {
      const Me = se[fe], Be = Me && Me.name;
      typeof Be == "string" && Qr(O, Me, Be);
    }
  }, Ht = function(O, B, se) {
    if (!se) try {
      se = B.getAttributeNode(O);
    } catch {
      se = null;
    }
    Pr(t.removed, {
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
      if (Ve || Ct) try {
        yn(B);
      } catch {
      }
      else try {
        B.setAttribute(O, "");
      } catch {
      }
  }, Or = function(O) {
    const B = b(O);
    if (B)
      for (let se = B.length - 1; se >= 0; --se) {
        const fe = B[se], Me = fe && fe.name;
        typeof Me != "string" || be[je(Me)] || Qr(O, fe, Me);
      }
  }, G = function(O) {
    const B = [O];
    for (; B.length > 0; ) {
      const se = B.pop();
      w(se) === rn.element && Or(se);
      const fe = v(se);
      if (fe) for (let Me = fe.length - 1; Me >= 0; --Me) B.push(fe[Me]);
    }
  }, J = function(O, B) {
    return st ? O === "patchsrc" ? !0 : O === "for" && B !== "label" && B !== "output" : !1;
  }, xe = function(O) {
    if (!st) return;
    const B = [O];
    for (; B.length > 0; ) {
      const se = B.pop(), fe = w(se);
      if (fe === rn.processingInstruction || fe === rn.comment && jt(ea, se.data)) {
        try {
          h(se);
        } catch {
        }
        continue;
      }
      if (fe === rn.element) {
        const Be = se, Ue = je($(se));
        try {
          Be.hasAttribute && Be.hasAttribute("patchsrc") && Be.removeAttribute("patchsrc"), Be.hasAttribute && Be.hasAttribute("for") && J("for", Ue) && Be.removeAttribute("for");
        } catch {
        }
      }
      const Me = v(se);
      if (Me) for (let Be = Me.length - 1; Be >= 0; --Be) B.push(Me[Be]);
    }
  }, ve = function(O) {
    let B = null, se = null;
    if (ft) O = "<remove></remove>" + O;
    else {
      const Be = qs(O, /^[\r\n\t ]+/);
      se = Be && Be[0];
    }
    Fe === "application/xhtml+xml" && gn === et && (O = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + O + "</body></html>");
    const fe = k ? C(O) : O;
    if (gn === et) try {
      B = new c().parseFromString(fe, Fe);
    } catch {
    }
    if (!B || !B.documentElement) {
      B = R.createDocument(gn, "template", null);
      try {
        B.documentElement.innerHTML = $n ? P : fe;
      } catch {
      }
    }
    const Me = B.body || B.documentElement;
    return O && se && Me.insertBefore(n.createTextNode(se), Me.childNodes[0] || null), gn === et ? re.call(B, Xe ? "html" : "body")[0] : Xe ? B.documentElement : Me;
  }, nt = function(O) {
    const B = N ? N(O) : O.ownerDocument;
    return K.call(B || O, O, l.SHOW_ELEMENT | l.SHOW_COMMENT | l.SHOW_TEXT | l.SHOW_PROCESSING_INSTRUCTION | l.SHOW_CDATA_SECTION, null);
  }, zt = function(O) {
    return O = Rr(O, ce, " "), O = Rr(O, Y, " "), O = Rr(O, V, " "), O;
  }, $t = function(O) {
    var B;
    O.normalize();
    const se = N ? N(O) : O.ownerDocument, fe = K.call(se || O, O, l.SHOW_TEXT | l.SHOW_COMMENT | l.SHOW_CDATA_SECTION | l.SHOW_PROCESSING_INSTRUCTION, null);
    let Me = fe.nextNode();
    for (; Me; )
      Me.data = zt(Me.data), Me = fe.nextNode();
    const Be = (B = O.querySelectorAll) === null || B === void 0 ? void 0 : B.call(O, "template");
    Be && ir(Be, (Ue) => {
      Dt(Ue.content) && $t(Ue.content);
    });
  }, xn = function(O) {
    const B = x ? x(O) : null;
    return typeof B != "string" || je(B) !== "form" ? !1 : typeof O.nodeName != "string" || typeof O.textContent != "string" || typeof O.removeChild != "function" || O.attributes !== b(O) || typeof O.removeAttribute != "function" || typeof O.removeAttributeNode != "function" || typeof O.getAttributeNode != "function" || typeof O.setAttribute != "function" || typeof O.namespaceURI != "string" || typeof O.insertBefore != "function" || typeof O.hasChildNodes != "function" || O.nodeType !== E(O) || O.childNodes !== v(O);
  }, Dt = function(O) {
    if (!E || typeof O != "object" || O === null) return !1;
    try {
      return E(O) === rn.documentFragment;
    } catch {
      return !1;
    }
  }, kt = function(O) {
    if (!E || typeof O != "object" || O === null) return !1;
    try {
      return typeof E(O) == "number";
    } catch {
      return !1;
    }
  };
  function en(ue, O, B) {
    ue.length !== 0 && ir(ue, (se) => {
      se.call(t, O, B, tt);
    });
  }
  const Do = function(O, B) {
    return !!(st && O.hasChildNodes() && !kt(O.firstElementChild) && jt(Qs, O.textContent) && jt(Qs, O.innerHTML) || st && O.namespaceURI === et && Sp[B] && (kt(O.firstElementChild) || typeof O.textContent == "string" && jt(Op[B], O.textContent)) || O.nodeType === rn.processingInstruction || st && O.nodeType === rn.comment && jt(ea, O.data));
  }, eo = function(O, B) {
    if (O instanceof RegExp) return jt(O, B);
    if (O instanceof Function) {
      for (var se = arguments.length, fe = new Array(se > 2 ? se - 2 : 0), Me = 2; Me < se; Me++) fe[Me - 2] = arguments[Me];
      return !!O(B, ...fe);
    }
    return !1;
  }, sl = function(O, B, se) {
    if (!Ge[B] && vs(B) && eo(Je.tagNameCheck, B)) return !1;
    if (bt && !ye[B]) {
      const fe = m(O), Me = v(O);
      if (Me && fe) {
        const Be = Me.length;
        for (let Ue = Be - 1; Ue >= 0; --Ue) {
          const pt = O === se ? g(Me[Ue], !0) : Me[Ue];
          fe.insertBefore(pt, _(O));
        }
      }
    }
    return yn(O), !0;
  }, ys = function(O, B, se, fe) {
    return O.length === 0 ? B : B === se || B === fe ? an(B) : B;
  }, fr = function(O, B) {
    return O === B || m(O) !== null ? !1 : (j && G(O), !0);
  }, bs = function(O, B) {
    if (en(H.beforeSanitizeElements, O, null), fr(O, B)) return !0;
    if (xn(O))
      return yn(O), !0;
    const se = je($(O));
    if (le = ys(H.uponSanitizeElement, le, De, yt), en(H.uponSanitizeElement, O, {
      tagName: se,
      allowedTags: le
    }), fr(O, B)) return !0;
    if (Do(O, se))
      return yn(O), !0;
    if (Ge[se] || !(He.tagCheck instanceof Function && He.tagCheck(se)) && !le[se]) {
      const fe = sl(O, se, B);
      return fe === !1 && (en(H.afterSanitizeElements, O, null), fr(O, B)) ? !0 : fe;
    }
    if (w(O) === rn.element && !Ao(O) || (se === "noscript" || se === "noembed" || se === "noframes") && jt(Np, O.innerHTML))
      return yn(O), !0;
    if (ze && O.nodeType === rn.text) {
      const fe = zt(O.textContent);
      O.textContent !== fe && (Pr(t.removed, { element: O.cloneNode() }), O.textContent = fe);
    }
    return en(H.afterSanitizeElements, O, null), fr(O, B);
  }, xs = function(O, B, se) {
    if (Qe[B] || J(B, O) || Le && (B === "id" || B === "name") && (se in n || se in ut)) return !1;
    const fe = be[B] || He.attributeCheck instanceof Function && He.attributeCheck(B, O);
    return oe && jt(X, B) || gt && jt(_e, B) ? !0 : fe ? he[B] || jt(Oe, Rr(se, ge, "")) || (B === "src" || B === "xlink:href" || B === "href") && O !== "script" && Ws(se, "data:") === 0 && pe[O] || Ce && !jt(ne, Rr(se, ge, "")) ? !0 : !se : vs(O) && eo(Je.tagNameCheck, O) && eo(Je.attributeNameCheck, B, O) || B === "is" && Je.allowCustomizedBuiltInElements && eo(Je.tagNameCheck, se);
  }, al = Ke({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), vs = function(O) {
    return !al[Gr(O)] && jt(Z, O);
  }, ll = function(O, B, se, fe) {
    if (k && typeof f == "object" && typeof f.getAttributeType == "function" && !se) switch (f.getAttributeType(O, B)) {
      case "TrustedHTML":
        return C(fe);
      case "TrustedScriptURL":
        return M(fe);
    }
    return fe;
  }, il = function(O, B, se, fe) {
    try {
      return se ? O.setAttributeNS(se, B, fe) : O.setAttribute(B, fe), xn(O) ? (yn(O), !1) : !0;
    } catch {
      return Ht(B, O), !1;
    }
  }, ws = function(O, B) {
    if (en(H.beforeSanitizeAttributes, O, null), fr(O, B)) return;
    const se = O.attributes;
    if (!se || xn(O)) return;
    be = ys(H.uponSanitizeAttribute, be, We, it);
    const fe = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: be,
      forceKeepAttr: void 0
    };
    let Me = se.length;
    const Be = je(O.nodeName);
    for (; Me--; ) {
      const Ue = se[Me], pt = Ue.name, fn = Ue.namespaceURI, tn = Ue.value, pr = je(pt), zo = tn;
      let Ut = pt === "value" ? zo : ap(zo), ks = !1;
      if (fe.attrName = pr, fe.attrValue = Ut, fe.keepAttr = !0, fe.forceKeepAttr = void 0, en(H.uponSanitizeAttribute, O, fe), Ut = fe.attrValue, wt && (pr === "id" || pr === "name") && Ws(Ut, Mt) !== 0 && (Ht(pt, O, Ue), Ut = Mt + Ut, ks = !0), st && jt(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, Ut)) {
        Ht(pt, O, Ue);
        continue;
      }
      if (pr === "attributename" && qs(Ut, "href")) {
        Ht(pt, O, Ue);
        continue;
      }
      if (!fe.forceKeepAttr) {
        if (!fe.keepAttr) {
          Ht(pt, O, Ue);
          continue;
        }
        if (!lt && jt($p, Ut)) {
          Ht(pt, O, Ue);
          continue;
        }
        if (ze && (Ut = zt(Ut)), !xs(Be, pr, Ut)) {
          Ht(pt, O, Ue);
          continue;
        }
        Ut = ll(Be, pr, fn, Ut), Ut !== zo && il(O, pt, fn, Ut) && ks && Us(t.removed);
      }
    }
    en(H.afterSanitizeAttributes, O, null), fr(O, B);
  }, to = function(O) {
    let B = null;
    const se = nt(O);
    for (en(H.beforeSanitizeShadowDOM, O, null); B = se.nextNode(); )
      if (en(H.uponSanitizeShadowNode, B, null), bs(B, O), ws(B, O), Dt(B.content) && to(B.content), w(B) === rn.element) {
        const fe = u(B);
        Dt(fe) && (Io(fe), to(fe));
      }
    en(H.afterSanitizeShadowDOM, O, null);
  }, Io = function(O) {
    const B = [{
      node: O,
      shadow: null
    }];
    for (; B.length > 0; ) {
      const se = B.pop();
      if (se.shadow) {
        to(se.shadow);
        continue;
      }
      const fe = se.node, Me = w(fe) === rn.element, Be = v(fe);
      if (Be) for (let Ue = Be.length - 1; Ue >= 0; --Ue) B.push({
        node: Be[Ue],
        shadow: null
      });
      if (Me) {
        const Ue = x ? x(fe) : null;
        if (typeof Ue == "string" && je(Ue) === "template") {
          const pt = fe.content;
          Dt(pt) && B.push({
            node: pt,
            shadow: null
          });
        }
      }
      if (Me) {
        const Ue = u(fe);
        Dt(Ue) && B.push({
          node: null,
          shadow: Ue
        }, {
          node: Ue,
          shadow: null
        });
      }
    }
  };
  return t.sanitize = function(ue) {
    let O = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, B = null, se = null, fe = null, Me = null;
    if ($n = !ue, $n && (ue = "<!-->"), typeof ue != "string" && !kt(ue) && (ue = up(ue), typeof ue != "string"))
      throw Kn("dirty is not a string, aborting");
    if (!t.isSupported) return ue;
    Tt ? (le = yt, be = it) : At(O), (H.uponSanitizeElement.length > 0 || H.uponSanitizeAttribute.length > 0) && (le = an(le)), H.uponSanitizeAttribute.length > 0 && (be = an(be)), t.removed = [];
    const Be = j && typeof ue != "string" && kt(ue);
    if (Be) {
      xe(ue);
      const fn = $(ue);
      if (typeof fn == "string") {
        const tn = je(fn);
        if (!le[tn] || Ge[tn])
          throw bn(ue), Kn("root node is forbidden and cannot be sanitized in-place");
      }
      if (xn(ue))
        throw bn(ue), Kn("root node is clobbered and cannot be sanitized in-place");
      try {
        Io(ue);
      } catch (tn) {
        throw bn(ue), tn;
      }
    } else if (kt(ue))
      B = ve("<!---->"), se = B.ownerDocument.importNode(ue, !0), se.nodeType === rn.element && se.nodeName === "BODY" || se.nodeName === "HTML" ? B = se : B.appendChild(se), Io(B);
    else {
      if (!Ve && !ze && !Xe && ue.indexOf("<") === -1) return k && ie ? C(ue) : ue;
      if (B = ve(ue), !B) return Ve ? null : ie ? P : "";
    }
    B && ft && yn(B.firstChild);
    const Ue = Be ? ue : B;
    try {
      const fn = nt(Ue);
      for (; fe = fn.nextNode(); )
        bs(fe, Ue), ws(fe, Ue), Dt(fe.content) && to(fe.content);
    } catch (fn) {
      throw Be && (bn(ue), ir(t.removed, (tn) => {
        tn.element && G(tn.element);
      })), fn;
    }
    if (Be) {
      let fn = !1;
      if (ir(t.removed, (tn) => {
        tn.element && (tn.element === ue && (fn = !0), G(tn.element));
      }), fn) throw Kn("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return ze && $t(ue), ue;
    }
    if (Ve) {
      if (ze && $t(B), Ct)
        for (Me = te.call(B.ownerDocument); B.firstChild; ) Me.appendChild(B.firstChild);
      else Me = B;
      return (be.shadowroot || be.shadowrootmode) && (Me = F.call(r, Me, !0)), Me;
    }
    let pt = Xe ? B.outerHTML : B.innerHTML;
    return Xe && le["!doctype"] && B.ownerDocument && B.ownerDocument.doctype && B.ownerDocument.doctype.name && jt(wp, B.ownerDocument.doctype.name) && (pt = "<!DOCTYPE " + B.ownerDocument.doctype.name + `>
` + pt), ze && (pt = zt(pt)), k && ie ? C(pt) : pt;
  }, t.setConfig = function() {
    let ue = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    At(ue), Tt = !0, yt = le, it = be;
  }, t.clearConfig = function() {
    tt = null, Tt = !1, yt = null, it = null, k = A, P = "";
  }, t.isValidAttribute = function(ue, O, B) {
    tt || At({});
    const se = je(ue), fe = je(O);
    return xs(se, fe, B);
  }, t.addHook = function(ue, O) {
    typeof O == "function" && Xt(H, ue) && Pr(H[ue], O);
  }, t.removeHook = function(ue, O) {
    if (Xt(H, ue)) {
      if (O !== void 0) {
        const B = op(H[ue], O);
        return B === -1 ? void 0 : sp(H[ue], B, 1)[0];
      }
      return Us(H[ue]);
    }
  }, t.removeHooks = function(ue) {
    Xt(H, ue) && (H[ue] = []);
  }, t.removeAllHooks = function() {
    H = ta();
  }, t;
}
var Ha = Fa();
function Xr(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Cp(e) {
  const t = e.trim();
  return /^(https?:|mailto:|\/|#)/i.test(t) || /^[a-zA-Z0-9._~:/?#[\]@!$&'()*+,;=%-]+$/.test(t) && !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(t) ? t : null;
}
const lo = "\0";
function io(e, t) {
  const n = [];
  let r = e.replace(/`([^`\n]+)`/g, (a, i) => (n.push(`<code>${Xr(i)}</code>`), `${lo}${n.length - 1}${lo}`));
  return t || (r = Xr(r)), r = r.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/__(.+?)__/g, "<strong>$1</strong>").replace(new RegExp("(?<!\\w)\\*([^*\\n]+)\\*(?!\\w)", "g"), "<em>$1</em>").replace(new RegExp("(?<!\\w)_([^_\\n]+)_(?!\\w)", "g"), "<em>$1</em>").replace(/~~(.+?)~~/g, "<del>$1</del>").replace(
    /\[([^\]\n]+)\]\(([^()\n]*(?:\([^()\n]*\)[^()\n]*)*)\)/g,
    (a, i, d) => {
      const s = Cp(d);
      return s == null ? i : `<a href="${Xr(s)}">${i}</a>`;
    }
  ), r = r.replace(
    new RegExp(`${lo}(\\d+)${lo}`, "g"),
    (a, i) => n[Number(i)] ?? ""
  ), r;
}
function Mp(e, t = {}) {
  const n = t.allowHtml === !0, r = e.replace(/\r\n?/g, `
`).split(`
`), a = (l) => r[l] ?? "", i = [];
  let d = 0;
  const s = (l, c) => {
    const f = c ? "ol" : "ul";
    i.push(
      `<${f}>${l.map((p) => `<li>${io(p, n)}</li>`).join("")}</${f}>`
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
        `<h${f.length}>${io(p.trim(), n)}</h${f.length}>`
      ), d += 1;
      continue;
    }
    if (/^(`{3,}|~{3,})\s*(\w*)\s*$/.test(l)) {
      const _ = /^(`{3,}|~{3,})\s*(\w*)\s*$/.exec(l)?.[2] ?? "", v = [];
      for (d += 1; d < r.length; ) {
        const u = a(d) ?? "";
        if (/^(`{3,}|~{3,})\s*$/.test(u)) break;
        v.push(u), d += 1;
      }
      d += 1;
      const m = _ ? ` class="language-${Xr(_)}"` : "";
      i.push(
        `<pre><code${m}>${Xr(v.join(`
`))}</code></pre>`
      );
      continue;
    }
    if (/^>\s?(.*)$/.test(l)) {
      const _ = [];
      for (; d < r.length && /^>\s?(.*)$/.test(a(d)); )
        _.push(/^>\s?(.*)$/.exec(a(d))?.[1] ?? ""), d += 1;
      i.push(
        `<blockquote>${_.map((v) => `<p>${io(v, n)}</p>`).join("")}</blockquote>`
      );
      continue;
    }
    if (/^(\*\*\*|---|___)\s*$/.test(l.trim())) {
      i.push("<hr>"), d += 1;
      continue;
    }
    if (/^\s*[-*+]\s+(.*)$/.exec(l)) {
      const _ = [];
      for (; d < r.length; ) {
        const m = /^\s*[-*+]\s+(.*)$/.exec(a(d))?.[1];
        if (m === void 0) break;
        _.push(m), d += 1;
      }
      s(_, !1);
      continue;
    }
    if (/^\s*\d+[.)]\s+(.*)$/.exec(l)) {
      const _ = [];
      for (; d < r.length; ) {
        const m = /^\s*\d+[.)]\s+(.*)$/.exec(a(d))?.[1];
        if (m === void 0) break;
        _.push(m), d += 1;
      }
      s(_, !0);
      continue;
    }
    const y = [];
    for (; d < r.length && !/^\s*$/.test(a(d)) && !/^(#{1,6}\s|`{3,}|~{3,}|>|(\*\*\*|---|___)\s*$|\s*[-*+]\s+|\s*\d+[.)]\s+)/.test(
      a(d)
    ); )
      y.push(a(d)), d += 1;
    i.push(`<p>${io(y.join(`
`), n)}</p>`);
  }
  return i.join(`
`);
}
const Ap = "_markdown_oj741_3", Dp = "_resize_oj741_61", na = {
  markdown: Ap,
  resize: Dp
};
function bS({
  value: e,
  allowHtml: t = !1,
  resize: n = !1,
  ariaLabel: r = "Markdown content",
  className: a
}) {
  const i = Se(
    () => Ha.sanitize(Mp(e, { allowHtml: t })),
    [e, t]
  );
  return /* @__PURE__ */ o(
    "div",
    {
      className: [na.markdown, n ? na.resize : "", a].filter(Boolean).join(" "),
      role: "article",
      "aria-label": r,
      dangerouslySetInnerHTML: { __html: i }
    }
  );
}
const Ip = "_editor_2a7al_3", zp = "_toolbar_2a7al_13", Lp = "_tool_2a7al_13", Pp = "_separator_2a7al_56", Rp = "_area_2a7al_63", jp = "_source_2a7al_73", Bp = "_alignGlyph_2a7al_84", Fp = "_colorInput_2a7al_89", Hp = "_select_2a7al_98", Ot = {
  editor: Ip,
  toolbar: zp,
  tool: Lp,
  separator: Pp,
  area: Rp,
  source: jp,
  alignGlyph: Bp,
  colorInput: Fp,
  select: Hp
}, Up = [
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
], ra = {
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
    glyph: /* @__PURE__ */ o("span", { className: Ot.alignGlyph, style: { textAlign: "left" }, children: "≡" }),
    command: "justifyLeft"
  },
  justifyCenter: {
    label: "Align center",
    glyph: /* @__PURE__ */ o("span", { className: Ot.alignGlyph, style: { textAlign: "center" }, children: "≡" }),
    command: "justifyCenter"
  },
  justifyRight: {
    label: "Align right",
    glyph: /* @__PURE__ */ o("span", { className: Ot.alignGlyph, style: { textAlign: "right" }, children: "≡" }),
    command: "justifyRight"
  },
  justifyFull: {
    label: "Justify",
    glyph: /* @__PURE__ */ o("span", { className: Ot.alignGlyph, style: { textAlign: "justify" }, children: "≡" }),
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
}, qp = [
  "sans-serif",
  "serif",
  "monospace",
  "Arial",
  "Georgia",
  "Courier New"
], Wp = ["1", "2", "3", "4", "5", "6", "7"], Kp = ["p", "h1", "h2", "h3", "blockquote", "pre"];
function Qo(e, t) {
  if (typeof document > "u") return !1;
  const n = document.execCommand;
  if (typeof n != "function") return !1;
  try {
    return n.call(document, e, !1, t);
  } catch {
    return !1;
  }
}
function Gp(e) {
  return Qo("formatBlock", `<${e}>`) || Qo("formatBlock", e);
}
function Vp(e) {
  if (typeof e == "string") return e.trim();
  if (e != null && typeof e == "object" && "url" in e) {
    const t = e.url;
    if (typeof t == "string") return t;
  }
  throw new Error("Upload response has no url");
}
const xS = at(
  function({
    value: t,
    defaultValue: n = "",
    onChange: r,
    onError: a,
    toolbar: i = Up,
    imageUpload: d,
    readOnly: s = !1,
    disabled: l = !1,
    ariaLabel: c = "HTML editor",
    className: f,
    sanitize: p = !0
  }, g) {
    const [h, y] = W(!1), [_, v] = W(n), [m, u] = W(
      null
    ), [b, E] = W(""), [x, N] = W(""), [w, $] = W(2), [k, P] = W(2), [A, L] = W(!1), D = ae(null), S = ae(null), C = ae(n), M = q(
      (Z) => p ? Ha.sanitize(Z) : Z,
      [p]
    );
    we(() => {
      const Z = D.current;
      t !== void 0 && Z && Z.innerHTML !== t && (Z.innerHTML = t), t !== void 0 && (C.current = t);
    }, [t]);
    const T = q(
      (Z) => {
        C.current = M(Z), r?.(C.current);
      },
      [M, r]
    ), I = q(
      (Z, Oe) => {
        if (s || l) return !1;
        D.current?.focus();
        const le = Qo(Z, Oe);
        if (le) {
          const De = D.current;
          De && T(De.innerHTML);
        }
        return le;
      },
      [T, s, l]
    ), R = q(
      () => D.current?.innerHTML ?? C.current,
      []
    ), K = q(
      (Z) => {
        I("insertHTML", Z);
      },
      [I]
    ), te = q(() => {
      D.current?.focus();
    }, []), re = Se(
      () => ({
        execCommand: I,
        getHtml: R,
        insertHtml: K,
        focus: te
      }),
      [I, R, K, te]
    );
    Oo(g, () => ({ execCommand: I, getHtml: R }), [
      I,
      R
    ]);
    const F = q(
      (Z) => {
        const Oe = ra[Z];
        !Oe || s || l || I(Oe.command);
      },
      [I, s, l]
    ), H = q(() => {
      s || l || (h ? (y(!1), T(_)) : (v(D.current?.innerHTML ?? ""), y(!0)));
    }, [h, _, T, s, l]), ce = q(
      (Z) => {
        if (!(Z.ctrlKey || Z.metaKey) || s || l) return;
        const Oe = Z.key.toLowerCase(), le = Oe === "b" ? "bold" : Oe === "i" ? "italic" : Oe === "u" ? "underline" : null;
        le && (Z.preventDefault(), F(le));
      },
      [F, s, l]
    ), Y = q(() => {
      const Z = D.current;
      Z && T(Z.innerHTML);
    }, [T]), V = q(() => {
      b.trim() && (I("createLink", b.trim()), E(""), u(null));
    }, [b, I]), X = q(() => {
      x.trim() && (I("insertImage", x.trim()), N(""), u(null));
    }, [x, I]), _e = q(
      async (Z) => {
        if (d) {
          L(!0);
          try {
            const Oe = new FormData();
            Oe.append(d.parameterName ?? "file", Z);
            const le = await fetch(d.url, {
              method: "POST",
              headers: d.headers,
              body: Oe
            });
            if (!le.ok)
              throw new Error(`Upload failed: ${le.status}`);
            const be = (le.headers.get("content-type") ?? "").includes("application/json") ? await le.json() : await le.text(), We = (d.parseUrl ?? Vp)(be);
            I("insertImage", We);
          } catch (Oe) {
            a?.(Oe instanceof Error ? Oe.message : "Image upload failed");
          } finally {
            L(!1), u(null);
          }
        }
      },
      [d, a, I]
    ), ne = q(() => {
      const Z = Math.max(1, Math.min(10, Math.floor(w) || 1)), Oe = Math.max(1, Math.min(10, Math.floor(k) || 1)), le = Array.from({ length: Oe }, () => "<td><br></td>").join(
        ""
      ), De = Array.from({ length: Z }, () => `<tr>${le}</tr>`).join(
        ""
      );
      I("insertHTML", `<table><tbody>${De}</tbody></table>`), u(null);
    }, [w, k, I]), ge = (Z, Oe) => {
      if (Z === "separator")
        return /* @__PURE__ */ o(
          "span",
          {
            role: "separator",
            className: Ot.separator
          },
          `sep-${Oe}`
        );
      if (typeof Z == "object")
        return /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Ot.tool,
            "aria-label": Z.label,
            title: Z.title ?? Z.label,
            disabled: l,
            onMouseDown: (De) => De.preventDefault(),
            onClick: () => {
              !s && !l && Z.onExecute(re);
            },
            children: Z.glyph ?? Z.label
          },
          Z.id
        );
      if (Z === "source")
        return /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Ot.tool,
            "aria-label": "Source",
            "aria-pressed": h,
            disabled: l,
            onMouseDown: (De) => De.preventDefault(),
            onClick: H,
            children: "</>"
          },
          "source"
        );
      if (Z === "foreColor" || Z === "backgroundColor") {
        const De = Z === "foreColor" ? "Text color" : "Background color";
        return /* @__PURE__ */ z("label", { className: Ot.tool, title: De, children: [
          /* @__PURE__ */ o("span", { "aria-hidden": "true", children: "A" }),
          /* @__PURE__ */ o(
            "input",
            {
              type: "color",
              "aria-label": De,
              disabled: l,
              className: Ot.colorInput,
              onMouseDown: (be) => be.preventDefault(),
              onChange: (be) => I(
                Z === "foreColor" ? "foreColor" : "hiliteColor",
                be.target.value
              )
            }
          )
        ] }, Z);
      }
      if (Z === "formatBlock" || Z === "fontName" || Z === "fontSize") {
        const De = Z === "formatBlock" ? "Format block" : Z === "fontName" ? "Font name" : "Font size", be = Z === "formatBlock" ? Kp : Z === "fontName" ? qp : Wp;
        return /* @__PURE__ */ z(
          "select",
          {
            "aria-label": De,
            title: De,
            disabled: l,
            defaultValue: "",
            className: Ot.select,
            onMouseDown: (We) => We.preventDefault(),
            onChange: (We) => {
              !We.target.value || s || l || (Z === "formatBlock" ? Gp(We.target.value) : I(Z === "fontName" ? "fontName" : "fontSize", We.target.value), We.target.value = "");
            },
            children: [
              /* @__PURE__ */ o("option", { value: "", disabled: !0, children: Z === "formatBlock" ? "¶" : Z === "fontName" ? "Aa" : "12" }),
              be.map((We) => /* @__PURE__ */ o("option", { value: We, children: We }, We))
            ]
          },
          Z
        );
      }
      if (Z === "link")
        return /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Ot.tool,
            "aria-label": "Insert link",
            disabled: l,
            onMouseDown: (De) => De.preventDefault(),
            onClick: () => {
              !s && !l && (E(""), u("link"));
            },
            children: "🔗"
          },
          "link"
        );
      if (Z === "image")
        return /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Ot.tool,
            "aria-label": "Insert image",
            disabled: l,
            onMouseDown: (De) => De.preventDefault(),
            onClick: () => {
              !s && !l && (N(""), u("image"));
            },
            children: "🖼"
          },
          "image"
        );
      if (Z === "table")
        return /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Ot.tool,
            "aria-label": "Insert table",
            disabled: l,
            onMouseDown: (De) => De.preventDefault(),
            onClick: () => {
              !s && !l && ($(2), P(2), u("table"));
            },
            children: "▦"
          },
          "table"
        );
      const le = ra[Z];
      return le ? /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          className: Ot.tool,
          "aria-label": le.label,
          disabled: l,
          onMouseDown: (De) => De.preventDefault(),
          onClick: () => F(Z),
          children: le.glyph
        },
        Z
      ) : null;
    };
    return /* @__PURE__ */ z("div", { className: [Ot.editor, f].filter(Boolean).join(" "), children: [
      /* @__PURE__ */ o(
        "div",
        {
          role: "toolbar",
          "aria-label": `${c} toolbar`,
          className: Ot.toolbar,
          children: i.map((Z, Oe) => ge(Z, Oe))
        }
      ),
      h ? /* @__PURE__ */ o(
        "textarea",
        {
          className: Ot.source,
          "aria-label": `${c} source`,
          value: _,
          disabled: l,
          readOnly: s,
          onChange: (Z) => {
            v(Z.target.value), T(Z.target.value);
          }
        }
      ) : /* @__PURE__ */ o(
        "div",
        {
          ref: D,
          className: Ot.area,
          contentEditable: !s && !l,
          suppressContentEditableWarning: !0,
          role: "textbox",
          tabIndex: 0,
          "aria-label": c,
          "aria-multiline": "true",
          "aria-readonly": s || void 0,
          "aria-disabled": l || void 0,
          dangerouslySetInnerHTML: { __html: C.current },
          onInput: Y,
          onKeyDown: ce
        }
      ),
      /* @__PURE__ */ z(
        Da,
        {
          open: m !== null,
          onClose: () => u(null),
          title: m === "link" ? "Insert link" : m === "image" ? "Insert image" : "Insert table",
          size: "sm",
          footer: /* @__PURE__ */ z(ot, { children: [
            /* @__PURE__ */ o(dn, { variant: "text", onClick: () => u(null), children: "Cancel" }),
            m === "link" && /* @__PURE__ */ o(dn, { onClick: V, children: "Insert" }),
            m === "image" && /* @__PURE__ */ o(dn, { onClick: X, disabled: A, children: "Insert" }),
            m === "table" && /* @__PURE__ */ o(dn, { onClick: ne, children: "Insert" })
          ] }),
          children: [
            m === "link" && /* @__PURE__ */ o(cr, { label: "URL", required: !0, children: ({ inputId: Z }) => /* @__PURE__ */ o(
              ro,
              {
                id: Z,
                value: b,
                placeholder: "https://",
                onChange: (Oe) => E(Oe.target.value)
              }
            ) }),
            m === "image" && /* @__PURE__ */ z(ot, { children: [
              /* @__PURE__ */ o(cr, { label: "Image URL", children: ({ inputId: Z }) => /* @__PURE__ */ o(
                ro,
                {
                  id: Z,
                  value: x,
                  placeholder: "https://",
                  onChange: (Oe) => N(Oe.target.value)
                }
              ) }),
              d && /* @__PURE__ */ o(cr, { label: "Or upload a file", children: ({ inputId: Z }) => /* @__PURE__ */ o(
                "input",
                {
                  id: Z,
                  ref: S,
                  type: "file",
                  accept: "image/*",
                  "aria-label": "Upload image file",
                  onChange: (Oe) => {
                    const le = Oe.target.files?.[0];
                    le && _e(le), Oe.target.value = "";
                  }
                }
              ) }),
              A && /* @__PURE__ */ o(Ia, { textStyle: "body2", children: "Uploading…" })
            ] }),
            m === "table" && /* @__PURE__ */ z(ot, { children: [
              /* @__PURE__ */ o(cr, { label: "Rows", children: ({ inputId: Z }) => /* @__PURE__ */ o(
                ro,
                {
                  id: Z,
                  type: "number",
                  value: String(w),
                  onChange: (Oe) => $(Number(Oe.target.value))
                }
              ) }),
              /* @__PURE__ */ o(cr, { label: "Columns", children: ({ inputId: Z }) => /* @__PURE__ */ o(
                ro,
                {
                  id: Z,
                  type: "number",
                  value: String(k),
                  onChange: (Oe) => P(Number(Oe.target.value))
                }
              ) })
            ] })
          ]
        }
      )
    ] });
  }
), Yp = "_popup_kciss_4", Ua = {
  popup: Yp
}, qa = dr(null);
function vS() {
  const e = An(qa);
  if (!e) throw new Error("usePopup must be used inside <PopupProvider>");
  return e;
}
function oa(e) {
  if (e != null)
    return typeof e == "number" ? `${e}px` : e;
}
function Xp({ state: e, onClose: t }) {
  const n = ae(null), r = ae(t), a = ae(!1), [i, d] = W(null);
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
      className: [Ua.popup, e.className].filter(Boolean).join(" "),
      style: {
        left: i?.left ?? e.anchor.getBoundingClientRect().left,
        top: i?.top,
        width: oa(e.width),
        height: oa(e.height)
      },
      children: e.content
    }
  );
}
function wS({ children: e }) {
  const [t, n] = W(null), r = ae(0), a = ae(null), i = q(() => {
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
      const y = document.querySelector(`.${Ua.popup}`);
      y && !y.contains(h.target) && d();
    }, f = (h) => {
      h.key === "Escape" && (h.preventDefault(), d());
    }, p = () => d(), g = () => d();
    return document.addEventListener("pointerdown", c, !0), document.addEventListener("keydown", f, !0), window.addEventListener("resize", p), window.addEventListener("hashchange", g), () => {
      document.removeEventListener("pointerdown", c, !0), document.removeEventListener("keydown", f, !0), window.removeEventListener("resize", p), window.removeEventListener("hashchange", g);
    };
  }, [t, d]);
  const l = Se(
    () => ({ open: s, close: d, isOpen: t != null }),
    [s, d, t]
  );
  return /* @__PURE__ */ z(qa.Provider, { value: l, children: [
    e,
    t && /* @__PURE__ */ o(Xp, { state: t, onClose: d }, t.seq)
  ] });
}
const Zp = "_alert_146r9_1", Jp = "_xs_146r9_28", Qp = "_sm_146r9_38", eh = "_lg_146r9_48", th = "_xl_146r9_58", nh = "_primary_146r9_69", rh = "_secondary_146r9_74", oh = "_light_146r9_79", sh = "_base_146r9_84", ah = "_dark_146r9_89", lh = "_info_146r9_94", ih = "_success_146r9_99", ch = "_warning_146r9_104", dh = "_danger_146r9_109", uh = "_flat_146r9_116", fh = "_outlined_146r9_123", ph = "_filled_146r9_132", hh = "_text_146r9_139", _h = "_icon_146r9_181", mh = "_content_146r9_192", gh = "_title_146r9_197", yh = "_body_146r9_203", bh = "_dismiss_146r9_209", On = {
  alert: Zp,
  xs: Jp,
  sm: Qp,
  lg: eh,
  xl: th,
  primary: nh,
  secondary: rh,
  light: oh,
  base: sh,
  dark: ah,
  info: lh,
  success: ih,
  warning: ch,
  danger: dh,
  flat: uh,
  outlined: fh,
  filled: ph,
  text: hh,
  icon: _h,
  content: mh,
  title: gh,
  body: yh,
  dismiss: bh,
  "shade-lighter": "_shade-lighter_146r9_453",
  "shade-light": "_shade-light_146r9_453",
  "shade-dark": "_shade-dark_146r9_463",
  "shade-darker": "_shade-darker_146r9_467"
}, xh = {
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
function kS({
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
  const [y, _] = W(!1);
  if (f === !1 || f === void 0 && y)
    return null;
  const v = () => {
    f === void 0 && _(!0), c?.(), p?.(!1);
  }, m = e, u = Ea(t, "filled"), b = Zr(n), E = i ?? (d ? /* @__PURE__ */ o(Te, { icon: xh[e] }) : null);
  return /* @__PURE__ */ z(
    "div",
    {
      role: "alert",
      ...h,
      className: [
        On.alert,
        On[m],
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
const vh = "_skeleton_pj5nu_1", wh = "_text_pj5nu_35", kh = "_circle_pj5nu_40", Nh = "_rect_pj5nu_44", sa = {
  skeleton: vh,
  "se-skeleton-shimmer": "_se-skeleton-shimmer_pj5nu_1",
  text: wh,
  circle: kh,
  rect: Nh
};
function NS({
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
      className: [sa.skeleton, sa[e], r].filter(Boolean).join(" "),
      style: a
    }
  );
}
function vo(e) {
  return typeof e == "number" ? `${e}px` : /^\d+$/.test(e) ? `${e}px` : e;
}
const $h = "_row_juebr_1", Sh = "_start_juebr_14", Oh = "_center_juebr_18", Eh = "_end_juebr_22", Th = "_stretch_juebr_26", Ch = "_baseline_juebr_30", Mh = "_normal_juebr_34", Ah = "_noWrap_juebr_90", Dh = "_wrapReverse_juebr_94", co = {
  row: $h,
  start: Sh,
  center: Oh,
  end: Eh,
  stretch: Th,
  baseline: Ch,
  normal: Mh,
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
  noWrap: Ah,
  wrapReverse: Dh
};
function aa(e) {
  return e === !1 || e === "nowrap" ? "noWrap" : e === "wrap-reverse" ? "wrapReverse" : null;
}
function $S({
  gap: e,
  rowGap: t,
  align: n = "stretch",
  justify: r = "start",
  wrap: a = !0,
  className: i,
  style: d,
  ...s
}) {
  const l = e != null ? vo(e) : null, c = t != null ? vo(t) : null, f = {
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
        co.row,
        co[n],
        co[`justify-${r}`],
        aa(a) != null ? co[aa(a)] : null,
        i
      ].filter(Boolean).join(" "),
      style: f,
      ...s
    }
  );
}
const Ih = "_column_sh0ss_1", zh = "_Size1_sh0ss_15", Lh = "_Size2_sh0ss_24", Ph = "_Size3_sh0ss_33", Rh = "_Size4_sh0ss_42", jh = "_Size5_sh0ss_51", Bh = "_Size6_sh0ss_60", Fh = "_Size7_sh0ss_69", Hh = "_Size8_sh0ss_78", Uh = "_Size9_sh0ss_87", qh = "_Size10_sh0ss_96", Wh = "_Size11_sh0ss_105", Kh = "_Size12_sh0ss_114", Gh = "_Offset0_sh0ss_119", Vh = "_Offset1_sh0ss_122", Yh = "_Offset2_sh0ss_127", Xh = "_Offset3_sh0ss_132", Zh = "_Offset4_sh0ss_137", Jh = "_Offset5_sh0ss_142", Qh = "_Offset6_sh0ss_147", e_ = "_Offset7_sh0ss_152", t_ = "_Offset8_sh0ss_157", n_ = "_Offset9_sh0ss_162", r_ = "_Offset10_sh0ss_167", o_ = "_Offset11_sh0ss_172", s_ = "_Offset12_sh0ss_177", a_ = "_OrderFirst_sh0ss_182", l_ = "_OrderLast_sh0ss_185", i_ = "_Order0_sh0ss_188", c_ = "_Order1_sh0ss_191", d_ = "_Order2_sh0ss_194", u_ = "_Order3_sh0ss_197", f_ = "_Order4_sh0ss_200", p_ = "_Order5_sh0ss_203", h_ = "_Order6_sh0ss_206", __ = "_Order7_sh0ss_209", m_ = "_Order8_sh0ss_212", g_ = "_Order9_sh0ss_215", y_ = "_Order10_sh0ss_218", b_ = "_Order11_sh0ss_221", x_ = "_Order12_sh0ss_224", v_ = "_xsSize1_sh0ss_229", w_ = "_xsSize2_sh0ss_238", k_ = "_xsSize3_sh0ss_247", N_ = "_xsSize4_sh0ss_256", $_ = "_xsSize5_sh0ss_265", S_ = "_xsSize6_sh0ss_274", O_ = "_xsSize7_sh0ss_283", E_ = "_xsSize8_sh0ss_292", T_ = "_xsSize9_sh0ss_301", C_ = "_xsSize10_sh0ss_310", M_ = "_xsSize11_sh0ss_321", A_ = "_xsSize12_sh0ss_332", D_ = "_xsOffset0_sh0ss_337", I_ = "_xsOffset1_sh0ss_340", z_ = "_xsOffset2_sh0ss_345", L_ = "_xsOffset3_sh0ss_350", P_ = "_xsOffset4_sh0ss_355", R_ = "_xsOffset5_sh0ss_360", j_ = "_xsOffset6_sh0ss_365", B_ = "_xsOffset7_sh0ss_370", F_ = "_xsOffset8_sh0ss_375", H_ = "_xsOffset9_sh0ss_380", U_ = "_xsOffset10_sh0ss_385", q_ = "_xsOffset11_sh0ss_391", W_ = "_xsOffset12_sh0ss_397", K_ = "_xsOrderFirst_sh0ss_403", G_ = "_xsOrderLast_sh0ss_406", V_ = "_xsOrder0_sh0ss_409", Y_ = "_xsOrder1_sh0ss_412", X_ = "_xsOrder2_sh0ss_415", Z_ = "_xsOrder3_sh0ss_418", J_ = "_xsOrder4_sh0ss_421", Q_ = "_xsOrder5_sh0ss_424", em = "_xsOrder6_sh0ss_427", tm = "_xsOrder7_sh0ss_430", nm = "_xsOrder8_sh0ss_433", rm = "_xsOrder9_sh0ss_436", om = "_xsOrder10_sh0ss_439", sm = "_xsOrder11_sh0ss_442", am = "_xsOrder12_sh0ss_445", lm = "_smSize1_sh0ss_451", im = "_smSize2_sh0ss_460", cm = "_smSize3_sh0ss_469", dm = "_smSize4_sh0ss_478", um = "_smSize5_sh0ss_487", fm = "_smSize6_sh0ss_496", pm = "_smSize7_sh0ss_505", hm = "_smSize8_sh0ss_514", _m = "_smSize9_sh0ss_523", mm = "_smSize10_sh0ss_532", gm = "_smSize11_sh0ss_543", ym = "_smSize12_sh0ss_554", bm = "_smOffset0_sh0ss_559", xm = "_smOffset1_sh0ss_562", vm = "_smOffset2_sh0ss_567", wm = "_smOffset3_sh0ss_572", km = "_smOffset4_sh0ss_577", Nm = "_smOffset5_sh0ss_582", $m = "_smOffset6_sh0ss_587", Sm = "_smOffset7_sh0ss_592", Om = "_smOffset8_sh0ss_597", Em = "_smOffset9_sh0ss_602", Tm = "_smOffset10_sh0ss_607", Cm = "_smOffset11_sh0ss_613", Mm = "_smOffset12_sh0ss_619", Am = "_smOrderFirst_sh0ss_625", Dm = "_smOrderLast_sh0ss_628", Im = "_smOrder0_sh0ss_631", zm = "_smOrder1_sh0ss_634", Lm = "_smOrder2_sh0ss_637", Pm = "_smOrder3_sh0ss_640", Rm = "_smOrder4_sh0ss_643", jm = "_smOrder5_sh0ss_646", Bm = "_smOrder6_sh0ss_649", Fm = "_smOrder7_sh0ss_652", Hm = "_smOrder8_sh0ss_655", Um = "_smOrder9_sh0ss_658", qm = "_smOrder10_sh0ss_661", Wm = "_smOrder11_sh0ss_664", Km = "_smOrder12_sh0ss_667", Gm = "_mdSize1_sh0ss_673", Vm = "_mdSize2_sh0ss_682", Ym = "_mdSize3_sh0ss_691", Xm = "_mdSize4_sh0ss_700", Zm = "_mdSize5_sh0ss_709", Jm = "_mdSize6_sh0ss_718", Qm = "_mdSize7_sh0ss_727", e1 = "_mdSize8_sh0ss_736", t1 = "_mdSize9_sh0ss_745", n1 = "_mdSize10_sh0ss_754", r1 = "_mdSize11_sh0ss_765", o1 = "_mdSize12_sh0ss_776", s1 = "_mdOffset0_sh0ss_781", a1 = "_mdOffset1_sh0ss_784", l1 = "_mdOffset2_sh0ss_789", i1 = "_mdOffset3_sh0ss_794", c1 = "_mdOffset4_sh0ss_799", d1 = "_mdOffset5_sh0ss_804", u1 = "_mdOffset6_sh0ss_809", f1 = "_mdOffset7_sh0ss_814", p1 = "_mdOffset8_sh0ss_819", h1 = "_mdOffset9_sh0ss_824", _1 = "_mdOffset10_sh0ss_829", m1 = "_mdOffset11_sh0ss_835", g1 = "_mdOffset12_sh0ss_841", y1 = "_mdOrderFirst_sh0ss_847", b1 = "_mdOrderLast_sh0ss_850", x1 = "_mdOrder0_sh0ss_853", v1 = "_mdOrder1_sh0ss_856", w1 = "_mdOrder2_sh0ss_859", k1 = "_mdOrder3_sh0ss_862", N1 = "_mdOrder4_sh0ss_865", $1 = "_mdOrder5_sh0ss_868", S1 = "_mdOrder6_sh0ss_871", O1 = "_mdOrder7_sh0ss_874", E1 = "_mdOrder8_sh0ss_877", T1 = "_mdOrder9_sh0ss_880", C1 = "_mdOrder10_sh0ss_883", M1 = "_mdOrder11_sh0ss_886", A1 = "_mdOrder12_sh0ss_889", D1 = "_lgSize1_sh0ss_895", I1 = "_lgSize2_sh0ss_904", z1 = "_lgSize3_sh0ss_913", L1 = "_lgSize4_sh0ss_922", P1 = "_lgSize5_sh0ss_931", R1 = "_lgSize6_sh0ss_940", j1 = "_lgSize7_sh0ss_949", B1 = "_lgSize8_sh0ss_958", F1 = "_lgSize9_sh0ss_967", H1 = "_lgSize10_sh0ss_976", U1 = "_lgSize11_sh0ss_987", q1 = "_lgSize12_sh0ss_998", W1 = "_lgOffset0_sh0ss_1003", K1 = "_lgOffset1_sh0ss_1006", G1 = "_lgOffset2_sh0ss_1011", V1 = "_lgOffset3_sh0ss_1016", Y1 = "_lgOffset4_sh0ss_1021", X1 = "_lgOffset5_sh0ss_1026", Z1 = "_lgOffset6_sh0ss_1031", J1 = "_lgOffset7_sh0ss_1036", Q1 = "_lgOffset8_sh0ss_1041", eg = "_lgOffset9_sh0ss_1046", tg = "_lgOffset10_sh0ss_1051", ng = "_lgOffset11_sh0ss_1057", rg = "_lgOffset12_sh0ss_1063", og = "_lgOrderFirst_sh0ss_1069", sg = "_lgOrderLast_sh0ss_1072", ag = "_lgOrder0_sh0ss_1075", lg = "_lgOrder1_sh0ss_1078", ig = "_lgOrder2_sh0ss_1081", cg = "_lgOrder3_sh0ss_1084", dg = "_lgOrder4_sh0ss_1087", ug = "_lgOrder5_sh0ss_1090", fg = "_lgOrder6_sh0ss_1093", pg = "_lgOrder7_sh0ss_1096", hg = "_lgOrder8_sh0ss_1099", _g = "_lgOrder9_sh0ss_1102", mg = "_lgOrder10_sh0ss_1105", gg = "_lgOrder11_sh0ss_1108", yg = "_lgOrder12_sh0ss_1111", bg = "_xlSize1_sh0ss_1117", xg = "_xlSize2_sh0ss_1126", vg = "_xlSize3_sh0ss_1135", wg = "_xlSize4_sh0ss_1144", kg = "_xlSize5_sh0ss_1153", Ng = "_xlSize6_sh0ss_1162", $g = "_xlSize7_sh0ss_1171", Sg = "_xlSize8_sh0ss_1180", Og = "_xlSize9_sh0ss_1189", Eg = "_xlSize10_sh0ss_1198", Tg = "_xlSize11_sh0ss_1209", Cg = "_xlSize12_sh0ss_1220", Mg = "_xlOffset0_sh0ss_1225", Ag = "_xlOffset1_sh0ss_1228", Dg = "_xlOffset2_sh0ss_1233", Ig = "_xlOffset3_sh0ss_1238", zg = "_xlOffset4_sh0ss_1243", Lg = "_xlOffset5_sh0ss_1248", Pg = "_xlOffset6_sh0ss_1253", Rg = "_xlOffset7_sh0ss_1258", jg = "_xlOffset8_sh0ss_1263", Bg = "_xlOffset9_sh0ss_1268", Fg = "_xlOffset10_sh0ss_1273", Hg = "_xlOffset11_sh0ss_1279", Ug = "_xlOffset12_sh0ss_1285", qg = "_xlOrderFirst_sh0ss_1291", Wg = "_xlOrderLast_sh0ss_1294", Kg = "_xlOrder0_sh0ss_1297", Gg = "_xlOrder1_sh0ss_1300", Vg = "_xlOrder2_sh0ss_1303", Yg = "_xlOrder3_sh0ss_1306", Xg = "_xlOrder4_sh0ss_1309", Zg = "_xlOrder5_sh0ss_1312", Jg = "_xlOrder6_sh0ss_1315", Qg = "_xlOrder7_sh0ss_1318", ey = "_xlOrder8_sh0ss_1321", ty = "_xlOrder9_sh0ss_1324", ny = "_xlOrder10_sh0ss_1327", ry = "_xlOrder11_sh0ss_1330", oy = "_xlOrder12_sh0ss_1333", sy = "_xxSize1_sh0ss_1339", ay = "_xxSize2_sh0ss_1348", ly = "_xxSize3_sh0ss_1357", iy = "_xxSize4_sh0ss_1366", cy = "_xxSize5_sh0ss_1375", dy = "_xxSize6_sh0ss_1384", uy = "_xxSize7_sh0ss_1393", fy = "_xxSize8_sh0ss_1402", py = "_xxSize9_sh0ss_1411", hy = "_xxSize10_sh0ss_1420", _y = "_xxSize11_sh0ss_1431", my = "_xxSize12_sh0ss_1442", gy = "_xxOffset0_sh0ss_1447", yy = "_xxOffset1_sh0ss_1450", by = "_xxOffset2_sh0ss_1455", xy = "_xxOffset3_sh0ss_1460", vy = "_xxOffset4_sh0ss_1465", wy = "_xxOffset5_sh0ss_1470", ky = "_xxOffset6_sh0ss_1475", Ny = "_xxOffset7_sh0ss_1480", $y = "_xxOffset8_sh0ss_1485", Sy = "_xxOffset9_sh0ss_1490", Oy = "_xxOffset10_sh0ss_1495", Ey = "_xxOffset11_sh0ss_1501", Ty = "_xxOffset12_sh0ss_1507", Cy = "_xxOrderFirst_sh0ss_1513", My = "_xxOrderLast_sh0ss_1516", Ay = "_xxOrder0_sh0ss_1519", Dy = "_xxOrder1_sh0ss_1522", Iy = "_xxOrder2_sh0ss_1525", zy = "_xxOrder3_sh0ss_1528", Ly = "_xxOrder4_sh0ss_1531", Py = "_xxOrder5_sh0ss_1534", Ry = "_xxOrder6_sh0ss_1537", jy = "_xxOrder7_sh0ss_1540", By = "_xxOrder8_sh0ss_1543", Fy = "_xxOrder9_sh0ss_1546", Hy = "_xxOrder10_sh0ss_1549", Uy = "_xxOrder11_sh0ss_1552", qy = "_xxOrder12_sh0ss_1555", uo = {
  column: Ih,
  Size1: zh,
  Size2: Lh,
  Size3: Ph,
  Size4: Rh,
  Size5: jh,
  Size6: Bh,
  Size7: Fh,
  Size8: Hh,
  Size9: Uh,
  Size10: qh,
  Size11: Wh,
  Size12: Kh,
  Offset0: Gh,
  Offset1: Vh,
  Offset2: Yh,
  Offset3: Xh,
  Offset4: Zh,
  Offset5: Jh,
  Offset6: Qh,
  Offset7: e_,
  Offset8: t_,
  Offset9: n_,
  Offset10: r_,
  Offset11: o_,
  Offset12: s_,
  OrderFirst: a_,
  OrderLast: l_,
  Order0: i_,
  Order1: c_,
  Order2: d_,
  Order3: u_,
  Order4: f_,
  Order5: p_,
  Order6: h_,
  Order7: __,
  Order8: m_,
  Order9: g_,
  Order10: y_,
  Order11: b_,
  Order12: x_,
  xsSize1: v_,
  xsSize2: w_,
  xsSize3: k_,
  xsSize4: N_,
  xsSize5: $_,
  xsSize6: S_,
  xsSize7: O_,
  xsSize8: E_,
  xsSize9: T_,
  xsSize10: C_,
  xsSize11: M_,
  xsSize12: A_,
  xsOffset0: D_,
  xsOffset1: I_,
  xsOffset2: z_,
  xsOffset3: L_,
  xsOffset4: P_,
  xsOffset5: R_,
  xsOffset6: j_,
  xsOffset7: B_,
  xsOffset8: F_,
  xsOffset9: H_,
  xsOffset10: U_,
  xsOffset11: q_,
  xsOffset12: W_,
  xsOrderFirst: K_,
  xsOrderLast: G_,
  xsOrder0: V_,
  xsOrder1: Y_,
  xsOrder2: X_,
  xsOrder3: Z_,
  xsOrder4: J_,
  xsOrder5: Q_,
  xsOrder6: em,
  xsOrder7: tm,
  xsOrder8: nm,
  xsOrder9: rm,
  xsOrder10: om,
  xsOrder11: sm,
  xsOrder12: am,
  smSize1: lm,
  smSize2: im,
  smSize3: cm,
  smSize4: dm,
  smSize5: um,
  smSize6: fm,
  smSize7: pm,
  smSize8: hm,
  smSize9: _m,
  smSize10: mm,
  smSize11: gm,
  smSize12: ym,
  smOffset0: bm,
  smOffset1: xm,
  smOffset2: vm,
  smOffset3: wm,
  smOffset4: km,
  smOffset5: Nm,
  smOffset6: $m,
  smOffset7: Sm,
  smOffset8: Om,
  smOffset9: Em,
  smOffset10: Tm,
  smOffset11: Cm,
  smOffset12: Mm,
  smOrderFirst: Am,
  smOrderLast: Dm,
  smOrder0: Im,
  smOrder1: zm,
  smOrder2: Lm,
  smOrder3: Pm,
  smOrder4: Rm,
  smOrder5: jm,
  smOrder6: Bm,
  smOrder7: Fm,
  smOrder8: Hm,
  smOrder9: Um,
  smOrder10: qm,
  smOrder11: Wm,
  smOrder12: Km,
  mdSize1: Gm,
  mdSize2: Vm,
  mdSize3: Ym,
  mdSize4: Xm,
  mdSize5: Zm,
  mdSize6: Jm,
  mdSize7: Qm,
  mdSize8: e1,
  mdSize9: t1,
  mdSize10: n1,
  mdSize11: r1,
  mdSize12: o1,
  mdOffset0: s1,
  mdOffset1: a1,
  mdOffset2: l1,
  mdOffset3: i1,
  mdOffset4: c1,
  mdOffset5: d1,
  mdOffset6: u1,
  mdOffset7: f1,
  mdOffset8: p1,
  mdOffset9: h1,
  mdOffset10: _1,
  mdOffset11: m1,
  mdOffset12: g1,
  mdOrderFirst: y1,
  mdOrderLast: b1,
  mdOrder0: x1,
  mdOrder1: v1,
  mdOrder2: w1,
  mdOrder3: k1,
  mdOrder4: N1,
  mdOrder5: $1,
  mdOrder6: S1,
  mdOrder7: O1,
  mdOrder8: E1,
  mdOrder9: T1,
  mdOrder10: C1,
  mdOrder11: M1,
  mdOrder12: A1,
  lgSize1: D1,
  lgSize2: I1,
  lgSize3: z1,
  lgSize4: L1,
  lgSize5: P1,
  lgSize6: R1,
  lgSize7: j1,
  lgSize8: B1,
  lgSize9: F1,
  lgSize10: H1,
  lgSize11: U1,
  lgSize12: q1,
  lgOffset0: W1,
  lgOffset1: K1,
  lgOffset2: G1,
  lgOffset3: V1,
  lgOffset4: Y1,
  lgOffset5: X1,
  lgOffset6: Z1,
  lgOffset7: J1,
  lgOffset8: Q1,
  lgOffset9: eg,
  lgOffset10: tg,
  lgOffset11: ng,
  lgOffset12: rg,
  lgOrderFirst: og,
  lgOrderLast: sg,
  lgOrder0: ag,
  lgOrder1: lg,
  lgOrder2: ig,
  lgOrder3: cg,
  lgOrder4: dg,
  lgOrder5: ug,
  lgOrder6: fg,
  lgOrder7: pg,
  lgOrder8: hg,
  lgOrder9: _g,
  lgOrder10: mg,
  lgOrder11: gg,
  lgOrder12: yg,
  xlSize1: bg,
  xlSize2: xg,
  xlSize3: vg,
  xlSize4: wg,
  xlSize5: kg,
  xlSize6: Ng,
  xlSize7: $g,
  xlSize8: Sg,
  xlSize9: Og,
  xlSize10: Eg,
  xlSize11: Tg,
  xlSize12: Cg,
  xlOffset0: Mg,
  xlOffset1: Ag,
  xlOffset2: Dg,
  xlOffset3: Ig,
  xlOffset4: zg,
  xlOffset5: Lg,
  xlOffset6: Pg,
  xlOffset7: Rg,
  xlOffset8: jg,
  xlOffset9: Bg,
  xlOffset10: Fg,
  xlOffset11: Hg,
  xlOffset12: Ug,
  xlOrderFirst: qg,
  xlOrderLast: Wg,
  xlOrder0: Kg,
  xlOrder1: Gg,
  xlOrder2: Vg,
  xlOrder3: Yg,
  xlOrder4: Xg,
  xlOrder5: Zg,
  xlOrder6: Jg,
  xlOrder7: Qg,
  xlOrder8: ey,
  xlOrder9: ty,
  xlOrder10: ny,
  xlOrder11: ry,
  xlOrder12: oy,
  xxSize1: sy,
  xxSize2: ay,
  xxSize3: ly,
  xxSize4: iy,
  xxSize5: cy,
  xxSize6: dy,
  xxSize7: uy,
  xxSize8: fy,
  xxSize9: py,
  xxSize10: hy,
  xxSize11: _y,
  xxSize12: my,
  xxOffset0: gy,
  xxOffset1: yy,
  xxOffset2: by,
  xxOffset3: xy,
  xxOffset4: vy,
  xxOffset5: wy,
  xxOffset6: ky,
  xxOffset7: Ny,
  xxOffset8: $y,
  xxOffset9: Sy,
  xxOffset10: Oy,
  xxOffset11: Ey,
  xxOffset12: Ty,
  xxOrderFirst: Cy,
  xxOrderLast: My,
  xxOrder0: Ay,
  xxOrder1: Dy,
  xxOrder2: Iy,
  xxOrder3: zy,
  xxOrder4: Ly,
  xxOrder5: Py,
  xxOrder6: Ry,
  xxOrder7: jy,
  xxOrder8: By,
  xxOrder9: Fy,
  xxOrder10: Hy,
  xxOrder11: Uy,
  xxOrder12: qy
}, Wy = [
  ["", "size", "offset", "order"],
  ["xs", "sizeXs", "offsetXs", "orderXs"],
  ["sm", "sizeSm", "offsetSm", "orderSm"],
  ["md", "sizeMd", "offsetMd", "orderMd"],
  ["lg", "sizeLg", "offsetLg", "orderLg"],
  ["xl", "sizeXl", "offsetXl", "orderXl"],
  ["xx", "sizeXx", "offsetXx", "orderXx"]
];
function Ky(e, t) {
  if (!Number.isInteger(t) || t < 1 || t > 12)
    throw new RangeError(
      `Column property ${e} value should be between 1 and 12.`
    );
}
function Gy(e, t) {
  if (!Number.isInteger(t) || t < 0 || t > 12)
    throw new RangeError(
      `Column property ${e} value should be between 0 and 12.`
    );
}
function Vy(e, t) {
  if (!Number.isInteger(t) || t < 0 || t > 12)
    throw new RangeError(
      `Column property ${e} value should be between 0 and 12 or first/last.`
    );
}
function Yy(e, t, n) {
  return t === "first" ? `${e}OrderFirst` : t === "last" ? `${e}OrderLast` : (Vy(n, t), `${e}Order${t}`);
}
function SS({ className: e, style: t, ...n }) {
  const r = [uo.column], a = { ...t };
  for (const [A, L, D, S] of Wy) {
    const C = n[L], M = n[D], T = n[S];
    if (C != null) {
      Ky(L, C);
      const I = uo[`${A}Size${C}`];
      I && r.push(I);
    }
    if (M != null) {
      Gy(D, M);
      const I = uo[`${A}Offset${M}`];
      I && r.push(I);
    }
    if (T != null) {
      const I = uo[Yy(A, T, S)];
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
    sizeXl: _,
    offsetXl: v,
    sizeXx: m,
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
const Xy = "_stack_bmbbp_1", Br = {
  stack: Xy,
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
function la(e) {
  return e === !1 || e === "nowrap" ? "nowrap" : e === "wrap-reverse" ? "wrap-reverse" : "wrap";
}
function OS({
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
    ...r != null ? { gap: vo(r) } : {},
    ...s
  };
  return /* @__PURE__ */ o(
    "div",
    {
      className: [
        Br.stack,
        Br[`dir-${c}`],
        la(n) !== "wrap" ? Br[`wrap-${la(n)}`] : null,
        a != null ? Br[`align-${a}`] : null,
        i != null ? Br[`justify-${i}`] : null,
        d
      ].filter(Boolean).join(" "),
      style: f,
      ...l
    }
  );
}
const Zy = "_autogrid_16x9f_1", Jy = {
  autogrid: Zy
};
function ES({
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
    ...t != null ? { gap: vo(t) } : {},
    ...r
  };
  return /* @__PURE__ */ o(
    "div",
    {
      className: [Jy.autogrid, n].filter(Boolean).join(" "),
      style: d,
      ...i
    }
  );
}
const Qy = "_layout_fxvw1_1", e0 = "_row_fxvw1_7", t0 = "_grid_fxvw1_21", n0 = "_gridRight_fxvw1_27", r0 = "_gridHeader_fxvw1_31", o0 = "_gridFooter_fxvw1_36", s0 = "_gridContents_fxvw1_41", a0 = "_gridBody_fxvw1_45", zn = {
  layout: Qy,
  row: e0,
  grid: t0,
  gridRight: n0,
  gridHeader: r0,
  gridFooter: o0,
  gridContents: s0,
  gridBody: a0
}, l0 = "_footer_3be5w_1", i0 = "_sticky_3be5w_9", ia = {
  footer: l0,
  sticky: i0
};
function c0({
  sticky: e = !1,
  className: t,
  children: n,
  ...r
}) {
  return /* @__PURE__ */ o(
    "footer",
    {
      className: [ia.footer, e ? ia.sticky : null, t].filter(Boolean).join(" "),
      ...r,
      children: n
    }
  );
}
const d0 = "_header_1tw8b_1", u0 = "_sticky_1tw8b_9", ca = {
  header: d0,
  sticky: u0
};
function f0({
  sticky: e = !1,
  className: t,
  children: n,
  ...r
}) {
  return /* @__PURE__ */ o(
    "header",
    {
      className: [ca.header, e ? ca.sticky : null, t].filter(Boolean).join(" "),
      ...r,
      children: n
    }
  );
}
const p0 = "_sidebar_175d5_1", h0 = "_sticky_175d5_23", _0 = "_left_175d5_41", m0 = "_right_175d5_45", g0 = "_start_175d5_50", y0 = "_end_175d5_54", b0 = "_fullHeight_175d5_60", x0 = "_collapsed_175d5_64", v0 = "_responsive_175d5_72", w0 = "_overlay_175d5_80", k0 = "_mask_175d5_108", Vn = {
  sidebar: p0,
  sticky: h0,
  left: _0,
  right: m0,
  start: g0,
  end: y0,
  fullHeight: b0,
  collapsed: x0,
  responsive: v0,
  overlay: w0,
  mask: k0
};
function N0({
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
  }, [r, t, d]), /* @__PURE__ */ z(ot, { children: [
    r && t ? /* @__PURE__ */ o(
      "div",
      {
        className: `${Vn.mask} se-layout-mask`,
        "aria-hidden": "true",
        onClick: d
      }
    ) : null,
    /* @__PURE__ */ o(
      "aside",
      {
        className: [
          Vn.sidebar,
          Vn[e],
          t ? null : Vn.collapsed,
          n ? Vn.responsive : null,
          r ? [Vn.overlay, "se-sidebar--overlay"] : null,
          a ? Vn.fullHeight : null,
          i && !r && !a ? Vn.sticky : null,
          s
        ].flat().filter(Boolean).join(" "),
        ...c,
        children: l
      }
    )
  ] });
}
function TS(e) {
  if (e.bare === !0)
    return /* @__PURE__ */ o(ot, { children: e.children });
  const { className: t, children: n, ...r } = e, a = [], i = [], d = [], s = [], l = [], c = [];
  Jr.forEach(n, (g) => {
    if (!Kt(g)) {
      d.push(g);
      return;
    }
    if (g.type === f0)
      a.push(g);
    else if (g.type === c0)
      i.push(g);
    else if (g.type === N0) {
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
          zn.layout,
          zn.grid,
          p ? zn.gridRight : null,
          t
        ].filter(Boolean).join(" "),
        ...r,
        children: [
          a.length > 0 && /* @__PURE__ */ o("div", { className: zn.gridHeader, children: a }),
          /* @__PURE__ */ z("div", { className: zn.gridContents, children: [
            g,
            /* @__PURE__ */ o("div", { className: zn.gridBody, children: d })
          ] }),
          i.length > 0 && /* @__PURE__ */ o("div", { className: zn.gridFooter, children: i })
        ]
      }
    );
  }
  return /* @__PURE__ */ z(
    "div",
    {
      className: [zn.layout, t].filter(Boolean).join(" "),
      ...r,
      children: [
        a,
        /* @__PURE__ */ z("div", { className: zn.row, children: [
          s,
          d,
          l
        ] }),
        i
      ]
    }
  );
}
const $0 = "_body_1ge00_4", S0 = "_bare_1ge00_12", da = {
  body: $0,
  bare: S0
};
function CS({
  as: e = "main",
  padded: t = !0,
  className: n,
  children: r,
  ...a
}) {
  return /* @__PURE__ */ o(
    e,
    {
      className: [da.body, t ? null : da.bare, n].filter(Boolean).join(" "),
      ...a,
      children: r
    }
  );
}
const O0 = "_toggle_lxnk5_1", E0 = {
  toggle: O0
};
function MS({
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
      className: [E0.toggle, n].filter(Boolean).join(" "),
      ...i,
      children: a ?? /* @__PURE__ */ o(Te, { icon: e, size: 20 })
    }
  );
}
const T0 = "_track_14127_1", C0 = "_bar_14127_31", M0 = "_primary_14127_39", A0 = "_success_14127_43", D0 = "_warning_14127_47", I0 = "_danger_14127_51", z0 = "_indeterminate_14127_149", L0 = "_circular_14127_163", P0 = "_fill_14127_203", on = {
  track: T0,
  "linear-xs": "_linear-xs_14127_11",
  "linear-sm": "_linear-sm_14127_15",
  "linear-md": "_linear-md_14127_19",
  "linear-lg": "_linear-lg_14127_23",
  "linear-xl": "_linear-xl_14127_27",
  bar: C0,
  primary: M0,
  success: A0,
  warning: D0,
  danger: I0,
  "shade-lighter": "_shade-lighter_14127_133",
  "shade-light": "_shade-light_14127_133",
  "shade-dark": "_shade-dark_14127_141",
  "shade-darker": "_shade-darker_14127_145",
  indeterminate: z0,
  "se-progress-slide": "_se-progress-slide_14127_1",
  circular: L0,
  "circular-xs": "_circular-xs_14127_169",
  "circular-sm": "_circular-sm_14127_174",
  "circular-md": "_circular-md_14127_179",
  "circular-lg": "_circular-lg_14127_184",
  "circular-xl": "_circular-xl_14127_189",
  fill: P0,
  "se-progress-spin": "_se-progress-spin_14127_1"
};
function AS({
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
    const h = typeof d == "string", y = 2, _ = 10.5, v = 2 * Math.PI * _, m = v * (a ? 0.75 : 1), u = a ? 0 : v * (1 - p / 100), b = Zr(r);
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
          on.circular,
          on[n],
          b ? on[b] : null,
          h ? on[`circular-${d}`] : null,
          a ? on.indeterminate : null,
          s
        ].filter(Boolean).join(" "),
        children: [
          /* @__PURE__ */ o(
            "circle",
            {
              className: on.track,
              cx: 12,
              cy: 12,
              r: _,
              strokeWidth: y
            }
          ),
          /* @__PURE__ */ o(
            "circle",
            {
              className: on.fill,
              cx: 12,
              cy: 12,
              r: _,
              strokeWidth: y,
              strokeDasharray: `${m} ${v}`,
              strokeDashoffset: u
            }
          )
        ]
      }
    );
  }
  const g = Zr(r);
  return /* @__PURE__ */ o(
    "div",
    {
      role: "progressbar",
      "aria-valuenow": a ? void 0 : Math.round(f),
      "aria-valuemin": 0,
      "aria-valuemax": t,
      className: [
        on.track,
        on[n],
        g ? on[g] : null,
        typeof d == "string" ? on[`linear-${d}`] : null,
        a ? on.indeterminate : null,
        s
      ].filter(Boolean).join(" "),
      ...c,
      children: /* @__PURE__ */ o(
        "div",
        {
          className: on.bar,
          style: a ? void 0 : { width: `${p}%` }
        }
      )
    }
  );
}
function R0(e) {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia(e).matches;
}
function To(e) {
  const [t, n] = W(() => R0(e));
  return we(() => {
    if (typeof window > "u" || typeof window.matchMedia != "function")
      return;
    const r = window.matchMedia(e);
    n(r.matches);
    const a = (i) => n(i.matches);
    return typeof r.addEventListener == "function" ? (r.addEventListener("change", a), () => r.removeEventListener("change", a)) : (r.addListener(a), () => r.removeListener(a));
  }, [e]), t;
}
const j0 = "_pressed_171j7_8", B0 = {
  pressed: j0
}, F0 = at(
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
    ..._
  }, v) {
    const [m, u] = W(n), b = t ?? m, E = (x) => {
      const N = !b;
      t === void 0 && u(N), r?.(N), f?.(x);
    };
    return /* @__PURE__ */ o(
      dn,
      {
        ..._,
        ref: v,
        variant: b && a ? a : g,
        severity: b ? i : h,
        shade: b ? d : y,
        size: l,
        "aria-pressed": b,
        className: [b ? B0.pressed : null, c].filter(Boolean).join(" "),
        onClick: E,
        children: b && s !== void 0 ? s : p
      }
    );
  }
), Wa = "dx-theme";
function H0(e) {
  const t = e === void 0 ? Wa : e;
  if (!(t === null || typeof localStorage > "u"))
    try {
      const n = localStorage.getItem(t);
      return n === "light" || n === "dark" || n === "system" ? n : void 0;
    } catch {
      return;
    }
}
function U0(e, t) {
  const n = e === void 0 ? Wa : e;
  if (!(n === null || typeof localStorage > "u"))
    try {
      localStorage.setItem(n, t);
    } catch {
    }
}
function DS({
  value: e,
  defaultValue: t,
  storageKey: n,
  onChange: r,
  label: a = "Dark mode",
  id: i,
  className: d,
  size: s
}) {
  const l = To("(prefers-color-scheme: dark)"), [c, f] = W(void 0), p = e !== void 0, g = e ?? c ?? H0(n) ?? t ?? "system", h = g === "system" ? l ? "dark" : "light" : g;
  return we(() => {
    if (!p) {
      if (g === "system") {
        delete document.documentElement.dataset.theme;
        return;
      }
      document.documentElement.dataset.theme = g;
    }
  }, [g, p]), /* @__PURE__ */ o(
    F0,
    {
      id: i,
      size: s,
      className: d,
      "aria-label": a,
      variant: "text",
      severity: "base",
      pressed: h === "dark",
      onChange: (_) => {
        const v = _ ? "dark" : "light";
        p || (f(v), U0(n, v)), r?.(v);
      },
      toggleContent: /* @__PURE__ */ o(Te, { icon: "light_mode", size: s ?? "md" }),
      children: /* @__PURE__ */ o(Te, { icon: "dark_mode", size: s ?? "md" })
    }
  );
}
const Ka = "dx-palette", Ga = "dx-theme", es = "data-palette", ts = "data-theme", ns = /* @__PURE__ */ new Set();
function q0() {
  if (typeof document > "u") return { theme: null, appearance: null };
  const e = document.documentElement.getAttribute(es), t = document.documentElement.getAttribute(ts);
  return {
    theme: e,
    appearance: t === "light" || t === "dark" ? t : null
  };
}
function hs(e) {
  typeof document > "u" || (e.theme == null ? document.documentElement.removeAttribute(es) : document.documentElement.setAttribute(es, e.theme), e.appearance == null ? document.documentElement.removeAttribute(ts) : document.documentElement.setAttribute(ts, e.appearance));
}
function Va(e, t) {
  try {
    if (typeof localStorage > "u") return;
    t == null ? localStorage.removeItem(e) : localStorage.setItem(e, t);
  } catch {
  }
}
function ua(e) {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(e);
  } catch {
    return null;
  }
}
let fa = !1;
function Sr() {
  const e = q0();
  if (!fa) {
    fa = !0;
    const t = ua(Ka), n = ua(Ga), r = e.appearance ?? (n === "light" || n === "dark" ? n : null), a = { theme: e.theme ?? t, appearance: r };
    return (a.theme != null || a.appearance != null) && hs(a), a;
  }
  return e;
}
function Ya() {
  const e = Sr();
  ns.forEach((t) => t({ ...e }));
}
function pa(e) {
  return ns.add(e), () => {
    ns.delete(e);
  };
}
function IS() {
  return Sr().theme;
}
function W0(e) {
  const t = Sr();
  t.theme !== e && (t.theme = e, hs(t), Va(Ka, e), Ya());
}
function zS() {
  return Sr().appearance;
}
function K0(e) {
  const t = Sr();
  t.appearance !== e && (t.appearance = e, hs(t), Va(Ga, e), Ya());
}
function LS() {
  const [, e] = W(0);
  we(() => pa(() => e((n) => n + 1)), []);
  const t = Sr();
  return {
    theme: t.theme,
    appearance: t.appearance,
    setTheme: W0,
    setAppearance: K0,
    subscribe: pa
  };
}
function G0(e) {
  const t = new TextEncoder().encode(e), n = t.length * 8, r = ((t.length + 8 >> 6) + 1) * 64, a = new Uint8Array(r);
  a.set(t), a[t.length] = 128;
  const i = new DataView(a.buffer);
  i.setUint32(r - 8, n >>> 0, !0), i.setUint32(r - 4, Math.floor(n / 4294967296), !0);
  const d = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21], s = Array.from(
    { length: 64 },
    (_, v) => Math.floor(Math.abs(Math.sin(v + 1)) * 4294967296)
  ), l = (_, v) => _ + v | 0, c = (_, v) => _ << v | _ >>> 32 - v;
  let f = 1732584193, p = 4023233417, g = 2562383102, h = 271733878;
  for (let _ = 0; _ < r; _ += 64) {
    const v = [];
    for (let x = 0; x < 16; x += 1)
      v.push(i.getUint32(_ + x * 4, !0));
    let m = f, u = p, b = g, E = h;
    for (let x = 0; x < 64; x += 1) {
      let N, w;
      x < 16 ? (N = u & b | ~u & E, w = x) : x < 32 ? (N = E & u | ~E & b, w = (5 * x + 1) % 16) : x < 48 ? (N = u ^ b ^ E, w = (3 * x + 5) % 16) : (N = b ^ (u | ~E), w = 7 * x % 16), N = l(l(l(N, m), s[x]), v[w]), m = E, E = b, b = u, u = l(u, c(N, d[Math.floor(x / 16) * 4 + x % 4]));
    }
    f = l(f, m), p = l(p, u), g = l(g, b), h = l(h, E);
  }
  const y = (_) => {
    let v = "";
    for (let m = 0; m < 4; m += 1)
      v += `0${(_ >>> m * 8 & 255).toString(16)}`.slice(-2);
    return v;
  };
  return y(f) + y(p) + y(g) + y(h);
}
const V0 = "_avatar_1mhfr_1", Y0 = "_xs_1mhfr_12", X0 = "_sm_1mhfr_18", Z0 = "_md_1mhfr_24", J0 = "_lg_1mhfr_30", Q0 = "_xl_1mhfr_36", eb = "_initials_1mhfr_42", tb = "_image_1mhfr_57", nb = "_status_1mhfr_64", rb = "_online_1mhfr_84", ob = "_offline_1mhfr_88", sb = "_away_1mhfr_92", _r = {
  avatar: V0,
  xs: Y0,
  sm: X0,
  md: Z0,
  lg: J0,
  xl: Q0,
  initials: eb,
  image: tb,
  status: nb,
  online: rb,
  offline: ob,
  away: sb
}, Ko = {
  xs: 20,
  sm: 28,
  md: 36,
  lg: 44,
  xl: 52
}, go = [
  "var(--dx-palette-0-color)",
  "var(--dx-palette-1-color)",
  "var(--dx-palette-2-color)",
  "var(--dx-palette-3-color)",
  "var(--dx-palette-4-color)",
  "var(--dx-palette-5-color)"
];
function ab(e) {
  return e.split(/\s+/).filter(Boolean).slice(0, 2).map((t) => t[0]?.toUpperCase() ?? "").join("");
}
function lb(e) {
  let t = 0;
  for (let n = 0; n < e.length; n += 1)
    t = t * 31 + e.charCodeAt(n) >>> 0;
  return go[t % go.length] ?? go[0];
}
function PS({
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
  const c = Se(() => e ? ab(e) : "?", [e]), f = Se(() => e ? lb(e) : go[0], [e]), p = Se(() => {
    if (t != null || n == null) return;
    const E = n.trim().toLowerCase();
    return E === "" ? void 0 : `https://secure.gravatar.com/avatar/${G0(E)}?d=${r}&s=${Ko[d]}&r=${a}`;
  }, [t, n, r, a, d]), g = t ?? p, [h, y] = W(null), _ = g != null && h !== g, v = _ && i === "", m = i ?? e ?? "avatar", u = s ? `${m}, ${s}` : m, b = _ ? (
    // onError here is load handling, not interaction — no mouse or
    // keyboard listener is attached to the image.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    /* @__PURE__ */ o(
      "img",
      {
        className: _r.image,
        src: g,
        alt: v ? "" : s ? u : m,
        width: Ko[d],
        height: Ko[d],
        loading: "lazy",
        decoding: "async",
        onError: () => y(g ?? null)
      }
    )
  ) : /* @__PURE__ */ o(
    "span",
    {
      "aria-hidden": "true",
      className: _r.initials,
      style: { background: f },
      children: c
    }
  );
  return /* @__PURE__ */ z(
    "span",
    {
      className: [
        _r.avatar,
        _r[d],
        s ? _r[s] : null,
        l
      ].filter(Boolean).join(" "),
      role: _ ? void 0 : "img",
      "aria-label": _ ? void 0 : u,
      children: [
        b,
        s && /* @__PURE__ */ o("span", { className: _r.status, "aria-hidden": "true" })
      ]
    }
  );
}
const ib = "_root_zzwfz_1", cb = "_left_zzwfz_6", db = "_right_zzwfz_7", ub = "_panel_zzwfz_12", fb = "_bottom_zzwfz_20", pb = "_tabList_zzwfz_24", hb = "_underline_zzwfz_53", _b = "_pills_zzwfz_72", mb = "_tab_zzwfz_24", gb = "_active_zzwfz_113", yb = "_disabled_zzwfz_139", Ln = {
  root: ib,
  left: cb,
  right: db,
  panel: ub,
  bottom: fb,
  tabList: pb,
  underline: hb,
  pills: _b,
  tab: mb,
  active: gb,
  disabled: yb
};
function RS({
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
  const c = ct(), f = ae(null), [p, g] = W(
    n ?? e[0]?.key ?? ""
  ), h = t ?? p, y = i === "left" || i === "right", _ = (u) => {
    g(u), r?.(u);
  }, v = (u) => {
    const b = e.filter((N) => !N.disabled), E = b.findIndex((N) => N.key === h);
    let x = -1;
    u.key === "ArrowRight" || y && u.key === "ArrowDown" ? x = (E + 1) % b.length : u.key === "ArrowLeft" || y && u.key === "ArrowUp" ? x = (E - 1 + b.length) % b.length : u.key === "Home" ? x = 0 : u.key === "End" && (x = b.length - 1), x >= 0 && (u.preventDefault(), f.current?.querySelector(
      `[data-tab-key="${CSS.escape(b[x]?.key ?? "")}"]`
    )?.focus(), _(b[x]?.key ?? ""));
  }, m = e.find((u) => u.key === h);
  return /* @__PURE__ */ z(
    "div",
    {
      className: [Ln.root, Ln[i], d].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ o(
          "div",
          {
            ref: f,
            role: "tablist",
            "aria-label": s,
            "aria-labelledby": l,
            tabIndex: -1,
            className: [Ln.tabList, Ln[a], Ln[i]].filter(Boolean).join(" "),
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
                    Ln.tab,
                    b ? Ln.active : null,
                    u.disabled ? Ln.disabled : null
                  ].filter(Boolean).join(" "),
                  onClick: () => _(u.key),
                  children: u.label
                },
                u.key
              );
            })
          }
        ),
        m && /* @__PURE__ */ o(
          "div",
          {
            role: "tabpanel",
            id: `${c}-panel-${m.key}`,
            "aria-labelledby": `${c}-tab-${m.key}`,
            className: Ln.panel,
            children: m.content
          }
        )
      ]
    }
  );
}
const bb = "_root_1l1j2_1", xb = "_item_1l1j2_9", vb = "_heading_1l1j2_13", wb = "_trigger_1l1j2_17", kb = "_disabled_1l1j2_34", Nb = "_title_1l1j2_48", $b = "_chevron_1l1j2_52", Sb = "_open_1l1j2_59", Ob = "_content_1l1j2_63", Pn = {
  root: bb,
  item: xb,
  heading: vb,
  trigger: wb,
  disabled: kb,
  title: Nb,
  chevron: $b,
  open: Sb,
  content: Ob
};
function jS({
  items: e,
  multiple: t = !1,
  value: n,
  defaultValue: r,
  onChange: a,
  className: i
}) {
  const d = ct(), [s, l] = W(
    r ?? []
  ), c = n ?? s, f = (p) => {
    const g = c.includes(p) ? c.filter((h) => h !== p) : t ? [...c, p] : [p];
    l(g), a?.(g);
  };
  return /* @__PURE__ */ o("div", { className: [Pn.root, i].filter(Boolean).join(" "), children: e.map((p) => {
    const g = c.includes(p.key), h = `${d}-panel-${p.key}`, y = `${d}-trigger-${p.key}`;
    return /* @__PURE__ */ z("div", { className: Pn.item, children: [
      /* @__PURE__ */ o("h3", { className: Pn.heading, children: /* @__PURE__ */ z(
        "button",
        {
          type: "button",
          id: y,
          "aria-expanded": g,
          "aria-controls": h,
          disabled: p.disabled,
          className: [
            Pn.trigger,
            p.disabled ? Pn.disabled : null
          ].filter(Boolean).join(" "),
          onClick: () => f(p.key),
          children: [
            /* @__PURE__ */ o("span", { className: Pn.title, children: p.title }),
            /* @__PURE__ */ o(
              "span",
              {
                className: [Pn.chevron, g ? Pn.open : null].filter(Boolean).join(" "),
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
          className: Pn.content,
          children: p.content
        }
      )
    ] }, p.key);
  }) });
}
const Eb = "_textarea_1ljef_1", Tb = "_invalid_1ljef_27", Cb = "_xs_1ljef_48", Mb = "_sm_1ljef_53", Ab = "_md_1ljef_58", Db = "_lg_1ljef_63", Ib = "_xl_1ljef_68", fo = {
  textarea: Eb,
  invalid: Tb,
  xs: Cb,
  sm: Mb,
  md: Ab,
  lg: Db,
  xl: Ib,
  "resize-none": "_resize-none_1ljef_73",
  "resize-vertical": "_resize-vertical_1ljef_77",
  "resize-horizontal": "_resize-horizontal_1ljef_81",
  "resize-both": "_resize-both_1ljef_85"
}, BS = at(
  function({ size: t = "md", resize: n = "none", invalid: r = !1, className: a, ...i }, d) {
    return /* @__PURE__ */ o(
      "textarea",
      {
        ref: d,
        "data-size": t,
        className: [
          fo.textarea,
          fo[t],
          fo[`resize-${n}`],
          r ? fo.invalid : null,
          a
        ].filter(Boolean).join(" "),
        "aria-invalid": r || void 0,
        ...i
      }
    );
  }
), zb = "_root_1prd1_1", Lb = "_trigger_1prd1_9", Pb = "_invalid_1prd1_40", Rb = "_placeholder_1prd1_61", jb = "_label_1prd1_68", Bb = "_chevron_1prd1_74", Fb = "_chevronOpen_1prd1_84", Hb = "_menu_1prd1_88", Ub = "_menuUp_1prd1_105", qb = "_option_1prd1_110", Wb = "_disabled_1prd1_121", Kb = "_active_1prd1_125", Gb = "_selected_1prd1_126", Vb = "_header_1prd1_136", Yb = "_xs_1prd1_143", Xb = "_sm_1prd1_149", Zb = "_md_1prd1_155", Jb = "_lg_1prd1_161", Qb = "_xl_1prd1_167", Lt = {
  root: zb,
  trigger: Lb,
  invalid: Pb,
  placeholder: Rb,
  label: jb,
  chevron: Bb,
  chevronOpen: Fb,
  menu: Hb,
  menuUp: Ub,
  option: qb,
  disabled: Wb,
  active: Kb,
  selected: Gb,
  header: Vb,
  xs: Yb,
  sm: Xb,
  md: Zb,
  lg: Jb,
  xl: Qb
}, ex = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`;
function FS({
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
  const f = ct(), p = `${f}-listbox`, g = ae(null), h = ae(null), y = ae(null), _ = ae(!1), [v, m] = W(
    n
  ), [u, b] = W(!1), [E, x] = W(!1), N = t ?? v, w = e.map(
    (T, I) => T.label === "" || T.disabled ? -1 : I
  ).filter((T) => T >= 0), $ = e.findIndex(
    (T) => T.value === N
  ), [k, P] = W(
    () => w.includes(0) ? 0 : w[0] ?? -1
  ), A = q(() => {
    if (s) return;
    const T = $ >= 0 && w.includes($) ? $ : w[0];
    P(T ?? -1);
    const I = h.current;
    if (I) {
      const R = I.getBoundingClientRect(), K = window.innerHeight - R.bottom;
      x(K < 280 && R.top > K);
    } else
      x(!1);
    b(!0);
  }, [s, $, w]), L = q(() => {
    b(!1), x(!1), h.current?.focus();
  }, []);
  we(() => {
    if (!u) return;
    const T = (I) => {
      g.current && !g.current.contains(I.target) && b(!1);
    };
    return document.addEventListener("mousedown", T), () => document.removeEventListener("mousedown", T);
  }, [u]), Yr(() => {
    if (!u) return;
    _.current = !1;
    const T = y.current;
    if (!(!T || typeof T.showPopover != "function")) {
      try {
        T.showPopover();
      } catch {
      }
      return () => {
        if (_.current = !0, typeof T.hidePopover == "function" && typeof T.matches == "function" && T.matches(":popover-open"))
          try {
            T.hidePopover();
          } catch {
          }
      };
    }
  }, [u]);
  const D = (T) => {
    m(T), r?.(T), b(!1), x(!1), h.current?.focus();
  }, S = (T) => {
    if (w.length === 0) return;
    const I = w.includes(k) ? w.indexOf(k) : 0, R = w[(I + T + w.length) % w.length];
    R != null && P(R);
  }, C = (T) => {
    if (!u) {
      T.key === "ArrowDown" && (T.preventDefault(), A());
      return;
    }
    switch (T.key) {
      case "ArrowDown":
        T.preventDefault(), S(1);
        break;
      case "ArrowUp":
        T.preventDefault(), S(-1);
        break;
      case "Home":
        T.preventDefault(), w[0] != null && P(w[0]);
        break;
      case "End":
        T.preventDefault(), w[w.length - 1] != null && P(w[w.length - 1]);
        break;
      case "Enter":
      case " ":
        T.preventDefault(), k >= 0 && e[k] && w.includes(k) && D(e[k]?.value ?? "");
        break;
      case "Escape":
        T.preventDefault(), L();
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
        className: [Lt.root, l].filter(Boolean).join(" "),
        onKeyDown: C,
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
                Lt.trigger,
                Lt[i],
                u ? Lt.open : null,
                d ? Lt.invalid : null
              ].filter(Boolean).join(" "),
              onClick: () => u ? b(!1) : A(),
              ...c,
              children: [
                /* @__PURE__ */ o("span", { className: M ? Lt.label : Lt.placeholder, children: M ? M.label : a }),
                /* @__PURE__ */ o(
                  "span",
                  {
                    className: [Lt.chevron, u ? Lt.chevronOpen : null].filter(Boolean).join(" "),
                    style: { backgroundImage: ex },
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
              onToggle: (T) => {
                T.newState === "closed" && !_.current && (b(!1), x(!1));
              },
              role: "listbox",
              "aria-activedescendant": k >= 0 ? `${f}-option-${k}` : void 0,
              tabIndex: -1,
              className: [Lt.menu, E ? Lt.menuUp : null].filter(Boolean).join(" "),
              children: e.map(
                (T, I) => T.label === "" ? /* @__PURE__ */ o(
                  "div",
                  {
                    className: Lt.header,
                    role: "presentation",
                    children: T.value
                  },
                  T.value
                ) : (
                  // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- Enter/Space select the active option via the root keydown handler
                  /* @__PURE__ */ o(
                    "div",
                    {
                      id: `${f}-option-${I}`,
                      role: "option",
                      tabIndex: -1,
                      "aria-selected": T.value === N,
                      "aria-disabled": T.disabled || void 0,
                      className: [
                        Lt.option,
                        I === k ? Lt.active : null,
                        T.value === N ? Lt.selected : null,
                        T.disabled ? Lt.disabled : null
                      ].filter(Boolean).join(" "),
                      onClick: () => {
                        T.disabled || D(T.value);
                      },
                      onMouseEnter: () => {
                        !T.disabled && T.label !== "" && P(I);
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
const tx = "_root_1df6k_1", nx = "_wrap_1df6k_9", rx = "_input_1df6k_26", ox = "_invalid_1df6k_31", sx = "_clear_1df6k_72", ax = "_menu_1df6k_97", lx = "_option_1df6k_112", ix = "_disabled_1df6k_123", cx = "_active_1df6k_127", dx = "_empty_1df6k_137", ux = "_xs_1df6k_143", fx = "_sm_1df6k_150", px = "_md_1df6k_157", hx = "_lg_1df6k_164", _x = "_xl_1df6k_171", pn = {
  root: tx,
  wrap: nx,
  input: rx,
  invalid: ox,
  clear: sx,
  menu: ax,
  option: lx,
  disabled: ix,
  active: cx,
  empty: dx,
  xs: ux,
  sm: fx,
  md: px,
  lg: hx,
  xl: _x
}, mx = (e, t) => e.label.toLowerCase().includes(t.toLowerCase());
function HS({
  options: e = [],
  value: t,
  defaultValue: n = "",
  onChange: r,
  onSelect: a,
  placeholder: i = "",
  size: d = "md",
  invalid: s = !1,
  disabled: l = !1,
  filter: c = mx,
  className: f,
  ...p
}) {
  const g = ct(), h = `${g}-listbox`, y = ae(null), _ = ae(null), [v, m] = W(n), [u, b] = W(!1), E = t ?? v, x = Se(
    () => E.trim() === "" ? [...e] : e.filter((T) => c(T, E)),
    [e, E, c]
  ), N = x.map((T, I) => T.disabled ? -1 : I).filter((T) => T >= 0), [w, $] = W(-1), k = (T) => {
    m(T), r?.(T);
  }, P = (T) => {
    k(T.label), a?.(T.value, T), b(!1);
  }, A = (T) => {
    if (N.length === 0) return;
    const I = N.includes(w) ? N.indexOf(w) : T === 1 ? -1 : 0, R = N[(I + T + N.length) % N.length];
    R != null && $(R);
  }, L = (T) => {
    l || (k(T.target.value), b(!0), $(-1));
  }, D = () => {
    l || E !== "" && b(!0);
  }, S = (T) => {
    y.current && !y.current.contains(T.relatedTarget) && b(!1);
  }, C = (T) => {
    if (!l)
      switch (T.key) {
        case "ArrowDown":
          T.preventDefault(), u ? A(1) : (b(!0), $(N[0] ?? -1));
          break;
        case "ArrowUp":
          T.preventDefault(), u && A(-1);
          break;
        case "Enter":
          T.preventDefault(), u && w >= 0 && x[w] && P(x[w]);
          break;
        case "Escape":
          T.preventDefault(), b(!1);
          break;
        case "Tab":
          u && w >= 0 && x[w] && P(x[w]), b(!1);
          break;
      }
  }, M = () => {
    k(""), $(-1), b(!0), _.current?.focus();
  };
  return /* @__PURE__ */ z(
    "div",
    {
      ref: y,
      className: [pn.root, f].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ z(
          "div",
          {
            className: [pn.wrap, pn[d], s ? pn.invalid : null].filter(Boolean).join(" "),
            children: [
              /* @__PURE__ */ o(
                "input",
                {
                  ref: _,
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
                  className: pn.input,
                  onChange: L,
                  onFocus: D,
                  onBlur: S,
                  onKeyDown: C,
                  ...p
                }
              ),
              E !== "" && !l && /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: pn.clear,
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
          /* @__PURE__ */ o("div", { id: h, className: pn.menu, children: /* @__PURE__ */ o("div", { className: pn.empty, children: "No matches" }) })
        ) : /* @__PURE__ */ o("div", { id: h, role: "listbox", className: pn.menu, children: x.map((T, I) => (
          // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- Enter/Space select the active option through the input's keydown handler
          /* @__PURE__ */ o(
            "div",
            {
              id: `${g}-option-${I}`,
              role: "option",
              tabIndex: -1,
              "aria-selected": !1,
              "aria-disabled": T.disabled || void 0,
              className: [
                pn.option,
                I === w ? pn.active : null,
                T.disabled ? pn.disabled : null
              ].filter(Boolean).join(" "),
              onClick: () => {
                T.disabled || P(T);
              },
              onMouseDown: (R) => {
                R.preventDefault(), T.disabled || P(T);
              },
              onMouseEnter: () => {
                T.disabled || $(I);
              },
              children: T.label
            },
            T.value
          )
        )) }))
      ]
    }
  );
}
const gx = "_box_muvqe_1", yx = "_option_muvqe_12", bx = "_disabled_muvqe_23", xx = "_selected_muvqe_27", vx = "_active_muvqe_33", Fr = {
  box: gx,
  option: yx,
  disabled: bx,
  selected: xx,
  active: vx
};
function US({
  options: e = [],
  value: t,
  defaultValue: n,
  multiple: r = !1,
  onChange: a,
  className: i,
  style: d,
  ...s
}) {
  const l = ct(), [c, f] = W(() => {
    const x = n;
    return x == null ? [] : Array.isArray(x) ? [...x] : [x];
  }), p = t == null ? c : Array.isArray(t) ? t : [t], g = e.findIndex((x) => !x.disabled), [h, y] = W(
    () => g >= 0 ? g : 0
  ), _ = ae(""), v = ae(null), m = (x) => {
    f(x), a?.(r ? x : x[0] ?? "");
  }, u = e.map((x, N) => x.disabled ? -1 : N).filter((x) => x >= 0), b = (x) => {
    const N = e[x];
    if (!(!N || N.disabled))
      if (y(x), r) {
        const w = p.includes(N.value) ? p.filter(($) => $ !== N.value) : [...p, N.value];
        m(w);
      } else
        m([N.value]);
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
      const $ = (_.current + x.key).toLowerCase();
      _.current = $, v.current && clearTimeout(v.current), v.current = setTimeout(() => {
        _.current = "";
      }, 500);
      const k = [...u, ...u], P = u.indexOf(N) + 1, A = k.slice(P).find((L) => e[L]?.label.toLowerCase().startsWith($));
      A != null && y(A);
      return;
    }
    w >= 0 && (x.preventDefault(), y(w), r || m([e[w]?.value ?? ""]));
  };
  return /* @__PURE__ */ o(
    "div",
    {
      role: "listbox",
      tabIndex: 0,
      "aria-multiselectable": r || void 0,
      "aria-activedescendant": e[h] ? `${l}-option-${h}` : void 0,
      style: d,
      className: [Fr.box, i].filter(Boolean).join(" "),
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
                Fr.option,
                w ? Fr.selected : null,
                $ ? Fr.active : null,
                x.disabled ? Fr.disabled : null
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
const wx = "_group_oinj7_1", kx = "_legend_oinj7_8", Nx = "_list_oinj7_16", $x = "_item_oinj7_25", Sx = "_disabled_oinj7_32", Ox = "_label_oinj7_37", Ex = "_checkbox_oinj7_48", nr = {
  group: wx,
  legend: kx,
  list: Nx,
  item: $x,
  disabled: Sx,
  label: Ox,
  checkbox: Ex
};
function qS({
  options: e = [],
  value: t,
  defaultValue: n = [],
  onChange: r,
  legend: a,
  name: i,
  className: d
}) {
  const [s, l] = W(() => [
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
const Tx = "_group_46668_1", Cx = "_legend_46668_8", Mx = "_list_46668_16", Ax = "_item_46668_25", Dx = "_disabled_46668_32", Ix = "_label_46668_37", zx = "_radio_46668_48", rr = {
  group: Tx,
  legend: Cx,
  list: Mx,
  item: Ax,
  disabled: Dx,
  label: Ix,
  radio: zx
};
function WS({
  options: e = [],
  value: t,
  defaultValue: n,
  onChange: r,
  legend: a,
  name: i,
  className: d
}) {
  const [s, l] = W(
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
const Lx = "_bar_9zyxn_1", Px = "_vertical_9zyxn_12", Rx = "_option_9zyxn_17", jx = "_selected_9zyxn_40", Bx = "_sm_9zyxn_56", Fx = "_md_9zyxn_62", Hx = "_lg_9zyxn_68", mr = {
  bar: Lx,
  vertical: Px,
  option: Rx,
  selected: jx,
  sm: Bx,
  md: Fx,
  lg: Hx
};
function ha(e) {
  return e == null ? [] : Array.isArray(e) ? e : [e];
}
function KS(e) {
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
  } = e, f = a ?? !1, [p, g] = W(r ?? (f ? [] : t[0]?.value)), h = n ?? p, y = a === !0 || a === void 0 && Array.isArray(h), _ = (m) => {
    if (!y) {
      g(m), d?.(m);
      return;
    }
    const u = ha(h), b = u.includes(m) ? u.filter((E) => E !== m) : [...u, m];
    g(b), d?.(b);
  }, v = (m) => y ? ha(h).includes(m) : h === m;
  return /* @__PURE__ */ o(
    "div",
    {
      role: "group",
      className: [
        mr.bar,
        mr[s],
        i === "vertical" ? mr.vertical : null,
        l
      ].filter(Boolean).join(" "),
      ...c,
      children: t.map((m) => {
        const u = v(m.value);
        return /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            "aria-pressed": u,
            disabled: m.disabled,
            className: [
              mr.option,
              u ? mr.selected : null,
              m.disabled ? mr.disabled : null
            ].filter(Boolean).join(" "),
            onClick: () => _(m.value),
            children: m.label
          },
          m.value
        );
      })
    }
  );
}
const Ux = "_root_11hdr_1", qx = "_action_11hdr_10", Wx = "_caret_11hdr_15", Kx = "_sm_11hdr_49", Gx = "_md_11hdr_53", Vx = "_lg_11hdr_57", Yx = "_fullWidth_11hdr_62", Xx = "_menu_11hdr_70", Zx = "_item_11hdr_83", Jx = "_itemIcon_11hdr_105", Qx = "_disabled_11hdr_110", ev = "_active_11hdr_114", tv = "_danger_11hdr_123", wn = {
  root: Ux,
  action: qx,
  caret: Wx,
  sm: Kx,
  md: Gx,
  lg: Vx,
  fullWidth: Yx,
  menu: Xx,
  item: Zx,
  itemIcon: Jx,
  disabled: Qx,
  active: ev,
  danger: tv
}, GS = at(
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
    ..._
  }, v) {
    const u = `${ct()}-menu`, b = ae(null), E = ae(null), x = ae([]), [N, w] = W(!1), [$, k] = W(-1), P = p || l, A = Se(
      () => r.map((R, K) => R.disabled ? -1 : K).filter((R) => R >= 0),
      [r]
    ), L = q(() => {
      P || (k(A[0] ?? -1), w(!0));
    }, [P, A]), D = q(() => {
      w(!1), E.current?.focus();
    }, []);
    we(() => {
      if (!N) return;
      const R = (K) => {
        b.current && !b.current.contains(K.target) && w(!1);
      };
      return document.addEventListener("mousedown", R), () => document.removeEventListener("mousedown", R);
    }, [N]), we(() => {
      N && (P || !c) && w(!1);
    }, [N, P, c]);
    const S = ae(N);
    if (we(() => {
      const R = S.current;
      if (S.current = N, !N || R) return;
      const K = A.includes($) ? $ : A[0] ?? -1;
      K >= 0 && x.current[K]?.focus();
    }, [N, $, A]), c === !1) return null;
    const C = (R) => {
      const K = r[R];
      !K || K.disabled || (K.onClick?.(), w(!1), E.current?.focus());
    }, M = (R) => {
      if (A.length === 0) return;
      const K = A.includes($) ? A.indexOf($) : R === 1 ? -1 : 0, te = A[(K + R + A.length) % A.length];
      te != null && (k(te), x.current[te]?.focus());
    }, T = (R) => {
      const K = R === "first" ? A[0] : A[A.length - 1];
      K != null && (k(K), x.current[K]?.focus());
    }, I = (R) => {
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
          wn.root,
          wn[s],
          f ? wn.fullWidth : null,
          g
        ].filter(Boolean).join(" "),
        children: [
          /* @__PURE__ */ o(
            dn,
            {
              className: wn.action,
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
            dn,
            {
              ref: E,
              className: wn.caret,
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
              className: wn.menu,
              onKeyDown: I,
              ..._,
              children: r.map((R, K) => /* @__PURE__ */ z(
                "button",
                {
                  ref: (te) => {
                    x.current[K] = te;
                  },
                  type: "button",
                  role: "menuitem",
                  tabIndex: K === $ ? 0 : -1,
                  disabled: R.disabled,
                  className: [
                    wn.item,
                    K === $ ? wn.active : null,
                    R.danger ? wn.danger : null,
                    R.disabled ? wn.disabled : null
                  ].filter(Boolean).join(" "),
                  onClick: () => C(K),
                  onMouseEnter: () => {
                    R.disabled || k(K);
                  },
                  children: [
                    R.icon ? /* @__PURE__ */ o("span", { className: wn.itemIcon, "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: R.icon, size: 16 }) }) : null,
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
), nv = "_mask_1l6di_1", rv = "_invalid_1l6di_31", ov = "_xs_1l6di_52", sv = "_sm_1l6di_58", av = "_md_1l6di_64", lv = "_lg_1l6di_70", iv = "_xl_1l6di_76", Go = {
  mask: nv,
  invalid: rv,
  xs: ov,
  sm: sv,
  md: av,
  lg: lv,
  xl: iv
};
function _a(e, t) {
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
const VS = at(function({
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
  const [p, g] = W(i ?? ""), h = a !== void 0, y = h ? a ?? "" : p, _ = (u) => {
    const b = _a(u, r);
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
        _(u.target.value);
      },
      onKeyDown: (u) => {
        if (u.key === "Backspace") {
          const b = u.currentTarget.selectionStart ?? y.length, E = y[b - 1];
          if (E !== void 0 && !/\d/.test(E)) {
            u.preventDefault();
            const x = y.replace(/\D/g, "");
            _(_a(x.slice(0, -1), r));
          }
        }
        l?.(u);
      },
      className: [
        Go.mask,
        Go[t],
        n ? Go.invalid : null,
        s
      ].filter(Boolean).join(" "),
      "aria-invalid": n || void 0,
      ...c
    }
  );
}), cv = "_wrapper_7oyhe_1", dv = "_input_7oyhe_8", uv = "_invalid_7oyhe_38", fv = "_button_7oyhe_59", pv = "_up_7oyhe_91", hv = "_down_7oyhe_96", _v = "_xs_7oyhe_101", mv = "_sm_7oyhe_107", gv = "_md_7oyhe_113", yv = "_lg_7oyhe_119", bv = "_xl_7oyhe_125", Yn = {
  wrapper: cv,
  input: dv,
  invalid: uv,
  button: fv,
  up: pv,
  down: hv,
  xs: _v,
  sm: mv,
  md: gv,
  lg: yv,
  xl: bv
};
function rs(e) {
  const t = parseFloat(e);
  return Number.isNaN(t) ? null : t;
}
function xv(e) {
  let t = "", n = !1;
  for (const r of e)
    r >= "0" && r <= "9" ? t += r : r === "." && !n ? (n = !0, t += r) : r === "-" && t.length === 0 && (t += r);
  return t;
}
function Xa(e, t, n) {
  return Math.min(n ?? 1 / 0, Math.max(t ?? -1 / 0, e));
}
function vv(e, t, n) {
  return t === void 0 ? e : t + Math.round((e - t) / n) * n;
}
function wv(e, t, n, r, a) {
  const d = rs(e) ?? n ?? 0;
  let s;
  return n === void 0 ? s = d + t * a : t > 0 ? s = n + Math.ceil((d - n + 1e-9) / a) * a : s = n + Math.floor((d - n - 1e-9) / a) * a, Xa(s, n, r);
}
const YS = at(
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
    ..._
  }, v) {
    const [m, u] = W(
      d != null ? String(d) : ""
    ), b = i !== void 0, E = b ? i == null ? "" : String(i) : m, x = (A) => {
      b || u(A), s?.(rs(A));
    }, N = (A) => {
      b || u(String(A)), s?.(A);
    }, w = (A) => {
      a || N(wv(E, A, l, c, f));
    }, $ = (A) => {
      x(xv(A.target.value));
    }, k = (A) => {
      A.key === "ArrowUp" ? (A.preventDefault(), w(1)) : A.key === "ArrowDown" && (A.preventDefault(), w(-1)), y?.(A);
    }, P = (A) => {
      const L = rs(E);
      L === null ? (b || u(""), s?.(null)) : N(Xa(vv(L, l, f), l, c)), h?.(A);
    };
    return (
      // Size hook for containers (FormField reads it to size the box).
      /* @__PURE__ */ z("div", { className: Yn.wrapper, "data-size": t, children: [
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
              Yn.input,
              Yn[t],
              n ? Yn.invalid : null,
              r
            ].filter(Boolean).join(" "),
            "aria-invalid": n || void 0,
            ..._
          }
        ),
        /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: [Yn.button, Yn.up].join(" "),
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
            className: [Yn.button, Yn.down].join(" "),
            "aria-label": g,
            disabled: a,
            onClick: () => w(-1),
            children: /* @__PURE__ */ o(Te, { icon: "keyboard_arrow_down", size: 14 })
          }
        )
      ] })
    );
  }
), Pe = {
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
}, kv = [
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
function ln(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function os(e) {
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
function Nv({ r: e, g: t, b: n }) {
  const r = (a) => Math.round(a).toString(16).padStart(2, "0");
  return `#${r(e)}${r(t)}${r(n)}`;
}
function $v({ r: e, g: t, b: n }) {
  const r = e / 255, a = t / 255, i = n / 255, d = Math.max(r, a, i), s = Math.min(r, a, i), l = d - s;
  let c = 0;
  return l !== 0 && (d === r ? c = (a - i) / l % 6 : d === a ? c = (i - r) / l + 2 : c = (r - a) / l + 4, c *= 60, c < 0 && (c += 360)), {
    h: c,
    s: d === 0 ? 0 : l / d,
    v: d
  };
}
function gr({ h: e, s: t, v: n }) {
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
function Sv(e) {
  const t = os(e);
  if (t) return t;
  const n = /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*([\d.]+))?\s*\)$/i.exec(
    e.trim()
  );
  return n ? {
    r: ln(Number(n[1]), 0, 255),
    g: ln(Number(n[2]), 0, 255),
    b: ln(Number(n[3]), 0, 255),
    a: n[4] != null ? ln(Number(n[4]), 0, 1) : 1
  } : null;
}
function ma({ r: e, g: t, b: n, a: r }) {
  return r >= 1 ? `rgb(${e}, ${t}, ${n})` : `rgba(${e}, ${t}, ${n}, ${Math.round(r * 100) / 100})`;
}
const XS = ({
  value: e = "#000000",
  showSaturation: t = !0,
  showRgba: n = !0,
  showPalette: r = !0,
  palette: a = kv,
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
  onOpen: _,
  onClose: v
}) => {
  const m = ae(null), u = ae(null), b = ae(null), E = ae(null), x = ae(null), N = ct(), w = ae(null), $ = Se(
    () => Sv(e) ?? { r: 0, g: 0, b: 0, a: 1 },
    [e]
  ), [k, P] = W(!1), [A, L] = W(null), D = A ?? $, S = Se(() => $v(D), [D]), C = q(
    (oe) => {
      const Ce = ma(oe);
      h?.(Ce), y?.(Ce);
    },
    [h, y]
  ), M = q(
    (oe, Ce) => {
      L(oe), Ce && !i && C(oe);
    },
    [i, C]
  ), T = q(() => {
    P(!1), L(null), v?.(), u.current?.focus();
  }, [v]), I = q(() => {
    s || (L($), P(!0), _?.());
  }, [s, $, _]), R = q(() => {
    k ? T() : I();
  }, [k, T, I]), K = q(
    (oe, Ce) => {
      const lt = b.current;
      if (!lt) return S;
      const ze = lt.getBoundingClientRect(), st = ln((oe - ze.left) / ze.width, 0, 1), Xe = ln(1 - (Ce - ze.top) / ze.height, 0, 1);
      return { h: S.h, s: st, v: Xe };
    },
    [S]
  ), te = q(
    (oe, Ce) => {
      if (!Ce) return 0;
      const lt = Ce.getBoundingClientRect();
      return ln((oe - lt.left) / lt.width, 0, 1);
    },
    []
  ), re = (oe) => {
    if (s) return;
    oe.preventDefault(), oe.currentTarget.setPointerCapture(oe.pointerId), w.current = "sat";
    const Ce = K(oe.clientX, oe.clientY);
    M({ ...gr(Ce), a: D.a }, !0);
  }, F = (oe) => {
    if (w.current !== "sat") return;
    oe.preventDefault();
    const Ce = K(oe.clientX, oe.clientY);
    M({ ...gr(Ce), a: D.a }, !0);
  }, H = (oe) => {
    if (s) return;
    oe.preventDefault(), oe.currentTarget.setPointerCapture(oe.pointerId), w.current = "hue";
    const Ce = te(oe.clientX, E.current);
    M(
      { ...gr({ ...S, h: Ce * 360 }), a: D.a },
      !0
    );
  }, ce = (oe) => {
    if (w.current !== "hue") return;
    oe.preventDefault();
    const Ce = te(oe.clientX, E.current);
    M(
      { ...gr({ ...S, h: Ce * 360 }), a: D.a },
      !0
    );
  }, Y = (oe) => {
    if (s) return;
    oe.preventDefault(), oe.currentTarget.setPointerCapture(oe.pointerId), w.current = "alpha";
    const Ce = te(oe.clientX, x.current);
    M({ ...D, a: Ce }, !0);
  }, V = (oe) => {
    if (w.current !== "alpha") return;
    oe.preventDefault();
    const Ce = te(oe.clientX, x.current);
    M({ ...D, a: Ce }, !0);
  }, X = () => {
    w.current = null;
  }, _e = q(
    (oe, Ce) => {
      const lt = {
        h: S.h,
        s: ln(S.s + oe, 0, 1),
        v: ln(S.v + Ce, 0, 1)
      };
      M({ ...gr(lt), a: D.a }, !0);
    },
    [S, D.a, M]
  ), ne = q(
    (oe) => {
      const Ce = (S.h + oe + 360) % 360;
      M({ ...gr({ ...S, h: Ce }), a: D.a }, !0);
    },
    [S, D.a, M]
  ), ge = q(
    (oe) => {
      M({ ...D, a: ln(D.a + oe, 0, 1) }, !0);
    },
    [D, M]
  ), Z = (oe) => {
    switch (oe.key) {
      case "ArrowLeft":
        oe.preventDefault(), _e(-0.05, 0);
        break;
      case "ArrowRight":
        oe.preventDefault(), _e(0.05, 0);
        break;
      case "ArrowUp":
        oe.preventDefault(), _e(0, 0.05);
        break;
      case "ArrowDown":
        oe.preventDefault(), _e(0, -0.05);
        break;
      case "Escape":
        oe.preventDefault(), T();
        break;
    }
  }, Oe = (oe, Ce) => {
    switch (oe.key) {
      case "ArrowLeft":
        oe.preventDefault(), Ce === "hue" ? ne(-6) : ge(-0.05);
        break;
      case "ArrowRight":
        oe.preventDefault(), Ce === "hue" ? ne(6) : ge(0.05);
        break;
      case "Escape":
        oe.preventDefault(), T();
        break;
    }
  }, le = (oe, Ce) => {
    if (oe === "hex") {
      const Xe = os(Ce);
      Xe && M({ ...Xe, a: D.a }, !0);
      return;
    }
    const lt = Ce.replace(/[^\d.]/g, ""), ze = Number.parseFloat(lt);
    if (Number.isNaN(ze)) return;
    if (oe === "a") {
      const Xe = lt.includes(".") ? ln(ze, 0, 1) : ln(ze / 100, 0, 1);
      M({ ...D, a: Xe }, !0);
      return;
    }
    const st = { r: 255, g: 255, b: 255 };
    M(
      { ...D, [oe]: ln(ze, 0, st[oe]) },
      !0
    );
  }, De = () => {
    A && (C(A), L(null), P(!1), v?.(), u.current?.focus());
  };
  we(() => {
    if (!k) return;
    const oe = (Ce) => {
      m.current && !m.current.contains(Ce.target) && T();
    };
    return document.addEventListener("mousedown", oe), () => document.removeEventListener("mousedown", oe);
  }, [k, T]), we(() => {
    if (!k) return;
    const oe = (Ce) => {
      Ce.key === "Escape" && T();
    };
    return document.addEventListener("keydown", oe), () => document.removeEventListener("keydown", oe);
  }, [k, T]);
  const be = f === "xs" ? Pe["dx-colorpicker-trigger-xs"] : f === "sm" ? Pe["dx-colorpicker-trigger-sm"] : f === "lg" ? Pe["dx-colorpicker-trigger-lg"] : f === "xl" ? Pe["dx-colorpicker-trigger-xl"] : Pe["dx-colorpicker-trigger"], We = ma(D), Je = Nv(D), Ge = { x: S.s * 100, y: (1 - S.v) * 100 }, Qe = S.h / 360 * 100, He = D.a * 100, gt = /* @__PURE__ */ z("div", { className: Pe["dx-colorpicker-panel"], children: [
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
        className: Pe["dx-saturation-picker"],
        style: {
          background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), hsl(${S.h}, 100%, 50%)`
        },
        onKeyDown: Z,
        onPointerDown: re,
        onPointerMove: F,
        onPointerUp: X,
        children: /* @__PURE__ */ o(
          "span",
          {
            className: Pe["dx-saturation-indicator"],
            style: { left: `${Ge.x}%`, top: `${Ge.y}%` },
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
        className: Pe["dx-hue-picker"],
        onKeyDown: (oe) => Oe(oe, "hue"),
        onPointerDown: H,
        onPointerMove: ce,
        onPointerUp: X,
        children: /* @__PURE__ */ o(
          "span",
          {
            className: Pe["dx-hue-indicator"],
            style: { left: `${Qe}%` },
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
        "aria-valuenow": Math.round(He),
        "aria-disabled": s || void 0,
        tabIndex: s ? -1 : p,
        className: Pe["dx-alpha-picker"],
        style: {
          background: `repeating-conic-gradient(var(--dx-border-color) 0% 25%, var(--dx-surface-color) 0% 50%) 0 0 / 12px 12px, linear-gradient(to right, transparent, hsl(${S.h}, 100%, 50%))`
        },
        onKeyDown: (oe) => Oe(oe, "alpha"),
        onPointerDown: Y,
        onPointerMove: V,
        onPointerUp: X,
        children: /* @__PURE__ */ o(
          "span",
          {
            className: Pe["dx-alpha-indicator"],
            style: { left: `${He}%` },
            "aria-hidden": "true"
          }
        )
      }
    ),
    n && /* @__PURE__ */ z("div", { className: Pe["dx-colorpicker-rgba"], children: [
      /* @__PURE__ */ z("label", { className: Pe["dx-colorpicker-rgba-field"], children: [
        /* @__PURE__ */ o("span", { className: Pe["dx-colorpicker-rgba-label"], children: "Hex" }),
        /* @__PURE__ */ o(
          "input",
          {
            type: "text",
            maxLength: 7,
            className: Pe["dx-colorpicker-rgba-input"],
            "aria-label": "Hex",
            value: Je,
            onChange: (oe) => le("hex", oe.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ z("label", { className: Pe["dx-colorpicker-rgba-field"], children: [
        /* @__PURE__ */ o("span", { className: Pe["dx-colorpicker-rgba-label"], children: "R" }),
        /* @__PURE__ */ o(
          "input",
          {
            type: "text",
            inputMode: "numeric",
            maxLength: 3,
            className: Pe["dx-colorpicker-rgba-input"],
            "aria-label": "Red",
            value: D.r,
            onChange: (oe) => le("r", oe.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ z("label", { className: Pe["dx-colorpicker-rgba-field"], children: [
        /* @__PURE__ */ o("span", { className: Pe["dx-colorpicker-rgba-label"], children: "G" }),
        /* @__PURE__ */ o(
          "input",
          {
            type: "text",
            inputMode: "numeric",
            maxLength: 3,
            className: Pe["dx-colorpicker-rgba-input"],
            "aria-label": "Green",
            value: D.g,
            onChange: (oe) => le("g", oe.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ z("label", { className: Pe["dx-colorpicker-rgba-field"], children: [
        /* @__PURE__ */ o("span", { className: Pe["dx-colorpicker-rgba-label"], children: "B" }),
        /* @__PURE__ */ o(
          "input",
          {
            type: "text",
            inputMode: "numeric",
            maxLength: 3,
            className: Pe["dx-colorpicker-rgba-input"],
            "aria-label": "Blue",
            value: D.b,
            onChange: (oe) => le("b", oe.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ z("label", { className: Pe["dx-colorpicker-rgba-field"], children: [
        /* @__PURE__ */ o("span", { className: Pe["dx-colorpicker-rgba-label"], children: "A" }),
        /* @__PURE__ */ o(
          "input",
          {
            type: "text",
            inputMode: "decimal",
            maxLength: 4,
            className: Pe["dx-colorpicker-rgba-input"],
            "aria-label": "Alpha",
            value: Math.round(D.a * 100),
            onChange: (oe) => le("a", oe.target.value)
          }
        )
      ] })
    ] }),
    r && /* @__PURE__ */ o("div", { className: Pe["dx-colorpicker-palette"], children: a.map((oe) => /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        className: Pe["dx-colorpicker-swatch"],
        "aria-label": oe,
        "aria-disabled": s || void 0,
        tabIndex: s ? -1 : p,
        style: { backgroundColor: oe },
        onClick: () => {
          const Ce = os(oe);
          i ? M({ ...Ce, a: D.a }, !1) : (L(null), C({ ...Ce, a: D.a }), P(!1), v?.(), u.current?.focus());
        }
      },
      oe
    )) }),
    i && /* @__PURE__ */ o("div", { className: Pe["dx-colorpicker-footer"], children: /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        className: Pe["dx-colorpicker-ok"],
        onClick: De,
        children: "OK"
      }
    ) })
  ] });
  return /* @__PURE__ */ z(
    "div",
    {
      ref: m,
      className: [
        Pe["dx-colorpicker"],
        k ? Pe["dx-colorpicker-open"] : null,
        l ? Pe["dx-colorpicker-invalid"] : null,
        g
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ z(
          "button",
          {
            ref: u,
            type: "button",
            className: [Pe["dx-colorpicker-trigger"], be].join(" "),
            "aria-haspopup": "dialog",
            "aria-expanded": k,
            "aria-controls": N,
            "aria-label": "Pick a color",
            "aria-disabled": s || void 0,
            disabled: s,
            tabIndex: p,
            onClick: R,
            onKeyDown: (oe) => {
              oe.key === "Escape" && k && (oe.preventDefault(), T());
            },
            children: [
              /* @__PURE__ */ o(
                "span",
                {
                  className: Pe["dx-colorpicker-value"],
                  style: { backgroundColor: We },
                  "aria-hidden": "true"
                }
              ),
              c && /* @__PURE__ */ o("span", { className: Pe["dx-colorpicker-text"], children: c }),
              d && /* @__PURE__ */ o("span", { className: Pe["dx-colorpicker-chevron"], "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: "keyboard_arrow_down", size: 14 }) })
            ]
          }
        ),
        k && /* @__PURE__ */ o(
          "div",
          {
            id: N,
            role: "dialog",
            "aria-label": "Choose color",
            className: Pe["dx-colorpicker-popup"],
            children: gt
          }
        )
      ]
    }
  );
}, qe = {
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
}, Ov = 42;
function cn(e) {
  return String(e).padStart(2, "0");
}
function Zt(e) {
  return `${e.year}-${cn(e.month)}-${cn(e.day)}`;
}
function Ev(e, t) {
  const n = Zt(e);
  return t ? `${n} ${cn(e.hour)}:${cn(e.minute)}:${cn(e.second)}` : n;
}
function ss(e) {
  const t = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?$/.exec(
    e.trim()
  );
  if (!t) return null;
  const n = Number(t[1]), r = Number(t[2]), a = Number(t[3]), i = t[4] != null ? Number(t[4]) : 0, d = t[5] != null ? Number(t[5]) : 0, s = t[6] != null ? Number(t[6]) : 0;
  if (r < 1 || r > 12 || a < 1 || a > 31) return null;
  const l = new Date(n, r - 1, a, i, d, s);
  return l.getFullYear() !== n || l.getMonth() !== r - 1 || l.getDate() !== a ? null : { year: n, month: r, day: a, hour: i, minute: d, second: s };
}
function Xn() {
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
function Rn(e, t) {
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
function po(e, t) {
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
function ga(e) {
  return new Date(e.year, e.month - 1, e.day).getDay();
}
const ya = {
  yyyy: (e) => String(e.year).padStart(4, "0"),
  yy: (e) => cn(e.year % 100),
  MM: (e) => cn(e.month),
  M: (e) => String(e.month),
  dd: (e) => cn(e.day),
  d: (e) => String(e.day),
  HH: (e) => cn(e.hour),
  H: (e) => String(e.hour),
  mm: (e) => cn(e.minute),
  m: (e) => String(e.minute),
  ss: (e) => cn(e.second),
  s: (e) => String(e.second),
  tt: (e, t, n) => new Intl.DateTimeFormat(n, {
    hour: "numeric",
    hour12: !0
  }).formatToParts(t).find((a) => a.type === "dayPeriod")?.value ?? ""
}, Tv = [
  "yyyy",
  "yy",
  "MM",
  "dd",
  "HH",
  "mm",
  "ss",
  "tt"
], Cv = ["y", "M", "d", "H", "m", "s"];
function ho(e, t, n) {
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
    for (const l of Tv)
      if (t.startsWith(l, i)) {
        a += ya[l](e, r, n), i += l.length, d = !0;
        break;
      }
    if (d) continue;
    const s = t[i];
    if (Cv.includes(s)) {
      a += ya[s](e, r, n), i += 1;
      continue;
    }
    a += s, i += 1;
  }
  return a;
}
const Mv = [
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
function Av(e, t) {
  const n = {};
  let r = 0, a = 0;
  for (; a < t.length; ) {
    let s = null;
    for (const l of Mv)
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
function Hr(e, t) {
  const n = ss(e);
  return n || Av(e, t);
}
function Dv(e, t, n) {
  return t && Zt(e) < Zt(t) ? t : n && Zt(e) > Zt(n) ? n : e;
}
const Iv = ["hour", "minute", "second"];
function _o(e) {
  switch (e) {
    case "hour":
      return "Hour";
    case "minute":
      return "Minute";
    case "second":
      return "Second";
  }
}
const ZS = at(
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
    onValueChange: _,
    onOpen: v,
    onClose: m,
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
    const S = ae(null), C = ae(null), M = ae(null), T = ae(null), I = ct(), R = r !== void 0, [K, te] = W(
      () => a != null ? ho(
        Hr(a, i) ?? Xn(),
        i,
        h
      ) : ""
    ), [re, F] = W(!1), [H, ce] = W(null), [Y, V] = W(() => {
      const U = r !== void 0 ? r ?? "" : a ?? "";
      if (U) {
        const he = Hr(U, i);
        if (he) return he;
      }
      return Xn();
    }), X = Se(() => d ? ss(d) : null, [d]), _e = Se(() => s ? ss(s) : null, [s]), ne = Se(
      () => new Set(g ?? []),
      [g]
    ), ge = Se(() => {
      const U = R ? r ?? "" : K;
      return U ? Hr(U, i) : null;
    }, [r, K, R, i]), Z = q(
      (U) => {
        const he = Zt(U);
        return !!(ne.has(he) || X && he < Zt(X) || _e && he > Zt(_e));
      },
      [ne, X, _e]
    ), Oe = q(
      (U) => {
        if (!Z(U)) return U;
        for (let he = 1; he <= 366; he += 1) {
          const Re = Rn(U, he);
          if (!Z(Re)) return Re;
          const Ie = Rn(U, -he);
          if (!Z(Ie)) return Ie;
        }
        return U;
      },
      [Z]
    ), le = q(
      (U) => {
        R || te(U ? ho(U, i, h) : "");
        const he = U ? Ev(U, l) : "";
        y?.(he), _?.(he);
      },
      [R, i, h, l, y, _]
    ), De = q(
      (U) => {
        C.current = U, typeof D == "function" ? D(U) : D && (D.current = U);
      },
      [D]
    ), be = q(() => {
      F(!1), ce(null), m?.(), p || M.current?.focus();
    }, [p, m]), We = q(() => {
      if (u) return;
      const U = ge ?? Xn();
      ce(U), V(Oe(U)), F(!0), v?.();
    }, [u, ge, Oe, v]), Je = q(() => {
      re ? be() : We();
    }, [re, be, We]), Ge = q((U) => {
      T.current?.querySelector(
        `[data-date="${Zt(U)}"]`
      )?.focus();
    }, []), Qe = q(
      (U) => {
        if (Z(U)) return;
        const he = H ?? ge, Ie = {
          ...l ? {
            hour: he?.hour ?? 0,
            minute: he?.minute ?? 0,
            second: he?.second ?? 0
          } : { hour: 0, minute: 0, second: 0 },
          year: U.year,
          month: U.month,
          day: U.day
        };
        ce(Ie), l || (le(Ie), be());
      },
      [Z, H, ge, l, le, be]
    ), He = q(
      (U, he) => {
        ce((Re) => {
          const Ie = Re ?? ge ?? Xn(), et = Math.min(U === "hour" ? 23 : 59, Math.max(0, Ie[U] + he));
          return { ...Ie, [U]: et };
        });
      },
      [ge]
    ), gt = q(
      (U, he) => {
        const Re = he.replace(/\D/g, ""), Ie = Re === "" ? 0 : Number(Re), It = U === "hour" ? 23 : 59;
        ce((et) => ({ ...et ?? ge ?? Xn(), [U]: Math.min(It, Ie) }));
      },
      [ge]
    ), oe = q(() => {
      H && (le(H), be());
    }, [H, le, be]), Ce = q(() => {
      if (re) return;
      const U = Hr(K, i);
      le(U ? Dv(U, X, _e) : null);
    }, [re, K, i, X, _e, le]), lt = (U) => {
      const he = U.target.value;
      R || te(he), re && ce(null);
    }, ze = (U) => {
      U.key === "Enter" ? (U.preventDefault(), re ? H && (le(H), be()) : Ce()) : U.key === "Escape" ? re && (U.preventDefault(), be()) : U.key === "ArrowDown" && !re ? (U.preventDefault(), We()) : U.key === "Tab" && re && F(!1), A?.(U);
    }, st = (U) => {
      Ce(), P?.(U);
    }, Xe = (U) => {
      let he = null;
      switch (U.key) {
        case "ArrowLeft":
          he = Rn(Y, -1), U.preventDefault();
          break;
        case "ArrowRight":
          he = Rn(Y, 1), U.preventDefault();
          break;
        case "ArrowUp":
          he = Rn(Y, -7), U.preventDefault();
          break;
        case "ArrowDown":
          he = Rn(Y, 7), U.preventDefault();
          break;
        case "Home":
          he = Rn(Y, -ga(Y)), U.preventDefault();
          break;
        case "End":
          he = Rn(Y, 6 - ga(Y)), U.preventDefault();
          break;
        case "PageUp":
          he = po(Y, U.shiftKey ? -12 : -1), U.preventDefault();
          break;
        case "PageDown":
          he = po(Y, U.shiftKey ? 12 : 1), U.preventDefault();
          break;
        case "Enter":
        case " ":
          U.preventDefault(), Qe(Y);
          break;
        case "Escape":
          U.preventDefault(), be();
          break;
        case "Tab":
          F(!1);
          break;
      }
      if (he) {
        const Re = Oe(he);
        V(Re), setTimeout(() => Ge(Re), 0);
      }
    };
    we(() => {
      if (!re) return;
      const U = (he) => {
        S.current && !S.current.contains(he.target) && be();
      };
      return document.addEventListener("mousedown", U), () => document.removeEventListener("mousedown", U);
    }, [re, be]), we(() => {
      if (!re) return;
      const U = (he) => {
        he.key === "Escape" && be();
      };
      return document.addEventListener("keydown", U), () => document.removeEventListener("keydown", U);
    }, [re, be]);
    const Tt = () => {
      R || te(""), y?.(""), _?.(""), C.current?.focus();
    }, yt = re && H ? ho(H, i, h) : R ? r ? ho(
      Hr(r, i) ?? Xn(),
      i,
      h
    ) : "" : K, it = R ? !!r : K.length > 0, ft = p || re, Ve = { year: Y.year, month: Y.month }, Ct = new Date(Ve.year, Ve.month - 1, 1).getDay(), ie = {
      year: Ve.year,
      month: Ve.month,
      day: 1,
      hour: 0,
      minute: 0,
      second: 0
    }, Le = [];
    for (let U = 0; U < Ov; U += 1)
      Le.push(Rn(ie, U - Ct));
    const wt = H ? Zt(H) : ge ? Zt(ge) : null, Mt = Zt(Xn()), bt = `${Ve.year}-${cn(Ve.month)}`, j = Se(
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
    }).format(new Date(Ve.year, Ve.month - 1, 1)), ye = Array.from(
      { length: 7 },
      (U, he) => new Intl.DateTimeFormat(h, { weekday: "short" }).format(
        new Date(2021, 0, 3 + he)
      )
    ), Ne = t === "xs" ? qe["dx-datepicker-input--xs"] : t === "sm" ? qe["dx-datepicker-input--sm"] : t === "lg" ? qe["dx-datepicker-input--lg"] : t === "xl" ? qe["dx-datepicker-input--xl"] : qe["dx-datepicker-input--md"], pe = /* @__PURE__ */ z(
      "div",
      {
        className: qe["dx-datepicker-calendar"],
        "aria-label": x ?? "Date picker",
        children: [
          /* @__PURE__ */ z("div", { className: qe["dx-datepicker-header"], children: [
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: qe["dx-datepicker-nav"],
                "aria-label": "Previous month",
                onClick: () => {
                  const U = Oe(po(Y, -1));
                  V(U), setTimeout(() => Ge(U), 0);
                },
                children: /* @__PURE__ */ o(Te, { icon: "chevron_left", size: 16 })
              }
            ),
            /* @__PURE__ */ o("span", { className: qe["dx-datepicker-title"], children: Q }),
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: qe["dx-datepicker-nav"],
                "aria-label": "Next month",
                onClick: () => {
                  const U = Oe(po(Y, 1));
                  V(U), setTimeout(() => Ge(U), 0);
                },
                children: /* @__PURE__ */ o(Te, { icon: "chevron_right", size: 16 })
              }
            )
          ] }),
          /* @__PURE__ */ z(
            "div",
            {
              ref: T,
              role: "grid",
              tabIndex: -1,
              className: qe["dx-datepicker-grid"],
              onKeyDown: Xe,
              children: [
                /* @__PURE__ */ o("div", { role: "row", className: qe["dx-datepicker-week-row"], children: ye.map((U) => /* @__PURE__ */ o(
                  "div",
                  {
                    role: "columnheader",
                    className: qe["dx-datepicker-weekday"],
                    children: U
                  },
                  U
                )) }),
                Array.from({ length: 6 }, (U, he) => /* @__PURE__ */ o(
                  "div",
                  {
                    role: "row",
                    className: qe["dx-datepicker-row"],
                    children: Le.slice(he * 7, he * 7 + 7).map((Re) => {
                      const Ie = Zt(Re), It = Z(Re), et = Ie.startsWith(bt);
                      return /* @__PURE__ */ o(
                        "button",
                        {
                          type: "button",
                          role: "gridcell",
                          "data-date": Ie,
                          tabIndex: Ie === Zt(Y) ? 0 : -1,
                          "aria-selected": Ie === wt || void 0,
                          "aria-disabled": It || void 0,
                          "aria-label": j.format(
                            new Date(Re.year, Re.month - 1, Re.day)
                          ),
                          className: [
                            qe["dx-datepicker-day"],
                            et ? null : qe["dx-datepicker-day--outside"],
                            Ie === Mt ? qe["dx-datepicker-day--today"] : null,
                            Ie === wt ? qe["dx-datepicker-day--selected"] : null,
                            It ? qe["dx-datepicker-day--disabled"] : null
                          ].filter(Boolean).join(" "),
                          onClick: () => Qe(Re),
                          onFocus: () => V(Re),
                          children: Re.day
                        },
                        Ie
                      );
                    })
                  },
                  he
                ))
              ]
            }
          ),
          l && /* @__PURE__ */ z("div", { className: qe["dx-datepicker-time"], children: [
            Iv.map((U) => /* @__PURE__ */ z("label", { className: qe["dx-datepicker-time-field"], children: [
              /* @__PURE__ */ o("span", { className: qe["dx-datepicker-time-label"], children: _o(U) }),
              /* @__PURE__ */ z("div", { className: qe["dx-datepicker-time-control"], children: [
                /* @__PURE__ */ o(
                  "input",
                  {
                    className: qe["dx-datepicker-time-input"],
                    inputMode: "numeric",
                    "aria-label": _o(U),
                    value: cn(
                      (H ?? ge ?? Xn())[U]
                    ),
                    onChange: (he) => gt(U, he.target.value),
                    onKeyDown: (he) => {
                      he.key === "ArrowUp" ? (he.preventDefault(), He(U, 1)) : he.key === "ArrowDown" ? (he.preventDefault(), He(U, -1)) : he.key === "Enter" && (he.preventDefault(), oe());
                    }
                  }
                ),
                /* @__PURE__ */ z("span", { className: qe["dx-datepicker-time-buttons"], children: [
                  /* @__PURE__ */ o(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Increase ${_o(U).toLowerCase()}`,
                      onClick: () => He(U, 1),
                      children: /* @__PURE__ */ o(Te, { icon: "keyboard_arrow_up", size: 11 })
                    }
                  ),
                  /* @__PURE__ */ o(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Decrease ${_o(U).toLowerCase()}`,
                      onClick: () => He(U, -1),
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
                className: qe["dx-datepicker-ok"],
                onClick: oe,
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
          qe["dx-datepicker"],
          p ? qe["dx-datepicker-inline"] : null,
          k
        ].filter(Boolean).join(" "),
        children: [
          !p && /* @__PURE__ */ z(ot, { children: [
            /* @__PURE__ */ o(
              "input",
              {
                ref: De,
                type: "text",
                autoComplete: "off",
                value: yt,
                disabled: u,
                readOnly: b,
                placeholder: E,
                tabIndex: $,
                role: c ? void 0 : "combobox",
                "aria-label": x ?? "Date",
                "aria-haspopup": c ? void 0 : "dialog",
                "aria-expanded": c ? void 0 : ft,
                "aria-controls": c ? void 0 : I,
                "aria-invalid": n || void 0,
                className: [
                  qe["dx-datepicker-input"],
                  Ne,
                  n ? qe["dx-datepicker-input-invalid"] : null
                ].filter(Boolean).join(" "),
                onChange: lt,
                onKeyDown: ze,
                onBlur: st,
                onClick: () => {
                  c || Je();
                },
                ...L
              }
            ),
            f && !u && it && /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: [
                  qe["dx-datepicker-clear"],
                  c ? qe["dx-datepicker-clear--inset"] : null
                ].filter(Boolean).join(" "),
                "aria-label": w ?? "Clear",
                onClick: Tt,
                children: /* @__PURE__ */ o(Te, { icon: "close", size: 14 })
              }
            ),
            c && /* @__PURE__ */ o(
              "button",
              {
                ref: M,
                type: "button",
                className: [qe["dx-datepicker-trigger"]].filter(Boolean).join(" "),
                "aria-label": N ?? "Open calendar",
                "aria-haspopup": "dialog",
                "aria-expanded": re,
                "aria-controls": I,
                disabled: u,
                onClick: Je,
                children: /* @__PURE__ */ o(Te, { icon: "calendar_month", size: 16 })
              }
            )
          ] }),
          ft && /* @__PURE__ */ o(
            "div",
            {
              id: I,
              role: p ? void 0 : "dialog",
              "aria-label": p ? void 0 : x ?? "Date picker",
              className: p ? void 0 : qe["dx-datepicker-popup"],
              children: pe
            }
          )
        ]
      }
    );
  }
), Zn = {
  "dx-rating": "_dx-rating_uhqbm_1",
  "dx-rating-item": "_dx-rating-item_uhqbm_8",
  "dx-rating-item-filled": "_dx-rating-item-filled_uhqbm_28",
  "dx-rating-icon-filled": "_dx-rating-icon-filled_uhqbm_43",
  "dx-rating-icon-empty": "_dx-rating-icon-empty_uhqbm_51",
  "dx-rating-clear": "_dx-rating-clear_uhqbm_55",
  "dx-rating-readonly": "_dx-rating-readonly_uhqbm_87",
  "dx-rating-disabled": "_dx-rating-disabled_uhqbm_96"
}, JS = ({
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
  const [p, g] = W(e), h = q(
    (u) => Math.min(t, Math.max(1, u)),
    [t]
  ), y = q(
    (u) => {
      c?.(u), f?.(u);
    },
    [c, f]
  ), _ = q(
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
        u.preventDefault(), _(h(b + 1));
        break;
      case "ArrowLeft":
      case "ArrowDown":
        u.preventDefault(), _(h(b - 1));
        break;
      case "Home":
        u.preventDefault(), _(1);
        break;
      case "End":
        u.preventDefault(), _(t);
        break;
    }
  }, m = Array.from({ length: t }, (u, b) => b + 1);
  return /* @__PURE__ */ z(
    "div",
    {
      role: "radiogroup",
      tabIndex: -1,
      "aria-label": a,
      "aria-readonly": n || void 0,
      className: [
        Zn["dx-rating"],
        n ? Zn["dx-rating-readonly"] : null,
        r ? Zn["dx-rating-disabled"] : null,
        l
      ].filter(Boolean).join(" "),
      onKeyDown: v,
      children: [
        !n && !r && /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: Zn["dx-rating-clear"],
            "aria-label": i,
            tabIndex: e === 0 ? s : -1,
            disabled: r,
            onClick: () => _(0),
            children: /* @__PURE__ */ o(Te, { icon: "block", size: 16 })
          }
        ),
        m.map((u) => {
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
                Zn["dx-rating-item"],
                b ? Zn["dx-rating-item-filled"] : null
              ].filter(Boolean).join(" "),
              onClick: () => _(u),
              onFocus: () => g(u),
              children: [
                /* @__PURE__ */ o(
                  "span",
                  {
                    className: Zn["dx-rating-icon-filled"],
                    "aria-hidden": "true",
                    children: /* @__PURE__ */ o(Te, { icon: "star", size: 20 })
                  }
                ),
                /* @__PURE__ */ o("span", { className: Zn["dx-rating-icon-empty"], "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: "star", size: 20 }) })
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
const QS = ({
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
  onInput: _,
  onValueChange: v,
  onInputChange: m
}) => {
  const u = ae(null), b = ae(
    null
  ), [E, x] = W(null), N = E ?? e, w = Se(
    () => En(N, r, a),
    [N, r, a]
  ), $ = Se(
    () => En(d ? t : w, r, a),
    [d, t, w, r, a]
  ), k = Se(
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
      const X = u.current;
      if (!X) return r;
      const _e = X.getBoundingClientRect();
      let ne;
      s === "vertical" ? ne = 1 - (V - _e.top) / _e.height : ne = (Y - _e.left) / _e.width;
      const ge = r + En(ne, 0, 1) * (a - r);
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
      typeof Y == "number" && x(Y), _?.(Y), m?.(Y);
    },
    [_, m]
  ), S = q(
    (Y, V, X) => {
      const _e = A(V, X);
      let ne;
      d ? Y === "min" ? ne = { min: Math.min(_e, k), max: k } : ne = { min: $, max: Math.max(_e, $) } : ne = _e, D(ne), b.current === null && L(ne);
    },
    [d, A, $, k, D, L]
  ), C = q(
    (Y, V) => {
      const X = (i > 0 ? i : 1) * V;
      let _e;
      d ? Y === "min" ? _e = {
        min: En($ + X, r, k),
        max: k
      } : _e = {
        min: $,
        max: En(k + X, $, a)
      } : _e = En(w + X, r, a), L(_e);
    },
    [d, i, r, a, $, k, w, L]
  ), M = (Y, V) => {
    if (!l)
      switch (V.key) {
        case "ArrowLeft":
        case "ArrowDown":
          V.preventDefault(), C(Y, -1);
          break;
        case "ArrowRight":
        case "ArrowUp":
          V.preventDefault(), C(Y, 1);
          break;
        case "Home":
          V.preventDefault(), L(d ? Y === "min" ? { min: r, max: k } : { min: $, max: $ } : r);
          break;
        case "End":
          V.preventDefault(), L(d ? Y === "min" ? { min: k, max: k } : { min: $, max: a } : a);
          break;
      }
  }, T = (Y, V) => {
    l || (V.preventDefault(), V.currentTarget.focus(), typeof V.currentTarget.setPointerCapture == "function" && V.currentTarget.setPointerCapture(V.pointerId), b.current = { key: Y, pointerId: V.pointerId }, S(Y, V.clientX, V.clientY));
  }, I = (Y) => {
    !b.current || b.current.pointerId !== Y.pointerId || (Y.preventDefault(), S(b.current.key, Y.clientX, Y.clientY));
  }, R = (Y) => {
    !b.current || b.current.pointerId !== Y.pointerId || (b.current = null, Y.preventDefault(), L(d ? { min: $, max: k } : w));
  }, [K, te] = W(null), re = P($), F = P(k), H = d ? re : 0, ce = F;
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
            style: s === "vertical" ? { bottom: `${H}%`, height: `${ce - H}%` } : { left: `${H}%`, width: `${ce - H}%` }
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
            tabIndex: l || d && K === "max" ? -1 : g,
            className: or["dx-slider-handle"],
            style: s === "vertical" ? { bottom: `calc(${re}% - 8px)` } : { left: `calc(${re}% - 8px)` },
            onKeyDown: (Y) => M("min", Y),
            onPointerDown: (Y) => T("min", Y),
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
            tabIndex: l || K === "min" ? -1 : g,
            className: or["dx-slider-handle"],
            style: s === "vertical" ? { bottom: `calc(${F}% - 8px)` } : { left: `calc(${F}% - 8px)` },
            onKeyDown: (Y) => M("max", Y),
            onPointerDown: (Y) => T("max", Y),
            onPointerMove: I,
            onPointerUp: R,
            onFocus: () => te("max")
          }
        )
      ] })
    }
  );
}, ht = {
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
}, zv = "-10675199.02:48:05.4775808", Lv = "10675199.02:48:05.4775808", Fn = 86400, Hn = 3600, kn = 60, Vo = {
  days: "Days",
  hours: "Hours",
  minutes: "Minutes",
  seconds: "Seconds"
}, ba = {
  days: Fn,
  hours: Hn,
  minutes: kn,
  seconds: 1
}, Pv = {
  day: Fn,
  hour: Hn,
  minute: kn,
  second: 1
};
function yr(e) {
  return String(e).padStart(2, "0");
}
function Vr(e) {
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
    return n * (s * Fn + l * Hn + c * kn + f);
  }
  const i = /^(?:(\d+)\.)?(\d{1,2}):(\d{2})(?::(\d{2})(?:\.(\d+))?)?$/.exec(
    r
  );
  if (i) {
    const d = i[1] != null ? Number(i[1]) : 0, s = Number(i[2]), l = Number(i[3]), c = i[4] != null ? Number(i[4]) : 0, f = i[5] != null ? +`0.${i[5]}` : 0;
    return s > 23 || l > 59 || c > 59 ? null : n * (d * Fn + s * Hn + l * kn + c + f);
  }
  return null;
}
function Rv(e) {
  return e.days * Fn + e.hours * Hn + e.minutes * kn + e.seconds;
}
function xa(e) {
  let t = Math.abs(e);
  const n = Math.floor(t / Fn);
  t %= Fn;
  const r = Math.floor(t / Hn);
  t %= Hn;
  const a = Math.floor(t / kn), i = Math.round(t % kn * 1e9) / 1e9;
  return { days: n, hours: r, minutes: a, seconds: i };
}
function as(e, t) {
  const n = e < 0;
  let r = Math.abs(e);
  t === "minute" ? r = Math.round(r / kn) * kn : t === "hour" ? r = Math.round(r / Hn) * Hn : t === "day" && (r = Math.round(r / Fn) * Fn);
  let a = Math.round(r % kn);
  const i = a === 60 ? 1 : 0;
  a = a === 60 ? 0 : a;
  const d = Math.floor(r / kn) + i, s = d % 60, l = Math.floor(d / 60), c = l % 24, f = Math.floor(l / 24), p = n ? "-" : "", g = f > 0 ? `${f}.` : "";
  switch (t) {
    case "day":
      return `${p}${f} day${f === 1 ? "" : "s"}`;
    case "hour":
      return `${p}${g}${yr(c)}`;
    case "minute":
      return `${p}${g}${yr(c)}:${yr(s)}`;
    default:
      return `${p}${g}${yr(c)}:${yr(s)}:${yr(a)}`;
  }
}
function va(e, t = "second") {
  const n = Vr(e);
  return n === null ? "" : as(n, t);
}
function Yo(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
const eO = at(
  function({
    size: t = "md",
    invalid: n = !1,
    value: r,
    defaultValue: a,
    min: i = zv,
    max: d = Lv,
    step: s = "1",
    precision: l = "second",
    showDays: c = !0,
    showHours: f = !0,
    showMinutes: p = !0,
    showSeconds: g = !0,
    allowClear: h = !1,
    inline: y = !1,
    onChange: _,
    onValueChange: v,
    onOpen: m,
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
    const S = ae(null), C = ae(null), M = ae(null), T = ct(), I = r !== void 0, [R, K] = W(
      () => a != null ? va(a, l) : ""
    ), [te, re] = W(!1), [F, H] = W(null), [ce, Y] = W(null), V = Se(
      () => Vr(i) ?? -Number.MAX_SAFE_INTEGER,
      [i]
    ), X = Se(
      () => Vr(d) ?? Number.MAX_SAFE_INTEGER,
      [d]
    ), _e = Se(() => {
      const ie = Number.parseFloat(s);
      return Number.isNaN(ie) || ie <= 0 ? 1 : ie;
    }, [s]), ne = Se(() => {
      const ie = I ? r ?? "" : R;
      return ie ? Vr(ie) : null;
    }, [r, R, I]), ge = q(
      (ie) => {
        const Le = ie === null ? "" : as(ie, l);
        I || K(Le), _?.(Le), v?.(Le);
      },
      [I, l, _, v]
    ), Z = q(
      (ie) => {
        ie && F !== null && ge(F), re(!1), H(null), Y(null), u?.(), y || M.current?.focus();
      },
      [y, F, ge, u]
    ), Oe = q(() => {
      b || (H(ne ?? 0), re(!0), m?.());
    }, [b, ne, m]), le = q(() => {
      te ? Z(!1) : Oe();
    }, [te, Z, Oe]), De = q(
      (ie, Le) => {
        H((wt) => {
          const bt = (wt ?? ne ?? 0) + Le * _e * ba[ie];
          return Yo(bt, V, X);
        });
      },
      [ne, _e, V, X]
    ), be = q(
      (ie) => {
        const Le = ce?.[ie];
        if (Le == null) return;
        const wt = Number.parseFloat(Le), Mt = Number.isNaN(wt) ? 0 : wt;
        H((bt) => {
          const j = bt ?? ne ?? 0, Q = xa(j);
          Q[ie] = Mt;
          const Ne = (j < 0 ? -1 : 1) * Rv(Q);
          return Yo(Ne, V, X);
        }), Y(null);
      },
      [ce, ne, V, X]
    ), We = (ie, Le) => {
      Y((wt) => ({ ...wt ?? {}, [ie]: Le }));
    }, Je = (ie, Le) => {
      switch (Le.key) {
        case "ArrowUp":
          Le.preventDefault(), be(ie), De(ie, 1);
          break;
        case "ArrowDown":
          Le.preventDefault(), be(ie), De(ie, -1);
          break;
        case "Home":
          Le.preventDefault(), be(ie), H(V);
          break;
        case "End":
          Le.preventDefault(), be(ie), H(X);
          break;
        case "Enter":
          Le.preventDefault(), be(ie), Z(!0);
          break;
      }
    }, Ge = q(() => {
      if (te) return;
      const ie = Vr(R);
      ge(ie !== null ? Yo(ie, V, X) : null);
    }, [te, R, V, X, ge]), Qe = (ie) => {
      I || K(ie.target.value);
    }, He = (ie) => {
      ie.key === "Enter" ? (ie.preventDefault(), te ? Z(!0) : Ge()) : ie.key === "Escape" && te ? (ie.preventDefault(), Z(!1)) : ie.key === "ArrowDown" && !te ? (ie.preventDefault(), Oe()) : ie.key === "Tab" && te && re(!1), A?.(ie);
    }, gt = (ie) => {
      Ge(), P?.(ie);
    }, oe = () => {
      I || K(""), _?.(""), v?.(""), C.current?.focus();
    };
    we(() => {
      if (!te) return;
      const ie = (Le) => {
        S.current && !S.current.contains(Le.target) && Z(!1);
      };
      return document.addEventListener("mousedown", ie), () => document.removeEventListener("mousedown", ie);
    }, [te, Z]), we(() => {
      if (!te) return;
      const ie = (Le) => {
        Le.key === "Escape" && Z(!1);
      };
      return document.addEventListener("keydown", ie), () => document.removeEventListener("keydown", ie);
    }, [te, Z]), we(() => {
      if (y && F !== null) {
        const ie = ne;
        (ie === null || Math.abs(F - ie) > 1e-9) && ge(F);
      }
    }, [y, F, ne, ge]);
    const Ce = q(
      (ie) => {
        C.current = ie, typeof D == "function" ? D(ie) : D && (D.current = ie);
      },
      [D]
    ), lt = I ? r ? va(r, l) : "" : R, ze = I ? !!r : R.length > 0, st = y || te, Xe = F ?? ne ?? 0, Tt = xa(Xe), yt = Pv[l], ft = ["days", "hours", "minutes", "seconds"].filter(
      (ie) => ba[ie] >= yt && (ie === "days" ? c : ie === "hours" ? f : ie === "minutes" ? p : g)
    ), Ve = t === "xs" ? ht["dx-timespanpicker-input--xs"] : t === "sm" ? ht["dx-timespanpicker-input--sm"] : t === "lg" ? ht["dx-timespanpicker-input--lg"] : t === "xl" ? ht["dx-timespanpicker-input--xl"] : ht["dx-timespanpicker-input--md"], Ct = /* @__PURE__ */ z("div", { className: ht["dx-timespanpicker-panel"], children: [
      /* @__PURE__ */ o("div", { className: ht["dx-timespanpicker-demos"], "aria-live": "polite", children: as(Xe, l) }),
      /* @__PURE__ */ o("div", { className: ht["dx-timespanpicker-units"], children: ft.map((ie) => /* @__PURE__ */ z("label", { className: ht["dx-timespanpicker-unit"], children: [
        /* @__PURE__ */ o("span", { className: ht["dx-timespanpicker-unit-label"], children: Vo[ie] }),
        /* @__PURE__ */ z("span", { className: ht["dx-timespanpicker-unit-control"], children: [
          /* @__PURE__ */ o(
            "input",
            {
              className: ht["dx-timespanpicker-unit-input"],
              inputMode: "decimal",
              value: ce?.[ie] ?? String(Tt[ie]),
              onChange: (Le) => We(ie, Le.target.value),
              onKeyDown: (Le) => Je(ie, Le),
              onBlur: () => be(ie)
            }
          ),
          /* @__PURE__ */ z("span", { className: ht["dx-timespanpicker-unit-buttons"], children: [
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                "aria-label": `Increase ${Vo[ie].toLowerCase()}`,
                onClick: () => {
                  be(ie), De(ie, 1);
                },
                children: /* @__PURE__ */ o(Te, { icon: "keyboard_arrow_up", size: 11 })
              }
            ),
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                "aria-label": `Decrease ${Vo[ie].toLowerCase()}`,
                onClick: () => {
                  be(ie), De(ie, -1);
                },
                children: /* @__PURE__ */ o(Te, { icon: "keyboard_arrow_down", size: 11 })
              }
            )
          ] })
        ] })
      ] }, ie)) }),
      /* @__PURE__ */ o("div", { className: ht["dx-timespanpicker-footer"], children: /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          className: ht["dx-timespanpicker-ok"],
          onClick: () => Z(!0),
          children: "OK"
        }
      ) })
    ] });
    return /* @__PURE__ */ z(
      "div",
      {
        ref: S,
        className: [
          ht["dx-timespanpicker"],
          y ? ht["dx-timespanpicker-inline"] : null,
          k
        ].filter(Boolean).join(" "),
        children: [
          !y && /* @__PURE__ */ z(ot, { children: [
            /* @__PURE__ */ o(
              "input",
              {
                ref: Ce,
                type: "text",
                autoComplete: "off",
                value: lt,
                disabled: b,
                placeholder: E,
                tabIndex: $,
                role: "combobox",
                "aria-label": x ?? "Time span",
                "aria-haspopup": "dialog",
                "aria-expanded": te,
                "aria-controls": T,
                "aria-invalid": n || void 0,
                className: [
                  ht["dx-timespanpicker-input"],
                  Ve,
                  n ? ht["dx-timespanpicker-input-invalid"] : null
                ].filter(Boolean).join(" "),
                onChange: Qe,
                onKeyDown: He,
                onBlur: gt,
                ...L
              }
            ),
            h && !b && ze && /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: ht["dx-timespanpicker-clear"],
                "aria-label": w ?? "Clear",
                onClick: oe,
                children: /* @__PURE__ */ o(Te, { icon: "close", size: 14 })
              }
            ),
            /* @__PURE__ */ o(
              "button",
              {
                ref: M,
                type: "button",
                className: [ht["dx-timespanpicker-trigger"]].filter(Boolean).join(" "),
                "aria-label": N ?? "Open timespan picker",
                "aria-haspopup": "dialog",
                "aria-expanded": te,
                "aria-controls": T,
                disabled: b,
                onClick: le,
                children: /* @__PURE__ */ o(Te, { icon: "schedule", size: 16 })
              }
            )
          ] }),
          st && /* @__PURE__ */ o(
            "div",
            {
              id: T,
              role: y ? void 0 : "dialog",
              "aria-label": x ?? "Time span picker",
              className: y ? void 0 : ht["dx-timespanpicker-popup"],
              children: Ct
            }
          )
        ]
      }
    );
  }
), jv = "_wrapper_6bijl_1", Bv = "_cells_6bijl_8", Fv = "_cell_6bijl_8", Hv = "_invalid_6bijl_63", Uv = "_live_6bijl_84", sr = {
  wrapper: jv,
  cells: Bv,
  cell: Fv,
  "cell-sm": "_cell-sm_6bijl_45",
  "cell-md": "_cell-md_6bijl_51",
  "cell-lg": "_cell-lg_6bijl_57",
  invalid: Hv,
  live: Uv
};
function wa(e) {
  return (e ?? "").replace(/\D/g, "").split("");
}
const tO = at(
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
    const y = ct(), _ = n !== void 0, [v, m] = W(wa(r).join("")), u = _ ? wa(n).join("") : v, b = Array.from({ length: t }, (L, D) => u[D] ?? ""), E = ae([]), [x, N] = W(""), w = (L) => {
      _ || m(L), a?.(L);
    }, $ = (L) => {
      const D = E.current[L];
      D && !D.disabled && (D.focus(), D.select());
    }, k = (L, D) => {
      const S = D.replace(/\D/g, "").slice(-1), C = u.split("");
      if (S) {
        C[L] = S;
        const M = C.join("").slice(0, t);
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
      const C = u.split("");
      let M = 0;
      for (let I = 0; I < S.length && L + I < t; I++)
        C[L + I] = S[I] ?? "", M++;
      const T = C.join("");
      w(T), T.length >= t ? f && N("Code complete") : $(L + M);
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
), qv = "_wrapper_6lcd5_1", Wv = "_header_6lcd5_7", Kv = "_label_6lcd5_15", Gv = "_clear_6lcd5_22", Vv = "_canvas_6lcd5_53", Yv = "_disabled_6lcd5_69", br = {
  wrapper: qv,
  header: Wv,
  label: Kv,
  clear: Gv,
  canvas: Vv,
  disabled: Yv
}, nO = at(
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
    const h = ae(null), y = ae(!1), _ = ae(!1), v = ae({ x: 0, y: 0 });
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
    const m = () => {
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
    Oo(g, () => ({
      clear: u,
      toDataURL: (w = "image/png", $) => h.current?.toDataURL(w, $) ?? ""
    }));
    const b = (w) => {
      const $ = w.currentTarget.getBoundingClientRect();
      return { x: w.clientX - $.left, y: w.clientY - $.top };
    }, E = (w) => {
      f || (w.preventDefault(), typeof w.currentTarget.setPointerCapture == "function" && w.currentTarget.setPointerCapture(w.pointerId), y.current = !0, _.current = !1, v.current = b(w));
    }, x = (w) => {
      if (!y.current) return;
      w.preventDefault();
      const $ = w.currentTarget.getContext("2d");
      if (!$) return;
      const k = b(w);
      $.beginPath(), $.moveTo(v.current.x, v.current.y), $.lineTo(k.x, k.y), $.stroke(), v.current = k, _.current = !0;
    }, N = (w) => {
      y.current && (w.preventDefault(), y.current = !1, _.current && m());
    };
    return /* @__PURE__ */ z(
      "div",
      {
        "aria-disabled": f || void 0,
        className: [
          br.wrapper,
          p,
          f ? br.disabled : null
        ].filter(Boolean).join(" "),
        children: [
          /* @__PURE__ */ z("div", { className: br.header, children: [
            /* @__PURE__ */ o("span", { className: br.label, children: s }),
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: br.clear,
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
              className: br.canvas,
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
), Xv = "_wrapper_dsvd2_1", Zv = "_trigger_dsvd2_7", Jv = "_list_dsvd2_35", Qv = "_row_dsvd2_44", ew = "_name_dsvd2_59", tw = "_size_dsvd2_68", nw = "_progress_dsvd2_74", rw = "_fill_dsvd2_82", ow = "_status_dsvd2_99", sw = "_remove_dsvd2_106", Tn = {
  wrapper: Xv,
  trigger: Zv,
  list: Jv,
  row: Qv,
  name: ew,
  size: tw,
  progress: nw,
  fill: rw,
  status: ow,
  remove: sw
};
function ka(e) {
  return e < 1024 ? `${e} B` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
const rO = at(function({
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
  const _ = ae(null), [v, m] = W([]), u = ae(/* @__PURE__ */ new Map()), b = ($, k) => {
    m(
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
          `File too large (maximum ${ka(l)})`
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
    m((D) => [...D, ...L]), _.current && (_.current.value = ""), a && L.forEach(E);
  }, N = ($) => {
    u.current.get($)?.abort(), u.current.delete($), m((P) => P.filter((A) => A.file.name !== $));
  }, w = f ?? /* @__PURE__ */ z(
    "button",
    {
      type: "button",
      className: Tn.trigger,
      onClick: () => _.current?.click(),
      children: [
        /* @__PURE__ */ o(Te, { icon: "upload", size: 14 }),
        c
      ]
    }
  );
  return Oo(y, () => ({
    open: () => _.current?.click(),
    upload: () => v.forEach(($) => $.state === "pending" ? E($) : null)
  })), /* @__PURE__ */ z("div", { className: Tn.wrapper, children: [
    w,
    /* @__PURE__ */ o(
      "input",
      {
        ref: _,
        type: "file",
        hidden: !0,
        multiple: n,
        accept: d,
        "data-testid": "upload-input",
        onChange: ($) => x($.target.files)
      }
    ),
    !f && v.length > 0 && /* @__PURE__ */ o("ul", { className: Tn.list, children: v.map(({ file: $, state: k, progress: P, message: A }) => /* @__PURE__ */ z(
      "li",
      {
        className: Tn.row,
        "data-state": k,
        "data-testid": "upload-row",
        children: [
          /* @__PURE__ */ o("span", { className: Tn.name, children: $.name }),
          /* @__PURE__ */ o("span", { className: Tn.size, children: ka($.size) }),
          /* @__PURE__ */ o(
            "span",
            {
              className: Tn.progress,
              role: "progressbar",
              "aria-label": `${$.name} upload progress`,
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": P,
              children: /* @__PURE__ */ o(
                "span",
                {
                  className: Tn.fill,
                  style: { width: `${P}%` }
                }
              )
            }
          ),
          /* @__PURE__ */ o("span", { className: Tn.status, role: "status", children: k === "uploading" ? "Uploading" : k === "complete" ? "Complete" : k === "error" ? A ?? "Failed" : "Pending" }),
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: Tn.remove,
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
}), aw = "_zone_nl0bz_1", lw = "_dragging_nl0bz_23", iw = "_caption_nl0bz_28", cw = "_browse_nl0bz_40", dw = "_disabled_nl0bz_67", Ur = {
  zone: aw,
  dragging: lw,
  caption: iw,
  browse: cw,
  disabled: dw
};
function uw(e, t) {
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
const oO = at(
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
    const f = ae(null), [p, g] = W(!1), h = (u) => {
      if (!u || u.length === 0) return;
      const b = [...u].filter((E) => uw(E, t ?? ""));
      b.length !== 0 && r?.(b);
    }, y = (u) => {
      s || (u.preventDefault(), g(!0));
    }, _ = (u) => {
      s || (u.preventDefault(), u.dataTransfer.dropEffect = "copy", g(!0));
    }, v = (u) => {
      s || u.currentTarget.contains(u.relatedTarget) || g(!1);
    }, m = (u) => {
      s || (u.preventDefault(), g(!1), h(u.dataTransfer.files));
    };
    return Oo(c, () => ({
      open: () => f.current?.click()
    })), // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/role-supports-aria-props -- file-drop target; keyboard users pick files via the browse control; aria-disabled is the only AT-visible disabled signal on a non-form region
    /* @__PURE__ */ z(
      "div",
      {
        role: "region",
        "aria-label": a,
        "aria-disabled": s || void 0,
        className: [
          Ur.zone,
          p ? Ur.dragging : null,
          s ? Ur.disabled : null,
          l
        ].filter(Boolean).join(" "),
        onDragEnter: y,
        onDragOver: _,
        onDragLeave: v,
        onDrop: m,
        children: [
          /* @__PURE__ */ o("p", { className: Ur.caption, children: p ? i : a }),
          !s && /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: Ur.browse,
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
), fw = "_root_1rz3e_1", pw = "_menubar_1rz3e_5", hw = "_horizontal_1rz3e_15", _w = "_vertical_1rz3e_20", mw = "_itemWrapper_1rz3e_25", gw = "_item_1rz3e_25", yw = "_disabled_1rz3e_61", bw = "_icon_1rz3e_68", xw = "_text_1rz3e_75", vw = "_caret_1rz3e_79", ww = "_hasChildren_1rz3e_85", kw = "_submenu_1rz3e_91", Nw = "_submenuItem_1rz3e_91", $w = "_flyout_1rz3e_182", Sw = "_hamburger_1rz3e_202", Ow = "_responsive_1rz3e_225", Ew = "_mobileOpen_1rz3e_234", mt = {
  root: fw,
  menubar: pw,
  horizontal: hw,
  vertical: _w,
  itemWrapper: mw,
  item: gw,
  disabled: yw,
  icon: bw,
  text: xw,
  caret: vw,
  hasChildren: ww,
  submenu: kw,
  submenuItem: Nw,
  flyout: $w,
  hamburger: Sw,
  responsive: Ow,
  mobileOpen: Ew
}, wo = dr(null);
function Tw(e, t) {
  if (!e || typeof window > "u") return !1;
  const n = window.location.hash.replace(/^#\/?/, ""), r = e.replace(/^#?\/?/, "");
  return t === "prefix" ? r === "" ? !1 : n === r || n.startsWith(`${r}/`) : n === r;
}
function Cw(e, t, n, r, a) {
  const [i, d] = W(n), s = e ? t ?? !1 : i, l = q(
    (p) => {
      e || d(p), r?.(p);
    },
    [e, r]
  ), [c, f] = W(a);
  return a !== c && (f(a), a > 0 && !e && d(!1)), we(() => {
    a > 0 && r?.(!1);
  }, [a]), [s, l];
}
function Mw({
  icon: e,
  iconColor: t,
  image: n,
  imageAlt: r
}) {
  return n ? /* @__PURE__ */ o("span", { className: mt.icon, "aria-hidden": "true", children: /* @__PURE__ */ o("img", { src: n, alt: r ?? "", width: 16, height: 16 }) }) : e ? /* @__PURE__ */ o(
    "span",
    {
      className: mt.icon,
      "aria-hidden": "true",
      style: t ? { color: t } : void 0,
      children: /* @__PURE__ */ o(Te, { icon: e, size: 16 })
    }
  ) : null;
}
function ko(e) {
  return Kt(e) && e.type === Za;
}
function _s({
  itemKey: e,
  props: t
}) {
  const n = An(wo);
  if (!n) throw new Error("MenuItem must be used inside <Menu>");
  const { text: r, value: a, path: i, disabled: d, template: s } = t, l = Se(
    () => Jr.toArray(t.children).filter(Kt),
    [t.children]
  ), c = l.length > 0, f = !!d, p = t.open !== void 0, [g, h] = Cw(
    p,
    t.open,
    t.defaultOpen ?? !1,
    t.onOpenChange,
    n.closeSignal
  ), y = n.level === 0, _ = ae(0), m = (y && !p ? n.openKey === e : null) ?? g, u = q(
    (Y) => {
      y && !p ? n.setOpenKey(Y ? e : null) : (h(Y), y && n.setOpenKey(null));
    },
    [y, p, n, e, h]
  ), [, b] = W(0);
  we(() => {
    if (!i || !n.urlMatching) return;
    const Y = () => b((V) => V + 1);
    return window.addEventListener("hashchange", Y), window.addEventListener("popstate", Y), () => {
      window.removeEventListener("hashchange", Y), window.removeEventListener("popstate", Y);
    };
  }, [i, n.urlMatching]);
  const E = t.selected !== void 0 || t.onSelectedChange !== void 0, x = t.defaultSelected ?? !1, N = n.urlMatching && !c && !E && i ? Tw(i, t.match) : !1, w = !c && (E ? t.selected ?? x : N || x || n.clickedKey != null && n.clickedKey === e), $ = !f && (n.activeKey === e || n.activeKey == null && n.defaultStopKey === e), k = () => n.setActiveKey(e), P = q(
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
      if (m && (Date.now() - _.current < 600 || !n.clickToOpen)) {
        _.current = 0;
        return;
      }
      u(!m);
    }
  }, [f, m, u, n.clickToOpen]), L = q(() => {
    !c || f || n.clickToOpen || (_.current = Date.now(), u(!0));
  }, [c, f, n.clickToOpen, u]), D = q(() => {
    n.clickToOpen || u(!1);
  }, [n.clickToOpen, u]), S = `${n.baseId}-submenu-${e}`, [C, M] = W(null), [T, I] = W(null), R = Se(() => {
    const Y = l.findIndex(
      (V) => ko(V) && !V.props.disabled
    );
    return Y >= 0 ? `${e}-${Y}` : null;
  }, [l, e]), [K, te] = W(n.closeSignal);
  n.closeSignal !== K && (te(n.closeSignal), n.closeSignal > 0 && M(null));
  const re = Se(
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
      setActiveKey: I,
      clickedKey: n.clickedKey,
      setClickedKey: n.setClickedKey,
      defaultStopKey: R
    }),
    [n, C, T, R]
  ), F = c ? /* @__PURE__ */ o("span", { className: mt.caret, "aria-hidden": "true", children: /* @__PURE__ */ o(
    Te,
    {
      icon: n.flyout && !y ? "chevron_right" : "keyboard_arrow_down",
      size: 10
    }
  ) }) : null, H = s ?? /* @__PURE__ */ z(ot, { children: [
    /* @__PURE__ */ o(
      Mw,
      {
        icon: t.icon,
        iconColor: t.iconColor,
        image: t.image,
        imageAlt: t.imageAlt
      }
    ),
    /* @__PURE__ */ o("span", { className: mt.text, children: r }),
    F
  ] });
  if (c) {
    let Y = function(V) {
      const X = Array.from(V.currentTarget.children).map((ge) => ge.querySelector('[role="menuitem"]')).filter(
        (ge) => ge != null && ge.getAttribute("aria-disabled") !== "true" && !ge.hasAttribute("disabled")
      ), _e = document.activeElement, ne = _e ? X.indexOf(_e) : -1;
      V.key === "ArrowDown" ? (V.preventDefault(), V.stopPropagation(), (ne === -1 ? X[0] : X[(ne + 1) % X.length])?.focus()) : V.key === "ArrowUp" ? (V.preventDefault(), V.stopPropagation(), (ne === -1 ? X[X.length - 1] : X[(ne - 1 + X.length) % X.length])?.focus()) : V.key === "ArrowRight" ? _e?.getAttribute("aria-haspopup") === "menu" && (V.preventDefault(), V.stopPropagation(), _e.getAttribute("aria-expanded") !== "true" && _e.click(), document.getElementById(
        _e.getAttribute("aria-controls") ?? ""
      )?.querySelector('[role="menuitem"]')?.focus()) : (V.key === "ArrowLeft" || V.key === "Escape") && (V.preventDefault(), V.stopPropagation(), u(!1));
    };
    return /* @__PURE__ */ z(
      "div",
      {
        className: mt.itemWrapper,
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
              "aria-expanded": m,
              "aria-controls": S,
              tabIndex: $ ? 0 : -1,
              disabled: f,
              className: [
                mt.item,
                f ? mt.disabled : null,
                mt.hasChildren
              ].filter(Boolean).join(" "),
              onClick: A,
              onFocus: k,
              children: H
            }
          ),
          m ? /* @__PURE__ */ o(
            "div",
            {
              id: S,
              role: "menu",
              tabIndex: -1,
              "aria-label": r,
              className: [
                mt.submenu,
                n.flyout && !y ? mt.flyout : null
              ].filter(Boolean).join(" "),
              "data-dx-menu-submenu": "",
              onKeyDown: Y,
              children: /* @__PURE__ */ o(wo.Provider, { value: re, children: l.map(
                (V, X) => ko(V) ? /* @__PURE__ */ o(
                  _s,
                  {
                    itemKey: `${e}-${X}`,
                    props: V.props
                  },
                  `${e}-${X}`
                ) : (
                  // Separators / custom content (Radzen `<hr />` parity) render verbatim.
                  /* @__PURE__ */ o(cs, { children: V }, `${e}-custom-${X}`)
                )
              ) })
            }
          ) : null
        ]
      }
    );
  }
  const ce = {
    role: "menuitem",
    "aria-disabled": f || void 0,
    "aria-current": w ? "page" : void 0,
    tabIndex: $ ? 0 : -1,
    onFocus: k,
    "data-dx-menu-item": "",
    className: [mt.submenuItem, f ? mt.disabled : null].filter(Boolean).join(" "),
    onClick: P
  };
  return i && !f ? /* @__PURE__ */ o("div", { className: mt.itemWrapper, "data-dx-menu-item": "", children: /* @__PURE__ */ o("a", { href: i, target: t.target, ...ce, children: H }) }) : /* @__PURE__ */ o("div", { className: mt.itemWrapper, "data-dx-menu-item": "", children: /* @__PURE__ */ o("button", { type: "button", disabled: f, ...ce, children: H }) });
}
function Za(e) {
  if (!An(wo)) throw new Error("MenuItem must be used inside <Menu>");
  return /* @__PURE__ */ o(_s, { itemKey: e.text, props: e });
}
function Aw({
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
  const g = ct(), h = ae(null), y = ae(null), [_, v] = W(null), [m, u] = W(null), [b, E] = W(0), [x, N] = W(!1), [w, $] = W(null), k = ae(null);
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
    if (_ == null) return;
    const M = (T) => {
      h.current && !h.current.contains(T.target) && A();
    };
    return document.addEventListener("mousedown", M), () => document.removeEventListener("mousedown", M);
  }, [_, A]), we(() => {
    k.current != null && _ === k.current && (document.getElementById(`${g}-submenu-${_}`)?.querySelector(
      '[role="menuitem"]:not([aria-disabled="true"])'
    )?.focus(), k.current = null);
  }, [_, g]);
  const L = Se(
    () => Jr.toArray(e).filter(Kt),
    [e]
  ), D = Se(() => {
    const M = L.findIndex(
      (T) => ko(T) && !T.props.disabled
    );
    return M >= 0 ? String(M) : null;
  }, [L]), S = Se(
    () => ({
      baseId: g,
      flyout: n,
      urlMatching: a,
      clickToOpen: t,
      level: 0,
      closeSignal: b,
      emit: P,
      closeAll: A,
      openKey: _,
      setOpenKey: v,
      activeKey: m,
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
      _,
      m,
      w,
      D
    ]
  ), C = (M) => {
    const T = y.current;
    if (!T) return;
    const I = Array.from(T.children).map((te) => te.querySelector('[role="menuitem"]')).filter(
      (te) => te != null && !te.hasAttribute("disabled") && te.getAttribute("aria-disabled") !== "true"
    );
    if (_ != null) {
      const te = document.getElementById(`${g}-submenu-${_}`);
      if (te) {
        const re = Array.from(
          te.querySelectorAll('[role="menuitem"]')
        ).filter(
          (ce) => ce.getAttribute("aria-disabled") !== "true" && !ce.hasAttribute("disabled")
        ), F = document.activeElement, H = F ? re.indexOf(F) : -1;
        if (M.key === "ArrowDown") {
          M.preventDefault(), (H === -1 ? re[0] : re[(H + 1) % re.length])?.focus();
          return;
        }
        if (M.key === "ArrowUp") {
          M.preventDefault(), (H === -1 ? re[re.length - 1] : re[(H - 1 + re.length) % re.length])?.focus();
          return;
        }
        if (M.key === "Escape") {
          M.preventDefault(), A(), s?.(), T.querySelector(`[data-index="${_}"]`)?.focus();
          return;
        }
        if (M.key === "Enter" || M.key === " ") return;
      }
      if (M.key === "Escape") {
        M.preventDefault(), A(), s?.();
        return;
      }
    }
    const R = document.activeElement, K = R ? I.indexOf(R) : -1;
    if (M.key === "ArrowRight") {
      if (M.preventDefault(), I.length === 0) return;
      I[K === -1 ? 0 : (K + 1) % I.length]?.focus();
      return;
    }
    if (M.key === "ArrowLeft") {
      if (M.preventDefault(), I.length === 0) return;
      I[K === -1 ? I.length - 1 : (K - 1 + I.length) % I.length]?.focus();
      return;
    }
    if (i && (M.key === "ArrowDown" || M.key === "ArrowUp")) {
      if (M.preventDefault(), I.length === 0) return;
      (M.key === "ArrowDown" ? I[K === -1 ? 0 : (K + 1) % I.length] : I[K === -1 ? I.length - 1 : (K - 1 + I.length) % I.length])?.focus();
      return;
    }
    if (M.key === "ArrowDown") {
      if (K >= 0) {
        const te = R?.getAttribute("data-index");
        if (te == null) return;
        T.querySelector(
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
      const te = I.map((F) => F.textContent ?? ""), re = K === -1 ? 0 : (K + 1) % I.length;
      for (let F = 0; F < I.length; F++) {
        const H = (re + F) % I.length;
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
        mt.root,
        i ? mt.vertical : mt.horizontal,
        r ? mt.responsive : null,
        r && x ? mt.mobileOpen : null,
        n ? mt.flyoutRoot : null,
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
            className: mt.hamburger,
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
            className: mt.menubar,
            onKeyDown: C,
            children: /* @__PURE__ */ o(wo.Provider, { value: S, children: L.map(
              (M, T) => ko(M) ? /* @__PURE__ */ o(
                _s,
                {
                  itemKey: String(T),
                  props: M.props
                },
                `top-${T}`
              ) : /* @__PURE__ */ o(cs, { children: M }, `top-custom-${T}`)
            ) })
          }
        )
      ]
    }
  );
}
const Dw = "_popup_18kyn_1", Iw = "_menu_18kyn_22", ls = {
  popup: Dw,
  menu: Iw
}, Ja = dr(null);
function sO() {
  const e = An(Ja);
  if (!e)
    throw new Error("useContextMenu must be used inside <ContextMenuProvider>");
  return e;
}
function Qa(e) {
  return e.map((t, n) => {
    const { children: r, ...a } = t;
    return /* @__PURE__ */ o(Za, { ...a, children: r ? Qa(r) : void 0 }, `${t.text}-${n}`);
  });
}
function zw({ state: e, onClose: t }) {
  const n = ae(null), [r, a] = W({ left: e.x, top: e.y });
  Yr(() => {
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
      className: ls.popup,
      style: { left: r.left, top: r.top },
      children: /* @__PURE__ */ o("div", { className: ls.menu, children: e.options.content ?? /* @__PURE__ */ o(
        Aw,
        {
          isContextMenu: !0,
          responsive: !1,
          ariaLabel: e.options.ariaLabel ?? "Context menu",
          onClick: i,
          onClose: t,
          children: Qa(e.options.items ?? [])
        }
      ) })
    }
  );
}
function aO({ children: e }) {
  const [t, n] = W(null), r = q(() => {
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
      const p = document.querySelector(`.${ls.popup}`);
      p && !p.contains(f.target) && r();
    }, s = (f) => {
      f.key === "Escape" && (f.preventDefault(), r());
    }, l = () => r(), c = () => r();
    return document.addEventListener("pointerdown", d, !0), document.addEventListener("keydown", s, !0), window.addEventListener("resize", l), window.addEventListener("hashchange", c), () => {
      document.removeEventListener("pointerdown", d, !0), document.removeEventListener("keydown", s, !0), window.removeEventListener("resize", l), window.removeEventListener("hashchange", c);
    };
  }, [t, r]);
  const i = Se(
    () => ({ open: a, close: r, isOpen: t != null }),
    [a, r, t]
  );
  return /* @__PURE__ */ z(Ja.Provider, { value: i, children: [
    e,
    t ? /* @__PURE__ */ o(zw, { state: t, onClose: r }) : null
  ] });
}
const Lw = "_root_q7ddz_1", Pw = "_list_q7ddz_9", Rw = "_item_q7ddz_17", jw = "_trigger_q7ddz_21", Bw = "_disabled_q7ddz_51", Fw = "_expanded_q7ddz_58", Hw = "_selected_q7ddz_40", Uw = "_icon_q7ddz_72", qw = "_text_q7ddz_88", Ww = "_caret_q7ddz_95", Kw = "_open_q7ddz_102", Gw = "_submenu_q7ddz_106", Vw = "_iconOnly_q7ddz_190", Yw = "_stacked_q7ddz_219", Bt = {
  root: Lw,
  list: Pw,
  item: Rw,
  trigger: jw,
  disabled: Bw,
  expanded: Fw,
  selected: Hw,
  icon: Uw,
  text: qw,
  caret: Ww,
  open: Kw,
  submenu: Gw,
  iconOnly: Vw,
  stacked: Yw
}, No = dr(null);
function Xw() {
  return typeof window > "u" ? "" : window.location.hash.replace(/^#\/?/, "");
}
function Zw(e, t) {
  const n = Xw(), r = e.replace(/^#?\/?/, "");
  return t === "prefix" ? r === "" ? !1 : r === "/" ? n === "" || n === "/" : n === r || n.startsWith(`${r}/`) : n === r;
}
function Jw({
  icon: e,
  iconColor: t,
  image: n
}) {
  return n ? /* @__PURE__ */ o("span", { className: Bt.icon, "aria-hidden": "true", children: /* @__PURE__ */ o("img", { src: n, alt: "", width: 16, height: 16 }) }) : e ? /* @__PURE__ */ o(
    "span",
    {
      className: Bt.icon,
      "aria-hidden": "true",
      style: t ? { color: t } : void 0,
      children: /* @__PURE__ */ o(Te, { icon: e, size: 16 })
    }
  ) : null;
}
function ms({
  itemKey: e,
  ancestors: t,
  props: n
}) {
  const r = An(No);
  if (!r) throw new Error("PanelMenuItem must be used inside <PanelMenu>");
  const { text: a, value: i, path: d, disabled: s } = n, l = Se(
    () => Jr.toArray(n.children).filter(Kt),
    [n.children]
  ), c = l.length > 0, f = !!s, p = n.match ?? r.match, g = n.expanded !== void 0, [h, y] = W(
    n.defaultExpanded ?? !1
  ), _ = g ? n.expanded ?? !1 : h, v = q(
    (I) => {
      g || y(I), n.onExpandedChange?.(I);
    },
    [g, n]
  );
  we(() => {
    r.collapseSignal > 0 && !r.collapseSkipRef.current.has(e) && v(!1);
  }, [r.collapseSignal]);
  const m = n.onSelectedChange !== void 0 || n.selected !== void 0, u = n.defaultSelected ?? !1, b = !m && d ? Zw(d, p) : !1, E = m ? n.selected ?? u : b || u || r.clickedKey != null && r.clickedKey === e, [, x] = W(0);
  we(() => {
    if (!d) return;
    const I = () => x((R) => R + 1);
    return window.addEventListener("hashchange", I), window.addEventListener("popstate", I), () => {
      window.removeEventListener("hashchange", I), window.removeEventListener("popstate", I);
    };
  }, [d]);
  const N = Se(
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
      [r.emit(R), n.onClick?.(R)].includes(!1) && I.preventDefault(), m || r.setClickedKey(e), n.onSelectedChange?.(!0);
    },
    [f, a, i, d, r, n, m, e]
  ), $ = q(() => {
    f || (_ || r.notifyOpened(e, t), v(!_));
  }, [f, _, r, e, t, v]), k = q(
    (I) => {
      I.key === "Enter" || I.key === " " ? (I.preventDefault(), c ? $() : I.target.click()) : I.key === "Escape" && _ ? (I.preventDefault(), v(!1)) : I.key === "ArrowRight" && c && !_ ? (I.preventDefault(), r.notifyOpened(e, t), v(!0)) : I.key === "ArrowLeft" && _ && (I.preventDefault(), v(!1));
    },
    [c, $, _, v, r, e, t]
  ), P = c && r.showArrow ? /* @__PURE__ */ o(
    "span",
    {
      className: [Bt.caret, _ ? Bt.open : null].filter(Boolean).join(" "),
      "aria-hidden": "true",
      children: /* @__PURE__ */ o(Te, { icon: "keyboard_arrow_down", size: 16 })
    }
  ) : null, A = n.template ?? /* @__PURE__ */ z(ot, { children: [
    /* @__PURE__ */ o(
      Jw,
      {
        icon: n.icon,
        iconColor: n.iconColor,
        image: n.image,
        imageAlt: n.imageAlt
      }
    ),
    r.displayStyle === "icon" ? /* @__PURE__ */ o("span", { className: Bt.text, "aria-label": a, children: n.icon || n.image ? null : a.slice(0, 1) }) : /* @__PURE__ */ o("span", { className: Bt.text, children: a }),
    P
  ] }), L = `${r.baseId}-panel-${e}`, D = `${r.baseId}-trigger-${e}`, S = [
    Bt.trigger,
    f ? Bt.disabled : null,
    _ ? Bt.expanded : null,
    E ? Bt.selected : null
  ].filter(Boolean).join(" "), C = r.level > 0 ? "menuitem" : void 0, M = c ? /* @__PURE__ */ o(
    "button",
    {
      type: "button",
      id: D,
      role: C,
      "aria-expanded": _,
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
      role: C,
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
      role: C,
      "aria-current": E ? "page" : void 0,
      "aria-disabled": f || void 0,
      disabled: f,
      tabIndex: f ? -1 : 0,
      className: S,
      onClick: w,
      onKeyDown: k,
      children: A
    }
  ), T = c ? r.renderMode === "server" && !_ ? null : /* @__PURE__ */ o(
    "ul",
    {
      id: L,
      role: "menu",
      "aria-labelledby": D,
      className: Bt.submenu,
      hidden: r.renderMode === "client" && !_ ? !0 : void 0,
      children: /* @__PURE__ */ o(No.Provider, { value: N, children: l.map((I, R) => /* @__PURE__ */ o(
        ms,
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
      className: Bt.item,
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
function lO(e) {
  if (!An(No)) throw new Error("PanelMenuItem must be used inside <PanelMenu>");
  return /* @__PURE__ */ o(ms, { itemKey: e.text, ancestors: [], props: e });
}
function iO({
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
  const f = ct(), [p, g] = W(0), h = ae(/* @__PURE__ */ new Set()), [y, _] = W(null);
  we(() => {
    const N = () => _(null);
    return window.addEventListener("hashchange", N), window.addEventListener("popstate", N), () => {
      window.removeEventListener("hashchange", N), window.removeEventListener("popstate", N);
    };
  }, []);
  const v = q(
    (N) => d?.(N),
    [d]
  ), m = q(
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
  }, E = Se(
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
      notifyOpened: m,
      openAncestors: () => {
      },
      clickedKey: y,
      setClickedKey: _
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
      m,
      y
    ]
  ), x = Se(
    () => Jr.toArray(e).filter(Kt),
    [e]
  );
  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- arrow-key navigation is delegated from child links to this nav's keydown handler
    /* @__PURE__ */ o(
      "nav",
      {
        "aria-label": s,
        className: [
          Bt.root,
          n === "icon" ? Bt.iconOnly : null,
          n === "stacked" ? Bt.stacked : null,
          l
        ].filter(Boolean).join(" "),
        onKeyDown: b,
        ...c,
        children: /* @__PURE__ */ o("ul", { className: Bt.list, role: "presentation", children: /* @__PURE__ */ o(No.Provider, { value: E, children: x.map((N, w) => /* @__PURE__ */ o(
          ms,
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
const Qw = "_root_5numg_1", ek = "_trigger_5numg_7", tk = "_defaultTrigger_5numg_40", nk = "_avatar_5numg_46", rk = "_menu_5numg_58", ok = "_item_5numg_74", sk = "_disabled_5numg_88", ak = "_active_5numg_97", lk = "_icon_5numg_107", ik = "_text_5numg_114", Cn = {
  root: Qw,
  trigger: ek,
  defaultTrigger: tk,
  avatar: nk,
  menu: rk,
  item: ok,
  disabled: sk,
  active: ak,
  icon: lk,
  text: ik
};
function cO({
  items: e,
  trigger: t,
  onClick: n,
  ariaLabel: r = "Profile menu",
  className: a
}) {
  const i = ct(), d = `${i}-menu`, s = ae(null), l = ae(null), [c, f] = W(!1), [p, g] = W(-1), h = t, y = e.map((x, N) => x.disabled ? -1 : N).filter((x) => x >= 0), _ = q(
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
  }, [y]), m = q(() => {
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
      N.key === "Escape" && (N.preventDefault(), m());
    };
    return document.addEventListener("keydown", x), () => document.removeEventListener("keydown", x);
  }, [c, m]);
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
        x.preventDefault(), m();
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
          N && !N.disabled && _(N);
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
          N && !N.disabled && _(N);
        }
        break;
      case "Escape":
        x.preventDefault(), m();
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
            onClick: () => c ? m() : v(),
            onKeyDown: b,
            children: h ?? /* @__PURE__ */ z("span", { className: Cn.defaultTrigger, children: [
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
                      Cn.item,
                      $ ? Cn.active : null,
                      w ? Cn.disabled : null
                    ].filter(Boolean).join(" "),
                    onClick: () => {
                      w || _(x);
                    },
                    onMouseEnter: () => {
                      w || g(N);
                    },
                    children: [
                      x.icon ? /* @__PURE__ */ o("span", { className: Cn.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: x.icon, size: "sm" }) }) : null,
                      /* @__PURE__ */ o("span", { className: Cn.text, children: x.text })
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
const ck = "_root_1o8i4_1", dk = "_bottomRight_1o8i4_11", uk = "_bottomLeft_1o8i4_16", fk = "_topRight_1o8i4_21", pk = "_topLeft_1o8i4_26", hk = "_menu_1o8i4_50", _k = "_itemWrapper_1o8i4_93", mk = "_tooltip_1o8i4_99", gk = "_main_1o8i4_121", yk = "_mainIcon_1o8i4_149", bk = "_mainOpen_1o8i4_154", xk = "_item_1o8i4_93", vk = "_disabled_1o8i4_186", wk = "_itemIcon_1o8i4_193", Gt = {
  root: ck,
  bottomRight: dk,
  bottomLeft: uk,
  topRight: fk,
  topLeft: pk,
  menu: hk,
  itemWrapper: _k,
  tooltip: mk,
  main: gk,
  mainIcon: yk,
  mainOpen: bk,
  item: xk,
  disabled: vk,
  itemIcon: wk
};
function dO({
  items: e,
  position: t,
  icon: n = "add",
  onClick: r,
  ariaLabel: a = "Open menu",
  className: i
}) {
  const d = t ?? "bottom-right", l = `${ct()}-menu`, c = ae(null), f = ae(null), [p, g] = W(!1), h = q(
    (m) => {
      if (m.disabled) return;
      const u = { text: m.text, value: m.value };
      r?.(u), g(!1), f.current?.focus();
    },
    [r]
  );
  we(() => {
    if (!p) return;
    const m = (u) => {
      c.current && !c.current.contains(u.target) && g(!1);
    };
    return document.addEventListener("mousedown", m), () => document.removeEventListener("mousedown", m);
  }, [p]), we(() => {
    if (!p) return;
    const m = (u) => {
      u.key === "Escape" && (g(!1), f.current?.focus());
    };
    return document.addEventListener("keydown", m), () => document.removeEventListener("keydown", m);
  }, [p]);
  const y = d === "bottom-right" ? Gt.bottomRight : d === "bottom-left" ? Gt.bottomLeft : d === "top-right" ? Gt.topRight : Gt.topLeft, _ = (m) => {
    !p && (m.key === "Enter" || m.key === " " || m.key === "ArrowDown" || m.key === "ArrowUp") ? (m.preventDefault(), g(!0)) : p && m.key === "Escape" && (m.preventDefault(), g(!1));
  }, v = (m) => {
    m.key === "Escape" && (m.preventDefault(), g(!1), f.current?.focus());
  };
  return /* @__PURE__ */ z(
    "div",
    {
      ref: c,
      className: [Gt.root, y, i].filter(Boolean).join(" "),
      "data-testid": "fab-menu",
      children: [
        p ? /* @__PURE__ */ o(
          "div",
          {
            id: l,
            role: "menu",
            tabIndex: -1,
            "aria-label": a,
            className: Gt.menu,
            onKeyDown: v,
            children: e.map((m, u) => {
              const b = !!m.disabled;
              return /* @__PURE__ */ z("div", { className: Gt.itemWrapper, children: [
                /* @__PURE__ */ o("span", { className: Gt.tooltip, "aria-hidden": "true", children: m.text }),
                /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    role: "menuitem",
                    "aria-label": m.text,
                    "aria-disabled": b || void 0,
                    title: m.text,
                    disabled: b,
                    tabIndex: b ? -1 : 0,
                    className: [Gt.item, b ? Gt.disabled : null].filter(Boolean).join(" "),
                    onClick: () => h(m),
                    children: /* @__PURE__ */ o("span", { className: Gt.itemIcon, "aria-hidden": "true", children: m.icon ? /* @__PURE__ */ o(Te, { icon: m.icon, size: 18 }) : /* @__PURE__ */ o("span", { children: "•" }) })
                  }
                )
              ] }, `${m.text}-${u}`);
            })
          }
        ) : null,
        /* @__PURE__ */ o(
          "button",
          {
            ref: f,
            type: "button",
            className: Gt.main,
            "aria-haspopup": "menu",
            "aria-expanded": p,
            "aria-controls": l,
            "aria-label": a,
            onClick: () => g((m) => !m),
            onKeyDown: _,
            children: /* @__PURE__ */ o(
              "span",
              {
                "aria-hidden": "true",
                className: [Gt.mainIcon, p ? Gt.mainOpen : null].filter(Boolean).join(" "),
                children: /* @__PURE__ */ o(Te, { icon: n, size: 24 })
              }
            )
          }
        )
      ]
    }
  );
}
const kk = "_root_1eyur_1", Nk = "_list_1eyur_5", $k = "_item_1eyur_15", Sk = "_link_1eyur_22", Ok = "_linkButton_1eyur_23", Ek = "_current_1eyur_24", Tk = "_disabled_1eyur_68", Ck = "_icon_1eyur_74", Mk = "_text_1eyur_81", Ak = "_separator_1eyur_85", _t = {
  root: kk,
  list: Nk,
  item: $k,
  link: Sk,
  linkButton: Ok,
  current: Ek,
  disabled: Tk,
  icon: Ck,
  text: Mk,
  separator: Ak
};
function uO({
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
      className: [_t.root, r].filter(Boolean).join(" "),
      children: /* @__PURE__ */ o("ol", { className: _t.list, children: e.map((d, s) => {
        const l = s === e.length - 1, c = !!d.disabled;
        return /* @__PURE__ */ z("li", { className: _t.item, children: [
          l ? c ? /* @__PURE__ */ z(
            "span",
            {
              className: [_t.current, _t.disabled].filter(Boolean).join(" "),
              "aria-current": "page",
              "aria-disabled": "true",
              tabIndex: -1,
              children: [
                d.icon ? /* @__PURE__ */ o("span", { className: _t.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: d.icon, size: "sm" }) }) : null,
                d.text
              ]
            }
          ) : d.path ? /* @__PURE__ */ z(
            "a",
            {
              href: d.path,
              className: _t.link,
              "aria-current": "page",
              onClick: (f) => {
                f.preventDefault(), i(d);
              },
              children: [
                d.icon ? /* @__PURE__ */ o("span", { className: _t.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: d.icon, size: "sm" }) }) : null,
                /* @__PURE__ */ o("span", { className: _t.text, children: d.text })
              ]
            }
          ) : /* @__PURE__ */ z("span", { className: _t.current, "aria-current": "page", children: [
            d.icon ? /* @__PURE__ */ o("span", { className: _t.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: d.icon, size: "sm" }) }) : null,
            d.text
          ] }) : c ? /* @__PURE__ */ z(
            "span",
            {
              className: [_t.link, _t.disabled].filter(Boolean).join(" "),
              "aria-disabled": "true",
              tabIndex: -1,
              children: [
                d.icon ? /* @__PURE__ */ o("span", { className: _t.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: d.icon, size: "sm" }) }) : null,
                /* @__PURE__ */ o("span", { className: _t.text, children: d.text })
              ]
            }
          ) : d.path ? /* @__PURE__ */ z(
            "a",
            {
              href: d.path,
              className: _t.link,
              onClick: (f) => {
                f.preventDefault(), i(d);
              },
              children: [
                d.icon ? /* @__PURE__ */ o("span", { className: _t.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: d.icon, size: "sm" }) }) : null,
                /* @__PURE__ */ o("span", { className: _t.text, children: d.text })
              ]
            }
          ) : /* @__PURE__ */ z(
            "button",
            {
              type: "button",
              className: _t.linkButton,
              tabIndex: 0,
              onClick: () => i(d),
              children: [
                d.icon ? /* @__PURE__ */ o("span", { className: _t.icon, "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: d.icon, size: "sm" }) }) : null,
                /* @__PURE__ */ o("span", { className: _t.text, children: d.text })
              ]
            }
          ),
          l ? null : /* @__PURE__ */ o("span", { className: _t.separator, "aria-hidden": "true", children: "/" })
        ] }, `${d.text}-${s}`);
      }) })
    }
  );
}
const Dk = "_link_tmy3k_1", Ik = {
  link: Dk
}, fO = at(function({ children: t, icon: n, visible: r = !0, className: a, ...i }, d) {
  if (r === !1) return null;
  const s = /* @__PURE__ */ z(ot, { children: [
    n != null && /* @__PURE__ */ o(Te, { icon: n, "aria-hidden": "true" }),
    t
  ] }), l = [Ik.link, a].filter(Boolean).join(" ");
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
}), zk = "_root_dnkuu_1", Lk = "_list_dnkuu_5", Pk = "_item_dnkuu_15", Rk = "_connector_dnkuu_21", jk = "_connectorCompleted_dnkuu_30", Bk = "_step_dnkuu_34", Fk = "_active_dnkuu_69", Hk = "_completed_dnkuu_75", Uk = "_circle_dnkuu_79", qk = "_check_dnkuu_109", Wk = "_icon_dnkuu_114", Kk = "_number_dnkuu_119", Gk = "_text_dnkuu_124", Vt = {
  root: zk,
  list: Lk,
  item: Pk,
  connector: Rk,
  connectorCompleted: jk,
  step: Bk,
  active: Fk,
  completed: Hk,
  circle: Uk,
  check: qk,
  icon: Wk,
  number: Kk,
  text: Gk
};
function pO({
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
  const p = a ?? i ?? !1, g = t ?? n, h = g !== void 0, [y, _] = W(() => Math.min(Math.max(0, g ?? r), Math.max(0, e.length - 1))), m = Math.min(
    Math.max(0, h ? g : y),
    Math.max(0, e.length - 1)
  ), u = ae(null), b = q(
    (N) => {
      const w = Math.min(
        Math.max(0, N),
        Math.max(0, e.length - 1)
      );
      h || _(w), (d ?? s ?? l)?.(w);
    },
    [h, d, s, l, e.length]
  ), E = q(
    (N, w) => !!(w.disabled || p && N > m + 1),
    [p, m]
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
        className: [Vt.root, f].filter(Boolean).join(" "),
        onKeyDown: x,
        children: /* @__PURE__ */ o("ol", { ref: u, className: Vt.list, children: e.map((N, w) => {
          const $ = w === m, k = w < m, P = E(w, N);
          return /* @__PURE__ */ z("li", { className: Vt.item, children: [
            w > 0 ? /* @__PURE__ */ o(
              "span",
              {
                className: [
                  Vt.connector,
                  k ? Vt.connectorCompleted : null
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
                  Vt.step,
                  $ ? Vt.active : null,
                  k ? Vt.completed : null,
                  P ? Vt.disabled : null
                ].filter(Boolean).join(" "),
                onClick: () => {
                  P || b(w);
                },
                children: [
                  /* @__PURE__ */ o("span", { className: Vt.circle, "aria-hidden": "true", children: k ? /* @__PURE__ */ o("span", { className: Vt.check, "aria-hidden": "true", children: /* @__PURE__ */ o(Te, { icon: "check", size: "sm" }) }) : N.icon ? /* @__PURE__ */ o("span", { className: Vt.icon, children: /* @__PURE__ */ o(Te, { icon: N.icon, size: 14 }) }) : /* @__PURE__ */ o("span", { className: Vt.number, children: w + 1 }) }),
                  /* @__PURE__ */ o("span", { className: Vt.text, children: N.text })
                ]
              }
            )
          ] }, `${N.text}-${w}`);
        }) })
      }
    )
  );
}
const Vk = "_root_12hod_1", Yk = "_horizontal_12hod_13", Xk = "_vertical_12hod_17", Zk = "_pane_12hod_21", Jk = "_handle_12hod_31", Qk = "_handleHorizontal_12hod_51", e2 = "_handleVertical_12hod_57", t2 = "_handleGrip_12hod_63", n2 = "_handleCollapseHint_12hod_75", r2 = "_collapseBtn_12hod_79", o2 = "_collapseBtnCollapsed_12hod_109", hn = {
  root: Vk,
  horizontal: Yk,
  vertical: Xk,
  pane: Zk,
  handle: Jk,
  handleHorizontal: Qk,
  handleVertical: e2,
  handleGrip: t2,
  handleCollapseHint: n2,
  collapseBtn: r2,
  collapseBtnCollapsed: o2
};
function qr(e, t) {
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
function jn(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function hO({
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
    const C = n.length;
    if (C === 0) return [];
    const M = n.map((I) => I.size ? qr(I.size, 100 / C) : 100 / C), T = M.reduce((I, R) => I + R, 0);
    return Math.abs(T - 100) > 0.01 && T > 0 ? M.map((I) => I / T * 100) : M;
  }, [n]), [h, y] = W(() => g()), [_, v] = W(
    () => n.map((C) => !!C.collapsed)
  ), m = ae(h), [u, b] = W(n);
  n !== u && (b(n), v(n.map((C) => !!C.collapsed)));
  const E = q(
    () => n.map((C) => qr(C.min, 0)),
    [n]
  ), x = q(
    () => n.map((C) => qr(C.max, 100)),
    [n]
  ), N = q(
    (C, M) => {
      const T = { paneIndex: C, newSize: M, cancel: !1 };
      return (r ?? a)?.(T), !T.cancel;
    },
    [r, a]
  ), w = q(
    (C, M) => {
      const T = { paneIndex: C, collapse: M, cancel: !1 };
      return (i ?? d)?.(T), !T.cancel;
    },
    [i, d]
  ), $ = q(
    (C) => {
      const M = !_[C];
      w(C, M) && (M ? (m.current = [...h], v((T) => {
        const I = [...T];
        return I[C] !== void 0 && (I[C] = !0), I;
      }), y((T) => {
        const I = [...T], R = I[C] ?? 0, K = C < I.length - 1 ? C + 1 : C - 1;
        if (K >= 0 && K < I.length) {
          const te = I[K] ?? 0;
          I[K] = te + R, I[C] = 0;
        } else
          I[C] = 0;
        return I;
      })) : (v((T) => {
        const I = [...T];
        return I[C] !== void 0 && (I[C] = !1), I;
      }), y(() => {
        const T = [...m.current];
        return T.length !== n.length ? n.map(() => 100 / n.length) : T;
      })));
    },
    [_, h, n, w]
  ), k = ae(
    null
  ), P = q(
    (C, M, T) => {
      const I = p.current;
      if (!I) return null;
      const R = I.getBoundingClientRect();
      let K;
      if (f) {
        if (R.width === 0) return null;
        K = (M - R.left) / R.width * 100;
      } else {
        if (R.height === 0) return null;
        K = (T - R.top) / R.height * 100;
      }
      let te = 0;
      for (let F = 0; F < C; F++) {
        const H = h[F];
        H !== void 0 && (te += H);
      }
      return K - te;
    },
    [f, h]
  ), A = (C, M) => {
    M.preventDefault();
    const T = M.currentTarget;
    T.focus(), typeof T.setPointerCapture == "function" && T.setPointerCapture(M.pointerId), k.current = { handleIndex: C, pointerId: M.pointerId };
  }, L = (C) => {
    if (!k.current || k.current.pointerId !== C.pointerId)
      return;
    C.preventDefault();
    const M = k.current.handleIndex, T = P(M, C.clientX, C.clientY);
    if (T == null) return;
    const I = E(), R = x(), K = I[M] ?? 0, te = R[M] ?? 100, re = M + 1, F = I[re] ?? 0, H = R[re] ?? 100, ce = h[M] ?? 0, Y = h[re] ?? 0, V = ce + Y;
    if (V <= 0) return;
    let X = jn(T, K, te), _e = V - X;
    if (_e < F) {
      if (_e = F, X = V - _e, X < K || X > te) return;
    } else if (_e > H && (_e = H, X = V - _e, X < K || X > te))
      return;
    X = jn(X, K, te), _e = V - X, N(M, X) && y((ne) => {
      const ge = [...ne];
      return ge[M] = X, ge[re] = _e, ge;
    });
  }, D = (C) => {
    !k.current || k.current.pointerId !== C.pointerId || (k.current = null);
  }, S = (C, M) => {
    const T = E(), I = x(), R = C, K = C + 1, te = h[R] ?? 0, re = h[K] ?? 0, F = te + re;
    let H = 0;
    const ce = !!n[R]?.collapsible, Y = !!n[K]?.collapsible;
    if (f ? M.key === "ArrowLeft" ? H = -5 : M.key === "ArrowRight" && (H = 5) : M.key === "ArrowUp" ? H = -5 : M.key === "ArrowDown" && (H = 5), M.key === "Home") {
      M.preventDefault();
      let V = T[R] ?? 0, X = F - V;
      if (X = jn(
        X,
        T[K] ?? 0,
        I[K] ?? 100
      ), V = F - X, V = jn(V, T[R] ?? 0, I[R] ?? 100), !N(R, V)) return;
      y((_e) => {
        const ne = [..._e];
        return ne[R] = V, ne[K] = X, ne;
      });
      return;
    }
    if (M.key === "End") {
      M.preventDefault();
      let V = I[R] ?? 100;
      V = Math.min(V, F - (T[K] ?? 0));
      let X = F - V;
      if (X = jn(
        X,
        T[K] ?? 0,
        I[K] ?? 100
      ), V = F - X, V = jn(V, T[R] ?? 0, I[R] ?? 100), !N(R, V)) return;
      y((_e) => {
        const ne = [..._e];
        return ne[R] = V, ne[K] = X, ne;
      });
      return;
    }
    if ((M.key === "Enter" || M.key === " ") && (ce || Y)) {
      M.preventDefault(), $(ce ? R : K);
      return;
    }
    if (H !== 0) {
      M.preventDefault();
      let V = te + H, X = F - V;
      const _e = T[R] ?? 0, ne = I[R] ?? 100, ge = T[K] ?? 0, Z = I[K] ?? 100;
      if (V = jn(V, _e, ne), X = F - V, (X < ge || X > Z) && (X = jn(X, ge, Z), V = F - X, V = jn(V, _e, ne), X = F - V), !N(R, V)) return;
      y((Oe) => {
        const le = [...Oe];
        return le[R] = V, le[K] = X, le;
      });
    }
  };
  return /* @__PURE__ */ o(
    "div",
    {
      ref: p,
      className: [
        hn.root,
        f ? hn.horizontal : hn.vertical,
        l
      ].filter(Boolean).join(" "),
      "aria-label": s,
      children: n.map((C, M) => {
        const T = !!_[M], I = T ? 0 : h[M] ?? 100 / n.length, R = T ? { display: "none" } : f ? {
          flexBasis: `${I}%`,
          flexGrow: 0,
          flexShrink: 0,
          overflow: "auto"
        } : {
          flexBasis: `${I}%`,
          flexGrow: 0,
          flexShrink: 0,
          overflow: "auto"
        }, K = qr(C.min, 0), te = qr(C.max, 100), re = M < n.length - 1, F = !!n[M + 1]?.collapsible;
        return /* @__PURE__ */ z("div", { style: { display: "contents" }, children: [
          /* @__PURE__ */ z(
            "div",
            {
              role: "group",
              "aria-label": C.label ?? `Pane ${M + 1}`,
              className: hn.pane,
              style: R,
              "data-collapsed": T ? "true" : void 0,
              children: [
                T ? null : C.children,
                C.collapsible && !T ? /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    className: hn.collapseBtn,
                    "aria-label": `Collapse pane ${M + 1}`,
                    "aria-expanded": !T,
                    onClick: () => $(M),
                    children: f ? "◀" : "▲"
                  }
                ) : null,
                C.collapsible && T ? /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    className: hn.collapseBtn,
                    "aria-label": `Expand pane ${M + 1}`,
                    "aria-expanded": !T,
                    onClick: () => $(M),
                    children: f ? "▶" : "▼"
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
                className: hn.collapseBtnCollapsed,
                "aria-label": `Expand pane ${M + 1}`,
                "aria-expanded": "false",
                onClick: () => $(M),
                children: f ? "▶" : "▼"
              }
            )
          ) : null,
          re ? (
            // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- focusable separator with arrow-key resize (handleSeparatorKeyDown); pointer drag is the mouse equivalent
            /* @__PURE__ */ z(
              "div",
              {
                role: "separator",
                "aria-orientation": c,
                "aria-valuemin": K,
                "aria-valuemax": te,
                "aria-valuenow": Math.round(I),
                "aria-label": `Resize handle ${M + 1}`,
                tabIndex: T || _[M + 1] ? -1 : 0,
                className: [
                  hn.handle,
                  f ? hn.handleHorizontal : hn.handleVertical
                ].filter(Boolean).join(" "),
                onPointerDown: (H) => A(M, H),
                onPointerMove: L,
                onPointerUp: D,
                onKeyDown: (H) => S(M, H),
                children: [
                  /* @__PURE__ */ o("span", { className: hn.handleGrip, "aria-hidden": "true" }),
                  (C.collapsible || F) && /* @__PURE__ */ o(
                    "span",
                    {
                      className: hn.handleCollapseHint,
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
const s2 = "_root_1w3wd_1", a2 = "_list_1w3wd_5", l2 = "_vertical_1w3wd_14", i2 = "_horizontal_1w3wd_20", c2 = "_item_1w3wd_28", d2 = "_link_1w3wd_32", u2 = "_active_1w3wd_57", xr = {
  root: s2,
  list: a2,
  vertical: l2,
  horizontal: i2,
  item: c2,
  link: d2,
  active: u2
};
function _O({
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
  const c = t ?? n, f = r ?? a ?? "vertical", [p, g] = W(
    () => e[0]?.selector ?? null
  ), h = ae(p);
  we(() => {
    h.current = p;
  });
  const y = q(
    (_, v) => {
      if (g(_.selector), (i ?? d)?.({ text: _.text, selector: _.selector }), v) {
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
    let m = null;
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
      m = new IntersectionObserver((N) => {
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
        w && (m.observe(w), u.set(N.selector, w));
      }
    }
    return v === window ? (window.addEventListener("scroll", E, { passive: !0 }), b(), () => {
      window.removeEventListener("scroll", E), m?.disconnect();
    }) : (v.addEventListener("scroll", E, {
      passive: !0
    }), b(), () => {
      v.removeEventListener("scroll", E), m?.disconnect();
    });
  }, [e, c]), /* @__PURE__ */ o(
    "nav",
    {
      "aria-label": s,
      className: [xr.root, xr[f], l].filter(Boolean).join(" "),
      children: /* @__PURE__ */ o("ol", { className: xr.list, children: e.map((_) => {
        const v = _.selector === p;
        return /* @__PURE__ */ o("li", { className: xr.item, children: /* @__PURE__ */ o(
          "a",
          {
            href: _.selector.startsWith("#") || _.selector.startsWith(".") ? _.selector : `#${_.selector}`,
            className: [xr.link, v ? xr.active : null].filter(Boolean).join(" "),
            "aria-current": v ? "location" : void 0,
            onClick: (m) => {
              m.preventDefault();
              const u = document.querySelector(_.selector);
              y(_, u);
            },
            children: _.text
          }
        ) }, `${_.text}-${_.selector}`);
      }) })
    }
  );
}
const f2 = "_root_1bfit_1", p2 = "_viewport_1bfit_17", h2 = "_slide_1bfit_24", _2 = "_active_1bfit_33", m2 = "_arrow_1bfit_37", g2 = "_prev_1bfit_71", y2 = "_next_1bfit_75", b2 = "_pauseBtn_1bfit_79", x2 = "_indicators_1bfit_110", v2 = "_indicator_1bfit_110", w2 = "_indicatorActive_1bfit_145", _n = {
  root: f2,
  viewport: p2,
  slide: h2,
  active: _2,
  arrow: m2,
  prev: g2,
  next: y2,
  pauseBtn: b2,
  indicators: x2,
  indicator: v2,
  indicatorActive: w2
};
function mO({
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
  Change: _,
  ariaLabel: v = "Carousel",
  className: m
}) {
  const u = t ?? n, b = u !== void 0, [E, x] = W(() => Math.min(Math.max(0, u ?? r), Math.max(0, e.length - 1))), N = b ? u : E, w = e.length === 0 ? 0 : Math.min(Math.max(0, N), e.length - 1), $ = a ?? i ?? !1, k = d ?? s ?? 3e3, P = l ?? c ?? !0, A = f ?? p ?? !0, L = g ?? h ?? !0, [D, S] = W(!1), [C, M] = W(!1), T = D || C, I = ae(null), R = ct(), K = q(
    (ne) => {
      const ge = e.length === 0 ? 0 : (ne % e.length + e.length) % e.length;
      b || x(ge), (y ?? _)?.(ge);
    },
    [b, y, _, e.length]
  ), te = q(() => {
    K(w - 1);
  }, [K, w]), re = q(() => {
    K(w + 1);
  }, [K, w]), F = q(
    (ne) => {
      K(ne);
    },
    [K]
  ), H = To("(prefers-reduced-motion: reduce)");
  we(() => {
    if (!$ || T || H || e.length <= 1) return;
    const ne = setInterval(() => {
      K(w + 1);
    }, k);
    return () => clearInterval(ne);
  }, [
    $,
    T,
    H,
    k,
    w,
    K,
    e.length
  ]);
  const ce = (ne) => {
    e.length !== 0 && (ne.key === "ArrowLeft" ? (ne.preventDefault(), te()) : ne.key === "ArrowRight" ? (ne.preventDefault(), re()) : ne.key === "Home" ? (ne.preventDefault(), F(0)) : ne.key === "End" && (ne.preventDefault(), F(e.length - 1)));
  }, Y = () => {
    P && $ && M(!0);
  }, V = () => {
    P && $ && M(!1);
  }, X = () => {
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
        className: [_n.root, m].filter(Boolean).join(" "),
        onKeyDown: ce,
        onMouseEnter: Y,
        onMouseLeave: V,
        onFocusCapture: X,
        onBlurCapture: _e,
        children: [
          /* @__PURE__ */ o("div", { id: R, className: _n.viewport, children: e.map((ne, ge) => {
            const Z = ge === w;
            return /* @__PURE__ */ o(
              "div",
              {
                role: "group",
                "aria-roledescription": "slide",
                "aria-label": `Slide ${ge + 1} of ${e.length}`,
                "aria-hidden": Z ? void 0 : !0,
                hidden: !Z,
                className: [_n.slide, Z ? _n.active : null].filter(Boolean).join(" "),
                children: ne
              },
              ge
            );
          }) }),
          A && e.length > 1 ? /* @__PURE__ */ z(ot, { children: [
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: [_n.arrow, _n.prev].filter(Boolean).join(" "),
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
                className: [_n.arrow, _n.next].filter(Boolean).join(" "),
                "aria-label": "Next slide",
                "aria-controls": R,
                onClick: re,
                children: "›"
              }
            )
          ] }) : null,
          $ ? /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: _n.pauseBtn,
              "aria-label": D ? "Resume" : "Pause",
              "aria-pressed": D,
              onClick: () => S((ne) => !ne),
              children: D ? "▶" : "⏸"
            }
          ) : null,
          L && e.length > 1 ? /* @__PURE__ */ o(
            "div",
            {
              className: _n.indicators,
              role: "group",
              "aria-label": "Slide indicators",
              children: e.map((ne, ge) => {
                const Z = ge === w;
                return /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    className: [
                      _n.indicator,
                      Z ? _n.indicatorActive : null
                    ].filter(Boolean).join(" "),
                    "aria-label": `Go to slide ${ge + 1}`,
                    "aria-current": Z ? "true" : void 0,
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
const k2 = "_root_1aa5u_1", N2 = "_group_1aa5u_20", $2 = "_itemWrapper_1aa5u_30", S2 = "_treeitem_1aa5u_34", O2 = "_disabled_1aa5u_50", E2 = "_selected_1aa5u_60", T2 = "_caret_1aa5u_66", C2 = "_caretIcon_1aa5u_113", M2 = "_caretOpen_1aa5u_120", A2 = "_caretPlaceholder_1aa5u_124", D2 = "_label_1aa5u_130", I2 = "_loading_1aa5u_137", z2 = "_loadingRow_1aa5u_143", L2 = "_empty_1aa5u_149", P2 = "_checkbox_1aa5u_155", Pt = {
  root: k2,
  group: N2,
  itemWrapper: $2,
  treeitem: S2,
  disabled: O2,
  selected: E2,
  caret: T2,
  caretIcon: C2,
  caretOpen: M2,
  caretPlaceholder: A2,
  label: D2,
  loading: I2,
  loadingRow: z2,
  empty: L2,
  checkbox: P2
};
function R2({
  indeterminate: e,
  ...t
}) {
  const n = ae(null);
  return we(() => {
    n.current && (n.current.indeterminate = e ?? !1);
  }, [e]), /* @__PURE__ */ o("input", { ref: n, type: "checkbox", ...t });
}
function gO({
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
  defaultSelectedItems: _,
  onChange: v,
  Change: m,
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
  checkedKeys: C,
  defaultCheckedKeys: M,
  onCheckedChange: T,
  allowCheckChildren: I = !0,
  className: R
}) {
  const K = Se(() => e ?? t ?? [], [e, t]), te = n ?? r, re = a ?? i ?? "text", F = d ?? s ?? "id", H = l ?? c ?? "single", ce = L ?? D ?? "Tree", Y = N ?? w, V = $ ?? k ?? P ?? A, X = q(
    (ee) => {
      const de = ee[F];
      return de != null ? String(de) : String(ee.id ?? "");
    },
    [F]
  ), _e = q(
    (ee) => {
      const de = ee[re];
      if (de != null) return String(de);
      const me = ee.text;
      return me != null ? String(me) : "";
    },
    [re]
  ), ne = q(
    (ee) => {
      if (te) {
        const me = te(ee);
        if (me !== void 0) return me;
      }
      const de = ee.children;
      if (Array.isArray(de)) return de;
    },
    [te]
  ), ge = q(
    (ee) => {
      const de = /* @__PURE__ */ new Set(), me = ($e) => {
        for (const ke of $e) {
          const Ae = X(ke);
          ke.expanded && de.add(Ae);
          const Ye = ne(ke);
          Ye && Ye.length > 0 && me(Ye);
        }
      };
      return me(ee), de;
    },
    [X, ne]
  ), [Z, Oe] = W(
    () => ge(K)
  ), [le, De] = W(
    () => /* @__PURE__ */ new Map()
  ), [be, We] = W(() => /* @__PURE__ */ new Set()), Je = f ?? p, Ge = g ?? h, gt = H === "multiple" ? Ge !== void 0 : Je !== void 0, oe = q(() => {
    if (H === "multiple") {
      if (_ && _.length > 0)
        return new Set(_.map((me) => X(me)));
      const ee = /* @__PURE__ */ new Set(), de = (me) => {
        for (const $e of me) {
          $e.selected && ee.add(X($e));
          const ke = ne($e);
          ke && de(ke);
        }
      };
      return de(K), ee;
    } else {
      if (y) return /* @__PURE__ */ new Set([X(y)]);
      let ee = null;
      const de = (me) => {
        for (const $e of me) {
          if ($e.selected)
            return ee = X($e), !0;
          const ke = ne($e);
          if (ke && de(ke)) return !0;
        }
        return !1;
      };
      return de(K), ee ? /* @__PURE__ */ new Set([ee]) : /* @__PURE__ */ new Set();
    }
  }, [
    H,
    y,
    _,
    X,
    ne,
    K
  ]), [Ce, lt] = W(
    () => oe()
  ), ze = Se(() => {
    if (H === "multiple") {
      if (Ge !== void 0) {
        const ee = Ge;
        return ee ? new Set(ee.map((de) => X(de))) : /* @__PURE__ */ new Set();
      }
      return Ce;
    } else {
      if (Je !== void 0) {
        const ee = Je;
        return ee ? /* @__PURE__ */ new Set([X(ee)]) : /* @__PURE__ */ new Set();
      }
      return Ce;
    }
  }, [
    H,
    Ge,
    Je,
    Ce,
    X
  ]), st = q(
    (ee) => {
      let de;
      const me = ($e) => {
        for (const ke of $e) {
          if (X(ke) === ee)
            return de = ke, !0;
          const Ye = le.get(X(ke)) ?? ne(ke);
          if (Ye && me(Ye)) return !0;
        }
        return !1;
      };
      if (me(K), !de) {
        for (const $e of le.values())
          if (me($e)) break;
      }
      return de;
    },
    [K, le, X, ne]
  ), Xe = q(() => {
    const ee = /* @__PURE__ */ new Map(), de = (me) => {
      for (const $e of me) {
        const ke = X($e);
        ee.set(ke, $e);
        const Ye = le.get(ke) ?? ne($e);
        Ye && de(Ye);
      }
    };
    return de(K), ee;
  }, [K, le, X, ne]), Tt = q(
    (ee) => {
      const de = X(ee);
      if (!ee.disabled)
        if (H === "multiple") {
          const $e = new Set(ze);
          $e.has(de) ? $e.delete(de) : $e.add(de), gt || lt($e);
          const ke = v ?? m;
          if (ke) {
            const Ae = Xe(), Ye = [];
            for (const Fe of $e) {
              const dt = Ae.get(Fe) ?? st(Fe);
              dt && Ye.push(dt);
            }
            ke({ item: ee, selectedItems: Ye });
          }
        } else if (!ze.has(de) || ze.size !== 1 || !ze.has(de)) {
          gt || lt(/* @__PURE__ */ new Set([de]));
          const ke = v ?? m;
          ke && ke({ item: ee, selectedItem: ee });
        } else {
          const ke = v ?? m;
          ke && ke({ item: ee, selectedItem: ee });
        }
    },
    [
      X,
      H,
      ze,
      gt,
      v,
      m,
      Xe,
      st
    ]
  ), yt = q(
    async (ee) => {
      const de = X(ee);
      if (!!ee.disabled) return;
      const $e = Z.has(de), ke = u ?? b, Ae = E ?? x, Ye = ne(ee), dt = le.get(de) ?? Ye, je = !(dt !== void 0 && dt.length > 0) && Y != null;
      if ($e) {
        Oe((tt) => {
          const ut = new Set(tt);
          return ut.delete(de), ut;
        }), Ae?.({ item: ee });
        return;
      }
      if (je) {
        if (be.has(de)) return;
        We((tt) => {
          const ut = new Set(tt);
          return ut.add(de), ut;
        });
        try {
          const ut = await Y(ee);
          De((Qt) => {
            const At = new Map(Qt);
            return At.set(de, ut), At;
          }), Oe((Qt) => {
            const At = new Set(Qt);
            return At.add(de), At;
          }), ke?.({ item: ee });
        } catch {
        } finally {
          We((tt) => {
            const ut = new Set(tt);
            return ut.delete(de), ut;
          });
        }
        return;
      }
      Oe((tt) => {
        const ut = new Set(tt);
        return ut.add(de), ut;
      }), ke?.({ item: ee });
    },
    [
      X,
      Z,
      ne,
      le,
      Y,
      be,
      u,
      b,
      E,
      x
    ]
  ), it = Se(() => {
    const ee = /* @__PURE__ */ new Map(), de = /* @__PURE__ */ new Map(), me = /* @__PURE__ */ new Set(), $e = (ke, Ae) => {
      for (const Ye of ke) {
        const Fe = X(Ye);
        ee.has(Fe) || ee.set(Fe, []), de.set(Fe, Ae), Ye.disabled && me.add(Fe);
        const xt = le.get(Fe) ?? ne(Ye);
        xt && xt.length > 0 && (ee.set(
          Fe,
          xt.map((je) => X(je))
        ), $e(xt, Fe));
      }
    };
    return $e(K, null), { childrenOf: ee, parentOf: de, disabledKeys: me };
  }, [K, le, X, ne]), ft = q(
    (ee) => {
      const de = [], me = [...it.childrenOf.get(ee) ?? []];
      for (; me.length > 0; ) {
        const $e = me.pop();
        de.push($e), me.push(...it.childrenOf.get($e) ?? []);
      }
      return de;
    },
    [it]
  ), [Ve, Ct] = W(
    () => new Set(M ?? [])
  ), ie = Se(
    () => C !== void 0 ? new Set(C) : Ve,
    [C, Ve]
  ), Le = q(
    (ee) => {
      const de = it.disabledKeys;
      return ft(ee).filter((me) => !de.has(me));
    },
    [ft, it]
  ), wt = q(
    (ee) => {
      if (ie.has(ee)) return !0;
      if (!S || !I) return !1;
      const de = Le(ee);
      return de.length > 0 && de.every((me) => ie.has(me));
    },
    [ie, S, I, Le]
  ), Mt = q(
    (ee) => {
      if (!S || !I || ie.has(ee))
        return !1;
      const de = Le(ee);
      if (de.length === 0) return !1;
      const me = de.filter(($e) => ie.has($e)).length;
      return me > 0 && me < de.length;
    },
    [ie, S, I, Le]
  ), bt = q(
    (ee) => {
      if (!S || ee.disabled) return;
      const de = X(ee), me = new Set(ie);
      if (me.has(de) || wt(de)) {
        if (me.delete(de), I)
          for (const $e of Le(de)) me.delete($e);
      } else if (me.add(de), I)
        for (const $e of Le(de)) me.add($e);
      C === void 0 && Ct(me), T?.([...me]);
    },
    [
      S,
      I,
      C,
      ie,
      Le,
      X,
      wt,
      T
    ]
  ), j = Se(() => {
    const ee = [], de = (me, $e, ke) => {
      me.forEach((Ae, Ye) => {
        const Fe = X(Ae), dt = _e(Ae), xt = le.get(Fe) ?? ne(Ae);
        let je;
        le.has(Fe) ? je = le.get(Fe).length > 0 : xt !== void 0 ? je = xt.length > 0 : Y ? je = !0 : je = !1;
        const tt = Z.has(Fe), ut = !!Ae.disabled, Qt = me.length, At = Ye + 1;
        if (ee.push({
          item: Ae,
          key: Fe,
          text: dt,
          level: $e,
          posInSet: At,
          setSize: Qt,
          hasChildren: je,
          expanded: tt,
          parentKey: ke,
          disabled: ut
        }), je && tt) {
          const un = le.get(Fe) ?? xt;
          un && un.length > 0 && de(un, $e + 1, Fe);
        }
      });
    };
    return de(K, 1, null), ee;
  }, [
    K,
    X,
    _e,
    ne,
    le,
    Z,
    Y
  ]), [Q, ye] = W(
    () => j[0]?.key ?? null
  ), Ne = ae(""), pe = ae(null), U = ae(null), [he, Re] = W({
    key: Q,
    nodes: j
  });
  if (he.key !== Q || he.nodes !== j) {
    if (Re({ key: Q, nodes: j }), !Q && j.length > 0) {
      const ee = j[0];
      ee && ye(ee.key);
    } else if (Q && !j.some((ee) => ee.key === Q)) {
      const ee = j[0];
      ye(ee ? ee.key : null);
    }
  }
  we(() => {
    if (Q) {
      const ee = U.current?.querySelector(
        `[data-key="${CSS.escape(Q)}"]`
      );
      let de = null;
      ee || (de = U.current?.querySelector(
        `[data-key="${Q}"]`
      ) ?? null);
      const me = ee ?? de;
      me && document.activeElement !== me && U.current?.contains(document.activeElement) && me.focus();
    }
  }, [Q]);
  const Ie = q((ee) => {
    ye(ee), requestAnimationFrame(() => {
      const de = typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(ee) : ee;
      let me = U.current?.querySelector(
        `[data-key="${de}"]`
      );
      me || (me = U.current?.querySelector(`[data-key="${ee}"]`) ?? null), me?.focus();
    });
  }, []), It = q(
    (ee) => j.find((me) => me.key === ee)?.parentKey ?? null,
    [j]
  ), et = q(
    (ee) => {
      if (j.length === 0) return;
      const de = Q ? j.findIndex((ke) => ke.key === Q) : -1, me = de >= 0 ? j[de] : void 0;
      let $e = null;
      if (ee.key === "ArrowDown") {
        if (ee.preventDefault(), de === -1)
          $e = j[0]?.key ?? null;
        else {
          const ke = (de + 1) % j.length, Ae = j[ke];
          Ae && ($e = Ae.key);
        }
        $e && Ie($e);
        return;
      }
      if (ee.key === "ArrowUp") {
        if (ee.preventDefault(), de === -1) {
          const ke = j[j.length - 1];
          ke && ($e = ke.key);
        } else {
          const ke = (de - 1 + j.length) % j.length, Ae = j[ke];
          Ae && ($e = Ae.key);
        }
        $e && Ie($e);
        return;
      }
      if (ee.key === "ArrowRight") {
        if (ee.preventDefault(), !me) return;
        if (me.hasChildren && !me.expanded)
          yt(me.item);
        else if (me.hasChildren && me.expanded) {
          const ke = de + 1, Ae = j[ke];
          Ae && Ae.parentKey === me.key && Ie(Ae.key);
        }
        return;
      }
      if (ee.key === "ArrowLeft") {
        if (ee.preventDefault(), !me) return;
        if (me.hasChildren && me.expanded)
          yt(me.item);
        else {
          const ke = It(me.key);
          ke && Ie(ke);
        }
        return;
      }
      if (ee.key === "Home") {
        ee.preventDefault();
        const ke = j[0];
        ke && Ie(ke.key);
        return;
      }
      if (ee.key === "End") {
        ee.preventDefault();
        const ke = j[j.length - 1];
        ke && Ie(ke.key);
        return;
      }
      if (ee.key === "Enter" || ee.key === " ") {
        if (ee.key === " " && ee.target?.tagName === "INPUT" || (ee.preventDefault(), !me)) return;
        if (ee.key === " " && S) {
          const ke = st(me.key);
          ke && bt(ke);
          return;
        }
        Tt(me.item);
        return;
      }
      if (ee.key.length === 1 && /^[a-zA-Z0-9]$/.test(ee.key)) {
        ee.preventDefault();
        const ke = (Ne.current + ee.key).toLowerCase();
        Ne.current = ke, pe.current && clearTimeout(pe.current), pe.current = setTimeout(() => {
          Ne.current = "";
        }, 500);
        const Ae = de >= 0 ? de + 1 : 0, dt = [...j, ...j].slice(Ae, Ae + j.length).find((xt) => xt.text.toLowerCase().startsWith(ke));
        dt && Ie(dt.key);
        return;
      }
    },
    [
      j,
      Q,
      Ie,
      yt,
      Tt,
      It,
      S,
      bt,
      st
    ]
  ), gn = q(() => {
    if (!Q && j.length > 0) {
      const ee = j[0];
      ee && ye(ee.key);
    }
  }, [Q, j]), $n = (ee, de, me) => /* @__PURE__ */ o("ul", { role: "group", className: Pt.group, children: ee.map(($e, ke) => {
    const Ae = X($e), Ye = _e($e), Fe = le.get(Ae) ?? ne($e);
    let dt;
    le.has(Ae) ? dt = le.get(Ae).length > 0 : Fe !== void 0 ? dt = Fe.length > 0 : Y ? dt = !0 : dt = !1;
    const xt = Z.has(Ae), je = ze.has(Ae), tt = !!$e.disabled, ut = be.has(Ae), Qt = Q === Ae, At = ee.length, un = ke + 1, Jn = V ? V($e) : Ye, Qn = S ? {
      checked: wt(Ae),
      indeterminate: Mt(Ae)
    } : null;
    return /* @__PURE__ */ z("li", { role: "none", className: Pt.itemWrapper, children: [
      /* @__PURE__ */ z(
        "div",
        {
          role: "treeitem",
          "data-key": Ae,
          tabIndex: Qt ? 0 : -1,
          "aria-expanded": dt ? xt : void 0,
          "aria-selected": je,
          "aria-level": de,
          "aria-setsize": At,
          "aria-posinset": un,
          "aria-disabled": tt || void 0,
          "aria-busy": ut || void 0,
          className: [
            Pt.treeitem,
            je ? Pt.selected : null,
            tt ? Pt.disabled : null,
            Qt ? Pt.focused : null
          ].filter(Boolean).join(" "),
          onClick: () => {
            Ie(Ae), tt || Tt($e);
          },
          onFocus: () => ye(Ae),
          children: [
            S ? /* @__PURE__ */ o(
              R2,
              {
                className: Pt.checkbox,
                checked: Qn?.checked ?? !1,
                indeterminate: Qn?.indeterminate ?? !1,
                disabled: tt,
                "aria-label": `Select ${Ye}`,
                onClick: (Un) => Un.stopPropagation(),
                onChange: () => bt($e)
              }
            ) : null,
            dt ? /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: Pt.caret,
                "aria-label": `${xt ? "Collapse" : "Expand"} ${Ye}`,
                "aria-expanded": xt,
                tabIndex: -1,
                disabled: tt,
                onClick: (Un) => {
                  Un.stopPropagation(), Ie(Ae), yt($e);
                },
                children: /* @__PURE__ */ o(
                  "span",
                  {
                    "aria-hidden": "true",
                    className: [
                      Pt.caretIcon,
                      xt ? Pt.caretOpen : null
                    ].filter(Boolean).join(" "),
                    children: /* @__PURE__ */ o(Te, { icon: "chevron_right", size: 10 })
                  }
                )
              }
            ) : /* @__PURE__ */ o(
              "span",
              {
                className: Pt.caretPlaceholder,
                "aria-hidden": "true"
              }
            ),
            /* @__PURE__ */ o("span", { className: Pt.label, children: Jn }),
            ut ? /* @__PURE__ */ o("span", { className: Pt.loading, "aria-hidden": "true", children: "…" }) : null
          ]
        }
      ),
      dt && xt ? ut ? /* @__PURE__ */ o("div", { className: Pt.loadingRow, "aria-busy": "true", children: "Loading…" }) : Fe && Fe.length > 0 ? $n(Fe, de + 1) : le.has(Ae) && le.get(Ae).length > 0 ? $n(
        le.get(Ae),
        de + 1
      ) : (Fe && Fe.length === 0, null) : null
    ] }, Ae);
  }) });
  return /* @__PURE__ */ o(
    "div",
    {
      ref: U,
      role: "tree",
      "aria-label": ce,
      "aria-multiselectable": H === "multiple" || void 0,
      tabIndex: 0,
      className: [Pt.root, R].filter(Boolean).join(" "),
      onKeyDown: et,
      onFocus: gn,
      children: K.length === 0 ? /* @__PURE__ */ o("div", { className: Pt.empty, children: "No items" }) : $n(K, 1)
    }
  );
}
const j2 = "_root_10fdq_1", B2 = "_panel_10fdq_8", F2 = "_header_10fdq_19", H2 = "_listbox_10fdq_28", U2 = "_option_10fdq_42", q2 = "_disabled_10fdq_57", W2 = "_active_10fdq_66", K2 = "_selected_10fdq_70", G2 = "_empty_10fdq_86", V2 = "_controls_10fdq_93", Y2 = "_reorder_10fdq_102", X2 = "_btn_10fdq_110", rt = {
  root: j2,
  panel: B2,
  header: F2,
  listbox: H2,
  option: U2,
  disabled: q2,
  active: W2,
  selected: K2,
  empty: G2,
  controls: V2,
  reorder: Y2,
  btn: X2
};
function Rt(e, t) {
  const n = e[t];
  return n != null ? String(n) : String(e.id ?? "");
}
function mo(e) {
  const t = e.text;
  return t != null ? String(t) : String(e.id ?? "");
}
function yO({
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
  KeyProperty: _,
  onMove: v,
  Move: m,
  ariaLabel: u,
  AriaLabel: b,
  className: E
}) {
  const x = y ?? _ ?? "id", N = u ?? b ?? "PickList", w = e ?? t ?? a ?? i ?? l ?? c ?? [], $ = n ?? r ?? d ?? s ?? [], [k, P] = W(() => [
    ...w
  ]), [A, L] = W(() => [
    ...$
  ]), D = e ?? t ?? a ?? i ?? l ?? c, [S, C] = W(D);
  D !== S && (C(D), D !== void 0 && P([...D]));
  const M = n ?? r ?? d ?? s, [T, I] = W(M);
  M !== T && (I(M), M !== void 0 && L([...M]));
  const [R, K] = W(
    () => /* @__PURE__ */ new Set()
  ), [te, re] = W(
    () => /* @__PURE__ */ new Set()
  ), [F, H] = W(() => {
    const j = w.findIndex((Q) => !Q.disabled);
    return j >= 0 ? j : 0;
  }), [ce, Y] = W(() => {
    const j = $.findIndex((Q) => !Q.disabled);
    return j >= 0 ? j : 0;
  }), V = Se(
    () => k.map((j, Q) => j.disabled ? -1 : Q).filter((j) => j >= 0),
    [k]
  ), X = Se(
    () => A.map((j, Q) => j.disabled ? -1 : Q).filter((j) => j >= 0),
    [A]
  ), _e = {
    active: F,
    len: k.length,
    idxs: V
  }, [ne, ge] = W(_e);
  if (ne.active !== _e.active || ne.len !== _e.len || ne.idxs !== _e.idxs) {
    if (ge(_e), F >= k.length) {
      const j = V[V.length - 1];
      H(j ?? 0);
    } else if (k.length > 0 && V.length > 0 && !V.includes(F)) {
      const j = V[0];
      j !== void 0 && H(j);
    }
  }
  const Z = {
    active: ce,
    len: A.length,
    idxs: X
  }, [Oe, le] = W(Z);
  if (Oe.active !== Z.active || Oe.len !== Z.len || Oe.idxs !== Z.idxs) {
    if (le(Z), ce >= A.length) {
      const j = X[X.length - 1];
      Y(j ?? 0);
    } else if (A.length > 0 && X.length > 0 && !X.includes(ce)) {
      const j = X[0];
      j !== void 0 && Y(j);
    }
  }
  const [De, be] = W({
    items: k,
    key: x
  });
  (De.items !== k || De.key !== x) && (be({ items: k, key: x }), K((j) => {
    const Q = /* @__PURE__ */ new Set();
    for (const ye of j)
      k.some(
        (pe) => Rt(pe, x) === ye && !pe.disabled
      ) && Q.add(ye);
    return Q.size === j.size ? j : Q;
  }));
  const [We, Je] = W({
    items: A,
    key: x
  });
  (We.items !== A || We.key !== x) && (Je({ items: A, key: x }), re((j) => {
    const Q = /* @__PURE__ */ new Set();
    for (const ye of j)
      A.some(
        (pe) => Rt(pe, x) === ye && !pe.disabled
      ) && Q.add(ye);
    return Q.size === j.size ? j : Q;
  }));
  const Ge = q(
    (j) => {
      (f ?? p)?.(j);
    },
    [f, p]
  ), Qe = q(
    (j) => {
      (g ?? h)?.(j);
    },
    [g, h]
  ), He = q(
    (j) => {
      (v ?? m)?.(j);
    },
    [v, m]
  ), gt = q(
    (j) => {
      const Q = k[j];
      if (!Q || Q.disabled) return;
      const ye = Rt(Q, x);
      K((Ne) => {
        const pe = new Set(Ne);
        return pe.has(ye) ? pe.delete(ye) : pe.add(ye), pe;
      }), H(j);
    },
    [k, x]
  ), oe = q(
    (j) => {
      const Q = A[j];
      if (!Q || Q.disabled) return;
      const ye = Rt(Q, x);
      re((Ne) => {
        const pe = new Set(Ne);
        return pe.has(ye) ? pe.delete(ye) : pe.add(ye), pe;
      }), Y(j);
    },
    [A, x]
  ), Ce = q(() => {
    const j = [], Q = [];
    for (const U of k) {
      const he = Rt(U, x);
      R.has(he) && !U.disabled ? j.push(U) : Q.push(U);
    }
    if (j.length === 0) return;
    const ye = Q, Ne = [...A, ...j];
    P(ye), L(Ne), K(/* @__PURE__ */ new Set());
    const pe = new Set(j.map((U) => Rt(U, x)));
    re(pe), Ge(ye), Qe(Ne), He({
      source: ye,
      target: Ne,
      moved: j,
      direction: "toTarget"
    });
  }, [
    k,
    A,
    R,
    x,
    Ge,
    Qe,
    He
  ]), lt = q(() => {
    const j = [], Q = [];
    for (const U of A) {
      const he = Rt(U, x);
      te.has(he) && !U.disabled ? j.push(U) : Q.push(U);
    }
    if (j.length === 0) return;
    const ye = Q, Ne = [...k, ...j];
    L(ye), P(Ne), re(/* @__PURE__ */ new Set());
    const pe = new Set(j.map((U) => Rt(U, x)));
    K(pe), Ge(Ne), Qe(ye), He({
      source: Ne,
      target: ye,
      moved: j,
      direction: "toSource"
    });
  }, [
    k,
    A,
    te,
    x,
    Ge,
    Qe,
    He
  ]), ze = q(() => {
    const j = k.filter((Ne) => !Ne.disabled);
    if (j.length === 0) return;
    const Q = k.filter((Ne) => !!Ne.disabled), ye = [...A, ...j];
    P(Q), L(ye), K(/* @__PURE__ */ new Set()), Ge(Q), Qe(ye), He({
      source: Q,
      target: ye,
      moved: j,
      direction: "allToTarget"
    });
  }, [k, A, Ge, Qe, He]), st = q(() => {
    const j = A.filter((Ne) => !Ne.disabled);
    if (j.length === 0) return;
    const Q = A.filter((Ne) => !!Ne.disabled), ye = [...k, ...j];
    L(Q), P(ye), re(/* @__PURE__ */ new Set()), Ge(ye), Qe(Q), He({
      source: ye,
      target: Q,
      moved: j,
      direction: "allToSource"
    });
  }, [k, A, Ge, Qe, He]), Xe = q(() => {
    if (te.size === 0) return;
    const j = [...A], Q = te, ye = [];
    for (let pe = 1; pe < j.length; pe++) {
      const U = j[pe], he = j[pe - 1];
      if (!U || !he) continue;
      const Re = Rt(U, x), Ie = Rt(he, x);
      Q.has(Re) && !Q.has(Ie) && !U.disabled && !he.disabled && (j[pe - 1] = U, j[pe] = he, ye.push(U));
    }
    if (ye.length === 0) return;
    L(j), Qe(j), He({ source: k, target: j, moved: ye, direction: "up" });
    const Ne = Array.from(Q)[0];
    if (Ne) {
      const pe = j.findIndex(
        (U) => Rt(U, x) === Ne
      );
      pe >= 0 && Y(pe);
    }
  }, [
    A,
    te,
    x,
    k,
    Qe,
    He
  ]), Tt = q(() => {
    if (te.size === 0) return;
    const j = [...A], Q = te, ye = [];
    for (let pe = j.length - 2; pe >= 0; pe--) {
      const U = j[pe], he = j[pe + 1];
      if (!U || !he) continue;
      const Re = Rt(U, x), Ie = Rt(he, x);
      Q.has(Re) && !Q.has(Ie) && !U.disabled && !he.disabled && (j[pe] = he, j[pe + 1] = U, ye.push(U));
    }
    if (ye.length === 0) return;
    L(j), Qe(j), He({ source: k, target: j, moved: ye, direction: "down" });
    const Ne = Array.from(Q)[0];
    if (Ne) {
      const pe = j.findIndex(
        (U) => Rt(U, x) === Ne
      );
      pe >= 0 && Y(pe);
    }
  }, [
    A,
    te,
    x,
    k,
    Qe,
    He
  ]), yt = R.size > 0, it = te.size > 0, ft = ae(""), Ve = ae(
    null
  ), Ct = ae(""), ie = ae(
    null
  ), Le = q(
    (j) => {
      if (k.length === 0) return;
      const Q = V;
      if (Q.length === 0) return;
      const ye = Q.includes(F) ? F : Q[0] ?? 0;
      let Ne = -1;
      if (j.key === "ArrowDown") {
        j.preventDefault();
        const pe = Q.indexOf(ye);
        Ne = Q[(pe + 1) % Q.length] ?? Q[0] ?? 0;
      } else if (j.key === "ArrowUp") {
        j.preventDefault();
        const pe = Q.indexOf(ye);
        Ne = Q[(pe - 1 + Q.length) % Q.length] ?? Q[0] ?? 0;
      } else if (j.key === "Home")
        j.preventDefault(), Ne = Q[0] ?? 0;
      else if (j.key === "End")
        j.preventDefault(), Ne = Q[Q.length - 1] ?? 0;
      else if (j.key === "Enter" || j.key === " ") {
        j.preventDefault(), gt(ye);
        return;
      } else if (/^[a-zA-Z0-9]$/.test(j.key)) {
        j.preventDefault();
        const pe = (ft.current + j.key).toLowerCase();
        ft.current = pe, Ve.current && clearTimeout(Ve.current), Ve.current = setTimeout(() => {
          ft.current = "";
        }, 500);
        const U = [...Q, ...Q], he = Q.indexOf(ye) + 1, Re = U.slice(he).find(
          (Ie) => mo(k[Ie]).toLowerCase().startsWith(pe)
        );
        Re != null && H(Re);
        return;
      }
      Ne >= 0 && H(Ne);
    },
    [k, V, F, gt]
  ), wt = q(
    (j) => {
      if (A.length === 0) return;
      const Q = X;
      if (Q.length === 0) return;
      const ye = Q.includes(ce) ? ce : Q[0] ?? 0;
      let Ne = -1;
      if (j.key === "ArrowDown") {
        j.preventDefault();
        const pe = Q.indexOf(ye);
        Ne = Q[(pe + 1) % Q.length] ?? Q[0] ?? 0;
      } else if (j.key === "ArrowUp") {
        j.preventDefault();
        const pe = Q.indexOf(ye);
        Ne = Q[(pe - 1 + Q.length) % Q.length] ?? Q[0] ?? 0;
      } else if (j.key === "Home")
        j.preventDefault(), Ne = Q[0] ?? 0;
      else if (j.key === "End")
        j.preventDefault(), Ne = Q[Q.length - 1] ?? 0;
      else if (j.key === "Enter" || j.key === " ") {
        j.preventDefault(), oe(ye);
        return;
      } else if (/^[a-zA-Z0-9]$/.test(j.key)) {
        j.preventDefault();
        const pe = (Ct.current + j.key).toLowerCase();
        Ct.current = pe, ie.current && clearTimeout(ie.current), ie.current = setTimeout(() => {
          Ct.current = "";
        }, 500);
        const U = [...Q, ...Q], he = Q.indexOf(ye) + 1, Re = U.slice(he).find(
          (Ie) => mo(A[Ie]).toLowerCase().startsWith(pe)
        );
        Re != null && Y(Re);
        return;
      }
      Ne >= 0 && Y(Ne);
    },
    [A, X, ce, oe]
  ), Mt = ae(null), bt = ae(null);
  return /* @__PURE__ */ z(
    "div",
    {
      className: [rt.root, E].filter(Boolean).join(" "),
      "aria-label": N,
      children: [
        /* @__PURE__ */ z("div", { className: rt.panel, children: [
          /* @__PURE__ */ o("div", { className: rt.header, children: "Source" }),
          /* @__PURE__ */ o(
            "div",
            {
              ref: Mt,
              role: "listbox",
              "aria-label": "Source",
              "aria-multiselectable": "true",
              tabIndex: 0,
              className: rt.listbox,
              onKeyDown: Le,
              children: k.length === 0 ? (
                // Disabled option, not static text: a bare placeholder inside
                // role="listbox" fails aria-required-children, while hiding it
                // (aria-hidden) strands AT users without an empty-state hint.
                /* @__PURE__ */ o(
                  "div",
                  {
                    className: rt.empty,
                    role: "option",
                    "aria-selected": !1,
                    "aria-disabled": !0,
                    children: "No items"
                  }
                )
              ) : k.map((j, Q) => {
                const ye = Rt(j, x), Ne = R.has(ye), pe = Q === F, U = !!j.disabled;
                return (
                  // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- Enter/Space handled by handleSourceKeyDown on the list container
                  /* @__PURE__ */ o(
                    "div",
                    {
                      role: "option",
                      "aria-selected": Ne,
                      "aria-disabled": U || void 0,
                      tabIndex: -1,
                      "data-active": pe || void 0,
                      className: [
                        rt.option,
                        Ne ? rt.selected : null,
                        pe ? rt.active : null,
                        U ? rt.disabled : null
                      ].filter(Boolean).join(" "),
                      onClick: () => gt(Q),
                      children: mo(j)
                    },
                    ye
                  )
                );
              })
            }
          )
        ] }),
        /* @__PURE__ */ z("div", { className: rt.controls, children: [
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: rt.btn,
              "aria-label": "Move selected to target",
              "aria-disabled": !yt || void 0,
              disabled: !yt,
              onClick: Ce,
              children: "›"
            }
          ),
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: rt.btn,
              "aria-label": "Move all to target",
              "aria-disabled": k.filter((j) => !j.disabled).length === 0 || void 0,
              disabled: k.filter((j) => !j.disabled).length === 0,
              onClick: ze,
              children: "»"
            }
          ),
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: rt.btn,
              "aria-label": "Move all",
              "aria-disabled": k.filter((j) => !j.disabled).length === 0 || void 0,
              disabled: k.filter((j) => !j.disabled).length === 0,
              onClick: ze,
              children: "»"
            }
          ),
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: rt.btn,
              "aria-label": "Move selected to source",
              "aria-disabled": !it || void 0,
              disabled: !it,
              onClick: lt,
              children: "‹"
            }
          ),
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: rt.btn,
              "aria-label": "Move all to source",
              "aria-disabled": A.filter((j) => !j.disabled).length === 0 || void 0,
              disabled: A.filter((j) => !j.disabled).length === 0,
              onClick: st,
              children: "«"
            }
          )
        ] }),
        /* @__PURE__ */ z("div", { className: rt.panel, children: [
          /* @__PURE__ */ o("div", { className: rt.header, children: "Target" }),
          /* @__PURE__ */ o(
            "div",
            {
              ref: bt,
              role: "listbox",
              "aria-label": "Target",
              "aria-multiselectable": "true",
              tabIndex: 0,
              className: rt.listbox,
              onKeyDown: wt,
              children: A.length === 0 ? (
                // Disabled option, not static text: a bare placeholder inside
                // role="listbox" fails aria-required-children, while hiding it
                // (aria-hidden) strands AT users without an empty-state hint.
                /* @__PURE__ */ o(
                  "div",
                  {
                    className: rt.empty,
                    role: "option",
                    "aria-selected": !1,
                    "aria-disabled": !0,
                    children: "No items"
                  }
                )
              ) : A.map((j, Q) => {
                const ye = Rt(j, x), Ne = te.has(ye), pe = Q === ce, U = !!j.disabled;
                return (
                  // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- Enter/Space handled by handleTargetKeyDown on the list container
                  /* @__PURE__ */ o(
                    "div",
                    {
                      role: "option",
                      "aria-selected": Ne,
                      "aria-disabled": U || void 0,
                      tabIndex: -1,
                      "data-active": pe || void 0,
                      className: [
                        rt.option,
                        Ne ? rt.selected : null,
                        pe ? rt.active : null,
                        U ? rt.disabled : null
                      ].filter(Boolean).join(" "),
                      onClick: () => oe(Q),
                      children: mo(j)
                    },
                    ye
                  )
                );
              })
            }
          ),
          /* @__PURE__ */ z("div", { className: rt.reorder, children: [
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: rt.btn,
                "aria-label": "Move up",
                "aria-disabled": !it || void 0,
                disabled: !it,
                onClick: Xe,
                children: /* @__PURE__ */ o(Te, { icon: "keyboard_arrow_up", size: "sm" })
              }
            ),
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: rt.btn,
                "aria-label": "Move down",
                "aria-disabled": !it || void 0,
                disabled: !it,
                onClick: Tt,
                children: /* @__PURE__ */ o(Te, { icon: "keyboard_arrow_down", size: "sm" })
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const Z2 = "_root_1qxsp_1", J2 = "_header_1qxsp_8", Q2 = "_title_1qxsp_15", eN = "_navBtn_1qxsp_20", tN = "_resources_1qxsp_39", nN = "_resource_1qxsp_39", rN = "_grid_1qxsp_50", oN = "_timeCol_1qxsp_55", sN = "_timeCell_1qxsp_61", aN = "_dayCol_1qxsp_66", lN = "_dayHeader_1qxsp_73", iN = "_slot_1qxsp_81", cN = "_event_1qxsp_91", Yt = {
  root: Z2,
  header: J2,
  title: Q2,
  navBtn: eN,
  resources: tN,
  resource: nN,
  grid: rN,
  timeCol: oN,
  timeCell: sN,
  dayCol: aN,
  dayHeader: lN,
  slot: iN,
  event: cN
};
function Na(e) {
  return e.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
function bO({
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
  const [c, f] = W(
    n ?? /* @__PURE__ */ new Date()
  ), p = n ?? c, g = (_) => {
    n || f(_), r?.(_);
  }, h = t === "day" ? [p] : t === "week" ? Array.from({ length: 7 }, (_, v) => {
    const m = new Date(p);
    return m.setDate(p.getDate() - p.getDay() + v), m;
  }) : Array.from({ length: 30 }, (_, v) => {
    const m = new Date(p);
    return m.setDate(1 + v), m;
  }), y = Array.from({ length: 12 }, (_, v) => 8 + v);
  return /* @__PURE__ */ z(
    "div",
    {
      className: [Yt.root, l].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      children: [
        /* @__PURE__ */ z("div", { className: Yt.header, children: [
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: Yt.navBtn,
              "aria-label": "Previous",
              onClick: () => {
                const _ = new Date(p);
                _.setDate(_.getDate() - 7), g(_);
              },
              children: "‹"
            }
          ),
          /* @__PURE__ */ o("span", { className: Yt.title, children: p.toLocaleDateString() }),
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: Yt.navBtn,
              "aria-label": "Next",
              onClick: () => {
                const _ = new Date(p);
                _.setDate(_.getDate() + 7), g(_);
              },
              children: "›"
            }
          )
        ] }),
        a && /* @__PURE__ */ o("div", { className: Yt.resources, children: a.map((_) => /* @__PURE__ */ o("div", { className: Yt.resource, children: _.name }, _.id)) }),
        /* @__PURE__ */ z("div", { className: Yt.grid, role: "presentation", children: [
          /* @__PURE__ */ o("div", { className: Yt.timeCol, role: "presentation", children: y.map((_) => /* @__PURE__ */ z("div", { className: Yt.timeCell, children: [
            _,
            ":00"
          ] }, _)) }),
          h.map((_) => (
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- day-level create affordance for the pointer; hour slots refine it and event buttons inside are the keyboard path
            /* @__PURE__ */ z(
              "div",
              {
                className: Yt.dayCol,
                role: "group",
                title: _.toLocaleDateString(),
                onClick: () => d?.({ date: _ }),
                "aria-label": _.toLocaleDateString(),
                children: [
                  /* @__PURE__ */ o("div", { className: Yt.dayHeader, children: _.toLocaleDateString(void 0, {
                    weekday: "short",
                    month: "short",
                    day: "numeric"
                  }) }),
                  y.map((v) => (
                    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- hour slots refine the day-column click for the mouse; event buttons inside are native buttons
                    /* @__PURE__ */ o(
                      "div",
                      {
                        className: Yt.slot,
                        tabIndex: -1,
                        onClick: (m) => {
                          m.stopPropagation();
                          const u = new Date(_);
                          u.setHours(v), d?.({ date: u });
                        }
                      },
                      v
                    )
                  )),
                  e.filter((v) => v.start.toDateString() === _.toDateString()).map((v) => /* @__PURE__ */ o(
                    "button",
                    {
                      type: "button",
                      className: Yt.event,
                      "aria-label": `${v.title} ${Na(v.start)} - ${Na(v.end)}`,
                      "aria-pressed": !1,
                      onClick: () => i?.({ event: v }),
                      children: v.title
                    },
                    v.id
                  ))
                ]
              },
              _.toISOString()
            )
          ))
        ] })
      ]
    }
  );
}
const dN = "_root_dj5ne_1", uN = "_header_dj5ne_8", fN = "_headerCell_dj5ne_15", pN = "_timeline_dj5ne_21", hN = "_row_dj5ne_26", _N = "_taskName_dj5ne_32", mN = "_timelineCell_dj5ne_37", gN = "_bar_dj5ne_43", yN = "_progress_dj5ne_56", bN = "_dep_dj5ne_61", Mn = {
  root: dN,
  header: uN,
  headerCell: fN,
  timeline: pN,
  row: hN,
  taskName: _N,
  timelineCell: mN,
  bar: gN,
  progress: yN,
  dep: bN
};
function xO({
  tasks: e,
  view: t = "week",
  onTaskClick: n,
  ariaLabel: r = "Gantt",
  className: a
}) {
  const [i, d] = W(null);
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
const xN = "_root_4b64f_1", vN = "_fields_4b64f_6", wN = "_chip_4b64f_13", kN = "_table_4b64f_35", NN = "_totalRow_4b64f_55", $N = "_total_4b64f_55", vr = {
  root: xN,
  fields: vN,
  chip: wN,
  table: kN,
  totalRow: NN,
  total: $N
}, SN = {
  Sum: (e) => e.reduce((t, n) => t + n, 0),
  Average: (e) => e.length ? e.reduce((t, n) => t + n, 0) / e.length : 0,
  Count: (e) => e.length,
  Min: (e) => Math.min(...e),
  Max: (e) => Math.max(...e),
  First: (e) => e[0] ?? 0,
  Last: (e) => e[e.length - 1] ?? 0
};
function ON(e) {
  return Number.isInteger(e) ? String(e) : e.toFixed(2);
}
function vO({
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
  ), _ = (u, b) => {
    if (b.aggregate === "Count") return u.length;
    const E = u.map((x) => Number(x[b.property])).filter((x) => !Number.isNaN(x));
    return E.length ? SN[b.aggregate](E) : 0;
  }, v = (u) => {
    const b = c.length > 1;
    return c.map((E) => {
      const x = ON(_(u, E));
      return b ? `${x} (${E.aggregate})` : x;
    }).join(", ");
  }, m = (u, b, E, x) => /* @__PURE__ */ z(
    "button",
    {
      type: "button",
      className: vr.chip,
      "aria-label": `Remove ${u} field ${E}`,
      onClick: () => f(u, b, x),
      children: [
        E,
        x ? ` (${x})` : ""
      ]
    },
    `${u}-${E}-${x ?? ""}`
  );
  return /* @__PURE__ */ z("div", { className: [vr.root, d].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ z("div", { className: vr.fields, children: [
      s.map((u) => m("row", u.property, u.title ?? u.property)),
      l.map((u) => m("col", u.property, u.title ?? u.property)),
      c.map(
        (u) => m("agg", u.property, u.title ?? u.property, u.aggregate)
      )
    ] }),
    /* @__PURE__ */ z("table", { className: vr.table, role: "grid", "aria-label": i, children: [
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
          /* @__PURE__ */ o("td", { className: vr.total, children: c.length ? v(y(u)) : "" })
        ] }, u)),
        /* @__PURE__ */ z("tr", { className: vr.totalRow, children: [
          /* @__PURE__ */ o("th", { scope: "row", children: "Total" }),
          h.map((u) => /* @__PURE__ */ o("td", { children: c.length ? v(y(void 0, u)) : "" }, u)),
          /* @__PURE__ */ o("td", { children: c.length ? v(e) : "" })
        ] })
      ] })
    ] })
  ] });
}
const EN = "_root_1r7co_1", TN = "_reverse_1r7co_10", CN = "_item_1r7co_14", MN = "_marker_1r7co_35", AN = "_body_1r7co_46", DN = "_label_1r7co_50", IN = "_content_1r7co_56", ar = {
  root: EN,
  reverse: TN,
  item: CN,
  marker: MN,
  body: AN,
  label: DN,
  content: IN
};
function wO({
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
const zN = "_root_rm4d8_1", LN = "_header_rm4d8_13", PN = "_headCell_rm4d8_22", RN = "_row_rm4d8_32", jN = "_cell_rm4d8_37", Wr = {
  root: zN,
  header: LN,
  headCell: PN,
  row: RN,
  cell: jN
};
function kO({
  count: e,
  rowHeight: t = 40,
  height: n = 320,
  loadData: r,
  columns: a = [],
  ariaLabel: i = "Virtual grid",
  className: d
}) {
  const [s, l] = W(
    /* @__PURE__ */ new Map()
  ), [c, f] = W(0), p = ae(/* @__PURE__ */ new Set()), g = Math.ceil(n / t), h = Math.max(0, Math.floor(c / t) - 3), y = Math.min(e, h + g + 6), _ = q(
    (m, u) => {
      let b = !1;
      for (let E = m; E < u; E++)
        !s.has(E) && !p.current.has(E) && (b = !0);
      if (b) {
        for (let E = m; E < u; E++) p.current.add(E);
        r({ skip: m, top: u }).then((E) => {
          l((x) => {
            const N = new Map(x);
            return E.forEach((w, $) => N.set(m + $, w)), N;
          });
          for (let x = m; x < u; x++) p.current.delete(x);
        });
      }
    },
    [s, r]
  );
  we(() => {
    _(h, y);
  }, [h, y, _]);
  const v = [];
  for (let m = h; m < y; m++) {
    const u = s.get(m) ?? {};
    v.push(
      /* @__PURE__ */ o(
        "div",
        {
          className: Wr.row,
          role: "row",
          style: { height: t },
          children: a.map((b) => /* @__PURE__ */ o(
            "div",
            {
              role: "gridcell",
              className: Wr.cell,
              style: b.width ? { width: b.width } : void 0,
              children: String(u[b.property] ?? "")
            },
            b.property
          ))
        },
        m
      )
    );
  }
  return /* @__PURE__ */ z(
    "div",
    {
      className: [Wr.root, d].filter(Boolean).join(" "),
      role: "grid",
      "aria-label": i,
      "aria-rowcount": e,
      tabIndex: 0,
      style: { height: n },
      onScroll: (m) => f(m.target.scrollTop),
      onKeyDown: (m) => {
        const u = m.currentTarget;
        m.key === "ArrowDown" ? (m.preventDefault(), u.scrollTop += t) : m.key === "ArrowUp" ? (m.preventDefault(), u.scrollTop -= t) : m.key === "PageDown" ? (m.preventDefault(), u.scrollTop += n) : m.key === "PageUp" && (m.preventDefault(), u.scrollTop -= n);
      },
      children: [
        /* @__PURE__ */ o("div", { style: { height: h * t }, "aria-hidden": "true" }),
        /* @__PURE__ */ o("div", { className: Wr.header, role: "row", children: a.map((m) => /* @__PURE__ */ o(
          "div",
          {
            role: "columnheader",
            className: Wr.headCell,
            style: {
              height: t,
              ...m.width ? { width: m.width } : {}
            },
            children: m.title ?? m.property
          },
          m.property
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
var Nn;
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
          const _ = this.getPenaltyScore();
          _ < h && (f = y, h = _), this.applyMask(y);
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
      let _ = [];
      for (const u of s) {
        n(u.mode.modeBits, 4, _), n(u.numChars, u.mode.numCharCountBits(h), _);
        for (const b of u.getData()) _.push(b);
      }
      a(_.length == y);
      const v = t.getNumDataCodewords(h, l) * 8;
      a(_.length <= v), n(0, Math.min(4, v - _.length), _), n(0, (8 - _.length % 8) % 8, _), a(_.length % 8 == 0);
      for (let u = 236; _.length < v; u ^= 253)
        n(u, 8, _);
      let m = [];
      for (; m.length * 8 < _.length; ) m.push(0);
      return _.forEach(
        (u, b) => m[b >>> 3] |= u << 7 - (b & 7)
      ), new t(h, l, m, p);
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
      let _ = [];
      const v = t.reedSolomonComputeDivisor(p);
      for (let u = 0, b = 0; u < f; u++) {
        let E = s.slice(
          b,
          b + y - p + (u < h ? 0 : 1)
        );
        b += E.length;
        const x = t.reedSolomonComputeRemainder(E, v);
        u < h && E.push(0), _.push(E.concat(x));
      }
      let m = [];
      for (let u = 0; u < _[0].length; u++)
        _.forEach((b, E) => {
          (u != y - p || E >= h) && m.push(b[u]);
        });
      return a(m.length == g), m;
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
        for (let _ = 0; _ < this.size; _++)
          this.modules[p][_] == g ? (h++, h == 5 ? s += t.PENALTY_N1 : h > 5 && s++) : (this.finderPenaltyAddHistory(h, y), g || (s += this.finderPenaltyCountPatterns(y) * t.PENALTY_N3), g = this.modules[p][_], h = 1);
        s += this.finderPenaltyTerminateAndCount(g, h, y) * t.PENALTY_N3;
      }
      for (let p = 0; p < this.size; p++) {
        let g = !1, h = 0, y = [0, 0, 0, 0, 0, 0, 0];
        for (let _ = 0; _ < this.size; _++)
          this.modules[_][p] == g ? (h++, h == 5 ? s += t.PENALTY_N1 : h > 5 && s++) : (this.finderPenaltyAddHistory(h, y), g || (s += this.finderPenaltyCountPatterns(y) * t.PENALTY_N3), g = this.modules[_][p], h = 1);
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
})(Nn || (Nn = {}));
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
})(Nn || (Nn = {}));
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
})(Nn || (Nn = {}));
const BN = "_root_1leml_1", FN = {
  root: BN
}, HN = {
  low: Nn.QrCode.Ecc.LOW,
  medium: Nn.QrCode.Ecc.MEDIUM,
  quartile: Nn.QrCode.Ecc.QUARTILE,
  high: Nn.QrCode.Ecc.HIGH
};
function NO({
  value: e,
  size: t = 128,
  render: n = "svg",
  errorCorrection: r = "medium",
  margin: a = 4,
  ariaLabel: i,
  className: d,
  onError: s
}) {
  const l = i ?? `QR code for ${e}`, c = ae(null), f = To("(prefers-color-scheme: dark)"), [p, g] = W(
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
  const h = Se(() => {
    try {
      return Nn.QrCode.encodeText(e, HN[r]);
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
  const _ = Math.max(0, Math.floor(a)), v = [FN.root, d].filter(Boolean).join(" ");
  if (we(() => {
    if (n !== "canvas" || h === null) return;
    const E = c.current, x = E?.getContext("2d");
    if (!E || !x) return;
    const N = getComputedStyle(E), w = N.getPropertyValue("--dx-text-color").trim() || "#000", $ = N.getPropertyValue("--dx-surface-color").trim() || "#fff";
    UN(x, h, t, _, w, $);
  }, [n, h, t, _, f, p]), h === null)
    return /* @__PURE__ */ o("div", { className: v, role: "img", "aria-label": l, "data-qr-error": "true" });
  const m = h.size + _ * 2, u = t / m;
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
            x: (x + _) * u,
            y: (E + _) * u,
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
function UN(e, t, n, r, a, i) {
  const d = n / (t.size + r * 2);
  e.fillStyle = i, e.fillRect(0, 0, n, n), e.fillStyle = a;
  for (let s = 0; s < t.size; s++)
    for (let l = 0; l < t.size; l++)
      t.getModule(l, s) && e.fillRect((l + r) * d, (s + r) * d, d + 0.5, d + 0.5);
}
const qN = "_root_1v9la_1", WN = "_value_1v9la_9", $a = {
  root: qN,
  value: WN
}, Sa = [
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
], Oa = 104, KN = 106;
function GN(e) {
  const t = [Oa];
  for (let r = 0; r < e.length; r++) {
    const a = e.charCodeAt(r);
    t.push(a >= 32 && a <= 126 ? a - 32 : 0);
  }
  let n = Oa;
  for (let r = 1; r < t.length; r++) n += r * t[r];
  return t.push(n % 103, KN), t;
}
function $O({
  value: e,
  format: t = "Code128",
  height: n = 60,
  showValue: r = !1,
  ariaLabel: a,
  className: i
}) {
  const d = a ?? `Barcode ${e}`, s = Se(() => {
    const l = [];
    let c = 0;
    for (const f of GN(e)) {
      const p = Sa[f] ?? Sa[0];
      for (let g = 0; g < p.length; g++) {
        const h = Number(p[g]);
        g % 2 === 0 && l.push({ x: c, w: h }), c += h;
      }
    }
    return { modules: l, total: c };
  }, [e]);
  return /* @__PURE__ */ z("span", { className: [$a.root, i].filter(Boolean).join(" "), children: [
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
    r && /* @__PURE__ */ o("span", { className: $a.value, children: e })
  ] });
}
const VN = "_root_16i43_1", YN = "_svg_16i43_10", XN = "_gridline_16i43_15", ZN = "_tickLabel_16i43_21", JN = "_axisTitle_16i43_27", QN = "_dataLabel_16i43_34", e$ = "_gaugeValue_16i43_40", t$ = "_legend_16i43_47", n$ = "_legendItem_16i43_55", r$ = "_swatch_16i43_63", o$ = "_tooltip_16i43_70", s$ = "_visuallyHidden_16i43_84", Ze = {
  root: VN,
  svg: YN,
  gridline: XN,
  tickLabel: ZN,
  axisTitle: JN,
  dataLabel: QN,
  gaugeValue: e$,
  legend: t$,
  legendItem: n$,
  swatch: r$,
  tooltip: o$,
  visuallyHidden: s$
}, $o = [
  "var(--dx-palette-0-color)",
  "var(--dx-palette-1-color)",
  "var(--dx-palette-2-color)",
  "var(--dx-palette-3-color)",
  "var(--dx-palette-4-color)",
  "var(--dx-palette-5-color)"
];
function el(e, t) {
  return e.color ?? $o[t % $o.length];
}
const tl = /* @__PURE__ */ new Set([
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
]), a$ = /* @__PURE__ */ new Set([...tl, "heatmap"]), l$ = /* @__PURE__ */ new Set(["bar", "column", "area"]);
function i$(e) {
  const t = Math.pow(10, Math.floor(Math.log10(e))), n = e / t;
  return (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * t;
}
const c$ = 100, d$ = (e) => Math.max(1, Math.ceil(Math.abs(e) / c$));
function u$(e, t, n, r = 4) {
  const a = t - e || 1, i = n ?? i$(a / Math.max(1, r)), d = Math.floor(e / i) * i, s = Math.ceil(t / i) * i, l = Math.round((s - d) / i), c = [];
  for (let f = 0; f <= l; f++)
    c.push(Number((d + f * i).toFixed(6)));
  return { min: d, max: s, step: i, ticks: c };
}
function So(e) {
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
function Jt(e, t, n) {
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
const Wt = (e) => e * Math.PI / 180;
function Co(e, t, n, r, a) {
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
function nl(e) {
  if (e != null)
    return typeof e == "string" ? e : e.join(" ");
}
function Ft(e, t) {
  return e.percent ? `${e.fmt(t)}%` : e.fmt(t);
}
const f$ = /* @__PURE__ */ new Set([
  "line",
  "area",
  "bar",
  "column",
  "scatter",
  "bubble"
]);
function p$(e, t, n) {
  if (t.source)
    return e.series.find(
      (a, i) => i !== n && a.title === t.source
    ) ?? null;
  for (let r = n - 1; r >= 0; r--) {
    const a = e.series[r];
    if (a && f$.has(a.type)) return a;
  }
  return null;
}
function h$(e, t, n, r) {
  const a = p$(e, t, n);
  if (!a) return null;
  const i = So(a).filter((f) => !Number.isNaN(f.val));
  if (i.length === 0) return null;
  const d = i.map((f) => f.cat);
  let s;
  if (t.type === "trendline") {
    const f = i.length, p = i.map((u, b) => b), g = i.map((u) => u.val), h = p.reduce((u, b) => u + b, 0) / f, y = g.reduce((u, b) => u + b, 0) / f;
    let _ = 0, v = 0;
    for (let u = 0; u < f; u++)
      _ += (p[u] - h) * (g[u] - y), v += (p[u] - h) * (p[u] - h);
    const m = v === 0 ? 0 : _ / v;
    s = d.map((u, b) => ({
      cat: u,
      val: y + m * (b - h)
    }));
  } else {
    const f = Math.max(1, Math.floor(t.period ?? 3));
    s = i.map((p, g) => {
      if (g + 1 < f) return null;
      const h = i.slice(g + 1 - f, g + 1);
      return {
        cat: p.cat,
        val: h.reduce((y, _) => y + _.val, 0) / f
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
  }, c = So(l).map((f) => ({
    ...f,
    item: f.item.__item ?? f.item
  }));
  return rl(e, l, n, c, r);
}
function _$(e, t, n) {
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
function m$(e, t, n, r) {
  const { pad: a, plotW: i, plotH: d } = e, s = a.l + i / 2, l = a.t + d / 2, c = Math.min(i, d) / 3, f = t.type === "donut" ? t.innerRadius ?? c * 0.5 : 0, p = r.reduce((h, y) => h + (Number(y.val) || 0), 0);
  let g = -90;
  return Jt(
    n,
    t,
    r.map((h, y) => {
      const _ = p ? h.val / p * 360 : 0, v = g, m = g + _;
      g = m;
      const u = _ > 180 ? 1 : 0, b = s + c * Math.cos(Wt(v)), E = l + c * Math.sin(Wt(v)), x = s + c * Math.cos(Wt(m)), N = l + c * Math.sin(Wt(m)), w = s + f * Math.cos(Wt(m)), $ = l + f * Math.sin(Wt(m)), k = s + f * Math.cos(Wt(v)), P = l + f * Math.sin(Wt(v)), A = f ? `M ${b} ${E} A ${c} ${c} 0 ${u} 1 ${x} ${N} L ${w} ${$} A ${f} ${f} 0 ${u} 0 ${k} ${P} Z` : `M ${s} ${l} L ${b} ${E} A ${c} ${c} 0 ${u} 1 ${x} ${N} Z`, L = (v + m) / 2, D = s + (c + 12) * Math.cos(Wt(L)), S = l + (c + 12) * Math.sin(Wt(L)), C = el(t, y);
      return /* @__PURE__ */ z("g", { role: "listitem", children: [
        /* @__PURE__ */ o(
          "path",
          {
            d: A,
            fill: C,
            stroke: "var(--dx-surface-color)",
            strokeWidth: 1,
            onMouseEnter: () => e.tooltipVisible && e.showTip(
              D,
              S,
              `${t.title ?? h.cat}: ${Ft(e, h.val)}`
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
            className: Ze.dataLabel,
            children: Ft(e, h.val)
          }
        )
      ] }, y);
    })
  );
}
function g$(e, t, n, r, a) {
  const { pad: i, plotW: d, scale: s, xFor: l, yFor: c, categories: f } = e, p = new Map(f.map((g, h) => [g, h]));
  return Jt(
    n,
    t,
    r.map((g, h) => {
      const y = p.get(g.cat) ?? 0, _ = Number(r[h].cat), v = Number.isNaN(_) ? l(y) : i.l + (_ - s.min) / (s.max - s.min || 1) * d, m = c(g.val), u = t.type === "bubble" && g.size !== void 0 ? Math.max(4, Math.min(12, g.size / 10)) : 4;
      return /* @__PURE__ */ z("g", { role: "listitem", children: [
        Co(v, m, a, t, u),
        /* @__PURE__ */ o(
          "circle",
          {
            cx: v,
            cy: m,
            r: 12,
            fill: "transparent",
            onMouseEnter: () => e.tooltipVisible && e.showTip(v, m, `${t.title ?? g.cat}: ${Ft(e, g.val)}`),
            onMouseLeave: () => e.hideTip(),
            onClick: () => e.handleClick(t, g.cat, g.val, g.item),
            style: { cursor: "pointer" }
          }
        )
      ] }, h);
    })
  );
}
function rl(e, t, n, r, a) {
  const { scale: i, xFor: d, yFor: s, categories: l, series: c } = e, f = new Map(l.map((y, _) => [y, _])), p = (y) => {
    if (!t.stack) return i.min;
    let _ = 0;
    for (let v = 0; v < n; v++) {
      const m = c[v];
      if (m?.stack !== t.stack) continue;
      const u = m.data.find(
        (b) => String(b[m.categoryProperty] ?? "") === y
      );
      u && (_ += Number(u[m.valueProperty]) || 0);
    }
    return _;
  }, g = r.map((y, _) => {
    const v = f.get(y.cat) ?? 0, m = p(y.cat);
    return `${_ === 0 ? "M" : "L"} ${d(v)} ${s(m + y.val)}`;
  }).join(" "), h = r.map((y, _) => {
    const v = f.get(y.cat) ?? 0, m = p(y.cat);
    return `${_ === 0 ? "M" : "L"} ${d(v)} ${s(m)}`;
  }).join(" ");
  return Jt(
    n,
    t,
    /* @__PURE__ */ z(ot, { children: [
      t.type === "area" && /* @__PURE__ */ o(
        "path",
        {
          d: `${g} L ${d(r.length - 1)} ${s(p(r[r.length - 1].cat))} L ${d(0)} ${s(p(r[0].cat))} Z`,
          fill: a,
          fillOpacity: 0.25,
          stroke: "none"
        }
      ),
      _$(e, t, r),
      /* @__PURE__ */ o(
        "path",
        {
          d: g,
          fill: "none",
          stroke: a,
          strokeWidth: t.lineWidth ?? 2,
          strokeDasharray: nl(t.dash)
        }
      ),
      t.stack && /* @__PURE__ */ o("path", { d: h, fill: "none", stroke: "transparent" }),
      r.map((y, _) => {
        const v = f.get(y.cat) ?? 0, m = p(y.cat), u = d(v), b = s(m + y.val);
        return /* @__PURE__ */ z("g", { role: "listitem", children: [
          Co(u, b, a, t, 4),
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
                `${t.title ?? y.cat}: ${Ft(e, y.val)}`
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
              className: Ze.dataLabel,
              children: Ft(e, y.val)
            }
          )
        ] }, _);
      })
    ] })
  );
}
function y$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, scale: l, xFor: c, yFor: f, categories: p, series: g } = e, h = new Map(p.map((_, v) => [_, v])), y = t.type === "bar";
  return Jt(
    n,
    t,
    r.map((_, v) => {
      const m = h.get(_.cat) ?? 0;
      let u = 0;
      if (t.stack)
        for (let M = 0; M < n; M++) {
          const T = g[M];
          if (T?.stack !== t.stack) continue;
          const I = T.data.find(
            (R) => String(R[T.categoryProperty] ?? "") === _.cat
          );
          I && (u += Number(I[T.valueProperty]) || 0);
        }
      const b = u + _.val, E = typeof _.min == "number" && !Number.isNaN(_.min) && typeof _.max == "number" && !Number.isNaN(_.max), x = g.filter(
        (M) => !M.stack || M.stack === t.stack
      ).length, N = d / Math.max(1, p.length), w = y ? 18 : Math.max(12, N / (t.stack ? 1 : x)), $ = Math.max(1, w - 4), k = t.stack ? 1 : x, P = y ? i.l + u / (l.max - l.min || 1) * d : (
        // Grouped columns are centred as a block in the band: anchoring on the
        // first bar's left edge pushed the whole group right of its category.
        c(m) - k * w / 2 + n % k * w + (w - $) / 2
      ), A = y ? i.t + m * s / Math.max(1, p.length) + 4 : f(E ? u + _.max : b), L = y ? E ? (_.max - _.min) / (l.max - l.min || 1) * d : _.val / (l.max - l.min || 1) * d : $, D = y ? 16 : E ? f(u + _.min) - f(u + _.max) : f(u) - f(b), S = y ? i.l + (u + (E ? _.min : 0)) / (l.max - l.min || 1) * d : P, C = y ? i.t + m * s / Math.max(1, p.length) + 4 : A;
      return /* @__PURE__ */ z("g", { role: "listitem", children: [
        /* @__PURE__ */ o(
          "rect",
          {
            x: S,
            y: C,
            width: L,
            height: D,
            fill: a,
            rx: 2,
            onMouseEnter: () => e.tooltipVisible && e.showTip(
              S + L / 2,
              C,
              `${t.title ?? _.cat}: ${Ft(e, _.val)}`
            ),
            onMouseLeave: () => e.hideTip(),
            onClick: () => e.handleClick(t, _.cat, _.val, _.item),
            style: { cursor: "pointer" }
          }
        ),
        t.labels?.visible && /* @__PURE__ */ o(
          "text",
          {
            x: S + L / 2,
            y: C - 4,
            textAnchor: "middle",
            className: Ze.dataLabel,
            children: Ft(e, _.val)
          }
        )
      ] }, v);
    })
  );
}
function b$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, scale: l, tooltipVisible: c, showTip: f, hideTip: p } = e, g = i.l + d / 2, h = i.t + s * 0.78, y = Math.min(d, s) * 0.36, _ = 135, v = 270, m = r.reduce((N, w) => N + (Number(w.val) || 0), 0), u = l.max - l.min || 1, b = Math.min(1, Math.max(0, (m - l.min) / u)), E = (N, w) => {
    const [$, k] = [
      g + y * Math.cos(Wt(N)),
      h + y * Math.sin(Wt(N))
    ], [P, A] = [
      g + y * Math.cos(Wt(w)),
      h + y * Math.sin(Wt(w))
    ], L = w - N > 180 ? 1 : 0;
    return `M ${$} ${k} A ${y} ${y} 0 ${L} 1 ${P} ${A}`;
  }, x = Number(m.toFixed(2));
  return Jt(
    n,
    t,
    // One listitem per series value (parity with the point renderers):
    // the series <g role="list"> requires owned listitem children or
    // aria-required-children fails.
    /* @__PURE__ */ z("g", { role: "listitem", children: [
      /* @__PURE__ */ o(
        "path",
        {
          d: E(_, _ + v),
          fill: "none",
          stroke: "var(--dx-border-color)",
          strokeWidth: 14,
          strokeLinecap: "round"
        }
      ),
      b > 0 && /* @__PURE__ */ o(
        "path",
        {
          d: E(_, _ + v * b),
          fill: "none",
          stroke: a,
          strokeWidth: 14,
          strokeLinecap: "round"
        }
      ),
      /* @__PURE__ */ o("text", { x: g, y: h - 4, textAnchor: "middle", className: Ze.gaugeValue, children: x }),
      /* @__PURE__ */ o(
        "path",
        {
          d: E(_, _ + v),
          fill: "none",
          stroke: "transparent",
          strokeWidth: 22,
          onMouseEnter: () => c && f(g, h - y, `${t.title ?? "Value"}: ${x}`),
          onMouseLeave: () => p(),
          onClick: () => e.handleClick(t, r[0]?.cat ?? "", m, r[0]?.item ?? {}),
          style: { cursor: "pointer" }
        }
      ),
      t.labels?.visible && /* @__PURE__ */ o(
        "text",
        {
          x: g,
          y: h + y + 18,
          textAnchor: "middle",
          className: Ze.dataLabel,
          children: t.title ?? ""
        }
      )
    ] })
  );
}
function gs(e) {
  const { pad: t, plotW: n, plotH: r, categories: a } = e, i = t.l + n / 2, d = t.t + r / 2, s = Math.min(n, r) / 2 - 24, l = Math.max(3, a.length), c = (p) => Wt(-90 + 360 * p / l);
  return { cx: i, cy: d, radius: s, angleFor: c, vertexFor: (p, g) => {
    const h = c(p);
    return [
      i + s * g * Math.cos(h),
      d + s * g * Math.sin(h)
    ];
  } };
}
function x$(e) {
  const { categories: t } = e, { cx: n, cy: r, vertexFor: a } = gs(e);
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
function v$(e, t, n, r, a) {
  const { categories: i, tooltipVisible: d, showTip: s, hideTip: l } = e, { cx: c, cy: f, radius: p, angleFor: g, vertexFor: h } = gs(e), y = e.scale.max || 1, _ = (m) => r.find((u) => u.cat === m)?.val ?? 0, v = i.map((m, u) => {
    const b = Math.min(1, Math.max(0, _(m) / y)), [E, x] = h(u, b);
    return `${E},${x}`;
  }).join(" ");
  return Jt(
    n,
    t,
    /* @__PURE__ */ z(ot, { children: [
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
      i.map((m, u) => {
        const b = Math.min(1, Math.max(0, _(m) / y)), [E, x] = h(u, b), [N, w] = h(u, 1);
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
              onMouseEnter: () => d && s(N, w, `${t.title ?? m}: ${_(m)}`),
              onMouseLeave: () => l(),
              onClick: () => {
                const $ = r.find((k) => k.cat === m);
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
              className: Ze.tickLabel,
              children: m
            }
          )
        ] }, m);
      })
    ] })
  );
}
function w$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, tooltipVisible: l, showTip: c, hideTip: f } = e, p = r, g = Math.max(1, ...p.map((_) => Number(_.val) || 0)), h = s / Math.max(1, p.length), y = i.l + d / 2;
  return Jt(
    n,
    t,
    p.map((_, v) => {
      const u = Math.max(0, Number(_.val) || 0) / g * d, b = p[v + 1], E = b ? Math.max(0, Number(b.val) || 0) / g * d : u * 0.7, x = i.t + v * h + 2, N = Math.max(4, h - 6), w = 1 - v * (0.45 / Math.max(1, p.length));
      return /* @__PURE__ */ z("g", { role: "listitem", children: [
        /* @__PURE__ */ o(
          "path",
          {
            d: `M ${y - u / 2} ${x} L ${y + u / 2} ${x} L ${y + E / 2} ${x + N} L ${y - E / 2} ${x + N} Z`,
            fill: a,
            fillOpacity: w,
            stroke: "var(--dx-surface-color)",
            strokeWidth: 1,
            onMouseEnter: () => l && c(y, x, `${t.title ?? _.cat}: ${Ft(e, _.val)}`),
            onMouseLeave: () => f(),
            onClick: () => e.handleClick(t, _.cat, _.val, _.item),
            style: { cursor: "pointer" }
          }
        ),
        /* @__PURE__ */ z(
          "text",
          {
            x: y,
            y: x + N / 2 + 4,
            textAnchor: "middle",
            className: Ze.dataLabel,
            children: [
              _.cat,
              " · ",
              Ft(e, _.val)
            ]
          }
        )
      ] }, v);
    })
  );
}
function k$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, categories: l, tooltipVisible: c, showTip: f, hideTip: p } = e, g = [];
  t.data.forEach((b) => {
    const E = t.rowProperty ? String(b[t.rowProperty] ?? "") : "All";
    g.includes(E) || g.push(E);
  });
  const h = r.map((b) => b.val).filter((b) => Number.isFinite(b)), y = h.length ? Math.min(...h) : 0, _ = h.length ? Math.max(...h) : 1, v = d / Math.max(1, l.length), m = s / Math.max(1, g.length), u = (b) => Number.isFinite(b) ? _ === y ? 0.6 : 0.15 + 0.85 * ((b - y) / (_ - y)) : 0.06;
  return Jt(
    n,
    t,
    /* @__PURE__ */ z(ot, { children: [
      g.map((b, E) => /* @__PURE__ */ o(
        "text",
        {
          x: i.l - 8,
          y: i.t + E * m + m / 2 + 4,
          textAnchor: "end",
          className: Ze.tickLabel,
          children: b
        },
        b
      )),
      r.map((b, E) => {
        const x = t.data[E], N = l.indexOf(b.cat), w = g.indexOf(
          t.rowProperty && x ? String(x[t.rowProperty] ?? "") : "All"
        );
        if (N < 0 || w < 0) return null;
        const $ = i.l + N * v, k = i.t + w * m;
        return /* @__PURE__ */ z("g", { role: "listitem", children: [
          /* @__PURE__ */ o(
            "rect",
            {
              x: $ + 1,
              y: k + 1,
              width: Math.max(1, v - 2),
              height: Math.max(1, m - 2),
              fill: a,
              fillOpacity: u(b.val),
              onMouseEnter: () => c && f(
                $ + v / 2,
                k,
                `${t.title ?? b.cat}: ${Ft(e, b.val)}`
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
              y: k + m / 2 + 4,
              textAnchor: "middle",
              className: Ze.dataLabel,
              children: Ft(e, b.val)
            }
          )
        ] }, E);
      })
    ] })
  );
}
function N$(e, t, n, r, a) {
  const { xFor: i, yFor: d, categories: s } = e, l = new Map(s.map((h, y) => [h, y])), c = e.plotW / Math.max(1, s.length), f = Math.max(8, Math.min(28, c / 2 - 4)), p = t.upColor ?? a, g = t.downColor ?? "var(--dx-danger-color)";
  return Jt(
    n,
    t,
    r.map((h, y) => {
      const _ = l.get(h.cat) ?? 0, v = i(_), m = h.close ?? h.val, u = typeof h.open == "number" && !Number.isNaN(h.open) && typeof h.high == "number" && !Number.isNaN(h.high) && typeof h.low == "number" && !Number.isNaN(h.low) && typeof m == "number" && !Number.isNaN(m), b = u && m >= h.open, E = `${t.title ?? h.cat}: O ${h.open ?? "–"} H ${h.high ?? "–"} L ${h.low ?? "–"} C ${m}`;
      return /* @__PURE__ */ z("g", { role: "listitem", children: [
        u && t.type === "candlestick" && /* @__PURE__ */ z(ot, { children: [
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
              y: d(Math.max(h.open, m)),
              width: f,
              height: Math.max(
                2,
                d(Math.min(h.open, m)) - d(Math.max(h.open, m))
              ),
              fill: b ? p : "none",
              stroke: b ? p : g,
              strokeWidth: 1.5
            }
          )
        ] }),
        u && t.type === "ohlc" && /* @__PURE__ */ z(ot, { children: [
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
              y1: d(m),
              x2: v + f / 2,
              y2: d(m),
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
        !u && Co(v, d(m), a, t, 4),
        /* @__PURE__ */ o(
          "rect",
          {
            x: v - 14,
            y: d(m) - 14,
            width: 28,
            height: 28,
            fill: "transparent",
            onMouseEnter: () => e.tooltipVisible && e.showTip(v, d(m), E),
            onMouseLeave: () => e.hideTip(),
            onClick: () => e.handleClick(t, h.cat, m, h.item),
            style: { cursor: "pointer" }
          }
        ),
        t.labels?.visible && /* @__PURE__ */ o(
          "text",
          {
            x: v,
            y: d(m) - 8,
            textAnchor: "middle",
            className: Ze.dataLabel,
            children: Ft(e, m)
          }
        )
      ] }, y);
    })
  );
}
function $$(e, t, n, r, a) {
  const i = e.reduce((y, _) => y + Math.max(0, _.val), 0);
  if (e.length === 0 || i <= 0 || r <= 0 || a <= 0)
    return e.map(() => ({ x: t, y: n, w: 0, h: 0 }));
  const d = r * a / i, s = [], l = e.map((y, _) => ({ ...y, i: _ }));
  let c = t, f = n, p = r, g = a;
  const h = (y, _) => {
    const v = y.reduce((b, E) => b + Math.max(0, E.val), 0) * d;
    if (v <= 0) return Number.POSITIVE_INFINITY;
    const m = Math.max(...y.map((b) => Math.max(0, b.val))) * d, u = Math.min(...y.map((b) => Math.max(0, b.val))) * d;
    return Math.max(
      _ * _ * m / (v * v),
      v * v / (_ * _ * (u || 1e-9))
    );
  };
  for (; l.length > 0; ) {
    const y = Math.min(p, g), _ = [];
    let v = Number.POSITIVE_INFINITY;
    for (; l.length > 0; ) {
      const u = [..._, l[0]], b = h(u, y);
      if (b <= v)
        v = b, _.push(l.shift());
      else break;
    }
    _.length === 0 && _.push(l.shift());
    const m = _.reduce((u, b) => u + Math.max(0, b.val), 0) * d;
    if (p >= g) {
      const u = m / g;
      let b = f;
      for (const E of _) {
        const x = Math.max(0, E.val) * d / u;
        s[E.i] = { x: c, y: b, w: u, h: x }, b += x;
      }
      c += u, p -= u;
    } else {
      const u = m / p;
      let b = c;
      for (const E of _) {
        const x = Math.max(0, E.val) * d / u;
        s[E.i] = { x: b, y: f, w: x, h: u }, b += x;
      }
      f += u, g -= u;
    }
  }
  return s;
}
function ol(e, t, n, r, a, i, d, s, l, c, f) {
  const p = e.colorFor, g = s.map((_) => ({
    cat: String(_[t.categoryProperty] ?? ""),
    val: Number(_[t.valueProperty]),
    item: _
  })), h = $$(g, r, a, i, d), y = t.childrenProperty ?? "children";
  g.forEach((_, v) => {
    const m = h[v], u = s[v]?.[y], b = Array.isArray(u) ? u : [];
    if (b.length > 0 && l < 8) {
      ol(
        e,
        t,
        n,
        m.x,
        m.y,
        m.w,
        m.h,
        b,
        l + 1,
        c,
        f
      );
      return;
    }
    const E = c.n++;
    f.push({
      ..._,
      color: p(n + E, t),
      x: m.x,
      y: m.y,
      w: m.w,
      h: m.h
    });
  });
}
function S$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, tooltipVisible: l, showTip: c, hideTip: f } = e, p = { n: 0 }, g = [];
  return ol(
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
  ), Jt(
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
                `${t.title ?? h.cat}: ${Ft(e, h.val)}`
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
              className: Ze.dataLabel,
              children: h.cat
            }
          )
        ] }, y)
      )
    )
  );
}
function O$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, tooltipVisible: l, showTip: c, hideTip: f } = e, p = r, g = (v) => Number.isFinite(v) ? Math.max(0, v) : 0, h = Math.max(1, ...p.map((v) => g(v.val))), y = s / Math.max(1, p.length), _ = i.l + d / 2;
  return Jt(
    n,
    t,
    p.map((v, m) => {
      const u = g(v.val), b = u / h * d, E = p[m + 1], x = E ? g(E.val) / h * d : b, N = i.t + m * y + 2, w = Math.max(4, y - 6);
      return /* @__PURE__ */ z("g", { role: "listitem", children: [
        /* @__PURE__ */ o(
          "path",
          {
            d: `M ${_ - b / 2} ${N} L ${_ + b / 2} ${N} L ${_ + x / 2} ${N + w} L ${_ - x / 2} ${N + w} Z`,
            fill: a,
            fillOpacity: 0.9,
            stroke: "var(--dx-surface-color)",
            strokeWidth: 1,
            onMouseEnter: () => l && c(_, N, `${t.title ?? v.cat}: ${Ft(e, u)}`),
            onMouseLeave: () => f(),
            onClick: () => e.handleClick(t, v.cat, v.val, v.item),
            style: { cursor: "pointer" }
          }
        ),
        /* @__PURE__ */ z(
          "text",
          {
            x: _,
            y: N + w / 2 + 4,
            textAnchor: "middle",
            className: Ze.dataLabel,
            children: [
              v.cat,
              " · ",
              Ft(e, u)
            ]
          }
        )
      ] }, m);
    })
  );
}
function E$(e, t, n, r, a) {
  const { categories: i, tooltipVisible: d, showTip: s, hideTip: l, series: c } = e, { vertexFor: f } = gs(e), p = (y) => {
    let _ = 0;
    for (const v of c)
      if (v.type === "spider") {
        for (const m of v.data)
          if (String(m[v.categoryProperty] ?? "") === y) {
            const u = Number(m[v.valueProperty]);
            Number.isNaN(u) || (_ = Math.max(_, u));
          }
      }
    return _ || 1;
  }, g = (y) => r.find((_) => _.cat === y)?.val ?? 0, h = i.map((y, _) => {
    const v = Math.min(1, Math.max(0, g(y) / p(y))), [m, u] = f(_, v);
    return `${m},${u}`;
  }).join(" ");
  return Jt(
    n,
    t,
    /* @__PURE__ */ z(ot, { children: [
      /* @__PURE__ */ o(
        "polygon",
        {
          points: h,
          fill: a,
          fillOpacity: 0.25,
          stroke: a,
          strokeWidth: t.lineWidth ?? 2,
          strokeDasharray: nl(t.dash)
        }
      ),
      i.map((y, _) => {
        const v = Math.min(1, Math.max(0, g(y) / p(y))), [m, u] = f(_, v), [b, E] = f(_, 1);
        return /* @__PURE__ */ z("g", { role: "listitem", children: [
          Co(m, u, a, t, 3.5),
          /* @__PURE__ */ o(
            "circle",
            {
              cx: m,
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
              className: Ze.dataLabel,
              children: Ft(e, g(y))
            }
          ),
          /* @__PURE__ */ o(
            "text",
            {
              x: b,
              y: E + 4,
              textAnchor: "middle",
              className: Ze.tickLabel,
              children: y
            }
          )
        ] }, y);
      })
    ] })
  );
}
function T$(e, t, n) {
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
  const p = /* @__PURE__ */ new Map(), g = (S, C) => {
    if (p.has(S)) return p.get(S);
    if (C.has(S)) return 0;
    C.add(S);
    const M = f.get(S) ?? [], T = M.length === 0 ? 0 : 1 + Math.max(...M.map((I) => g(I, C)));
    return C.delete(S), p.set(S, T), T;
  }, h = /* @__PURE__ */ new Map();
  for (const S of c) h.set(S, g(S, /* @__PURE__ */ new Set()));
  const y = Math.max(0, ...h.values()), _ = Math.max(
    12,
    Math.min(28, a / Math.max(1, (y + 1) * 8))
  ), v = 10, m = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  for (const S of l)
    u.set(S.source, (u.get(S.source) ?? 0) + S.value), m.set(S.target, (m.get(S.target) ?? 0) + S.value);
  const b = (S) => Math.max(m.get(S) ?? 0, u.get(S) ?? 0), E = /* @__PURE__ */ new Map();
  for (const S of c) {
    const C = h.get(S);
    E.set(C, (E.get(C) ?? 0) + b(S));
  }
  const x = Math.max(1, ...E.values()), N = (i - v * Math.max(0, c.length - 1)) / x, w = (S) => y === 0 ? r.l : r.l + S / y * (a - _), $ = [], k = /* @__PURE__ */ new Map(), P = /* @__PURE__ */ new Map();
  for (const S of c) {
    const C = h.get(S);
    P.has(C) || P.set(C, []), P.get(C).push(S);
  }
  for (const [S, C] of [...P.entries()].sort(
    (M, T) => M[0] - T[0]
  )) {
    let M = r.t;
    for (const T of C) {
      const I = Math.max(4, b(T) * N), R = {
        id: T,
        depth: S,
        total: b(T),
        x: w(S),
        w: _,
        y: M,
        h: I,
        color: e.colorFor(n + $.length, t)
      };
      $.push(R), k.set(T, R), M += I + v;
    }
  }
  const A = /* @__PURE__ */ new Map(), L = /* @__PURE__ */ new Map(), D = [];
  for (const S of l) {
    const C = k.get(S.source), M = k.get(S.target), T = Math.max(1, S.value * N), I = C.y + (A.get(S.source) ?? 0), R = M.y + (L.get(S.target) ?? 0);
    A.set(S.source, (A.get(S.source) ?? 0) + T), L.set(S.target, (L.get(S.target) ?? 0) + T), D.push({ source: C, target: M, value: S.value, y0: I, y1: R, h: T });
  }
  return { nodes: $, links: D };
}
function C$(e) {
  const t = e.source.x + e.source.w, n = e.target.x, r = (t + n) / 2;
  return `M ${t} ${e.y0} C ${r} ${e.y0}, ${r} ${e.y1}, ${n} ${e.y1} L ${n} ${e.y1 + e.h} C ${r} ${e.y1 + e.h}, ${r} ${e.y0 + e.h}, ${t} ${e.y0 + e.h} Z`;
}
function M$(e, t, n, r, a) {
  const { tooltipVisible: i, showTip: d, hideTip: s } = e, { nodes: l, links: c } = T$(e, t, n);
  return Jt(
    n,
    t,
    /* @__PURE__ */ z(ot, { children: [
      c.map((f, p) => /* @__PURE__ */ o(
        "path",
        {
          d: C$(f),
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
            className: Ze.dataLabel,
            children: f.id
          }
        )
      ] }, f.id))
    ] })
  );
}
function A$(e, t, n, r, a) {
  const { pad: i, plotW: d, plotH: s, tooltipVisible: l, showTip: c, hideTip: f } = e, p = r.map((P) => ({ x: Number(P.cat), y: P.val })).filter((P) => !Number.isNaN(P.x) && !Number.isNaN(P.y));
  if (p.length === 0) return null;
  let g = Math.min(...p.map((P) => P.x)), h = Math.max(...p.map((P) => P.x)), y = Math.min(...p.map((P) => P.y)), _ = Math.max(...p.map((P) => P.y));
  g === h && (g -= 0.5, h += 0.5), y === _ && (y -= 0.5, _ += 0.5);
  const v = Math.max(4, Math.floor(t.resolution ?? 28)), m = Array.from(
    { length: v + 1 },
    () => Array.from({ length: v + 1 }, () => 0)
  );
  for (const P of p) {
    const A = Math.max(
      0,
      Math.min(v, Math.round((P.x - g) / (h - g) * v))
    ), L = Math.max(
      0,
      Math.min(v, Math.round((P.y - y) / (_ - y) * v))
    );
    m[L][A] += 1;
  }
  let u = 0;
  for (const P of m) for (const A of P) u = Math.max(u, A);
  if (u <= 0) return null;
  const b = Math.max(1, Math.floor(t.levels ?? 5)), E = Array.from(
    { length: b },
    (P, A) => u * (A + 1) / (b + 1)
  ), x = d / v, N = s / v, w = i.l, $ = i.t, k = (P) => {
    const A = [], L = (S, C) => m[C]?.[S] ?? 0, D = (S, C, M, T) => T === M ? (S + C) / 2 : S + (P - M) / (T - M) * (C - S);
    for (let S = 0; S < v; S++)
      for (let C = 0; C < v; C++) {
        const M = L(C, S), T = L(C + 1, S), I = L(C, S + 1), R = L(C + 1, S + 1), K = w + C * x, te = $ + S * N, re = D(K, K + x, M, T), F = D(K, K + x, I, R), H = D(te, te + N, M, I), ce = D(te, te + N, T, R), Y = (M >= P ? 8 : 0) | (T >= P ? 4 : 0) | (R >= P ? 2 : 0) | (I >= P ? 1 : 0), V = [re, te], X = [F, te + N], _e = [K, H], ne = [K + x, ce], ge = (Z, Oe) => {
          A.push([Z[0], Z[1], Oe[0], Oe[1]]);
        };
        switch (Y) {
          case 1:
          case 14:
            ge(_e, X);
            break;
          case 2:
          case 13:
            ge(X, ne);
            break;
          case 3:
          case 12:
            ge(_e, ne);
            break;
          case 4:
          case 11:
            ge(V, ne);
            break;
          case 6:
          case 9:
            ge(V, X);
            break;
          case 7:
          case 8:
            ge(V, _e);
            break;
          case 5: {
            (M + T + I + R) / 4 >= P ? (ge(V, _e), ge(X, ne)) : (ge(V, ne), ge(_e, X));
            break;
          }
          case 10: {
            (M + T + I + R) / 4 >= P ? (ge(V, ne), ge(_e, X)) : (ge(V, _e), ge(X, ne));
            break;
          }
        }
      }
    return A;
  };
  return Jt(
    n,
    t,
    E.map((P, A) => {
      const L = k(P);
      if (L.length === 0) return null;
      const D = L.map(([C, M, T, I]) => `M ${C} ${M} L ${T} ${I}`).join(" "), S = e.colorFor(n + A, t);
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
function D$(e, t, n) {
  const r = So(t), a = e.colorFor(n, t);
  switch (t.type) {
    case "pie":
    case "donut":
      return m$(e, t, n, r);
    case "scatter":
    case "bubble":
      return g$(e, t, n, r, a);
    case "line":
    case "area":
      return rl(e, t, n, r, a);
    case "gauge":
      return b$(e, t, n, r, a);
    case "radar":
      return v$(e, t, n, r, a);
    case "funnel":
      return w$(e, t, n, r, a);
    case "heatmap":
      return k$(e, t, n, r, a);
    case "candlestick":
    case "ohlc":
    case "highlow":
      return N$(e, t, n, r, a);
    case "trendline":
    case "movingaverage":
      return h$(e, t, n, a);
    case "treemap":
      return S$(e, t, n);
    case "pyramid":
      return O$(e, t, n, r, a);
    case "spider":
      return E$(e, t, n, r, a);
    case "sankey":
      return M$(e, t, n);
    case "contour":
      return A$(e, t, n, r);
    default:
      return y$(e, t, n, r, a);
  }
}
function SO({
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
  const [p, g] = W(
    null
  ), h = ae(null), y = typeof t == "string" || typeof n == "string", [_, v] = W({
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
    const ce = new ResizeObserver(H);
    return ce.observe(F), () => ce.disconnect();
  }, [y]);
  const m = typeof t == "number" ? t : _.w, u = typeof n == "number" ? n : _.h, b = Se(() => {
    const F = /* @__PURE__ */ new Set();
    for (const H of e)
      for (const ce of H.data) F.add(String(ce[H.categoryProperty] ?? ""));
    return [...F];
  }, [e]), E = Se(() => {
    if (!d) return e;
    const F = /* @__PURE__ */ new Map();
    for (const H of e)
      if (H.stack)
        for (const ce of H.data) {
          const Y = `${H.stack}\0${String(ce[H.categoryProperty] ?? "")}`, V = Number(ce[H.valueProperty]);
          Number.isNaN(V) || F.set(Y, (F.get(Y) ?? 0) + V);
        }
    return e.map((H) => H.stack ? {
      ...H,
      data: H.data.map((ce) => {
        const Y = `${H.stack}\0${String(ce[H.categoryProperty] ?? "")}`, V = F.get(Y) ?? 0, X = Number(ce[H.valueProperty]);
        return {
          ...ce,
          [H.valueProperty]: V > 0 && !Number.isNaN(X) ? X / V * 100 : 0
        };
      })
    } : H);
  }, [e, d]), x = Se(() => {
    const F = E.flatMap(
      (ce) => ce.data.flatMap((Y) => [
        Number(Y[ce.valueProperty]),
        ...ce.openProperty ? [Number(Y[ce.openProperty])] : [],
        ...ce.highProperty ? [Number(Y[ce.highProperty])] : [],
        ...ce.lowProperty ? [Number(Y[ce.lowProperty])] : [],
        ...ce.closeProperty ? [Number(Y[ce.closeProperty])] : [],
        // A range series is drawn between min and max, so both ends belong to
        // the domain — Radzen merges them (`RadzenRangeColumnSeries.razor.cs`).
        ...ce.minProperty ? [Number(Y[ce.minProperty])] : [],
        ...ce.maxProperty ? [Number(Y[ce.maxProperty])] : []
      ])
    ).filter((ce) => !Number.isNaN(ce)), H = /* @__PURE__ */ new Map();
    for (const ce of E) {
      if (!ce.stack) continue;
      let Y = H.get(ce.stack);
      Y || H.set(ce.stack, Y = /* @__PURE__ */ new Map());
      for (const V of ce.data) {
        const X = String(V[ce.categoryProperty] ?? ""), _e = Number(V[ce.valueProperty]);
        Number.isNaN(_e) || Y.set(X, (Y.get(X) ?? 0) + _e);
      }
    }
    for (const ce of H.values()) F.push(...ce.values());
    return F;
  }, [E]), N = { t: 16, r: 16, b: 40, l: 56 }, w = m - N.l - N.r, $ = u - N.t - N.b, k = E.some((F) => F.stack ? !0 : F.minProperty && F.maxProperty ? !1 : l$.has(F.type)), P = r?.min ?? (x.length ? k ? Math.min(0, ...x) : Math.min(...x) : 0), A = r?.max ?? (x.length ? Math.max(...x) : 10), L = Se(
    () => u$(P, A, r?.step, d$($)),
    [P, A, r?.step, $]
  ), D = w / Math.max(1, b.length), S = (F) => N.l + (F + 0.5) * D, C = (F) => N.t + (1 - (F - L.min) / (L.max - L.min || 1)) * $, M = (F, H) => H.color ?? $o[F % $o.length], T = r?.format ?? xo, I = a?.format ?? ((F) => F), R = e.flatMap(
    (F, H) => F.type === "pie" || F.type === "donut" ? So(F).map((ce, Y) => ({
      key: `${H}-${Y}`,
      label: ce.cat,
      color: el(F, Y)
    })) : [
      {
        key: `${H}`,
        label: F.title ?? `Series ${H + 1}`,
        color: M(H, F)
      }
    ]
  ), K = e.some((F) => tl.has(F.type)), te = e.some((F) => a$.has(F.type)), re = {
    categories: b,
    scale: L,
    pad: N,
    plotW: w,
    plotH: $,
    xFor: S,
    yFor: C,
    fmt: T,
    colorFor: M,
    tooltipVisible: s,
    percent: d,
    showTip: (F, H, ce) => g({ x: F, y: H, text: ce }),
    hideTip: () => g(null),
    handleClick: (F, H, ce, Y) => l?.({
      seriesTitle: F.title ?? "",
      category: H,
      value: ce,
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
          className: [Ze.root, f].filter(Boolean).join(" "),
          role: "img",
          "aria-label": c,
          "aria-describedby": `${c.replace(/\s+/g, "-")}-table`,
          children: [
            /* @__PURE__ */ z(
              "svg",
              {
                width: m,
                height: u,
                className: Ze.svg,
                role: "presentation",
                children: [
                  K && r?.gridlines !== !1 && L.ticks.map((F) => /* @__PURE__ */ o(
                    "line",
                    {
                      x1: N.l,
                      x2: N.l + w,
                      y1: C(F),
                      y2: C(F),
                      className: Ze.gridline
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
                      className: Ze.gridline
                    },
                    H
                  )),
                  K && L.ticks.map((F) => /* @__PURE__ */ o(
                    "text",
                    {
                      x: N.l - 8,
                      y: C(F) + 4,
                      textAnchor: "end",
                      className: Ze.tickLabel,
                      children: d ? `${T(F)}%` : T(F)
                    },
                    F
                  )),
                  te && b.map((F, H) => /* @__PURE__ */ o(
                    "text",
                    {
                      x: S(H),
                      y: N.t + $ + 16,
                      textAnchor: "middle",
                      className: Ze.tickLabel,
                      children: I(F)
                    },
                    F
                  )),
                  K && r?.title && /* @__PURE__ */ o(
                    "text",
                    {
                      x: 12,
                      y: N.t + $ / 2,
                      textAnchor: "middle",
                      transform: `rotate(-90,12,${N.t + $ / 2})`,
                      className: Ze.axisTitle,
                      children: r.title
                    }
                  ),
                  te && a?.title && /* @__PURE__ */ o(
                    "text",
                    {
                      x: N.l + w / 2,
                      y: u - 4,
                      textAnchor: "middle",
                      className: Ze.axisTitle,
                      children: a.title
                    }
                  ),
                  (e.some((F) => F.type === "radar") || e.some((F) => F.type === "spider")) && x$(re),
                  E.map((F, H) => D$(re, F, H))
                ]
              }
            ),
            p && /* @__PURE__ */ o(
              "div",
              {
                className: Ze.tooltip,
                style: { left: p.x, top: p.y - 28 },
                children: p.text
              }
            ),
            i && /* @__PURE__ */ o("div", { className: Ze.legend, children: R.map((F) => /* @__PURE__ */ z("span", { className: Ze.legendItem, children: [
              /* @__PURE__ */ o(
                "span",
                {
                  className: Ze.swatch,
                  style: { backgroundColor: F.color },
                  "aria-hidden": "true"
                }
              ),
              F.label
            ] }, F.key)) }),
            /* @__PURE__ */ z(
              "table",
              {
                className: Ze.visuallyHidden,
                id: `${c.replace(/\s+/g, "-")}-table`,
                children: [
                  /* @__PURE__ */ o("caption", { children: c }),
                  /* @__PURE__ */ o("thead", { children: /* @__PURE__ */ z("tr", { children: [
                    /* @__PURE__ */ o("th", { children: "Series" }),
                    /* @__PURE__ */ o("th", { children: "Category" }),
                    /* @__PURE__ */ o("th", { children: "Value" })
                  ] }) }),
                  /* @__PURE__ */ o("tbody", { children: e.map(
                    (F) => F.data.map((H, ce) => /* @__PURE__ */ z("tr", { children: [
                      /* @__PURE__ */ o("td", { children: F.title ?? "" }),
                      /* @__PURE__ */ o("td", { children: F.rowProperty ? `${String(H[F.rowProperty] ?? "")} / ${String(H[F.categoryProperty] ?? "")}` : String(H[F.categoryProperty] ?? "") }),
                      /* @__PURE__ */ o("td", { children: String(H[F.valueProperty] ?? "") })
                    ] }, `${F.title}-${ce}`))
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
function OO({ query: e, children: t }) {
  return To(e) ? /* @__PURE__ */ o(ot, { children: t }) : null;
}
function EO({ children: e, className: t }) {
  return /* @__PURE__ */ o("div", { role: "status", "aria-live": "polite", className: t, children: e });
}
function TO() {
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
  gS as AIChat,
  xh as ALERT_ICON,
  jS as Accordion,
  kS as Alert,
  hS as ArcGauge,
  HS as AutoComplete,
  ES as AutoGrid,
  PS as Avatar,
  P$ as Badge,
  $O as Barcode,
  CS as Body,
  uO as Breadcrumb,
  dn as Button,
  L$ as Card,
  mO as Carousel,
  SO as Chart,
  pu as CheckBox,
  qS as CheckBoxList,
  j$ as Chip,
  XS as ColorPicker,
  SS as Column,
  aO as ContextMenuProvider,
  Ar as DEFAULT_OPERATOR_BY_TYPE,
  kv as DEFAULT_PALETTE,
  rS as DataFilter,
  oS as DataGrid,
  sS as DataList,
  ZS as DatePicker,
  Da as Dialog,
  dS as DialogProvider,
  FS as DropDown,
  oO as DropZone,
  H$ as EmptyState,
  Ta as FILTER_OPERATORS,
  dO as FabMenu,
  cr as Field,
  q$ as Fieldset,
  c0 as Footer,
  K$ as Form,
  U$ as FormField,
  xO as Gantt,
  f0 as Header,
  xS as HtmlEditor,
  Te as Icon,
  ro as Input,
  aS as Label,
  TS as Layout,
  mS as LinearGauge,
  fO as Link,
  US as ListBox,
  EO as LiveRegion,
  yS as Login,
  bS as Markdown,
  VS as Mask,
  OO as MediaQuery,
  Aw as Menu,
  Za as MenuItem,
  YS as Numeric,
  Yc as Pager,
  iO as PanelMenu,
  lO as PanelMenuItem,
  Hf as Password,
  yO as PickList,
  vO as Pivot,
  wS as PopupProvider,
  cO as ProfileMenu,
  AS as Progress,
  NO as QRCode,
  _S as RadialGauge,
  WS as RadioButtonList,
  pS as RangeNavigator,
  JS as Rating,
  $S as Row,
  bO as Scheduler,
  tO as SecurityCode,
  kr as Select,
  KS as SelectBar,
  N0 as Sidebar,
  MS as SidebarToggle,
  nO as SignaturePad,
  NS as Skeleton,
  QS as Slider,
  GS as SplitButton,
  hO as Splitter,
  OS as Stack,
  B$ as Stat,
  pO as Steps,
  lS as Switch,
  F$ as Table,
  RS as Tabs,
  Ia as Text,
  BS as TextArea,
  fs as TextBox,
  DS as ThemeToggle,
  eO as TimeSpanPicker,
  wO as Timeline,
  fS as ToastProvider,
  _O as Toc,
  F0 as ToggleButton,
  iS as Tooltip,
  gO as Tree,
  rO as Upload,
  kO as VirtualGrid,
  rd as aggregateValue,
  Ma as applyFilters,
  nd as applyGridState,
  As as collectGroupKeys,
  lr as columnValue,
  Q$ as compare,
  tS as custom,
  Qc as cycleSort,
  Is as defaultOperatorForType,
  V$ as email,
  _a as formatMasked,
  bo as formatValue,
  zS as getAppearance,
  yo as getByPath,
  IS as getTheme,
  Xc as groupItems,
  R$ as iconNames,
  Ca as matchesFilters,
  Z$ as maxLength,
  X$ as minLength,
  td as paginate,
  Y$ as pattern,
  J$ as range,
  Mp as renderMarkdown,
  G$ as required,
  eS as requiredTrue,
  Ea as resolveVariant,
  $s as runValidators,
  K0 as setAppearance,
  W0 as setTheme,
  Zr as shadeClass,
  bc as sortItems,
  ed as sortedItems,
  pa as subscribe,
  od as toCsv,
  hc as toFilterString,
  yc as toODataFilterString,
  sO as useContextMenu,
  cS as useDialog,
  W$ as useFormContext,
  nS as useFormField,
  TO as useLiveRegion,
  To as useMediaQuery,
  vS as usePopup,
  LS as useThemeService,
  uS as useToast
};
