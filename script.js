function changetxt() {
  let age = Number(document.getElementById("ageInput").value); //gets the input made by user in text holder
  let message = "";// leaves msg empty for logic processing lol
// logic handling (btw this is ez pz)
  if (age > 13) {
    message = "Bro you are teen 😎";
  } else {
    message = "Stfu you kiddo 💀";
  }
// sending msg
  document.getElementById("text").innerText = message;
}
