const validPlindrome = (str) => {
  // Approach 1
  /*str = str.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
  let revStr = str.split("").reverse().join("");
  return str == revStr ? true : false;*/
  // Approach 2
  /* str = str.toLowerCase();
  let newStr = "";
  let revStr = "";
  for (let i = 0; i < str.length; i++) {
    if (
      (str[i].charCodeAt() >= "a".charCodeAt() &&
        str[i].charCodeAt() <= "z".charCodeAt()) ||
      (str[i].charCodeAt() >= "0".charCodeAt() &&
        str[i].charCodeAt() <= "9".charCodeAt())
    ) {
      // if (str[i].match(/[a-z]/)) {
      newStr = `${newStr}${str[i]}`;
      revStr = `${str[i]}${revStr}`;
    }
  }
  return newStr == revStr; */
  // Approach 3
  str = str.toLowerCase();
  let p1 = 0;
  let p2 = str.length - 1;
  while (p1 < p2) {
    // for (let i = 0; i < Math.floor(str.length / 2); i++) {
    /*if (str[p1].match(/[a-z0-9]/i) == str[p2].match(/[a-z0-9]/i)) {
      return true;
    }*/
    if (!str[p1].match(/[a-z0-9]/i)) {
      p1++;
    } else if (!str[p2].match(/[a-z0-9]/i)) {
      p2--;
    } else if (str[p1] === str[p2]) {
      p1++;
      p2--;
    } else {
      return false;
    }
    // p1++;
    // p2--;
  }
  return true;
};

console.log(validPlindrome("A man, a plan, a canal: Panama"));
console.log(validPlindrome("race a car"));
console.log(validPlindrome(" "));
console.log(validPlindrome("a.b,."));
