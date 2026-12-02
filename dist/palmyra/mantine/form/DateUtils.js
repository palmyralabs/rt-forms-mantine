import e from "dayjs";
//#region src/palmyra/mantine/form/DateUtils.ts
var t = () => "DD-MM-YYYY", n = () => "DD-MM-YYYY hh:mm:ss", r = (n) => {
	let r = n.serverPattern || n.valueFormat || t(), i = n.type, a = (t, n) => t ? e(t, n) : null, o = (e, t) => e && e.isValid && e.isValid() ? e.format(t) : null;
	return {
		parse: (e) => {
			if (i == "range") {
				if (e && typeof e == "string") {
					var t, n;
					let i = e.charAt(0);
					if (i == ">") t = a(e.slice(1), r);
					else if (i == "<") n = a(e.slice(1), r);
					else {
						let i = e.split("...");
						t = a(i[0], r), i[1] && (n = a(i[1], r));
					}
				}
				return [t, n];
			}
			return a(e, r);
		},
		format: (e) => {
			if (i == "range") {
				if (e) {
					let t = o(e[0], r), n = o(e[1], r);
					return t ? n ? t + "..." + n : ">" + t : n ? "<" + n : null;
				}
			} else return o(e, r);
		},
		revert: (e) => {
			let t = (e) => e && e.isValid() && e.toDate() || null;
			return i == "range" ? [t(e[0]), t(e[1])] : t(e);
		},
		convert: (e) => {}
	};
};
//#endregion
export { r as DateUtils, t as getDefaultDatePattern, n as getDefaultDateTimePattern };
