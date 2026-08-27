//Page Switching Function
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.style.display = "none"
    })

    document.getElementById(pageId).style.display = "block"
}
showPage("signup_login_homepage")