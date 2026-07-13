function maskEmail(email) {
  const star = "*";
  let firstLetter = email.slice(0, 1)
  let atLocation = email.indexOf("@");
  let lastLetter = email.slice (atLocation - 1, atLocation);
  let numOfCharacters = (atLocation - 2);

  return firstLetter + star.repeat(numOfCharacters) + lastLetter + email.slice(atLocation);
}

let email = "apple.pie@example.com";

console.log(email);
console.log(maskEmail(email));

email = "freecodecamp@example.com";

console.log(email);
console.log(maskEmail(email));

email = "info@test.dev";

console.log(email);
console.log(maskEmail(email));

email = "user@domain.org";

console.log(email);
console.log(maskEmail(email));