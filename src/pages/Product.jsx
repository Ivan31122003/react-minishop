import { useParams, useOutletContext } from "react-router-dom";

const Product = () => {
  const { id } = useParams();
  const { products, setProducts } = useOutletContext();
  const currentProduct = products.find((product) => product.id === id);

  return <div>{currentProduct.title}</div>;
};

export default Product;
