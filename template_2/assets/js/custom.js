// LW 11
let form = document.getElementById("contactForm");
let firstName = document.getElementById("firstName");
let lastName = document.getElementById("lastName");
let email = document.getElementById("email");
let phone = document.getElementById("phone");
let address = document.getElementById("address");
let r1 = document.getElementById("r1");
let r2 = document.getElementById("r2");
let r3 = document.getElementById("r3");
let submitBtn = document.getElementById("submitBtn");
let clearBtn = document.getElementById("clearBtn");
let output = document.getElementById("output");
let avgOutput = document.getElementById("avgOutput");

let fields = [firstName, lastName, email, phone, address, r1, r2, r3];
let errIds = ["firstNameErr", "lastNameErr", "emailErr", "phoneErr", "addressErr", "r1Err", "r2Err", "r3Err"];

function setMsg(input, errId, text) {
  let errEl = document.getElementById(errId);
  errEl.textContent = text;
  if (text !== "") {
    input.classList.add("bad-input");
  } else {
    input.classList.remove("bad-input");
  }
}

function checkForm() {
  let valid = true;

  let fn = firstName.value.trim();
  if (fn === "") {
    setMsg(firstName, "firstNameErr", "Required");
    valid = false;
  } else if (!/^[a-zA-Z]+$/.test(fn)) {
    setMsg(firstName, "firstNameErr", "Letters only");
    valid = false;
  } else {
    setMsg(firstName, "firstNameErr", "");
  }

  let ln = lastName.value.trim();
  if (ln === "") {
    setMsg(lastName, "lastNameErr", "Required");
    valid = false;
  } else if (!/^[a-zA-Z]+$/.test(ln)) {
    setMsg(lastName, "lastNameErr", "Letters only");
    valid = false;
  } else {
    setMsg(lastName, "lastNameErr", "");
  }

  let em = email.value.trim();
  if (em === "") {
    setMsg(email, "emailErr", "Required");
    valid = false;
  } else if (!em.includes("@") || !em.includes(".")) {
    setMsg(email, "emailErr", "Invalid email");
    valid = false;
  } else {
    setMsg(email, "emailErr", "");
  }

  let ph = phone.value.trim();
  if (!/^\+370 6\d{2} \d{5}$/.test(ph)) {
    setMsg(phone, "phoneErr", "Format: +370 6xx xxxxx");
    valid = false;
  } else {
    setMsg(phone, "phoneErr", "");
  }

  let ad = address.value.trim();
  if (ad === "") {
    setMsg(address, "addressErr", "Required");
    valid = false;
  } else {
    setMsg(address, "addressErr", "");
  }

  let ratings = [
    [r1, "r1Err"],
    [r2, "r2Err"],
    [r3, "r3Err"]
  ];

  for (let i = 0; i < ratings.length; i++) {
    let inp = ratings[i][0];
    let eId = ratings[i][1];
    let val = Number(inp.value);

    if (inp.value === "" || isNaN(val) || val < 1 || val > 10) {
      setMsg(inp, eId, "1 to 10");
      valid = false;
    } else {
      setMsg(inp, eId, "");
    }
  }

  submitBtn.disabled = !valid;
}

phone.addEventListener("input", function () {
  let digits = phone.value.replace(/\D/g, "");
  if (digits.startsWith("370")) {
    digits = digits.slice(3);
  }
  digits = digits.slice(0, 8);

  if (digits.length === 0) {
    phone.value = "";
  } else if (digits.length <= 3) {
    phone.value = "+370 " + digits;
  } else {
    phone.value = "+370 " + digits.slice(0, 3) + " " + digits.slice(3);
  }

  checkForm();
});

for (let i = 0; i < fields.length; i++) {
  if (fields[i] !== phone) {
    fields[i].addEventListener("input", checkForm);
  }
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let n1 = Number(r1.value);
  let n2 = Number(r2.value);
  let n3 = Number(r3.value);
  let avg = ((n1 + n2 + n3) / 3).toFixed(2);

  let data = {
    firstName: firstName.value.trim(),
    lastName: lastName.value.trim(),
    email: email.value.trim(),
    phoneNumber: phone.value.trim(),
    address: address.value.trim(),
    rating1: n1,
    rating2: n2,
    rating3: n3
  };

  console.log(data);

  output.innerHTML =
    "First name: " + data.firstName + "<br>" +
    "Last name: " + data.lastName + "<br>" +
    "Email: " + data.email + "<br>" +
    "Phone number: " + data.phoneNumber + "<br>" +
    "Address: " + data.address + "<br>" +
    "Rating 1: " + data.rating1 + "<br>" +
    "Rating 2: " + data.rating2 + "<br>" +
    "Rating 3: " + data.rating3;

  avgOutput.textContent = data.firstName + " " + data.lastName + ": " + avg;
});

clearBtn.addEventListener("click", function () {
  for (let i = 0; i < fields.length; i++) {
    fields[i].value = "";
    fields[i].classList.remove("bad-input");
  }

  for (let i = 0; i < errIds.length; i++) {
    document.getElementById(errIds[i]).textContent = "";
  }

  output.innerHTML = "";
  avgOutput.textContent = "";
  submitBtn.disabled = true;
});