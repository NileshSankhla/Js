{
  // this work after ES 6
  class User {
    constructor(username, password, email) {
      this.username = username;
      this.password = password;
      this.email = email;
    }
    encryptPassword() {
      this.password = this.password + "abc";
    }
  }

  Nilesh = new User("ns", "123", "ns@me.com");

  console.log(Nilesh);
  Nilesh.encryptPassword();

  console.log(Nilesh);
}

//Behind the scnes

{
  function User(username, password, email) {
    this.username = username;
    this.password = password;
    this.email = email;
  }

  User.prototype.encryptPassword = function () {
    this.password = this.password + "abc";
  };
  Nilesh = new User("ns", "123", "ns@me.com");

  console.log(Nilesh);
  Nilesh.encryptPassword();

  console.log(Nilesh);
}
