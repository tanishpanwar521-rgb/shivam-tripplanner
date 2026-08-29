
document.addEventListener("DOMContentLoaded", async () => {
    const tbody = document.getElementById("submissionsBody");
    
    try {
        const response = await fetch("/api/admin/submissions");
        const data = await response.json();
        
        tbody.innerHTML = ""; // Clear loading
        
        if (data.length === 0) {
            tbody.innerHTML = "<tr><td colspan=\"6\" style=\"text-align:center\">No submissions yet.</td></tr>";
            return;
        }
        
        // Sort newest first
        data.sort((a, b) => b.id - a.id).forEach(sub => {
            const tr = document.createElement("tr");
            const dateStr = new Date(sub.date).toLocaleString();
            
            tr.innerHTML = `
                <td>${dateStr}</td>
                <td><strong>${sub.name}</strong></td>
                <td><a href="mailto:${sub.email}">${sub.email}</a></td>
                <td><a href="tel:${sub.phone}">${sub.phone}</a></td>
                <td><span class="badge">${sub.type}</span></td>
                <td>${sub.message}</td>
            `;
            tbody.appendChild(tr);
        });
        
    } catch (err) {
        tbody.innerHTML = "<tr><td colspan=\"6\" style=\"text-align:center; color:red\">Error loading database! Make sure server.js is running.</td></tr>";
    }
});

