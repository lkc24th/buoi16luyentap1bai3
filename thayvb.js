function changeText() {
    const doanVan = document.querySelectorAll("p");
    doanVan.forEach(function(item) {
        item.textContent = item.textContent + " (đã sửa)";
    });
}