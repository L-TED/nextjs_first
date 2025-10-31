const getCandy = () => {
  return new Promise((suc, fail) => {
    setTimeout(() => {
      suc("maked Candy");
    }, 5000);
  });
};

const getChocolate = () => {
  return new Promise((suc, fail) => {
    setTimeout(() => {
      suc("maked Chocolate");
    }, 3000);
  });
};

const example = async () => {
  console.log("making Candy and Chocolate");

  const result = await getCandy();
  const result1 = await getChocolate();

  console.log(result, result1);

  console.log("successfully done making Candy and Chocolate");
};

// example();

// const getProduct = () => {
//   fetch()
//     .then((res) => res.json())
//     .then(console.log);
// };

const getProduct = async () => {
  const result = await fetch("https://dummyjson.com/products");
  const result1 = await result.json();
  console.log(result1);
};

getProduct();
