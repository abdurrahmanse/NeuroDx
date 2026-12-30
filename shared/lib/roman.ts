const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

/** Zero-based index to a roman numeral. */
export const roman = (index: number) => numerals[index] ?? String(index + 1);
