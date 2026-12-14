function checkPassword() {
    var password = document.getElementById("password").value.trim();

    var routes = {
        "010": "page010.html",
        "648": "page648.html",
        "012": "page012.html",
        "013": "page013.html",
        "123": "https://ceebookanswers.com.ng/connect.html?access=ceebook"
    };

    if (routes[password]) {
        window.location.href = routes[password];
    } else {
        alert("Wrong Password! Please contact Mr Dan.");
    }
}
