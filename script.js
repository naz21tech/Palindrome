function Reconstruct() {
  let words ='';
  words = document.getElementById("rome-input").value;
  let palindrome = true;
  for (let i = 0; i < words.length / 2; i++) {
    if (words[i] !== words[words.length - 1 - i]) {
      palindrome = false;
      break;
    }
  }
  let show = palindrome;
 document.getElementById('display').innerHTML = show ;
  console.log(palindrome);
}