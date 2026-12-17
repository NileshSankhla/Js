{
  class cls {
    constructor(name, mail, password) {
      this.name = name;
      this.mail = mail;
      this.password = password;
    }

    get mail() {
      return this._mail.toLowerCase();
    }
    set mail(value) {
      this._mail = value;
    }
  }

  u1 = new cls("user1", "uSer@one.com", "123");

  console.log(u1);
  console.log(u1._mail);
  console.log(u1.mail);

  // you can see the difference
}

// method second the actual behind the scene

{
  function cls(name, mail, password) {
    this.name = name;
    this._mail = mail;
    this.password = password;
    Object.defineProperty(this, "mail", {
      get: function () {
        return this._mail.toLowerCase();
      },

      set: function (value) {
        this._mail = value;
      },
    });
  }

  u1 = new cls("user1", "uSer@one.com", "123");

  console.log(u1);
  console.log(u1._mail);
  console.log(u1.mail);
}

// third the object based method

{
  cls = {
    name: "u1",
    _mail: "uSer@one.com",
    password: "123",
    get mail() {
      return this._mail.toUpperCase();
    },
    set mail(value) {
      this._mail = value;
    },
  };

  const u1 = Object.create(cls);
  console.log(u1);
  console.log(u1._mail);
  console.log(u1.mail);
}
/*const u1 = Object.create(cls);

Object.defineProperty(u1, "mail", {
  get() {
    return this._mail.toLowerCase(); // u1's getter
  },
  set(value) {
    this._mail = value.trim();       // u1's setter
  },
});

u1.mail = "  New@Example.COM  ";
console.log(u1.mail); // "new@example.com" */
