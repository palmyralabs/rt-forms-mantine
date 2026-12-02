//#region src/palmyra/mantine/FormatCurrency.tsx
function e() {
	return (e) => {
		let t = e.getValue();
		if (typeof t == "string" && (t = t.replace(/,/g, "")), t = Number(t), !isFinite(t) || t === 0) return "0";
		let n = t.toFixed(2);
		return Number(n).toLocaleString("en-IN", {
			minimumFractionDigits: 0,
			maximumFractionDigits: 2
		});
	};
}
function t(e, t) {
	if (e !== 0 && e != null) {
		let n = {
			minimumFractionDigits: 0,
			maximumFractionDigits: t || 0
		};
		return Number(e).toLocaleString("en-IN", n);
	}
	return "0";
}
//#endregion
export { t as formatAmount, e as formatCurrency };
