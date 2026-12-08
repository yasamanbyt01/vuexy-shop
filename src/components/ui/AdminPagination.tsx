interface AdminPaginationProps {
  currentPage: number;
  totalPages: number;
  startItem: number;
  endItem: number;
  total: number;
  itemLabel: string;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

const AdminPagination = ({
  currentPage,
  totalPages,
  startItem,
  endItem,
  total,
  itemLabel,
  onPageChange,
  disabled = false,
}: AdminPaginationProps) => {
  const safeTotalPages = Math.max(1, totalPages);
  const safeCurrentPage = Math.min(Math.max(1, currentPage), safeTotalPages);
  const isPreviousDisabled = disabled || safeCurrentPage <= 1;
  const isNextDisabled = disabled || safeCurrentPage >= safeTotalPages;

  return (
    <div className="admin-pagination d-flex flex-nowrap align-items-center justify-content-between gap-2 p-3 border-top">
      <small className="admin-pagination-summary text-body-secondary">
        نمایش {startItem.toLocaleString("fa-IR")} تا{" "}
        {endItem.toLocaleString("fa-IR")} از {total.toLocaleString("fa-IR")}{" "}
        {itemLabel}
      </small>

      <nav className="admin-pagination-controls" aria-label="صفحه‌بندی">
        <div className="d-flex align-items-center gap-2">
          <button
            type="button"
            className="btn btn-label-secondary btn-sm"
            onClick={() => onPageChange(safeCurrentPage - 1)}
            disabled={isPreviousDisabled}
          >
            <i
              className="icon-base ti tabler-chevron-right me-1"
              aria-hidden="true"
            />
            قبلی
          </button>

          <span className="small text-body-secondary" aria-live="polite">
            {safeCurrentPage.toLocaleString("fa-IR")} /{" "}
            {safeTotalPages.toLocaleString("fa-IR")}
          </span>

          <button
            type="button"
            className="btn btn-label-secondary btn-sm"
            onClick={() => onPageChange(safeCurrentPage + 1)}
            disabled={isNextDisabled}
          >
            بعدی
            <i
              className="icon-base ti tabler-chevron-left ms-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </nav>
    </div>
  );
};

export default AdminPagination;
