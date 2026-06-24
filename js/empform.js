

let emp = []; 
let update = null; 

const handleEdit = (i) => {
    console.log(i, emp[i]);
    document.querySelector('input[name="fname"]').value = emp[i];
    update = i; 
};

const handleDelete = (i) => {
    console.log(i);
    emp.splice(i, 1); 
    display(); 
};

const display = () => {
    let print = "<ul>"
    emp.map((v, i) => {
        print = print + `<li>${v} <button onclick="handleEdit(${i})">E</button><button onclick="handleDelete(${i})">D</button></li>`;
    });
    print = print + "</ul>";
    document.getElementById("disp").innerHTML = print;
};

const handlesubmit = () => { 
    event.preventDefault();
    const empname = document.querySelector('input[name="fname"]').value;
    
    if(update !== null) { 
        emp[update] = empname;
    } else {
        emp.push(empname);
        console.log(emp);
    }
    
    update = null; 
    display(); 
    document.querySelector('input[name="fname"]').value = ""; 
};

const x = document.getElementById("form");
x.addEventListener("submit", handlesubmit);
