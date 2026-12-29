function searchServices() {
    let input = document.getElementById("search").value.toLowerCase();

    let cards = document.querySelectorAll(".service-card");

    cards.forEach(function(card) {
        let text = card.innerText.toLowerCase();

        if (text.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

function applyService(serviceName) {
    alert("You selected: " + serviceName);
}

function applyService(serviceName) {
    alert("Welcome to Tamil Connect!");
    
    alert("You selected: " + serviceName);
}
