export function capitalize(str) {
  str = str.toLowerCase();
  let arr = str.split("");
  let firstChar = arr[0];
  firstChar = firstChar.toUpperCase();
  arr.splice(0, 1, firstChar);
  str = arr.join("");
  return str;
}

export function reverseString(str) {
  let arr = str.split("");
  let temp = [];
  for (let i = 0, n = arr.length; i < arr.length; i++, n--) {
    temp[i] = arr[n - 1];
  }
  arr = temp;
  str = arr.join("");
  return str;
}

export const calculator = {
  add: function (a, b) {
    return a + b;
  },

  subtract: function (a, b) {
    return a - b;
  },

  divide: function (a, b) {
    return a / b;
  },

  multiply: function (a, b) {
    return a * b;
  },
};

export function caesarCipher(plaintext, shiftfactor) {
  const alphabets = [
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h",
    "i",
    "j",
    "k",
    "l",
    "m",
    "n",
    "o",
    "p",
    "q",
    "r",
    "s",
    "t",
    "u",
    "v",
    "w",
    "x",
    "y",
    "z",
  ];

  const isAlphabet = (item) => {
    return alphabets.includes(item.toLowerCase());
  };

  const calcShiftedIndex = (item) => {
    item = item.toLowerCase();
    let shiftedIndex = (alphabets.indexOf(item) + shiftfactor) % 26;
    return shiftedIndex;
  };

  const createCipherText = () => {
    let splitString = plaintext.split("");
    let cipherArray = splitString.map((item) => {
      let shiftedIndex = calcShiftedIndex(item);

      if (item === item.toUpperCase() && isAlphabet(item)) {
        item = alphabets[shiftedIndex].toUpperCase();
        return item;
      } else if (isAlphabet(item)) {
        item = alphabets[shiftedIndex];
        return item;
      } else {
        return item;
      }
    });
    return cipherArray.join("");
  };

  const cipherText = createCipherText();
  return cipherText;
}

export function analyzeArray(arr) {
  const average = () => {
    let result = arr.reduce((sum, current) => sum + current, 0);
    let avg = result / arr.length;
    return avg;
  };

  const min = () => {
    let min = arr[0];
    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i + 1] < min) {
        min = arr[i + 1];
      }
    }
    return min;
  };

  const max = () => {
    let max = arr[0];
    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i + 1] > max) {
        max = arr[i + 1];
      }
    }
    return max;
  };

  return {
    average: average(),
    min: min(),
    max: max(),
    length: arr.length,
  };
}
