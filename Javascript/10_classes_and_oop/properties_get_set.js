// ==================== Getters & Setters Using Object.defineProperty() ====================

/*
Legacy / Behind-the-Scenes Approach (Pre-ES6):
- Before ES6 introduced 'get' and 'set' inside classes, getters and setters were added
  inside constructor functions using `Object.defineProperty(obj, propName, descriptor)`.
- In JavaScript, functions are also objects, so you can attach accessor descriptors
  (`get` and `set`) directly to `this` during construction.
- Separate backing properties (`_email`, `_password`) are still required to prevent
  infinite recursion (`RangeError: Maximum call stack size exceeded`).
*/


// 1. Defining a constructor function with property descriptors
function User(email, password){
    // Backing properties to store the actual values
    this._email = email;
    this._password = password;

    // Define getter & setter for 'email' on the current instance (`this`)
    Object.defineProperty(this, "email", {
        get: function(){
            return this._email.toUpperCase();
        },
        set: function(value){
            this._email = value;
        }
    });

    // Define getter & setter for 'password' on the current instance (`this`)
    Object.defineProperty(this, "password", {
        get: function(){
            return this._password.toUpperCase();
        },
        set: function(value){
            this._password = value;
        }
    });
}


// 2. Creating an instance and testing getter/setter access
const sans = new User("sans@gmail.com", "123");

console.log(sans.email);    // Expected Output: SANS@GMAIL.COM
console.log(sans.password); // Expected Output: 123