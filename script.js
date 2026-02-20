// Step 1 — grab all the filter buttons
const filterButtons = document.querySelectorAll('.filter-btn');

// Step 2 — grab all the table rows
const tableRows = document.querySelectorAll('.jobs-table tbody tr');

// Step 3 — listen for clicks on each button
filterButtons.forEach(function(button) {

  button.addEventListener('click', function() {

    // Remove 'active' from all buttons
    filterButtons.forEach(function(btn) {
      btn.classList.remove('active');
    });

    // Add 'active' to the clicked button
    button.classList.add('active');

    // Read which filter was clicked
    const filter = button.getAttribute('data-filter');

    // Show or hide rows based on filter
    tableRows.forEach(function(row) {
      const statusCell = row.querySelector('.badge-status');
      const status = statusCell.textContent;

      if (filter === 'all') {
        row.style.display = '';        // show all rows
      } else if (status === filter) {
        row.style.display = '';        // show matching rows
      } else {
        row.style.display = 'none';   // hide non-matching rows
      }
    });

  });
});
// Grab the search box
const searchBox = document.getElementById('searchBox');

// Listen for typing
searchBox.addEventListener('input', function() {

  // Get what the user typed, lowercase for easy comparison
  const searchTerm = searchBox.value.toLowerCase();

  // Check each row
  tableRows.forEach(function(row) {
    const company = row.querySelector('.company').textContent.toLowerCase();
    const role = row.querySelectorAll('td')[1].textContent.toLowerCase();

    // If company or role includes the search term, show the row
    if (company.includes(searchTerm) || role.includes(searchTerm)) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });

});