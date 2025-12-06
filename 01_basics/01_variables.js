const accountId = 213323
let accountEmail = "ajeet@google.co."
var accountPassword = "3243"
accountCity = "Tamilnadu"

// accountId = 3   --> not allow
accountEmail = "varma@google.co."
accountPassword = "0202"
accountCity = "Tamil"
console.log(accountId);
console.table({accountId, accountEmail, accountPassword, accountCity})

/*
Prefer not to use var
because of issue in block scope and functional scope 
*/
