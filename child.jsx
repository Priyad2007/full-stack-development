
function Child({ name, id, category, price, brand }) {
  return (
    <div>
      <h2>Product Details</h2>

      <h3>Product Name: {name}</h3>
      <h3>Product ID: {id}</h3>
      <h3>Category: {category}</h3>
      <h3>Price: ₹{price}</h3>
      <h3>Brand: {brand}</h3>

      <hr />
    </div>
  );
}

export default Child;
