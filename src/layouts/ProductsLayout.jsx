import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { PRODUCTS_STORAGE_KEY } from '@/core/storageKeys';
import { localStorageService } from '@/core/localStorageService';

const ProductsLayout = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const products = localStorageService.get(PRODUCTS_STORAGE_KEY) ?? [];
    setProducts(products);
  }, []);

  return <Outlet context={{ products, setProducts }} />;
};

export default ProductsLayout;
