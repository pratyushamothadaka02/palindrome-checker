const input = document.getElementById("inputText");
const result = document.getElementById("result");

function reverseString(str) {
  return str.split("").reverse().join("");
}

function palindromeCheck() {
  const originalText = input.value;
  const reverseText = reverseString(originalText);
  if (originalText === reverseText) {
    result.textContent = "It is a Palindrome!";
    result.classList.remove("notPalindrome");
    result.classList.add("palindrome");
  } else {
    result.textContent = "Sorry! Not a Palindrome!";
    result.classList.remove("palindrome");
    result.classList.add("notPalindrome");
  }
  input.value = "";
}
