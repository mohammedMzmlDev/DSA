const validAnagram = (str1, str2) => {
  if (str1.length != str2.length) return false;
  let obj = {};
  for (let i = 0; i < str1.length; i++) {
    obj[str1[i]] = obj[str1[i]] ? obj[str1[i]] + 1 : 1;
  }

  for (let i = 0; i < str2.length; i++) {
    if (obj[str2[i]]) {
      obj[str2[i]]--;
    } else {
      return false;
    }
  }
  return true;
};

// console.log(validAnagram("anagram", "nagaram"));
// console.log(validAnagram("rat", "car"));
console.log(validAnagram("rata", "ratt"));
