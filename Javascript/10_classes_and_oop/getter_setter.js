class User {
    constructor(email, password){
        this.email = email;
        this.password = password;
    }
    get email(){
        return this._email.toUpperCase();
    }
    set email(value){
        this._email = value
    }
    get password(){
        return `${this._password}isPassword`
    }
    set password(value){
        this._password = value
    }
}

const sans = new User("sp123@gmail.com", "abc")
console.log(sans.password);
console.log(sans.email)