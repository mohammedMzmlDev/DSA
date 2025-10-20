const IsomorphicStrings = (s, t) => {
  /* if (s.length != t.length) return false;
  let obj = {};
  let obj2 = {};
  for (let i = 0; i < s.length; i++) {
    if (obj[s[i]]) {
      if (obj[s[i]] != t[i]) {
        return false;
      }
    } else {
      if (obj[t[i]] && obj[t[i]] == t[i]) {
        return false;
      }
      if (obj2[t[i]] && obj2[t[i]] != s[i]) {
        return false;
      }
      obj[s[i]] = t[i];
      obj2[t[i]] = s[i];
    }
  }
  return true; */
  let obj1 = {};
  let obj2 = {};
  for (let i = 0; i < s.length; i++) {
    if (!obj1[s[i]] && !obj2[t[i]]) {
      obj1[s[i]] = t[i];
      obj2[t[i]] = s[i];
    } else if (obj2[t[i]] !== s[i]) {
      return false;
    }
  }
  return true;
};

console.log(IsomorphicStrings("paper", "title")); // true
console.log(IsomorphicStrings("foo", "bar")); // false
console.log(IsomorphicStrings("bar", "foo")); // false
console.log(IsomorphicStrings("egg", "add")); // true
console.log(IsomorphicStrings("badc", "baba")); // false
console.log(IsomorphicStrings("egcd", "adfd")); // false

// CHECK FOR "foo" "bar" and "bar" "foo"
/* console.log(IsomorphicStrings("egg", "add")); // true
console.log(IsomorphicStrings("foo", "bar")); // false
console.log(IsomorphicStrings("bar", "foo")); // false
console.log(IsomorphicStrings("paper", "title")); // true */
