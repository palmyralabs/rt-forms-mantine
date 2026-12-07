import { getErrorAdornment as e, getFieldLabel as t, useErrorVariant as n } from "./util.js";
import { Select as r } from "@mantine/core";
import { FieldDecorator as i, StoreFactoryContext as a, getFieldHandler as o, useFieldManager as s } from "@palmyralabs/rt-forms";
import { useContext as ee, useEffect as c, useImperativeHandle as l, useMemo as u, useRef as d, useState as f } from "react";
import { Fragment as p, jsx as m } from "react/jsx-runtime";
import { delayGenerator as h } from "@palmyralabs/ts-utils";
//#region src/palmyra/mantine/form/LookupSelect.tsx
var g = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.filter((e) => !t.has(e.value) && (t.add(e.value), !0));
};
function _(_) {
	let v = _.idAttribute || "id", y = _.labelAttribute || "name", b = _.queryAttribute || y, x = _.fetchLimit == null ? 15 : _.fetchLimit, S = s(_.attribute, _), { getError: C, getValue: w, setValue: T, mutateOptions: E, refreshError: D } = S, O = C(), k = d(null), A = _.variant || "default", j = ee(a), [M, N] = f([]), [P, F] = f(!1), I = d({}), L = d(0), R = d(!0), z = d(!1), B = d(""), V = d(!1), H = u(() => h(300), []), U = (e) => {
		let t = String(e[v]);
		return I.current[t] = e, {
			value: t,
			label: _.getOptionLabel ? _.getOptionLabel(e) : String(e[y])
		};
	}, W = (e) => {
		if (!_.endPoint || !j?.getLookupStore || z.current || !e && !R.current) return;
		let t = e ? 0 : L.current;
		z.current = !0, F(!0);
		try {
			let n = j.getLookupStore({}, _.endPoint, y), r = {
				offset: t,
				limit: x
			};
			B.current && (r.filter = { [b]: "*" + B.current + "*" }), n.query(r).then((n) => {
				let r = Array.isArray(n) ? n : n?.result || n?.data || n?.items || [], i = r.map(U);
				L.current = t + r.length, R.current = r.length === x, N((t) => e ? i : g([...t, ...i]));
			}).catch(() => {
				e && N([]);
			}).finally(() => {
				z.current = !1, F(!1);
			});
		} catch {
			z.current = !1, F(!1);
		}
	};
	c(() => {
		B.current = "", R.current = !0, L.current = 0, N([]);
	}, [_.endPoint]);
	let G = w();
	c(() => {
		if (G != null && G !== "" && !I.current[String(G)] && _.endPoint && j?.getLookupStore) try {
			j.getLookupStore({}, _.endPoint, y).query({
				filter: { [v]: G },
				limit: 1
			}).then((e) => {
				let t = Array.isArray(e) ? e : e?.result || e?.data || e?.items || [];
				if (t.length > 0) {
					let e = U(t[0]);
					N((t) => g([e, ...t]));
				}
			}).catch(() => {});
		} catch {}
	}, [G]);
	let K = () => {
		V.current = !0, B.current = "", R.current = !0, L.current = 0, W(!0);
	}, q = () => {
		V.current = !1;
	}, J = (e) => {
		V.current && (B.current = e || "", R.current = !0, H(() => {
			V.current && W(!0);
		}));
	};
	l(_.ref, () => ({
		...o(S),
		focus() {
			k?.current?.focus();
		},
		setOptions(e) {},
		getOptions() {
			return M;
		}
	}), [S, M]);
	let Y = (e, t) => {
		if (_.readOnly) return;
		T(e || null);
		let n = e == null ? null : I.current[String(e)];
		_.onChange && _.onChange(e, n);
	}, X = (e) => {
		D(), _.onBlur && _.onBlur(e);
	}, Z = G != null && G !== "", Q = !!_.clearable && Z && !_.readOnly && !_.disabled, te = _.renderOption ? (e) => _.renderOption(I.current[e.option.value], e.option) : void 0, ne = n(_), $ = e(ne, O, _.rightSection);
	return /* @__PURE__ */ m(p, { children: !E.visible && /* @__PURE__ */ m(i, {
		label: t(_),
		customContainerClass: _.customContainerClass,
		colspan: _.colspan,
		customFieldClass: _.customFieldClass,
		customLabelClass: _.customLabelClass,
		children: /* @__PURE__ */ m(r, {
			ref: k,
			data: M,
			value: G != null && G !== "" ? String(G) : null,
			onChange: Y,
			onBlur: X,
			onSearchChange: J,
			onDropdownOpen: K,
			onDropdownClose: q,
			filter: ({ options: e }) => e,
			placeholder: P ? "Loading..." : _.placeholder,
			label: _.label,
			searchable: _.searchable,
			clearable: Q,
			disabled: _.disabled,
			readOnly: _.readOnly,
			variant: A,
			error: $.error,
			rightSection: $.rightSection,
			renderOption: te,
			nothingFoundMessage: _.nothingFoundMessage || "No options found"
		})
	}) });
}
//#endregion
export { _ as LookupSelect };
