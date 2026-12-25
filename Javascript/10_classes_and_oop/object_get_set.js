// ==================== Getters & Setters with Object Literals ====================

/*
Object-Based Getters and Setters (Factory / Prototype Pattern):
- Just like in ES6 classes, you can define 'get' and 'set' directly inside an object literal.
- Underscore-prefixed properties (`_email`, `_password`) are used as backing fields
  to prevent infinite recursion when accessing `this.email` or `this.password`.
  (Note: `_` is a naming convention signaling "private/internal", not true JS privacy.)
- Using `Object.create(User)` creates a new object whose prototype is `User`,
  allowing it to inherit the properties, getters, and setters directly.
*/


// 1. Defining a base object literal with backing properties and getters/setters
const User = {
    _email: "sans@email.com",
    _password: "abc",

    // Getter for 'email': runs automatically when reading `tea.email`
    get email(){
        return this._email.toUpperCase();
    },

    // Setter for 'email': updates the backing property `_email`
    set email(value){
        this._email = value;
    },

    // Getter for 'password': runs automatically when reading `tea.password`
    get password(){
        return this._password.toUpperCase();
    },

    // Setter for 'password': updates the backing property `_password`
    set password(value){
        this._password = value;
    }
};


// 2. Creating a new object inheriting from `User` via Object.create()
// `tea` has `User` as its prototype, so accessing `tea.email` invokes User's getter
const tea = Object.create(User);

console.log(tea.email); // Expected Output: SANS@EMAIL.COM