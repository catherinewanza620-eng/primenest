const properties = {
    kiambu: {
        title: "Beautiful Home in Kiambu",
        location: "Location: Kiambu",
        price: "Ksh 8,500,000",
        image:
         "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800"
    },
    ruiru:{
        title: "Modern Home in Ruiru",
        location: "Location: Ruiru",
        price: "Ksh 12,000,000",
        image:
         "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800"
    },
    thika: {
        title: "Beautiful House in Thika",
        location: "Location: Thika",
        price: "Ksh 6,500,000",
        image:
         "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800"
           
    }

};
function openProperty(property = "kiambu") {
    const selectedProperty = properties[property];
    if(!selectedProperty){
        return;
    }
    document.getElementById("modal-title").textContent =
selectedProperty.title;
    document.getElementById("modal-location").textContent =
selectedProperty.location;
    document.getElementById("modal-price").textContent =
selectedProperty.price;
    document.getElementById("modal-image").src =
selectedProperty.image;

    document.getElementById("property-modal").style.display =
"block";
}
function closeProperty() {
    document.getElementById("property-modal").style.display =
"none";
}
function filterProperties() {

    const location = document.getElementById("location-filter").value;
    const type = document.getElementById("type-filter").value;
    const price = document.getElementById("price-filter").value;

    const cards = document.querySelectorAll(".property-card");
    let visibleCount = 0;

    cards.forEach(card => {

        const cardLocation = card.dataset.location;
        const cardType = card.dataset.type;
        const cardPrice = Number(card.dataset.price);

        const locationMatch = location === "" || location === cardLocation;

        const typeMatch = type === "" || type === cardType;

        const priceMatch =
            price === "" ||
            (price === "below10" && cardPrice < 10000000) ||
            (price === "10to20" && cardPrice >= 10000000 && cardPrice <= 20000000) ||
            (price === "above20" && cardPrice > 20000000);

        const showCard = locationMatch && typeMatch && priceMatch;

        card.style.display = showCard ? "block" : "none";
        if(showCard){
            visibleCount++;
        }


    });
    const noResults = document.getElementById("no-results");
    if(noResults) {
        noResults.style.display = visibleCount === 0 ? "block":"none";
    }

}
function clearFilters(){
    document.getElementById("location-filter").value="";
    document.getElementById("type-filter").value="";
    document.getElementById("price-filter").value="";
    const card = document.querySelectorAll(".property-card");
    card.forEach(card=> {
        card.style.display="block";
    });
    const noResults = document.getElementById("no-results");
    if(noResults){
        noResults.style.display = none;
    }
}
function scrollToTop() {
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth"
    });
}
window.addEventListener("scroll", function(){
    const btn = document.getElementById("backToTop");
    if(!btn) return;
    if (window.scrollY >  200) {
        btn.style.display = "block";  
    }else {
        btn.style.display = "none";
    }
});
window.addEventListener("load", function() {
    const loader = document.getElementById("loader");
    if(!loader){
        return;
    }
    setTimeout(function(){
     loader.classList.add("hide");   
    }, 2000);
    
});
const yearElement = document.getElementById("year");
if(yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
const whatsappForm = document.getElementById("whatsapp-form");
if (whatsappForm) {
    whatsappForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("client-name").value;
        const phone = document.getElementById("client-phone").value;
        const email = document.getElementById("client-email").value;
        const message = document.getElementById("client-message").value;

        const text = "Hello PrimeNest Properties,%0A" +
                     "Name: " + encodeURIComponent(name) + "%0A" +
                     "Phone: " + encodeURIComponent(phone) + "%0A" +
                     "Email: " + encodeURIComponent(email) + "%0A" +
                     "Message: " + encodeURIComponent(message);

        window.open("https://wa.me" + text, "_blank");
    });
}
const menuToggle = document.getElementById("menu-toggle");
const navMenu= document.getElementById("nav_menu")
    menuToggle.addEventListener("click", function(){
        if(navMenu.style.display==="flex") {
            navMenu.style.display="none";
        }else{
            navMenu.style.display="flex";
        }
});
   
     

