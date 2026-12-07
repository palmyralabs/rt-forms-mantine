import { MantineCheckBox as e } from "../../../form/MantineCheckBox.js";
import { MantineNumberField as t } from "../../../form/MantineNumberField.js";
import { MantineTextField as n } from "../../../form/MantineTextField.js";
import { MantineDateInput as r } from "../../../form/MantineDateInput.js";
import { MantineDatePickerInput as i } from "../../../form/MantineDatePickerInput.js";
import { MantineDateTimePicker as a } from "../../../form/MantineDateTimePicker.js";
import { MantineMultiSelect as o } from "../../../form/MantineMultiSelect.js";
import { MantinePasswordField as s } from "../../../form/MantinePasswordField.js";
import { MantineRadioGroup as c } from "../../../form/MantineRadioGroup.js";
import { MantineRangeSlider as l } from "../../../form/MantineRangeSlider.js";
import { MantineRating as u } from "../../../form/MantineRating.js";
import { MantineSelect as d } from "../../../form/MantineSelect.js";
import { MantineServerLookup as f } from "../../../form/MantineServerLookup.js";
import { MantineServerAutoComplete as p } from "../../../form/MantineServerAutoComplete.js";
import { MantineSlider as m } from "../../../form/MantineSlider.js";
import { MantineSwitch as h } from "../../../form/MantineSwitch.js";
import { MantineTextArea as g } from "../../../form/MantineTextArea.js";
import { useFieldGenrator as _ } from "@palmyralabs/rt-forms";
import { jsx as v } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/plugins/filter/FieldGenerator.tsx
var y = (e) => /* @__PURE__ */ v(i, {
	...e,
	type: "range"
}), b = (i, v) => {
	let { type: b } = i, x = {
		fieldDef: i,
		title: v
	}, S = _(), C = S.getInvalidField, w = (e, t) => S.getReactField(e, t);
	switch (b) {
		case "string": return w(x, n);
		case "radio": return w(x, c);
		case "select": return w(x, d);
		case "date": return w(x, r);
		case "datetime": return w(x, a);
		case "multiSelect": return w(x, o);
		case "checkbox": return w(x, e);
		case "serverlookup": return w(x, f);
		case "autoComplete": return w(x, p);
		case "textarea": return w(x, g);
		case "switch":
		case "iosswitch": return w(x, h);
		case "password": return w(x, s);
		case "rating": return w(x, u);
		case "slider": return w(x, m);
		case "sliderRange": return w(x, l);
		case "float":
		case "number":
		case "numbersOnly":
		case "integer": return w(x, t);
		case "dateRange": return w(x, y);
		default: return C(x);
	}
};
//#endregion
export { b as default };
