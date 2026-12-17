class user {
  constructor(username, mail) {
    this.username = username;
    this.mail = mail;
  }
  loudOut() {
    console.log(`I am user ${this.username} and my mail is ${this.mail}`);
  }
}

class superuser extends user {
  constructor(username, mail, access) {
    super(username, mail); // runs user constructor
    this.access = access; // now this is initialized
    this.mail = "NowLetsSee";
    // super(username, mail); // the properties which have been taken from user

    this.access = access;
  }

  amIadmin() {
    console.log(`Yes ${this.username} is admin `);
  }
}

const Ram = new user("ram", "ram@god.com");
const ShreeRam = new superuser("Shree_Ram", "Ram@god.com", "admin");

console.log(Ram, ShreeRam);
