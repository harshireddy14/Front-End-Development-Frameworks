//If a customer has more than 100 points they are considered as 'gold' customers otherwise they are'silver'customer
//let points=120;
//let num = (points>100)?"Gold":"Silver";
//console.log(num);
//Hours question
//If its between 6AM to 12PM : Good morning
//If its between 12M to 6Pm: Good Afternoon
//Good evening

//let hours = 14;
//if(hours>=6 && hours<12)
    //console.log("Good morning");
//else if(hours>=12 && hours<18)
    //console.log("Good afternoon");
//else
    //console.log("Good evening");

//let role='Pr';
//switch(role)
//{
    //case 'Guest':
        //console.log("You are a guest");
        //break;
    //case 'Admin':
        //console.log("You are admin");
        //break;
    //case 'Dev':
        //console.log("You are Dev");
        //break;
    //default:
        //console.log("Unknown");
//}
//Display hello worls five times

//let i;
//for(i=1;i<=50;i++){
    //console.log("Hello World",i); 
//}
    
//let i;
//for(i=1;i<=50;i++){
    //if(i%2==0)
        //console.log(i);
//}

//let i=1;
//while(i<=50){
    //if(i%2==0)
    //console.log(i);
    //i++;
//}

//let i=1;
//do{
    //if(i%2==0)
        //console.log(i);
    //i++;
//}while(i<=50);

//for-in{We use for objects}
//const person ={
    //name: 'Mosh',
    //age: 30
//};
 //for(let key in person)


 let numbers = [1,2,3,4];//declaring arrays 
 //Adding elements at the end of the array
 numbers.push(5,6);
 console.log(numbers);
 //adding beginning 
 numbers.unshift('a','b');
 console.log(numbers);
 //Middle
 numbers.splice(2,0,'c','d');//after second index it will get added
 console.log(numbers);
 //Finding of elements
 console.log(numbers.indexOf(3));
 console.log(numbers.lastIndexOf(2));//If more than one occurence of the element then it displays the last index of that element 
 console.log(numbers.includes('a'));//available or not 

 let del = numbers.pop();
 console.log(del);
 console.log(numbers);

 //Beginning remove 
 let beg = numbers.shift();
 console.log(beg);
 console.log(numbers);

 numbers.splice(2,2);// 2 is the index and next 2 is the number of elemnts to delete
 console.log(numbers);

 //Delete all elements
 //Case 1
 numbers = [];  
 console.log(numbers);
//Case 2 
numbers.length = 0;
console.log(numbers);

//Combining arrays

let arr1 =[1,2,3];
let arr2 = [4,5,6];

//let combine = arr1.concat(arr2);
//console.log(combine);

//let slice = combine.slice(2,4);
//console.log(slice);
//Sorting 
//let num = [2,3,1];
//console.log(num);
//num.sort();
//console.log(num);
//Reverse

//num.reverse();
//console.log(num);

//let length = arr1.length();
//console.log(length);

let array1 = [2,5,28,21,10,30];
let array2 = [3,22,10,15,5,25];

let common = array1.filter(function(num) {
  return array2.includes(num);
});
console.log(common);
//let positives = array.filter(function(x) {
  //return x > 0;
//});

//console.log(positives);
