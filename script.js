document.getElementById('assetForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevents the page from refreshing on submit

    // 1. Capture all 8 fields from the form
    const name = document.getElementById('assetName').value;
    const category = document.getElementById('category').value;
    const serial = document.getElementById('serialNumber').value;
    const model = document.getElementById('modelNumber').value;
    const status = document.getElementById('status').value;
    const assigned = document.getElementById('assignedTo').value;
    const date = document.getElementById('purchaseDate').value;
    
    // Generate a random Asset ID for now (since we don't have a database yet)
    const assetId = "AST-" + Math.floor(Math.random() * 9000 + 1000);

    // 2. Select the table body
    const tableBody = document.getElementById('assetTableBody');

    // 3. Create a new row with all the data
    // We use <tr> for the row and <td> for each cell
    const newRow = `
        <tr>
            <td><strong>${assetId}</strong></td>
            <td>${name}</td>
            <td>${category}</td>
            <td>${serial}</td>
            <td>${model}</td>
            <td><span class="badge ${getStatusClass(status)}">${status}</span></td>
            <td>${assigned}</td>
            <td>${date}</td>
        </tr>
    `;

    // 4. Append the new row to the table
    tableBody.innerHTML += newRow;

    // 5. Clear the form for the next entry
    document.getElementById('assetForm').reset();
});

// Helper function to color-code the Status badges (like a real dashboard)
function getStatusClass(status) {
    switch(status) {
        case 'In Stock': return 'bg-primary';
        case 'Deployed': return 'bg-success';
        case 'Under Repair': return 'bg-warning text-dark';
        case 'Retired': return 'bg-danger';
        default: return 'bg-secondary';
    }
}