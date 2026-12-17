function setUsername(username) {
  // checking whether the usename is available or not ...
  // code not shown here
  this.username = username; //it is the 'this' of its parent function
  console.log(this);
}

function createUser(username, password, email) {
  setUsername.call(this, username); // we are giving reference of "this" of this fxn
  this.password = password;
  this.email = email;
}

const Nilesh = new createUser("theNilesh", "1234", "me@code.com");

console.log(Nilesh);

// here  what is happening the fxn is called and its functional execution context but as soon the function ends
// the this inside that also wipe off
// so we want to keep that "this" after fxn end so we will use ".call"
