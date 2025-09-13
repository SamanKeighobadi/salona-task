import { useState } from "react";
// ****** Custom Components ****** //
import Pagination from "../components/pagination/Pagination";
import ProductsList from "../components/Products/ProductsList";
import Skeleton from "../components/utils/Skeleton";
import SearchBox from "../components/ui/SearchBox";
// ****** Custom Hooks ****** //
import { useFetchProducts } from "../hooks/useFetchProducts";
import { useDebounce } from "../hooks/useDebounce";

const ProductsPage = () => {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  const pageSize = 12;

  const { data, isLoading, isError, error } = useFetchProducts({
    page,
    pageSize,
  });

  if (isLoading && !data) {
    return (
      <div className="text-center grid grid-cols-3 ">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} />
        ))}
      </div>
    );
  }

  const totalPages = Math.ceil((data?.total ?? 0) / pageSize);

  const filteredProducts =
    data?.products.filter((product) =>
      product.title.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
    ) ?? [];

  if (isError) {
    return (
      <div className="text-center">
        <p>Something happend! {error.message}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-center mb-10 ">
        <SearchBox
          placeholder="search ..."
          search={searchQuery}
          setSearch={setSearchQuery}
        />
      </div>

      <ProductsList products={filteredProducts} />

      <div className="flex justify-center">
        <Pagination
          totalData={totalPages}
          currentPage={page}
          setCurrentPage={setPage}
        />
      </div>
    </div>
  );
};

export default ProductsPage;
