import axios from 'axios';

// The URL for your local MySQL backend
export const API_BASE = "http://localhost:5000/api";

// This is a NAMED EXPORT
export const handleDelete = async (item, section) => {
    // MySQL uses 'id', MongoDB/Static uses '_id'
    const itemId = item.id || item._id;

    if (!itemId) {
        alert("This item cannot be deleted (ID missing).");
        return;
    }

    if (window.confirm(`Are you sure you want to delete this ${section}?`)) {
        try {
            // Mapping frontend names to backend table names
            const tableMap = {
                "whydubai": "whydubai",
                "properties": "properties",
                "services": "services",
                "partners": "partners",
                "emirates": "emirates",
                "testimonials": "testimonials"
            };

            const targetTable = tableMap[section] || section;

            await axios.delete(`${API_BASE}/${targetTable}/${itemId}`);
            
            alert("Deleted successfully!");
            
            // Reload the page to refresh the data from MySQL
            window.location.reload(); 
        } catch (error) {
            console.error("Delete Error:", error);
            alert("Delete failed. Make sure your local Node.js server is running.");
        }
    }
};