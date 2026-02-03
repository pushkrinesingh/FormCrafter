let formbox = document.querySelector(".form-box");
let components = document.querySelector(".sidebaar");
let properties = document.querySelector(".rightbaar");
let newformbtn = document.querySelector(".newformbtn");

let arr = [
  {
    label: "Name",
    type: "text",
  },

  {
    label: "Email",
    type: "email",
  },
  {
    label: "DOB",
    type: "date",
  },

  {
    label: "Gender",
    type: "radio",
  },
  {
    label: "Age",
    type: "number",
  },
  {
    label: "Phone",
    type: "tel",
  },
  {
    label: "Submit",
    type: "button",
  },
];
arr.forEach((item) => {
  let div = document.createElement("div");
  div.classList.add("compo");
  div.innerText = item.label;
  components.append(div);
  div.addEventListener("click", () => showinput(item));
});

function showinput(item) {
  let data = document.createElement("div");
  data.classList.add("field");

  let deletebtn = document.createElement("button");
  deletebtn.classList.add("deletebtn");
  deletebtn.innerText = "Delete";

  deletebtn.addEventListener("click", () => {
    data.remove();
  });
  data.append(deletebtn);
  if (item.type !== "button") {
    let label = document.createElement("label");
    label.innerText = item.label;
    data.append(label);
  }
  if (item.type === "radio") {
    let gender = document.createElement("div");
    gender.classList.add("gender");
    gender.innerHTML = `<label><input type="radio" name="Gender"> Male</label>
            <label> <input type="radio" name="Gender"> Female</label>
            <label> <input type="radio" name="Gender"> Others</label>`;
    data.append(gender);
    formbox.append(data);
    return;
  }

  let input = document.createElement("input");
  input.type = item.type;
  input.readOnly = true;
  if (item.type === "button") {
    input.value = "Submit";
  } else {
    input.placeholder = "Enter " + item.label;
  }
  data.addEventListener("click", () => selectedinput(data));
  data.append(input);
  formbox.append(data);
}

function selectedinput(data) {
  properties.innerHTML = `<h2>PROPERTIES</h2>
    <label class= "label">Label:<input placeholder = "Enter Label"></label>
    <label class= "placeholder" >Placeholder:<input placeholder = "Enter placeholder"></label>`;

  let rightlabel = document.querySelector(".label input");
  let placeholder = document.querySelector(".placeholder input");
  let datalabel = data.querySelector("label");
  let datainput = data.querySelector("input");

  rightlabel.oninput = () => {
    if (datalabel) {
      datalabel.innerText = rightlabel.value;
    }
  };
  placeholder.oninput = () => {
    if (datainput) {
      datainput.placeholder = placeholder.value;
    }
  };
}

newformbtn.addEventListener("click", () => {
  formbox.innerHTML = "";
  properties.innerHTML="";
});
