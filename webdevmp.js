function toggleSidebar() {
    var sidebar = document.querySelector('.sidebar');
    var latestNews = document.querySelector('.latestnews');
    sidebar.classList.toggle('minimized');
    latestNews.classList.toggle('sidebar-open');
    
    if (sidebar.classList.contains('minimized')) {
        latestNews.style.marginLeft = '60px';
    } else {
        latestNews.style.marginLeft = '0';
    }
}

function addNewsContainer() {
    var latestNews = document.getElementById('latestnews');
    var newContainer = document.createElement('div');
    newContainer.className = 'news-container';
    newContainer.innerHTML = `
        
    `;
    latestNews.appendChild(newContainer);
    updatePagination();
}

function updatePagination() {
    var newsContainers = document.querySelectorAll('.news-container');
    var pagination = document.getElementById('pagination');
    var totalPages = Math.ceil(newsContainers.length / 30);
    pagination.innerHTML = '';

    var newContainers = '';
    for (var i = newsContainers.length; i < 0; i++) {
        newContainers += `
            <div class="news-container" data-category="placeholder"> 
                <!-- Add your container content here -->
            </div>
        `;
    }
    pagination.insertAdjacentHTML('beforebegin', newContainers);
}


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

for (var i = 0; i < 10; i++) {
    addNewsContainer();
}

function showNewsByCategory(category) {
    var allNewsContainers = document.querySelectorAll('.news-container');
    var newsContainers = document.querySelectorAll('[data-category~="' + category + '"]');
    
    allNewsContainers.forEach(function(container) {
        container.style.display = 'none'; 
    });

    newsContainers.forEach(function(container, index) {
        container.style.display = 'block'; 
        if (index % 3 === 0) {
            container.style.clear = 'both'; 
        }
    });
}

document.addEventListener("DOMContentLoaded", function() {
    var displaySpan = document.getElementById("display");
    var newsBoxes = [
        `<div class="news-box6">
            <a href="page14.html" class="news-link">
                <div class="news-hover">
                    <div class="news-content">
                        <img src="mtv.gif" alt="News Image 1" class="news-img2">
                        
                    </div>
                </div>
            </a>
        </div>`,
        `<div class="news-box6">
            <a href="page6.html" class="news-link">
                <div class="news-hover">
                    <div class="news-content">
                        <img src="fallout12.jpeg" alt="News Image 2" class="news-img2">
                    </div>
                </div>
            </a>
        </div>`,
        `<div class="news-box6">
            <a href="page5.html" class="news-link">
                <div class="news-hover">
                    <div class="news-content">
                        <img src="joker5.jpeg" alt="News Image 3" class="news-img2">
                    </div>
                </div>
            </a>
        </div>`,
        `<div class="news-box6">
            <a href="page.html" class="news-link">
                <div class="news-hover">
                    <div class="news-content">
                        <img src="wdbg.jpg" alt="News Image 4" class="news-img2">
                    </div>
                </div>
            </a>
        </div>`,
        `<div class="news-box6">
            <a href="page10.html" class="news-link">
                <div class="news-hover">
                    <div class="news-content">
                        <img src="mrb.avif" alt="News Image 5" class="news-img2">
                    </div>
                </div>
            </a>
        </div>`
    ];

    var index = 0;

    function updateDisplay() {
        displaySpan.innerHTML = newsBoxes[index];
        index = (index + 1) % newsBoxes.length; 
    }

    updateDisplay(); 

    setInterval(updateDisplay, 3000); 
});

