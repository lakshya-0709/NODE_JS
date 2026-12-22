const logical = () => {
  let num = 5;
  if (num = 10) { // assignment not comparing use === instead or ==
    console.log(num);
  } else {
    console.log("num is not 10");
  }
};
exports.logical = logical;