import { MantineCheckBox as e } from "../../../form/MantineCheckBox.js";
import { MantineNumberField as t } from "../../../form/MantineNumberField.js";
import { MantineTextField as n } from "../../../form/MantineTextField.js";
import { MantineDateInput as r } from "../../../form/MantineDateInput.js";
import { MantineDatePickerInput as i } from "../../../form/MantineDatePickerInput.js";
import { MantineMultiSelect as a } from "../../../form/MantineMultiSelect.js";
import { MantinePasswordField as o } from "../../../form/MantinePasswordField.js";
import { MantineRadioGroup as s } from "../../../form/MantineRadioGroup.js";
import { MantineRating as c } from "../../../form/MantineRating.js";
import { MantineSelect as l } from "../../../form/MantineSelect.js";
import { MantineServerLookup as u } from "../../../form/MantineServerLookup.js";
import { MantineSwitch as d } from "../../../form/MantineSwitch.js";
import { MantineTextArea as f } from "../../../form/MantineTextArea.js";
import { useFieldGenrator as p } from "@palmyralabs/rt-forms";
import { jsx as m } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/plugins/filter/FieldGenerator.tsx
var h = (h, g) => {
	let { type: _ } = h, v = {
		fieldDef: h,
		title: g
	}, { getReactField: y, getInvalidField: b } = p();
	switch (_) {
		case "string": return y(v, n);
		case "radio": return y(v, s);
		case "select": return y(v, l);
		case "date": return y(v, r);
		case "multiSelect": return y(v, a);
		case "checkbox": return y(v, e);
		case "serverlookup": return y(v, u);
		case "textarea": return y(v, f);
		case "switch": return y(v, d);
		case "password": return y(v, o);
		case "rating": return y(v, c);
		case "float":
		case "number":
		case "numbersOnly": return y(v, t);
		case "dateRange": return y(v, (e) => /* @__PURE__ */ m(i, {
			attribute: e.attribute,
			...e,
			type: "range"
		}));
		default: return b(v);
	}
};
//#endregion
export { h as default };
