/* eslint-disable @typescript-eslint/no-unused-vars */
import { Button } from "@/components/ui/button";
import { type PaginationControls } from "@/types/PaginationType";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

export const ProductPaginationControls: React.FC<PaginationControls> = ({ pagination, page, goToPage, nextPage, previousPage }) => {
  if (!pagination || pagination.totalPages <= 1) return null;

  const getPageNumbers = (): (number | string)[] => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;
    const totalPages = pagination.totalPages;
    const currentPage = pagination.currentPage;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    return pages;
  };

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8 p-4 bg-white rounded-lg shadow-sm border">
      <div className="text-sm text-gray-600">
        Page <span className="font-semibold">{pagination.currentPage}</span> of{' '}
        <span className="font-semibold">{pagination.totalPages}</span>
        <span className="ml-2 text-gray-500">
          ({pagination.totalItems} total items)
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Button
          onClick={() => goToPage(1)}
          disabled={!pagination.hasPreviousPage}
          className="p-2 rounded-lg border hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          title="First page"
        >
          <ChevronsLeft className="w-4 h-4" />
        </Button>

        <Button
          onClick={previousPage}
          disabled={!pagination.hasPreviousPage}
          className="p-2 rounded-lg border hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          title="Previous page"
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>

        <div className="hidden sm:flex items-center gap-1">
          {getPageNumbers().map((pageNum, idx) =>
            pageNum === '...' ? (
              <span key={`ellipsis-${idx}`} className="px-3 py-2 text-gray-400">
                ...
              </span>
            ) : (
              <Button
                key={pageNum}
                onClick={() => goToPage(pageNum as number)}
                className={`px-3 py-2 rounded-lg font-medium transition-colors ${
                  pagination.currentPage === pageNum
                    ? 'bg-blue-600 text-white'
                    : 'border hover:bg-gray-50 text-gray-700'
                }`}
              >
                {pageNum}
              </Button>
            )
          )}
        </div>

        <Button
          onClick={nextPage}
          disabled={!pagination.hasNextPage}
          className="p-2 rounded-lg border hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          title="Next page"
        >
          <ChevronRight className="w-4 h-4" />
        </Button>

        <Button
          onClick={() => goToPage(pagination.totalPages)}
          disabled={!pagination.hasNextPage}
          className="p-2 rounded-lg border hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          title="Last page"
        >
          <ChevronsRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};