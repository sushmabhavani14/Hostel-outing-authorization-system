let requestData = "";

function showSection(id) {
    document.querySelectorAll('.card').forEach(sec => sec.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if(user === "student" && pass === "123") {
        showSection("studentPanel");
    } else {
        alert("Invalid Login");
    }
}

function sendRequest() {
    requestData = document.getElementById("reason").value;
    document.getElementById("adminView").innerText = requestData;
    alert("Request sent to Admin");
}

function forwardToParent() {
    if(requestData === "") {
        alert("No request available");
        return;
    }
    document.getElementById("parentView").innerText = requestData;
    alert("Sent to Parent");
}

function approve() {
    alert("Approved by Parent");
}

function reject() {
    alert("Rejected by Parent");
}