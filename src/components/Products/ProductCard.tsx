import type { Product } from "../../types/product.types";
import { TagIcon, ArchiveBoxIcon, StarIcon, FireIcon } from "@heroicons/react/24/solid";

type ProductCardPropsTypes =
  | "title"
  | "category"
  | "rating"
  | "thumbnail"
  | "price"
  | "tags"
  | "description"
  | "brand";

const ProductCard = (props: Pick<Product, ProductCardPropsTypes>) => {
  const { title, category, price, rating, thumbnail, tags,brand } = props;

  return (
    <div className="card bg-base-100 w-full max-w-xs mx-auto sm:max-w-sm  shadow-md mb-5 hover:shadow-lg transition-all">
      <figure>
        <img src={thumbnail} className="h-50" alt={title} loading="lazy" />
      </figure>
      <div className="card-body">
        <h2 className="card-title text-gray-700">{title}</h2>

        <div className="flex justify-between py-3">
          <div className="flex items-center capitalize">
            <ArchiveBoxIcon className="w-4 h-4 text-cyan-600 mr-1" />
            category: {category}
          </div>
          <div className="flex items-center">
            <FireIcon className="w-4 h-4 text-red-600 mr-1" />
            Brand : {brand}
          </div>
        </div>
     
        <div className="card-actions items-center">
          <TagIcon className="h-4 w-4 " /> <span>tags:</span>
          {tags?.map((tag) => (
            <div className="badge badge-soft badge-accent">{tag}</div>
          ))}
        </div>
        <div className="flex justify-between pt-2">
          <div>
            <span className="font-semibold text-2xl">${price}</span>
          </div>
          <div className="flex items-center font-medium">
            <StarIcon className="w-4 h-4 text-warning mr-1" />
            {rating}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
