import { useEffect, useState } from "react";

export default function Home() {
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [allProducts, setAllProducts] = useState([]);
  const [isUpdate, setIsUpdate] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [totalPrice, setTotalPrice] = useState(0);

  const clearInputs = () => {
    setProductName("");
    setProductPrice("");
  };

  const handleName = (e) => setProductName(e.target.value);
  const handlePrice = (e) => setProductPrice(e.target.value);

  function submitForm() {
    const product = {
      id: Date.now(),
      name: productName.trim(),
      price: Number(productPrice) || 0,
    };
    setAllProducts((prev) => [...prev, product]);
    clearInputs();
  }

  function preUpdate(id) {
    const myProduct = allProducts.find((p) => p.id === id);
    if (!myProduct) return;
    setProductName(myProduct.name);
    setProductPrice(String(myProduct.price));
    setIsUpdate(true);
    setEditingId(id);
  }

  function updateProduct() {
    setAllProducts((prev) => {
      const newProducts = structuredClone(prev);
      const idx = newProducts.findIndex((p) => p.id === editingId);
      if (idx === -1) return prev;
      newProducts[idx] = {
        ...newProducts[idx],
        name: productName.trim(),
        price: Number(productPrice) || 0,
      };
      return newProducts;
    });
    clearInputs();
    setIsUpdate(false);
    setEditingId(null);
  }

  function deleteProduct(id) {
    setAllProducts((prev) => prev.filter((p) => p.id !== id));
  }

  useEffect(() => {
    let total = 0;
    for (let i = 0; i < allProducts.length; i++) {
      total += Number(allProducts[i].price) || 0;
    }
    setTotalPrice(total);
  }, [allProducts]);

  return (
    <>
      <section>
        <div className="w-50 mx-auto mt-5">
          <div className="bg-white rounded-4 shadow-lg p-5">
            <h1 className="display-5 text-center">CRUD APP</h1>
            <p className="ms-3 rounded-2 bg-primary text-white p-2" style={{ width: "fit-content" }}>
              Total Price: ${totalPrice}
            </p>

            <div className="d-flex flex-column gap-3 mt-4">
              <input
                type="text"
                className="form-control"
                placeholder="Product Name..."
                onChange={handleName}
                value={productName}
              />
              <input
                type="number"
                className="form-control"
                placeholder="Product Price..."
                onChange={handlePrice}
                value={productPrice}
              />

              {isUpdate ? (
                <button className="btn btn-warning" onClick={updateProduct}>
                  Update Product
                </button>
              ) : (
                <button className="btn btn-primary" onClick={submitForm}>
                  Add Product
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="w-75 mx-auto mt-5">
          <table className="table table-primary table-striped text-center align-middle">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Product Name</th>
                <th scope="col">Product Price</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {allProducts.map((product, index) => (
                <tr key={product.id}>
                  <th scope="row">{index + 1}</th>
                  <td>{product.name}</td>
                  <td>${product.price}</td>
                  <td className="d-flex justify-content-center gap-2">
                    <button className="btn btn-warning" onClick={() => preUpdate(product.id)}>
                      Update
                    </button>
                    <button className="btn btn-danger" onClick={() => deleteProduct(product.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
