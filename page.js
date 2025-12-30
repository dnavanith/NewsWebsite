// Function to toggle the sidebar and adjust main section position
function toggleSidebar() {
    var sidebar = document.querySelector('.sidebar');
    var mainSection = document.querySelector('.main');
    var latestNews = document.querySelector('.latestnews');
    sidebar.classList.toggle('minimized');
    mainSection.classList.toggle('sidebar-open');
    latestNews.classList.toggle('sidebar-open');

    // Adjust the left margin of main section when sidebar is toggled
    if (sidebar.classList.contains('minimized')) {
        mainSection.style.marginLeft = '0';
    } else {
        mainSection.style.marginLeft = '250px'; // Adjust this value according to sidebar width
    }

    // Adjust the left margin of latestnews when sidebar is toggled
    if (sidebar.classList.contains('minimized')) {
        latestNews.style.marginLeft = '60px'; // Adjust this value according to sidebar width
    } else {
        latestNews.style.marginLeft = '310px'; // Adjust this value according to sidebar width and open button width
    }
}

// Initial setup to close the sidebar
window.addEventListener('DOMContentLoaded', function() {
    var sidebar = document.querySelector('.sidebar');
    var latestNews = document.querySelector('.latestnews');
    sidebar.classList.add('minimized');
    latestNews.style.marginLeft = '60px'; // Adjust this value as needed
});

// Rest of the JavaScript functions...


// Function to add a new news container
function addNewsContainer() {
    var latestNews = document.getElementById('latestnews');
    var newContainer = document.createElement('div');
    newContainer.className = 'news-container';
    newContainer.innerHTML = `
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
    var totalPages = Math.ceil(newsContainers.length / 30);
    pagination.innerHTML = '';

    if (totalPages > 1) {
        for (var i = 1; i <= totalPages; i++) {
            var pageButton = document.createElement('button');
            pageButton.textContent = i;
            pageButton.addEventListener('click', function() {
                goToPage(this.textContent);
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
            container.style.display = 'block';
        } else {
            container.style.display = 'none';
        }
    });
}

// Function to filter news based on search input
function searchNews() {
    var searchInput = document.getElementById('searchInput').value.toLowerCase();
    var newsTitles = document.querySelectorAll('.news-title');
    
    newsTitles.forEach(function(title) {
        var container = title.closest('.news-container');
        if (title.textContent.toLowerCase().includes(searchInput)) {
            container.style.display = 'block';
        } else {
            container.style.display = 'none';
        }
    });
}

// Add initial news containers
for (var i = 0; i < 10; i++) {
    addNewsContainer();
}
