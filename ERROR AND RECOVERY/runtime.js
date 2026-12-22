const runtime = () => {
  console.log(x); // not defined
  let num = 98;
  num(); //not a function
};

module.exports = runtime;