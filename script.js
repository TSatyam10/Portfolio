let menuIcon = document.querySelector('#menu-icon');
let navBar = document.querySelector('.navbar');

menuIcon.onclick = ()=>{
      menuIcon.classList.toggle('bx-x');
      navBar.classList.toggle('active');
};

const tabLinks = document.getElementsByClassName("tab-links");
const tabContents = document.getElementsByClassName("tab-content");

function openTab(tabname){
    for( tablink of tabLinks){
        tablink.classList.remove("active-link");
    }
    for( tabcontent of tabContents){
        tabcontent.classList.remove("active-tab");
    }
    event.currentTarget.classList.add("active-link");
    document.getElementById(tabname).classList.add("active-tab");
}

let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = ()=>{
    sections.forEach(sec=>{
        let top = window.scrollY;
        let offset = sec.offsetTop -150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top>=offset && top < offset+height){
            navLinks.forEach(link =>{
                link.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });

    // to remove the toggle of menu icon and navbar
    menuIcon.classList.remove('bx-x');      
      navBar.classList.remove('active');

};

// let header = document.querySelector('header');

ScrollReveal({
     reset: true ,
     distance: '100px',
     duration: 2000,
     delay: 200

});
ScrollReveal().reveal('.home-content , .heading', { origin: 'top' });
ScrollReveal().reveal('.home-img , .services-container , .project-box , .contact form , .skills-box', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .about-img , #CS', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .about-content , #PS', { origin: 'right' });

const typed = new Typed('.multiple',{
  strings : ['Frontend Developer','Content Writer' ],
  typeSpeed : 100,
  backSpeed : 100,
  backDelay : 1000,
  loop:true
});

// submit

// let Submit = document.querySelector('#submit');

// Submit.onclick = () => {
//     alert("Your response is successfully submitted!");
// }

const form = document.querySelector('form'); // Select your form
  const submitBtn = document.querySelector('.btn'); // The submit button with class "btn"

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent default redirect

    const formData = new FormData(form);

    fetch(form.action, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    }).then(response => {
      if (response.ok) {
        alert("✔️ Your response is successfully submitted!");
        form.reset(); // Clear all fields
      } else {
        alert("❌ Something went wrong. Please try again.");
      }
    }).catch(error => {
      alert("⚠️ Submission failed. Please check your internet.");
    });
  });