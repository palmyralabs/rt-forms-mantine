//#region src/palmyra/mantine/options/OptionsParser.ts
var e = (e, t) => {
	if (e) {
		var n = Object.keys(e);
		if (n.length == 2) {
			let t = Object.values[0];
			var r = 0, i = 1;
			return (t == "false" || t == "0" || t == 0 || t == "unchecked") && (r = 1, i = 0), {
				checked: {
					title: n[r],
					value: e[n[r]]
				},
				unchecked: {
					title: n[i],
					value: e[n[i]]
				}
			};
		}
		console.error("invalid options, must contain two keys - sample - "), console.error({
			active: 1,
			inactive: 0
		});
	} else return {
		checked: {
			title: t,
			value: 1
		},
		unchecked: {
			title: t,
			value: 0
		}
	};
};
//#endregion
export { e as default };
