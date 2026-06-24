// let person={
//     "block_no":10,
//     "age":20 ,
//     "per":30
// }
// console.log(person);
// console.log(person["age"],person.age);
// for(let k in person){
//     console.log(k,person[k]);
// }

// person["city"]="surat";
// person.course='js'

// person["age"]=25

// delete person.per
// console.log(person);

// const person = {
//   name: "amit",
//   Age: "20",
// };

// for (let k in person) {
//   console.log(person[k]);
// }

// const person = [
//   {
//     name: "Amit",
//     age: 25,
//   },
//   {
//     name: "Piyush",
//     age: 40,
//   },
// ];

// person.map((v) => {
//   console.log(v.name, v.age);
// });

// const person = [
//   {
//     name: "Amit",
//     age: 25,
//     course: ["c", "html"],
//   },
// ];

// person.map((v) => {
//   console.log(v.name, v.age, );
//   v.course.map((v1)=>{
//     console.log(v1);

//   })
// });
// const myObj = {
//   name: "jd",
//   age: 20,
//   cars: {
//     car1: "ford",
//     car2: "breza",
//     car3: "BMW",
//   },
// };

// for (let k in myObj) {
//   if (k == "cars") {
//     for (let j in myObj[k]) {
//       console.log(j, myObj[k][j]);
//     }
//   } else {
//     console.log(myObj[k]);
//   }
//}
// const person = [
//   {
//     name: "amit",
//     age: 19,
//     course: {
//       c1: "c",
//       c2: "html",
//     },
//   },
//   {
//     name: "mayur",
//     age: 20,
//     course: {
//       c1: "c",
//       c2: "html",
//     },
//   },
// ];

// person.map((v) => {
//   console.log(v.name, v.age);
//   for (let k in v.course)
//     console.log(v.course[k]);

// });

// let data = {
//   personal_info: {
//     name: "amit",
//     age: 25,
//     city: "surat",
//   },
//   courses: ["C", "JavaScript", "React"],
//   branches: {
//     b1: {
//       admission: 50,
//       vacant_seat: 10,
//     },
//     b2: {
//       admission: 30,
//       vacant_seat: 20,
//     },
//     b3: {
//       admission: 25,
//       vacant_seat: 25,
//     },
//     b4: {
//       admission: 40,
//       vacant_seat: 10,
//     },
//   },
// };
// for (let k in data) {
//   console.log(k);
//   if (k == "personal_info") {
//     for (let j in data[k]) console.log(j, data[k][j]);
//   }
//   if (k == "courses") {
//     for (let o in data[k]) console.log(o, data[k][o]);
//   }
//   if (k == "branches") {
//     for (let p in data[k]) console.log(p, "tOTAL SEATl: ", "admission =" ,data[k][p].admission, ", vacant_seat =" ,data[k][p].vacant_seat);
//   }
// }

// let institues = [
//   {
//     name: "ABC IT Institute",
//     seat: [
//       {
//         react: 15,
//         node: 20,
//         full_stack: 10,
//         ui_ux: 0,
//       },
//     ],
//   },
//   {
//     name: "XYZ IT Institute",
//     seat: [
//       {
//         react: 0,
//         node: 70,
//         full_stack: 0,
//         ui_ux: 10,
//       },
//     ],
//   },
//   {
//     name: "PQR IT Institute",
//     seat: [
//       {
//         react: 7,
//         node: 0,
//         full_stack: 0,
//         ui_ux: 0,
//       },
//     ],
//   },
//   {
//     name: "MNP IT Institute",
//     seat: [
//       {
//         react: 0,
//         node: 0,
//         full_stack: 0,
//         ui_ux: 0,
//       },
//     ],
//   },
// ];

// institues.map((v) => {
//   console.log(v.name);
//    v.seat.map((v1)=>{
//    console.log(v1);
//    for(let k in v1){
//     console.log(k,v1[k]);

//    }

//    })
//  });
//   const person = {
//   name: "amit",
//   Age: "20",
// };

// console.log(Object.keys(person));
// console.log(Object.values(person));
// console.log(Object.entries(person));
// console.log(Object.fromEntries(Object.entries(person)));

// Object.freeze(person);

// person["city"] = "surat"

// console.log(person);

let institues = [
  {
    name: "ABC IT Institute",
    seat: [
      {
        react: 15,
        node: 20,
        full_stack: 10,
      },
    ],
  },
  {
    name: "XYZ IT Institute",
    seat: [
      {
        node: 70,
        ui_ux: 10,
      },
    ],
  },
  {
    name: "PQR IT Institute",
    seat: [
      {
        react: 7,
      },
    ],
  },
];

let ans = institues.map((v) => 
  ({
    name: v.name,
    seat: [Object.fromEntries(
      Object.entries(v.seat[0]).filter(([k, v]) => v > 0),
    )],
  }),
);
console.log(ans);
// let ans1 = institues.map((v) => v.name);
// console.log(ans1);
