let students = [];
let update = -1;




const handleSearch = () => {
  const searchText = document.getElementById("search") .value;

  const filterData = students.filter((v) =>
    v.name.includes(searchText)
     
  );


  display(filterData);
};
const handleSort = () => {
  const sortValue = document.getElementById("sort").value;

  if (sortValue === "low") {
    students.sort((a, b) => Number(a.std) - Number(b.std));
  } else if (sortValue === "high") {
    students.sort((a, b) => Number(b.std) - Number(a.std));
  }

  display();
};
const handleEdit = (i) => {
  console.log(i, students[i]);
  document.querySelector('input[name="name"]').value = students[i].name;
  document.querySelector('input[name="roll no"]').value = students[i].roll;
  document.querySelector('input[name="std"]').value = students[i].std;
  document.querySelector('input[name="per"]').value = students[i].per;
  update = i;
};
const handleDelete = (i) => {
  console.log(i);
  students.splice(i, 1);
  display();
};
const display = (data = students) => {
  let print = `
    <table border="1">
        <tr>
            <th>name</th>
            <th>roll</th>
            <th>std</th>
            <th>per</th>
            <th>Action</th>
        </tr>
    `;

  data.forEach((v, i) => {
    print =
      print +
      `
    <tr>
        <td>${v.name}</td>
        <td>${v.roll}</td>
        <td>${v.std}</td>
        <td>${v.per}</td>
         <td>

          <button onclick="handleEdit(${i})">E</button><button onclick="handleDelete(${i})">D</button>
        </td>
    </tr>
    `;
  });

  print = print + "</table>";
  console.log(students);
  document.getElementById("disp").innerHTML = print;
};
const handlesubmit = () => {
  event.preventDefault();
  const name = document.querySelector('input[name="name"]').value;
  const roll = document.querySelector('input[name="roll no"]').value;
  const std = document.querySelector('input[name="std"]').value;
  const per = document.querySelector('input[name="per"]').value;

  let obj = {
    name: name,
    roll,
    std: std,
    per,
  };

  if (update !== -1) {
    students[update] = obj;
  } else {
    students.push(obj);
  }
  update = -1;
 
  display();
   document.querySelector('input[name="name"]').value = "";
   document.querySelector('input[name="roll no"]').value="";
   document.querySelector('input[name="std"]').value="";
   document.querySelector('input[name="per"]').value="";
};

const x = document.getElementById("school");
x.addEventListener("submit", handlesubmit);
