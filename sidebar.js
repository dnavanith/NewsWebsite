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
