import { getErrorAdornment as e, getFieldLabel as t, useErrorVariant as n } from "./util.js";
import { t as r } from "../../../chunks/io.js";
import { t as i } from "../../../chunks/rx.js";
import { ServerLookup as a } from "./internal/ServerLookup.js";
import { FieldDecorator as o, StoreFactoryContext as s, getFieldHandler as c, useServerLookupFieldManager as l } from "@palmyralabs/rt-forms";
import { useContext as u, useEffect as d, useImperativeHandle as f, useRef as p, useState as m } from "react";
import { Fragment as h, jsx as g } from "react/jsx-runtime";
import { useDisclosure as _ } from "@mantine/hooks";
import { delayGenerator as v } from "@palmyralabs/ts-utils";
//#region src/palmyra/mantine/form/MantineServerLookup.tsx
function y(y) {
	let b = v(y.queryOptions.delay || 200), x = p(null), S = l(y.attribute, y), { getError: C, getValue: w, setValue: T, options: E, getFieldProps: D, setSearchText: O, refreshOptions: k, getOptionValue: A, getOptionKey: j, refreshError: M } = S, N = C(), [P, F] = m(!1), [I, L] = m(""), [R, { open: z, close: B }] = _(!1), V = w(), H = V ? y.valueAsLabel && typeof V != "object" ? V : y.getOptionLabel ? y.getOptionLabel(V) : A(V) : "";
	d(() => {
		L(H || "");
	}, [H]);
	let U = u(s), W = p(void 0);
	d(() => {
		if (!y.valueAsLabel && V != null && V !== "" && typeof V != "object" && W.current !== V) {
			W.current = V;
			try {
				let e = y.lookupOptions?.idAttribute || "id", t = U?.getLookupStore?.({}, y.queryOptions.endPoint, e);
				if (!t?.query) return;
				t.query({ filter: { [e]: V } }).then((e) => {
					let t = (y.transformResult ? y.transformResult(e) || [] : e?.result || [])?.[0];
					t && typeof t == "object" && T(t);
				}).catch(() => {});
			} catch (e) {
				console.error("Error resolving lookup value", e);
			}
		}
	}, [V]);
	let G = () => {
		F(!0), R ? B() : (z(), b(k));
	};
	f(y.ref, () => ({
		...c(S),
		focus() {
			x.current.focus();
		}
	}), [S]);
	let K = {
		onValueChange: (e, t) => {
			T(e), L(t), y.onChange && y.onChange(t, e), B();
		},
		onChange: (e) => {
			L(e), b(O, e), y.onChange && y.onChange(e);
		},
		onDropdownOpen: () => {
			P || z(), F(!1), b(k);
		},
		onDropdownClose: () => {
			P || B(), F(!1);
		},
		onBlur: (e) => {
			M(), y.onBlur && y.onBlur(e);
		}
	}, q = () => {
		T(null), L(""), O?.(""), y.onChange && y.onChange("", null);
	}, J = y.readOnly, Y = y.disabled, X = y.clearable !== !1 && (V || I) && !J && !Y ? /* @__PURE__ */ g(i, {
		onMouseDown: (e) => {
			e.preventDefault(), q();
		},
		style: { cursor: "pointer" }
	}) : /* @__PURE__ */ g(r, {
		onClick: G,
		style: { cursor: "pointer" }
	}), Z = n(y), Q = e(Z, N, X);
	return /* @__PURE__ */ g(h, { children: /* @__PURE__ */ g(o, {
		label: t(y),
		customContainerClass: y.customContainerClass,
		colspan: y.colspan,
		customFieldClass: y.customFieldClass,
		customLabelClass: y.customLabelClass,
		children: /* @__PURE__ */ g(a, {
			readOnly: y.readOnly,
			rightSection: Q.rightSection,
			...D(),
			value: I,
			getOptionKey: j,
			getOptionValue: A,
			getOptionLabel: y.getOptionLabel,
			renderOption: y.renderOption,
			noOptionsLabel: y.noOptionsLabel,
			data: E,
			dropdownOpened: R,
			label: y.label,
			error: Q.error,
			...K
		})
	}) });
}
//#endregion
export { y as MantineServerLookup };
