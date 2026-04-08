//your JS code here. If required.
const overlay = document.getElementById('overlay');
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');

// Open modal
openModalBtn.addEventListener('click', function () {
  overlay.classList.add('active');
});

// Close via close button
closeModalBtn.addEventListener('click', function () {
  overlay.classList.remove('active');
});

// Close by clicking outside the modal (on the overlay)
overlay.addEventListener('click', function (event) {
  if (event.target === overlay) {
    overlay.classList.remove('active');
  }
});