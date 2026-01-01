const ratings = document.querySelectorAll('.rating');
const submitBtn = document.getElementById('submitBtn');
let selectedRating = 0;

// Add click event to each rating
ratings.forEach(rating => {
    rating.addEventListener('click', () => {
        // Remove 'selected' class from all
        ratings.forEach(r => r.classList.remove('selected'));
        // Add 'selected' to clicked one
        rating.classList.add('selected');
        selectedRating = rating.dataset.value;
    });
});

const ratingState = document.querySelector('.rating-state');
const thankYouState = document.querySelector('.thank-you-state');
const ratingValue = document.getElementById('rating-value');

// Submit button click
submitBtn.addEventListener('click', () => {
    if (selectedRating > 0) {
        ratingValue.textContent = selectedRating;
        ratingState.classList.add('hidden');
        thankYouState.classList.remove('hidden');
    } else {
        alert('Please select a rating before submitting.');
    }
});
