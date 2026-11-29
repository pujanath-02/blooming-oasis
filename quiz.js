// ===== PLANT DATA START =====
// To add a new plant, copy one line and change the values.
// light: "low" | "medium" | "bright"
// care: 1 = easy, 2 = medium, 3 = challenge
// petSafe: true = non-toxic for cats and dogs
const plants = [
  { name: "Snake Plant",     light: "low",    care: 1, petSafe: false, text: "Tough and almost impossible to kill.",   img: "https://placehold.co/400x300/1f4128/faf6ec?text=Snake+Plant" },
  { name: "Golden Pothos",   light: "low",    care: 1, petSafe: false, text: "Fast-growing trailing vines.",           img: "https://placehold.co/400x300/8fbf7f/1d2a21?text=Golden+Pothos" },
  { name: "ZZ Plant",        light: "low",    care: 1, petSafe: false, text: "Glossy leaves, needs very little water.", img: "https://placehold.co/400x300/2f5d3a/faf6ec?text=ZZ+Plant" },
  { name: "Parlor Palm",     light: "low",    care: 1, petSafe: true,  text: "A soft, feathery palm that loves shade.", img: "https://placehold.co/400x300/8fbf7f/1d2a21?text=Parlor+Palm" },
  { name: "Calathea",        light: "low",    care: 2, petSafe: true,  text: "Patterned leaves that move during the day.", img: "https://placehold.co/400x300/f6d5bd/1d2a21?text=Calathea" },
  { name: "Spider Plant",    light: "medium", care: 1, petSafe: true,  text: "Easy, cheerful and great for hanging pots.", img: "https://placehold.co/400x300/8fbf7f/1d2a21?text=Spider+Plant" },
  { name: "Peperomia",       light: "medium", care: 1, petSafe: true,  text: "Small, tidy and perfect for shelves.",   img: "https://placehold.co/400x300/2f5d3a/faf6ec?text=Peperomia" },
  { name: "Boston Fern",     light: "medium", care: 2, petSafe: true,  text: "Lush and green, loves humidity.",        img: "https://placehold.co/400x300/1f4128/faf6ec?text=Boston+Fern" },
  { name: "Monstera Deliciosa", light: "medium", care: 2, petSafe: false, text: "Big split leaves, a true statement plant.", img: "https://placehold.co/400x300/2f5d3a/faf6ec?text=Monstera" },
  { name: "Peace Lily",      light: "medium", care: 2, petSafe: false, text: "White blooms and glossy leaves.",        img: "https://placehold.co/400x300/f6d5bd/1d2a21?text=Peace+Lily" },
  { name: "Aloe Vera",       light: "bright", care: 1, petSafe: false, text: "A sunny succulent that needs little water.", img: "https://placehold.co/400x300/8fbf7f/1d2a21?text=Aloe+Vera" },
  { name: "Money Tree",      light: "bright", care: 1, petSafe: true,  text: "Braided trunk, friendly and pet-safe.",  img: "https://placehold.co/400x300/2f5d3a/faf6ec?text=Money+Tree" },
  { name: "Areca Palm",      light: "bright", care: 2, petSafe: true,  text: "Tropical, airy fronds for bright rooms.", img: "https://placehold.co/400x300/8fbf7f/1d2a21?text=Areca+Palm" },
  { name: "Rubber Plant",    light: "bright", care: 2, petSafe: false, text: "Deep, shiny leaves that grow tall.",     img: "https://placehold.co/400x300/1f4128/faf6ec?text=Rubber+Plant" },
  { name: "Fiddle Leaf Fig", light: "bright", care: 3, petSafe: false, text: "Dramatic and fussy, for confident plant parents.", img: "https://placehold.co/400x300/f6d5bd/1d2a21?text=Fiddle+Leaf" }
];
// ===== PLANT DATA END =====


// ===== QUIZ LOGIC START =====
const quizForm = document.getElementById("quiz-form");
const quizResults = document.getElementById("quiz-results");

// When the form is submitted, find matching plants and show them
quizForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  // Read the three answers
  const light = quizForm.elements["light"].value;
  const careLevel = { easy: 1, medium: 2, expert: 3 }[quizForm.elements["care"].value];
  const needPetSafe = quizForm.elements["pets"].value === "yes";

  // Keep plants that match the light, are not harder than the chosen care level,
  // and are pet-safe if the user needs that
  const matches = plants.filter(function (plant) {
    return plant.light === light &&
           plant.care <= careLevel &&
           (!needPetSafe || plant.petSafe);
  });

  showResults(matches);
});

// When "Start Over" is clicked, clear the results
quizForm.addEventListener("reset", function () {
  quizResults.innerHTML = "";
});
// ===== QUIZ LOGIC END =====


// ===== SHOW RESULTS START =====
// Builds the result cards and puts them inside #quiz-results
function showResults(list) {
  if (list.length === 0) {
    quizResults.innerHTML = '<p class="text-center text-lg">No exact match found. Try a different answer!</p>';
    return;
  }

  let html = '<h3 class="font-heading text-2xl font-bold text-center mb-6">Your Plant Matches</h3>';
  html += '<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">';

  list.forEach(function (plant) {
    const petBadge = plant.petSafe
      ? '<span class="text-xs font-semibold bg-moss text-ink px-3 py-1 rounded-full"><i class="bi bi-check-circle"></i> Pet-safe</span>'
      : '<span class="text-xs font-semibold bg-peach text-ink px-3 py-1 rounded-full"><i class="bi bi-exclamation-triangle"></i> Toxic to pets</span>';

    html += '<article class="bg-cream text-ink rounded-2xl overflow-hidden shadow">' +
              '<img src="' + plant.img + '" alt="' + plant.name + '" class="w-full">' +
              '<div class="p-5">' +
                '<h4 class="font-heading text-xl font-bold mb-1">' + plant.name + '</h4>' +
                '<p class="text-sm mb-3">' + plant.text + '</p>' +
                petBadge +
                '<a href="product.html" class="block mt-4 text-center bg-leaf text-cream px-4 py-2 rounded-full text-sm font-semibold hover:bg-leaf-dark transition">View Plant</a>' +
              '</div>' +
            '</article>';
  });

  html += '</div>';
  quizResults.innerHTML = html;

  // Scroll down so the user sees the results
  quizResults.scrollIntoView({ behavior: "smooth", block: "start" });
}
// ===== SHOW RESULTS END =====