class USER {
  constructor(username) {
    this.username = username;
  }

  // `static` puts a method on the class, not on objects made from the class.
  // Call USER.logMe(), not nilesh.logMe(). In this method, `this` is USER,
  // so this.username is undefined; each username belongs to an instance.
  static logMe() {
    console.log(this.username);
  }

  // Use case: a factory creates an instance without needing an existing one.
  // static fromJSON(data) {
  //   return new USER(data.username);
  // }
  // const person = USER.fromJSON({ username: "ns" });
}

class teacher extends USER {
  constructor(username, mail) {
    super(username);
    this.mail = mail;
  }
  loudOut() {
    console.log("I am teacher ");
  }
}

nilesh = new USER("ns");
ravi = new teacher("ravi", "mail@yahoo.com");

console.log(nilesh, ravi);
nilesh.logMe(); // TypeError: static methods are called on the class, not instances.
ravi.logMe(); // The inherited static method can be called as teacher.logMe().
//nilesh.loudOut();
ravi.loudOut();
