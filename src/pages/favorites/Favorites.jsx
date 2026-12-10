import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import classes from './styles.module.scss';
import ProductCard from '@/components/ProductCard/ProductCard';
import { PRODUCTS_STORAGE_KEY, FAVORITES_PRODUCT_STORAGE_KEY } from '@/core/storageKeys';
import { localStorageService } from '@/core/localStorageService';

const Favorites = () => {
  const navigate = useNavigate();
  const products = localStorageService.get(PRODUCTS_STORAGE_KEY);
  const [favoritesProductsKeys, setFavoritesProductsKeys] = useState(
    () => localStorageService.get(FAVORITES_PRODUCT_STORAGE_KEY) ?? []
  );
  const favoritesProducts = useMemo(() =>
    products.filter(product => favoritesProductsKeys.includes(product.id), [products, favoritesProductsKeys])
  );
  const toggleFavorite = (key, exist) => {
    const newFavoritesProductKeys = exist
      ? favoritesProductsKeys.filter(productKey => productKey !== key)
      : [...favoritesProductsKeys, key];

    setFavoritesProductsKeys(newFavoritesProductKeys);
    localStorageService.set(FAVORITES_PRODUCT_STORAGE_KEY, newFavoritesProductKeys);
  };

  return (
    <div className={classes.favorites}>
      <h1>Избранное</h1>
      <div className={classes.favorites__products}>
        {favoritesProducts.map(product => (
          <ProductCard
            key={product.id}
            isFavorites={favoritesProductsKeys.some(key => key === product.id)}
            product={product}
            toggleFavorite={() =>
              toggleFavorite(
                product.id,
                favoritesProductsKeys.some(key => key === product.id)
              )
            }
            cardClick={() => navigate(`/products/${product.id}`)}
          />
        ))}
      </div>
    </div>
  );
};

export default Favorites;
