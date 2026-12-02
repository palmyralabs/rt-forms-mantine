import { getFieldLabel as e } from "./util.js";
import { Select as t } from "@mantine/core";
import { FieldDecorator as n, StoreFactoryContext as r, getFieldHandler as i, useFieldManager as a } from "@palmyralabs/rt-forms";
import { useContext as o, useEffect as s, useImperativeHandle as c, useMemo as l, useRef as u, useState as d } from "react";
import { Fragment as f, jsx as p } from "react/jsx-runtime";
import { delayGenerator as m } from "@palmyralabs/ts-utils";
//#region src/palmyra/mantine/form/LookupSelect.tsx
var h = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.filter((e) => !t.has(e.value) && (t.add(e.value), !0));
};
function g(g) {
	let _ = g.idAttribute || "id", v = g.labelAttribute || "name", y = g.queryAttribute || v, b = g.fetchLimit == null ? 15 : g.fetchLimit, x = a(g.attribute, g), { getError: S, getValue: C, setValue: w, mutateOptions: T, refreshError: E } = x, D = S(), O = u(null), k = g.variant || "default", A = o(r), [j, M] = d([]), [N, P] = d(!1), F = u({}), I = u(0), L = u(!0), R = u(!1), z = u(""), B = u(!1), V = l(() => m(300), []), H = (e) => {
		let t = String(e[_]);
		return F.current[t] = e, {
			value: t,
			label: g.getOptionLabel ? g.getOptionLabel(e) : String(e[v])
		};
	}, U = (e) => {
		if (!g.endPoint || !A?.getLookupStore || R.current || !e && !L.current) return;
		let t = e ? 0 : I.current;
		R.current = !0, P(!0);
		try {
			let n = A.getLookupStore({}, g.endPoint, v), r = {
				offset: t,
				limit: b
			};
			z.current && (r.filter = { [y]: "*" + z.current + "*" }), n.query(r).then((n) => {
				let r = Array.isArray(n) ? n : n?.result || n?.data || n?.items || [], i = r.map(H);
				I.current = t + r.length, L.current = r.length === b, M((t) => e ? i : h([...t, ...i]));
			}).catch(() => {
				e && M([]);
			}).finally(() => {
				R.current = !1, P(!1);
			});
		} catch {
			R.current = !1, P(!1);
		}
	};
	s(() => {
		z.current = "", L.current = !0, I.current = 0, M([]);
	}, [g.endPoint]);
	let W = C();
	s(() => {
		if (W != null && W !== "" && !F.current[String(W)] && g.endPoint && A?.getLookupStore) try {
			A.getLookupStore({}, g.endPoint, v).query({
				filter: { [_]: W },
				limit: 1
			}).then((e) => {
				let t = Array.isArray(e) ? e : e?.result || e?.data || e?.items || [];
				if (t.length > 0) {
					let e = H(t[0]);
					M((t) => h([e, ...t]));
				}
			}).catch(() => {});
		} catch {}
	}, [W]);
	let G = () => {
		B.current = !0, z.current = "", L.current = !0, I.current = 0, U(!0);
	}, K = () => {
		B.current = !1;
	}, q = (e) => {
		B.current && (z.current = e || "", L.current = !0, V(() => {
			B.current && U(!0);
		}));
	};
	c(g.ref, () => ({
		...i(x),
		focus() {
			O?.current?.focus();
		},
		setOptions(e) {},
		getOptions() {
			return j;
		}
	}), [x, j]);
	let J = (e, t) => {
		if (g.readOnly) return;
		w(e || null);
		let n = e == null ? null : F.current[String(e)];
		g.onChange && g.onChange(e, n);
	}, Y = (e) => {
		E(), g.onBlur && g.onBlur(e);
	}, X = W != null && W !== "", Z = !!g.clearable && X && !g.readOnly && !g.disabled, Q = g.renderOption ? (e) => g.renderOption(F.current[e.option.value], e.option) : void 0;
	return /* @__PURE__ */ p(f, { children: !T.visible && /* @__PURE__ */ p(n, {
		label: e(g),
		customContainerClass: g.customContainerClass,
		colspan: g.colspan,
		customFieldClass: g.customFieldClass,
		customLabelClass: g.customLabelClass,
		children: /* @__PURE__ */ p(t, {
			ref: O,
			data: j,
			value: W != null && W !== "" ? String(W) : null,
			onChange: J,
			onBlur: Y,
			onSearchChange: q,
			onDropdownOpen: G,
			onDropdownClose: K,
			filter: ({ options: e }) => e,
			placeholder: N ? "Loading..." : g.placeholder,
			label: g.label,
			searchable: g.searchable,
			clearable: Z,
			disabled: g.disabled,
			readOnly: g.readOnly,
			variant: k,
			error: D.message,
			renderOption: Q,
			nothingFoundMessage: g.nothingFoundMessage || "No options found"
		})
	}) });
}
//#endregion
export { g as LookupSelect };
