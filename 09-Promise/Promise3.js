function fetchprofile(successcallback, errorcallback) {
  let datareceived = true;
  if (datareceived) {
    successcallback("data received");
  } else {
    errorcallback("data not received");
  }
}

fetchprofile(
  (message) => {
    console.log(message);
    fetchprofile(
      (nextmessage) => {
        console.log("next message:" + nextmessage);
      },
      (nexterror) => {
        console.log("next error:" + nexterror);
      },
    );
  },
  (error) => {
    console.log(error);
  },
);

//hints to understand easily, just think about the seperate if else condition,
//here we are using two if else conditions
