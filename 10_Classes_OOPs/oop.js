function user(username, device, isLoggedIn) {
  this.username = username;
  this.device = device;
  this.isLoggedIn = isLoggedIn;
  this.greeting = function () {
    console.log(`hello! ${this.username}`);
  };
  return this;
}

// user1 = user("ram", "samsung", true);
user2 = user("radha", "apple", true);
//console.log(user1, user2);

// you will see that both are user 2

// so we have to use new keyword

const user3 = new user("krishna", "samsung", false);

console.log(user2, user3);
