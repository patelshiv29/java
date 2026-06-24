function sumbit(){
    event.preventDefault();

    const dental=parseInt(document.getElementById("dental").value);


    let seating,name;

    if(dental===500){
        name=('Teeth Cleaning');
        seating=(1);
    }else if(dental===1500){
        name=('Fillings');
        seating=(2);
    }else if(dental===2500){
        name=('Root Canal Treatment');
        seating=(4);
    }else if(dental===12000){
        name=('RCT + Cover');
        seating=(6);
    }else if(dental===35000){
        name=('Braces/Invisalign');
        seating=(12);
    }
    console.log(name,seating,dental);
    

    let print=`

    <table border="1">
    <tr>
        <th>Treatment</th>
        <th>seating</th>
        <th>costing</th>
    </tr>
    `;

    print=print+`
    <tr>
        <td>${name}</td>
        <td>${seating}</td>
        <td>${dental}</td>
    </tr>
    `

   
   print= print +' </table>'

   document.getElementById("disp").innerHTML = print

   if(dental==0){
    document.getElementById("disp").style.display='none';
    document.getElementById("book").style.display='none';
   }else{
    document.getElementById("disp").style.display='block';
    document.getElementById("book").style.display='block';
   }
    
}