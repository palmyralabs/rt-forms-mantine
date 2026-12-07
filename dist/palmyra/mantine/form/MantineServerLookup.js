import { getFieldLabel as e } from "./util.js";
import { t } from "../../../chunks/io.js";
import { t as n } from "../../../chunks/rx.js";
import { ServerLookup as r } from "./internal/ServerLookup.js";
import { FieldDecorator as i, StoreFactoryContext as a, getFieldHandler as o, useServerLookupFieldManager as s } from "@palmyralabs/rt-forms";
import { useContext as c, useEffect as l, useImperativeHandle as u, useRef as d, useState as f } from "react";
import { Fragment as p, jsx as m } from "react/jsx-runtime";
import { delayGenerator as h } from "@palmyralabs/ts-utils";
import { useDisclosure as g } from "@mantine/hooks";
//#region src/palmyra/mantine/form/MantineServerLookup.tsx
function _(_) {
	let v = h(_.queryOptions.delay || 200), y = d(null), b = s(_.attribute, _), { getError: x, getValue: S, setValue: C, options: w, getFieldProps: T, setSearchText: E, refreshOptions: D, getOptionValue: O, getOptionKey: k, refreshError: A } = b, j = x(), [M, N] = f(!1), [P, { open: F, close: I }] = g(!1), L = S(), R = L ? _.valueAsLabel && typeof L != "object" ? L : _.getOptionLabel ? _.getOptionLabel(L) : O(L) : "", z = c(a), B = d(void 0);
	l(() => {
		if (!_.valueAsLabel && L != null && L !== "" && typeof L != "object" && B.current !== L) {
			B.current = L;
			try {
				let e = _.lookupOptions?.idAttribute || "id", t = z?.getLookupStore?.({}, _.queryOptions.endPoint, e);
				if (!t?.query) return;
				t.query({ filter: { [e]: L } }).then((e) => {
					let t = (_.transformResult ? _.transformResult(e) || [] : e?.result || [])?.[0];
					t && typeof t == "object" && C(t);
				}).catch(() => {});
			} catch (e) {
				console.error("Error resolving lookup value", e);
			}
		}
	}, [L]);
	let V = () => {
		N(!0), P ? I() : (F(), v(D));
	};
	u(_.ref, () => ({
		...o(b),
		focus() {
			y.current.focus();
		}
	}), [b]);
	let H = {
		onValueChange: (e, t) => {
			C(e), _.onChange && _.onChange(t, e), I();
		},
		onChange: (e) => {
			v(E, e), _.onChange && _.onChange(e);
		},
		onDropdownOpen: () => {
			M || F(), N(!1), v(D);
		},
		onDropdownClose: () => {
			M || I(), N(!1);
		},
		onBlur: (e) => {
			A(), _.onBlur && _.onBlur(e);
		}
	}, U = () => {
		C(null), E?.(""), _.onChange && _.onChange("", null);
	}, W = _.readOnly, G = _.disabled, K = L && !W && !G ? /* @__PURE__ */ m(n, {
		onClick: U,
		style: { cursor: "pointer" }
	}) : /* @__PURE__ */ m(t, {
		onClick: V,
		style: { cursor: "pointer" }
	});
	return /* @__PURE__ */ m(p, { children: /* @__PURE__ */ m(i, {
		label: e(_),
		customContainerClass: _.customContainerClass,
		colspan: _.colspan,
		customFieldClass: _.customFieldClass,
		customLabelClass: _.customLabelClass,
		children: /* @__PURE__ */ m(r, {
			readOnly: _.readOnly,
			rightSection: K,
			...T(),
			value: R,
			getOptionKey: k,
			getOptionValue: O,
			getOptionLabel: _.getOptionLabel,
			renderOption: _.renderOption,
			noOptionsLabel: _.noOptionsLabel,
			data: w,
			dropdownOpened: P,
			label: _.label,
			error: j.message,
			...H
		})
	}) });
}
//#endregion
export { _ as MantineServerLookup };
