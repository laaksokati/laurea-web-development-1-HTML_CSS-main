
// WS05 student starter / opiskelijan aloituspohja

const animalForm = document.getElementById("animalForm");
const animalName = document.getElementById("animalName");
const animalSpecies = document.getElementById("animalSpecies");
const careNote = document.getElementById("careNote");
const nameError = document.getElementById("nameError");
const speciesError = document.getElementById("speciesError");
const noteError = document.getElementById("noteError");
const formResult = document.getElementById("formResult");

// Exercises 1 and 3 / Harjoitukset 1 ja 3
animalForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Clear previous errors
    nameError.textContent = "";
    speciesError.textContent = "";
    noteError.textContent = "";

    // Read and trim values
    const name = animalName.value.trim();
    const species = animalSpecies.value.trim();
    const note = careNote.value.trim();

    // Validate and show errors
    let isValid = true;

    if (name === "") {
        nameError.textContent = "Anna eläimen nimi.";
        isValid = false;
    }

    if (species === "") {
        speciesError.textContent = "Anna eläimen laji.";
        isValid = false;
    }

    if (note.length < 1 || note.length > 150) {
        noteError.textContent = "Hoitomuistion pitää olla 1–150 merkkiä pitkä.";
        isValid = false;
    }

    // Stop if form is invalid
    if (!isValid) {
        formResult.textContent = "";
        return;
    }

    // Show the result
    formResult.textContent = `Eläin lisätty: ${name} (${species}). Hoitomuistio: ${note}`;

    // Create an animal object
    const animal = {
        name: name,
        species: species,
        note: note
    };

    // Save animal as JSON
    localStorage.setItem("ws05Animal", JSON.stringify(animal));
});


// Exercise 2 / Harjoitus 2

const sponsorForm = document.getElementById("sponsorForm");
const animalType = document.getElementById("animalType");
const yearsInput = document.getElementById("years");
const cost = document.getElementById("cost");
const discountMessage = document.getElementById("discountMessage");

sponsorForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Convert input values to numbers
    const annualPrice = Number(animalType.value);
    const years = Number(yearsInput.value);

    // Validate years
    if (!Number.isInteger(years) || years < 1) {
        cost.textContent = "Anna vähintään yksi kokonainen vuosi.";
        discountMessage.textContent = "";
        return;
    }

    // Calculate the total price
    let totalPrice = annualPrice * years;

    // Apply discounts
    let message = "";

    if (years > 2) {
        totalPrice = totalPrice * 0.8;
        message = "Saat 20 % alennuksen yli kahden vuoden tilauksesta.";
    }

    if (years >= 5) {
        totalPrice = totalPrice - 5;
        message += " Lisäksi saat 5 € lisäalennuksen vähintään viiden vuoden tilauksesta.";
    }

    // Show the result
    cost.textContent = `Yhteensä: ${totalPrice.toFixed(2)} €`;
    discountMessage.textContent = message;
});


// Exercise 4 / Harjoitus 4

const loadButton = document.getElementById("loadAnimal");
const clearButton = document.getElementById("clearAnimal");
const savedAnimal = document.getElementById("savedAnimal");

function loadAnimal() {

    // Read saved animal from localStorage
    const savedData = localStorage.getItem("ws05Animal");

    // Check if there is saved data
    if (savedData === null) {
        savedAnimal.textContent = "Ei vielä tallennettua eläintä.";
        return;
    }

    // Convert JSON text into an object
    const animal = JSON.parse(savedData);

    // Display animal information
    savedAnimal.textContent =
        `Nimi: ${animal.name} | Laji: ${animal.species} | Hoitomuistio: ${animal.note}`;
}

// Load animal when button is clicked
loadButton.addEventListener("click", loadAnimal);

// Remove saved animal
clearButton.addEventListener("click", function () {
    localStorage.removeItem("ws05Animal");

    savedAnimal.textContent = "Tallennettu eläin poistettu.";
});

// Load saved animal when the page opens
loadAnimal();
