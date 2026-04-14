//for an example it is used to fetch the API, it will throw an error as an function (resolve, reject)
// promise is an object
let newpromise = new Promise((resolve, reject) => {
  let datareceived = true;
  if (datareceived == true) {
    resolve("data received");
  } else {
    reject("data not received");
  }
});
//promise chaining call
newpromise
  .then((message) => {
    console.log("success: " + message);
    return "next success" + message;
  })
  .then((nextmessage) => {
    console.log(nextmessage);
  })
  .catch((error) => {
    console.log("failure: " + error);
  })
  .finally(() => {
    console.log("end");
  });
