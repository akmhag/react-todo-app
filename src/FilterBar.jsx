function FilterBar({ 
    searchText, 
    setSearchText, 
    activeTab, 
    setActiveTab
}) {
  return (
    <div>
        <div className="tabs">
         <label style={{ 
            color: "green" , 
            fontSize: "18px",
            fontWeight: "bold",
            marginRight: "10px"
          }}>
              Search:  </label>
          <input type="text" placeholder="Search..." value={searchText} onChange={(e) => setSearchText(e.target.value)} style={{
          padding: "8px",
          width: "300px",
          marginBottom: "15px",
          marginRight: "10px",
          borderRadius: "4px",
          border: "1px solid #ccc",
        }}/>
          <button className={`tab-btn ${activeTab === "pending" ? "active-tab" : ""}`} onClick={() => setActiveTab("pending")}>
            Pending
          </button>

          <button className={`tab-btn ${activeTab === "completed" ? "active-tab" : ""}`} onClick={() => setActiveTab("completed")}>
            Completed
          </button>
        </div>
    </div>
    
  );
}
export default FilterBar;