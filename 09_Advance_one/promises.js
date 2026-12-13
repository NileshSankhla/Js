const test = true;

const MyPromise = new Promise((resolve, reject) => {
  if (!test) {
    setTimeout(() => {
      console.log("The DB is connected");
      resolve("connected");
    }, 4000);
  } else {
    reject("Disconnected");
  }
});

MyPromise.then((DB_Status) => {
  console.log(`DB Status => ${DB_Status}`);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: "ns11",
        isLoggedIn: false,
      });
    }, 6000);
  });
})
  .then((user) => {
    return user.id;
  })
  .then((id) => console.log(`userid found is ${id}`))
  .catch((err) => {
    console.log(`DB Status => ${err}`);
  });

const thePromise = new Promise((resolve, reject) => {
  let error = true;
  setTimeout(function () {
    if (!error) {
      resolve({ username: "nilesh", pass: "1234" });
    } else {
      reject("couldn't established connection");
    }
  }, 2000);
});

async function consumePromise() {
  try {
    const response = await thePromise;
    console.log(response);
  } catch (error) {
    console.log(error); //the thing to notice that thePromise is inside scope of try still catch got the error
  }
}

consumePromise();

async function getAllUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}

getAllUsers();

fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => {
    return response.json();
  })
  .then((data) => console.log(data))
  .catch((error) => console.log(error));
