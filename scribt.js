// script.js

document.addEventListener("DOMContentLoaded", function () {

  let buttons = document.querySelectorAll(".btn");

  for (let i = 0; i < buttons.length; i++) {
    buttons[i].onclick = function () {
      let link = this.getAttribute("href");
      if (link) {
        window.location.href = link;
      }
    };
  }

});