const searchInput = document.getElementById("search");

searchInput.addEventListener("keyup", function() {

    let filter = searchInput.value.toLowerCase();

    let cards = document.querySelectorAll(".destination-card");

    cards.forEach(function(card) {

        let stateName = card.getAttribute("data-name");

        if (stateName.includes(filter)) {
            card.style.display = "inline-block";
        } else {
            card.style.display = "none";
        }

    });

});