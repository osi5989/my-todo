import "./FilterToolBar.css";

//קומפוננטה שאחראית על הכפתורים ובודקת איזה פילטר נבחר
function FilterToolBar({ selected, onSelectFilter }) {
  return (
    <div className="filter-toolbar">
      <button
        className={selected === "all" ? "selected" : ""}
        onClick={() => onSelectFilter("all")}
      >
        All
      </button>
      <button
        className={selected === "active" ? "selected" : ""}
        onClick={() => onSelectFilter("active")}
      >
        Active
      </button>
      <button
        className={selected === "completed" ? "selected" : ""}
        onClick={() => onSelectFilter("completed")}
      >
        Completed
      </button>
    </div>
  );
}

export default FilterToolBar;
