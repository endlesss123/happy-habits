
var darkModeButton = document.getElementById("darkModeToggle");

if (darkModeButton) {
    darkModeButton.onclick = function() {
        document.body.classList.toggle("dark-mode");
    };
}


var buttons = document.querySelectorAll(".filter-buttons button");
var items = document.querySelectorAll(".gallery-item");

if (buttons.length > 0) {
    buttons.forEach(function(button) {
        button.onclick = function() {
            var category = button.getAttribute("data-category");
            items.forEach(function(item) {
                var itemCategory = item.getAttribute("data-category");
                if (category === "all" || category === itemCategory) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }
            });
        };
    });
}

document.querySelectorAll('.show-tip').forEach(function(btn) {
    btn.onclick = function() {
        var tip = btn.nextElementSibling;
        if (tip.style.display === "none") {
            tip.style.display = "block";
        } else {
            tip.style.display = "none";
        }
    };
});


document.querySelectorAll('.toggle-challenge').forEach(function(btn) {
    btn.onclick = function() {
        var challenge = btn.nextElementSibling;
        if (challenge.style.display === "none") {
            challenge.style.display = "block";
        } else {
            challenge.style.display = "none";
        }
    };
});


const habitForm = document.getElementById('habitForm');

if (habitForm) { 
    habitForm.addEventListener('submit', (e) => {
        setTimeout(() => {
            const successMessage = document.getElementById('formMessage');
            if (successMessage) {
                successMessage.style.display = 'block';
                successMessage.style.color = 'green';
                successMessage.style.fontWeight = 'bold';
            }
        }, 500); 
    });
}