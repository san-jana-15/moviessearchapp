import React from 'react'


export default function Pagination({ currentPage, totalResults, onPageChange }){
const totalPages = Math.ceil(totalResults / 10)


return (
<div className="mt-6 flex items-center justify-center gap-2">
<button onClick={()=>onPageChange(Math.max(1, currentPage-1))} disabled={currentPage===1} className="px-3 py-1 rounded border disabled:opacity-50">Prev</button>
<span>Page {currentPage} of {totalPages}</span>
<button onClick={()=>onPageChange(Math.min(totalPages, currentPage+1))} disabled={currentPage===totalPages} className="px-3 py-1 rounded border disabled:opacity-50">Next</button>
</div>
)
}