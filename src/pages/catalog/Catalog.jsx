import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import classes from "./styles.module.scss";
import ProductCard from "@/components/ProductCard/ProductCard";
import { FAVORITES_PRODUCT_STORAGE_KEY } from "@/core/storageKeys";
import { localStorageService } from "@/core/localStorageService";

const Catalog = () => {
  const navigate = useNavigate();
  const { products } = useOutletContext();
  const [searchText, setSearchText] = useState("");
  const [favoritesProductKeys, setFavoritesProductKeys] = useState(
    () => localStorageService.get(FAVORITES_PRODUCT_STORAGE_KEY) ?? [],
  );
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchText.toLowerCase().trim()),
  );
  const toggleFavorite = (key, exist) => {
    const newFavoritesProductKeys = exist
      ? favoritesProductKeys.filter((productKey) => productKey !== key)
      : [...favoritesProductKeys, key];

    setFavoritesProductKeys(newFavoritesProductKeys);
    localStorageService.set(
      FAVORITES_PRODUCT_STORAGE_KEY,
      newFavoritesProductKeys,
    );
  };

  return (
    <main>
      <h1>Каталог товаров</h1>
      <form className={classes.form}>
        <input
          value={searchText}
          onChange={(e) => setSearchText(e.currentTarget.value)}
        ></input>
        <select>
          <option value="chocolate">Chocolate</option>
          <option value="strawberry">Strawberry</option>
          <option value="vanilla">Vanilla</option>
        </select>{" "}
      </form>
      <div className={classes.products}>
        {filteredProducts?.map((product) => (
          <ProductCard
            key={product.id}
            isFavorites={favoritesProductKeys.some((key) => key === product.id)}
            product={product}
            toggleFavorite={() =>
              toggleFavorite(
                product.id,
                favoritesProductKeys.some((key) => key === product.id),
              )
            }
            cardClick={() => navigate(`/products/${product.id}`)}
          />
        ))}
      </div>
    </main>
  );
};

export default Catalog;
