const findMostFrequentVowelAndConstant = (str) => {
  let vowelsSet = new Set(["a", "e", "i", "o", "u"]);
  let Obj = {};
  let VCount = 0;
  let CCount = 0;

  for (let i = 0; i < str.length; i++) {
    Obj[str[i]] ? Obj[str[i]]++ : (Obj[str[i]] = 1);
  }

  let objKeys = Object.keys(Obj);
  for (let i = 0; i < objKeys.length; i++) {
    if (vowelsSet.has(objKeys[i])) {
      VCount = VCount < Obj[objKeys[i]] ? Obj[objKeys[i]] : VCount++;
    } else {
      CCount = CCount < Obj[objKeys[i]] ? Obj[objKeys[i]] : CCount++;
    }
  }
  return [CCount, VCount];
  return CCount == VCount ? VCount : VCount + CCount;

  for (let i = 0; i < str.length; i++) {
    if (vowelsSet.has(str[i])) {
      vowelsCount++;
    }
    if (constantsSet.has(str[i])) {
      constantsCount++;
    }
  }
  console.log("vowelsCount", vowelsCount);
  console.log("constantsCount", constantsCount);

  return vowelsCount == constantsCount
    ? constantsCount
    : vowelsCount + constantsCount;
};

console.log(findMostFrequentVowelAndConstant("successes"));
console.log(findMostFrequentVowelAndConstant("aeiaeia"));
console.log(findMostFrequentVowelAndConstant("og"));
