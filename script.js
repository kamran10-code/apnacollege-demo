
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Course button interaction
function enrollAlert(courseName) {
    alert(`You selected "${courseName}". Scroll down to register!`);
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// Animated Counters
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
    const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText.replace('+', '');
        const increment = Math.ceil(target / 100);

        if (count < target) {
            counter.innerText = count + increment + '+';
            setTimeout(updateCount, 20);
        } else {
            counter.innerText = target.toLocaleString() + '+';
        }
    };
    updateCount();
});

// Registration Form Submission
const joinForm = document.getElementById('joinForm');
const formMessage = document.getElementById('formMessage');

joinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const course = document.getElementById('courseSelect').value;

    formMessage.textContent = `Thanks, ${name}! Your demo registration for the ${course} batch is confirmed.`;
    joinForm.reset();
});