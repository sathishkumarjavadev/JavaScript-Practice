function fetchprofile(successcallback, errorcallback) {
  let datareceived = true;
  if (datareceived) {
    successcallback("data received");
  } else {
    errorcallback("data not received");
  }
}

fetchprofile(
  (profilefetchedsuccessfully) => {
    console.log(profilefetchedsuccessfully);
  },
  (notfetched) => {
    console.log(notfetched);
  },
);

//hints to understand easily, just think about the seperate if else condition,
//here we are using two if else conditions
