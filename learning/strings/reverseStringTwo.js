/* const reverseStringTwo = (s, k) => {
  if (s.length == 1) return s;
  let newStr = "";
  for (let i = 0; i < s.length; i = i + k * 2) {
    newStr = `${newStr}${revChar(s.slice(i, k * 2 + i), k, s)}`;
  }
  return newStr;
};

const revChar = (s, k) => {
  // Strings are immutable
  s = s.split("");
  let idx = Math.floor(k / 2);
  for (let i = 0; i < idx; i++) {
    let temp = s[i];
    s[i] = s[k - i - 1];
    s[k - i - 1] = temp;
  }
  return s.join("");
}; */

// Approach 2
const reverseStringTwo = (s, k) => {
  s = s.split("");
  for (let i = 0; i < s.length; i = i + k * 2) {
    for (let x = 0; x < k / 2; x++) {
      let temp = s[x + i];
      //   console.log("s[x + i + 1]", s[x + i + 1]);
      console.log("s[x + i + 1]", s[x + k - 1 - i]);

      //   s[x + i] = s[x + i + 1];
      //   s[x + i + 1] = temp;
    }
  }
  return s.join("");
};
// console.log(revChar("efg", 2));
// console.log(revChar("abcd", 2));

// console.log("revChar", reverseStringTwo("abcdefghijklmnop", 2));
// console.log("revChar", reverseStringTwo("abcdefg", 2)); // OP bacdfeg
// console.log("revChar", reverseStringTwo("abcd", 2)); // OP bacd

// console.log("revChar", reverseStringTwo("abcdef", 3)); // OP cbadef
// console.log("revChar", reverseStringTwo("a", 3)); // OP a

// console.log("revChar", reverseStringTwo("abcdefg", 1)); // OP abcdef
console.log("revChar", reverseStringTwo("abcdefgh", 2)); // OP abcdef
