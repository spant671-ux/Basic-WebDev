// ==================== Getters & Setters in JavaScript Classes ====================

/*
What are Getters and Setters?
- 'get' and 'set' allow you to control how an object's properties are read and updated.
- They are accessed like regular properties (e.g., `sans.email`), NOT called like functions (`sans.email()`).
- Common use cases: formatting values on read, validating/transforming values on write,
  or hiding the raw underlying value (e.g., password).

IMPORTANT: Avoiding the Infinite Recursion (Stack Overflow) Trap:
- If you define `get email()` / `set email(value)` and write `this.email = value` inside the setter
  or `return this.email` inside the getter, the constructor and getter/setter will call each other
  endlessly, causing: `RangeError: Maximum call stack size exceeded`.
- Solution: Use a separate backing property name (conventionally prefixed with `_`, like `_email` / `_password`).
*/


// 1. Defining a class with getters and setters
class User {
    constructor(email, password){
        // Assigning to this.email and this.password triggers the setters below,
        // NOT direct property creation on the instance.
        this.email = email;
        this.password = password;
    }

    // Getter for 'email': runs automatically when reading `instance.email`
    get email(){
        return this._email.toUpperCase();
    }

    // Setter for 'email': runs automatically when assigning `instance.email = ...`
    // Stores the raw value in a separate backing property `_email` to avoid recursion
    set email(value){
        this._email = value;
    }

    // Getter for 'password': transforms/formats the returned value instead of exposing the raw password
    get password(){
        return `${this._password}isPassword`;
    }

    // Setter for 'password': stores the raw password in `_password`
    set password(value){
        this._password = value;
    }
}


// 2. Creating an instance and testing getter/setter access
const sans = new User("sp123@gmail.com", "abc");

console.log(sans.password); // Expected Output: abcisPassword
console.log(sans.email);    // Expected Output: SP123@GMAIL.COM