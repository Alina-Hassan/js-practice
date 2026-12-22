// document.write("<h1 font-face='Arial' size='7' color ='red'>"+"Slice Method"+"</h1>"+"<br>");

//  let names=["alina " , " fariha " , "  aliza " ,  " dua " ,   " rida " ,  " maryam " , " taahreem " , " zohra "];

// let SisterName = names.slice(0,3)
// let frndName = names.slice(3,6);

// document.write("<b>Sister's Name:</b> " , SisterName + "<br>"+"<br>");
// document.write("<b>Friend's Name:</b> "  , frndName);


// document.write("<h1 font-face='Arial' size='7' >"+"Splice Method"+"</h1>"+"<br>");

// let fruite=[" apple ", " banana " , " mango "  , "potato"," tomato ", " cherry "];

// fruite.splice(3,4," graps " , " strawbery ");

// document.write( "<b>Fruits:</b> " , fruite ,"<br>","<br>","<br>");


// var food=[ " chicken handi " , " biryani " , " kofta " , " pulao " , " BBQ" , "  chicken mandi "];
// food.pop(1);   
// //  pop end ka delete karta hai


// food.push(" Haleem ", " nihari ", " tikka ");
// // push end ma add karta hai


// food.shift(1);
// // shift start ma delete karta hai

// food.unshift(" pizza " , "  nuggets" , " hot dog ");
// // unshift start ma addd karna hai


// document.write( "<b>"+"foods Name:"+"</b>"+"<br>"+"<br>"+food);


// for loop(ya hum sa theer argument layta hai)


// // let word=["hello"];
// // for(i=1; i<=40; i++){
// //    document.write(i +")"+word+"<br>");
// }

// // reverse hai 
// let word=["hello"];
// for(i=50; i>=1; i--){
//    document.write(i +")"+word+"<br>");
// }


// table
// let num =30
// for (i=1 ; i<=30; i++){
//     document.write(num +" x " + i +" = " + i*num +"<br>")
// }


// for(let i=1; i<=100 ;i++){
//     if(i%2==0){
//         document.write(i+")" +" even" + "<br>")
//     }
//     else{
//            document.write(i+")" + "odd "+ "<br>")
//     }
// }


// break value mil janay ka baad stop hu jaye gah (isma loop chaltah rahay gah until ius ko value na mil jaye then mil jana ma stop hu jye gah)
// flag  aik variable hai kah ius ka bydeafult value false hoga jab ius ko value  miljana par true hu jaye gah

// true or false data type hai mean pre-defined ka pheley sa js ma defined hai or yah boolean hai 

// let check= prompt ("Enter your city name :");
// let cleanestCity=[" islamabad " , " quetta "," lahore " ," murree" ," peshawar " , " kashmir"];
// let matchFound = false ;

// for( let i=0;  i<cleanestCity.length ; i++){
//   if (check===cleanestCity [i]){
//     matchFound = true;
//     document.write ('Your City is one of the cleanest city ❤️');
//      break;

//   }
// }

// if(!matchFound){
//     document.write("sorry your city is not match in the list")
// }


// let student = prompt("Enter youur name:").toLowerCase();
// let goodstudent=["aliya","alina","shamim","fizza","amreen","maryam"];
// let matchFound= false ;

// for( let i=0; i<goodstudent.length; i++){
//     if(  student===goodstudent[i]){
//        matchFound= true;
//         document.write("You are good student in the list 🎉");
//         break;
//     }
// }
// if(!matchFound){
//     document.write ("Sorry your name is not aviable in this list 😕");
// }


// let studname=["alina","alizay","tahreem","fariha","hasnaian","sakina"]
// let studentId=[12345 ,54321 , 67890 ,45678 ,14325,457900];
// let ranks=["1<sup>st</sup>" ,"2<sup>nd</sup>" ,"3<sup>rd</sup>"];
// let studentrank = false;
// let checkid = +prompt("Enter your id name:");

// for(let i=0; i<studentId.length ; i++  ){
//     if(checkid===studentId[i]){
//      studentrank=true;
//      if(i<3){
//      document.write( studname[i] , "Congrulation you get 🎉 ",ranks[i],"position");
//     }
//     else{
//        document.write(  studname[i] ,"your are pass"); 
//   break;
//     }
// }
// }
// if(!studentrank){
//     document.write("you are not found ")
// }


let chai=[" adrak "," masala "," honey ","lemon " ," jeggery"," mint " ," doodh pati"];                                                                                                                                                                                                                                                                                                                                                                    
let matchflav= false;
let chaiflav = prompt("which chai flavour you want ☕?");

for( let i=0 ; i < chai.length; i++){
  if(chaiflav===chai[i]){
   matchflav=true;
    document.write( "<b>"+"your ",chai[ i ] ,"chai flavor is aviable 🎉"+"</b>");
  
  }

  else{
    document.write("<b>" ,"sorry 😓 this ", chai[ i ] ," chai flavor is not aviable ");
  break;
}
}
if(!matchflav){
    document.write("Any other flavor you want ?")
    }

