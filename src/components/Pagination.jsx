export default function Pagination({ page, totalPages, setPage }) {
  return (
    <div className="flex justify-center gap-4 mt-6">
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        Prev
      </button>
      <span>{page} / {totalPages}</span>
      <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
        Next
      </button>
    </div>
  );
}
