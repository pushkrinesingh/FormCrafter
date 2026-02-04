let formbox = document.querySelector(".form-box");
let components = document.querySelector(".sidebaar");
let properties = document.querySelector(".rightbaar");
let newformbtn = document.querySelector(".newformbtn");
let saveformbtn = document.querySelector(".savebtn");
let arr = [
  {
    label: "Text Input",
    type: "text",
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
  let label = document.createElement("label");
  if (item.type !== "button") {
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

  saveformbtn.addEventListener("click", () =>
    SaveForm(label.innerText, input.placeholder),
  );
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
    datalabel.innerText = rightlabel.value;
  };
  placeholder.oninput = () => {
    datainput.placeholder = placeholder.value;
  };
}

newformbtn.addEventListener("click", () => {
  formbox.innerHTML = "";
  properties.innerHTML = "";
});

function SaveForm(label, placeholder) {
  let savedform = JSON.parse(localStorage.getItem("Form")) || [];
  let obj = {
    id: Date.now(),
    label: label,
    placeholder: placeholder,
  };
  savedform.push(obj);
  localStorage.setItem("Form", JSON.stringify(savedform));
  alert("Form Record Saved Successfully");
  formbox.innerHTML = "";
  properties.innerHTML = "";
}
