// Grab all the buttons directly
const buttons = document.querySelectorAll('.favorite-icon');

// Loop through each button to add individual event listeners
buttons.forEach(button => {
  button.addEventListener('click', function() {
    
    // Check if the button already has the 'filled' class
    if (button.classList.contains('filled')) {
      // User Story 8: Remove 'filled' and change innerHTML back to empty heart
      button.classList.remove('filled');
      button.innerHTML = '&#9825;';
    } else {
      // User Story 9: Add 'filled' and change innerHTML to filled heart
      button.classList.add('filled');
      button.innerHTML = '&#10084;';
    }
    
  });
});