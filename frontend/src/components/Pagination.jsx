const Pagination = ({ page, totalPages, onChange }) => {
  const displayTotal = totalPages > 0 ? totalPages : 1;
  const displayPage = page > 0 ? page : 1;

  return (
    <div className="footer-bar">
      <div className="pagination-pill">
        <button 
          className="pg-btn" 
          disabled={displayPage <= 1} 
          onClick={() => onChange(displayPage - 1)}
        >
          ❮
        </button>
        <span>{displayPage} / {displayTotal}</span>
        <button 
          className="pg-btn" 
          disabled={displayPage >= displayTotal} 
          onClick={() => onChange(displayPage + 1)}
        >
          ❯
        </button>
      </div>
      
      <button className="btn-restart" onClick={() => window.location.reload()}>
         <span>↻</span> Restart R
      </button>
    </div>
  );
};

export default Pagination;