let myForm = document.querySelector(".myForm");
emailjs.init("ka36AIWzpKye-sfwq");

myForm.addEventListener("submit", function (e) {
  e.preventDefault();
  emailjs.sendForm("service_xooj261", "template_hf3vx0e", this).then(
    () => {
      console.log("SUCCESS!");
      alert("Message sent successfully!");
    },
    (error) => {
      console.log("FAILED...", error);
      alert("Message failed, please try again!");
    }
  );
});
