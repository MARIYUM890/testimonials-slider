const testimonials = [
  {
    name: "Ayush",
    photoURL: "user-1.png",
    text: `Just wanted to drop a quick note to say I am so thrilled with my new website from Mariyum Tech! It truly captures my brand's energy—couldn't be happier! 😊`
  },
  {
    name: "Amrit",
    photoURL: "user-2.png",
    text: `Just wanted to drop a quick note so thrilled with my new website from Mariyum Tech! It truly captures my brands energy—couldn't be happier! 👍🏼`
  },
  {
    name: "Anurag",
    photoURL: "user-3.png",
    text: `Just wanted to drop a quick note to say I am so thrilled with my new website from Mariyum Tech! It truly captures my brand's energy—couldn't be happier! ❤️`
    
  }
];

const imgEl = document.querySelector("img")
const textEl = document.querySelector(".text")
const usernameEl=document.querySelector(".username")

let idx = 0;

updateTestimonial();

function updateTestimonial() {
  const { name, photoURL, text } = testimonials[idx]
  imgEl.src = photoURL;
  textEl.innerText = text;
  usernameEl.innerText = name;
  idx++;
  if (idx === testimonials.length) {
    idx = 0;
  }
  setTimeout(() => {
    updateTestimonial()
  }, 5000);
}






