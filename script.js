function changetxt() {
  let age = Number(document.getElementById("ageInput").value); //gets the input made by user in text holder
  let message = "";// leaves msg empty for logic processing lol
// logic handling (btw this is ez pz)
  if (age >= 18) {
    message = "YO grandpa 😎";
  }  else if (age > 13) {
    message = "Teen Chaos arc";
  }else if (age < 0) {
    message = "you unlocked The forbidden age ";
  }
 else {
    message = "Stfu you kiddo 💀";
  }

// sending msg
  document.getElementById("text").innerText = message;
}
