import { getErrorAdornment as e, getFieldLabel as t, useErrorVariant as n } from "./util.js";
import { t as r } from "../../../chunks/io.js";
import { t as i } from "../../../chunks/rx.js";
import { ServerLookup as a } from "./internal/ServerLookup.js";
import { FieldDecorator as o, StoreFactoryContext as s, getFieldHandler as c, useServerLookupFieldManager as l } from "@palmyralabs/rt-forms";
import { useContext as u, useEffect as d, useImperativeHandle as f, useRef as p, useState as m } from "react";
import { Fragment as h, jsx as g } from "react/jsx-runtime";
import { delayGenerator as _ } from "@palmyralabs/ts-utils";
import { useDisclosure as v } from "@mantine/hooks";
//#region src/palmyra/mantine/form/MantineServerLookup.tsx
function y(y) {
	let b = _(y.queryOptions.delay || 200), x = p(null), S = l(y.attribute, y), { getError: C, getValue: w, setValue: T, options: E, getFieldProps: D, setSearchText: O, refreshOptions: k, getOptionValue: A, getOptionKey: j, refreshError: M } = S, N = C(), [P, F] = m(!1), [I, { open: L, close: R }] = v(!1), z = w(), B = z ? y.valueAsLabel && typeof z != "object" ? z : y.getOptionLabel ? y.getOptionLabel(z) : A(z) : "", V = u(s), H = p(void 0);
	d(() => {
		if (!y.valueAsLabel && z != null && z !== "" && typeof z != "object" && H.current !== z) {
			H.current = z;
			try {
				let e = y.lookupOptions?.idAttribute || "id", t = V?.getLookupStore?.({}, y.queryOptions.endPoint, e);
				if (!t?.query) return;
				t.query({ filter: { [e]: z } }).then((e) => {
					let t = (y.transformResult ? y.transformResult(e) || [] : e?.result || [])?.[0];
					t && typeof t == "object" && T(t);
				}).catch(() => {});
			} catch (e) {
				console.error("Error resolving lookup value", e);
			}
		}
	}, [z]);
	let U = () => {
		F(!0), I ? R() : (L(), b(k));
	};
	f(y.ref, () => ({
		...c(S),
		focus() {
			x.current.focus();
		}
	}), [S]);
	let W = {
		onValueChange: (e, t) => {
			T(e), y.onChange && y.onChange(t, e), R();
		},
		onChange: (e) => {
			b(O, e), y.onChange && y.onChange(e);
		},
		onDropdownOpen: () => {
			P || L(), F(!1), b(k);
		},
		onDropdownClose: () => {
			P || R(), F(!1);
		},
		onBlur: (e) => {
			M(), y.onBlur && y.onBlur(e);
		}
	}, G = () => {
		T(null), O?.(""), y.onChange && y.onChange("", null);
	}, K = y.readOnly, q = y.disabled, J = z && !K && !q ? /* @__PURE__ */ g(i, {
		onClick: G,
		style: { cursor: "pointer" }
	}) : /* @__PURE__ */ g(r, {
		onClick: U,
		style: { cursor: "pointer" }
	}), Y = n(y), X = e(Y, N, J);
	return /* @__PURE__ */ g(h, { children: /* @__PURE__ */ g(o, {
		label: t(y),
		customContainerClass: y.customContainerClass,
		colspan: y.colspan,
		customFieldClass: y.customFieldClass,
		customLabelClass: y.customLabelClass,
		children: /* @__PURE__ */ g(a, {
			readOnly: y.readOnly,
			rightSection: X.rightSection,
			...D(),
			value: B,
			getOptionKey: j,
			getOptionValue: A,
			getOptionLabel: y.getOptionLabel,
			renderOption: y.renderOption,
			noOptionsLabel: y.noOptionsLabel,
			data: E,
			dropdownOpened: I,
			label: y.label,
			error: X.error,
			...W
		})
	}) });
}
//#endregion
export { y as MantineServerLookup };
