function cekInput() {
  let username = document.getElementById("username").value;
  console.log("Mengetik username:", username);
}

function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if (username === "" || password === "") {
    alert("jangan dikosongin dongg😡");
  } else if (username === "masbill" && password === "sijilorotelu") {
    alert("wahh,bener banget 🤗");
  } else {
    alert("yah, salah satu ada yang salah nih 😔");
  }
}

