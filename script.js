document.addEventListener("DOMContentLoaded", function () {
  console.log("VEXORA-PRO berhasil dijalankan!");

  const title = document.querySelector("h1");

  if (title) {
    title.addEventListener("click", function () {
      alert("WELCOME TO VEXORA-PRO!");
    });
  }
});
