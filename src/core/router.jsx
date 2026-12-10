import { createBrowserRouter, redirect } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import ProductsLayout from "@/layouts/ProductsLayout";
import Catalog from "@/pages/catalog";
import Product from "@/pages/product";
import Favorites from "@/pages/favorites";
import { AUTH_STATUS_STORAGE_KEY } from "@/core/storageKeys";
import { localStorageService } from "@/core/localStorageService";

const favoritesLoader = () => {
  const authStatus = localStorageService.get(AUTH_STATUS_STORAGE_KEY);
  if (!authStatus) {
    return redirect("/products");
  }
  return null;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, loader: () => redirect("/products") },
      {
        path: "products",
        element: <ProductsLayout />,
        children: [
          { index: true, element: <Catalog /> },
          { path: ":id", element: <Product /> },
        ],
      },
      {
        path: "favorites",
        loader: favoritesLoader,
        element: <Favorites />,
      },
      { path: "*", element: <span>404</span> },
    ],
  },
]);

export default router;
