type PaginationProps = {
  totalData: number;

  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  currentPage: number;
};

const Pagination = (props: PaginationProps) => {
  const { currentPage, setCurrentPage, totalData } = props;

  const pagesCount = Array.from({ length: totalData }, (_, i) => i + 1);

  const startPage = Math.max(1, currentPage - Math.floor(5 / 2));
  const endPage = Math.min(totalData, startPage + 5 - 1);
  const visiblePages = pagesCount.slice(startPage - 1, endPage);

  const showLeftEllipsis = startPage > 2;
  const showRightEllipsis = endPage < totalData - 1;

  return (
    <div className="join">
      <button
        aria-label="left"
        className="join-item btn"
        onClick={() => setCurrentPage(currentPage - 1)}
        disabled={currentPage === 1}
      >
        «
      </button>

      <button
        className={`join-item btn ${
          currentPage === 1 ? "btn-active btn-primary" : "btn"
        } hover:scale-105 transition-transform`}
        onClick={() => setCurrentPage(1)}
      >
        1
      </button>

      {showLeftEllipsis && (
        <span className="join-item btn  disabled cursor-default">
          ...
        </span>
      )}

      {visiblePages.map((page) => {
        if (page === 1 || page === totalData) return null;
        return (
          <button
            key={page}
            className={`join-item btn ${
              currentPage === page ? "btn-active btn-primary" : "btn"
            } hover:scale-105 transition-transform`}
            onClick={() => setCurrentPage(page)}
          >
            {page}
          </button>
        );
      })}

      {showRightEllipsis && (
        <span className="join-item btn btn disabled cursor-default">
          ...
        </span>
      )}

      {totalData > 1 && (
        <button
          className={`join-item btn ${
            currentPage === totalData ? "btn-active btn-primary" : "btn"
          } hover:scale-105 transition-transform`}
          onClick={() => setCurrentPage(totalData)}
        >
          {totalData}
        </button>
      )}

      <button
        className="join-item btn"
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage === totalData}
      >
        »
      </button>
    </div>
  );
};

export default Pagination;
