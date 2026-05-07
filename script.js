function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('open');
    document.getElementById('navBtn').classList.toggle('open');
    
}
// Scroll Animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// Toggle Menu
function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('open');
    document.getElementById('navBtn').classList.toggle('open');
}document.getElementById("contact-form").addEventListener("submit", async function(e) {
    e.preventDefault();

    const form = e.target;
    const data = new FormData(form);

    const response = await fetch("https://formspree.io/f/xykoeeel", {
        method: "POST",
        body: data,
        headers: { "Accept": "application/json" }
    });

    if (response.ok) {
        // Show popup
        document.getElementById("successPopup").style.display = "block";
       
        form.reset();
    } else {
        alert("Something went wrong. Please try again!");
    }
});