import { Accordion as e } from "@mantine/core";
import { Fragment as t, jsx as n, jsxs as r } from "react/jsx-runtime";
import '../../../assets/SectionContainer.css';//#region src/palmyra/mantine/container/SectionContainer.tsx
var i = (i) => {
	let a = i.title || "";
	return /* @__PURE__ */ n(t, { children: /* @__PURE__ */ n("div", {
		className: "section-container",
		children: /* @__PURE__ */ n(e, {
			...i,
			children: /* @__PURE__ */ r(e.Item, {
				value: a,
				children: [/* @__PURE__ */ n(e.Control, { children: a }), /* @__PURE__ */ n(e.Panel, { children: i.children })]
			}, a)
		})
	}) });
};
//#endregion
export { i as SectionContainer };
