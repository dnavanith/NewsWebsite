// latestnews.js

// Function to add a new news container
function addNewsContainer() {
    var latestNews = document.getElementById('latestnews');
    var newContainer = document.createElement('div');
    newContainer.className = 'news-container';
    newContainer.innerHTML = `
        <!-- Each news item will have this structure -->
        <a href="file:///C:/College/miniproj/page.html" class="news-link">
            <div class="news-hover">
                <div class="news-item">
                    <img src="wdbg.jpg" alt="News Image 1" class="news-image">
                    <h3 class="news-title">Watch Dogs Movie in Development </h3>
                </div>
            </div>
        </a>
    `;
    latestNews.appendChild(newContainer);
    updatePagination();
}

// Function to update pagination
function updatePagination() {
    var newsContainers = document.querySelectorAll('.news-container');
    var pagination = document.getElementById('pagination');
    var totalPages = Math.ceil(newsContainers.length / 30); // Calculate total pages
    pagination.innerHTML = ''; // Clear existing pagination buttons

    if (totalPages > 1) { // Only show pagination if there's more than 1 page
        for (var i = 1; i <= totalPages; i++) {
            var pageButton = document.createElement('button');
            pageButton.textContent = i;
            pageButton.addEventListener('click', function() {
                goToPage(this.textContent); // Add event listener to navigate to the clicked page
            });
            pagination.appendChild(pageButton);
        }
    }
}

// Function to navigate to a specific page
function goToPage(pageNumber) {
    var newsContainers = document.querySelectorAll('.news-container');
    var startIndex = (pageNumber - 1) * 30;
    var endIndex = pageNumber * 30;
    newsContainers.forEach(function(container, index) {
        if (index >= startIndex && index < endIndex) {
            container.style.display = 'block'; // Show containers for the selected page
        } else {
            container.style.display = 'none'; // Hide containers for other pages
        }
    });
}

// Add initial news containers
for (var i = 0; i < 10; i++) {
    addNewsContainer();
}
