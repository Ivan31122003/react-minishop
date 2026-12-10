import { memo } from "react";
import classes from "./styles.module.scss";

const ProductCard = memo(
  ({ product, isFavorites, toggleFavorite, cardClick }) => {
    const handleToggleFavorite = (e) => {
      e.stopPropagation();
      toggleFavorite();
    };

    return (
      <div className={classes.productCard} onClick={cardClick}>
        <span className={classes.productCard__category}>
          {product.category}
        </span>
        <span className={classes.productCard__title}>{product.title}</span>
        <span className={classes.productCard__description}>
          {product.description}
        </span>
        <span className={classes.productCard__price}>{product.price}</span>
        <button
          className={classes.productCard__toggleFavoriteButton}
          onClick={(e) => handleToggleFavorite(e)}
        >
          {isFavorites ? "Убрать из избранного" : "Добавить в избранное"}
        </button>
      </div>
    );
  },
);

export default ProductCard;
