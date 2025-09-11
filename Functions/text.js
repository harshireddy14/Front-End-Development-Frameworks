//Function declaration
/*function walk(){
    console.log('Walk');
}
walk();*/
//----------------------------------------------------------------------------
//function add(a,b){
//return a+b;
//}
//console.log(add(20,20));
//----------------------------------------------------------------------------
//Function expression
//1. Ananymous function declaration : Function not having a name 
//let walk = function(){
  //  console.log('Walk');
//}
//walk();
//------------------------------------------------------------------------------
//2. Named function declaration: Functions having a name 

//let slowRun = function run(){
  //  console.log('Run');
//}
//slowRun();
//-----------------------------------------------------------------------------
//function add(a,b){
  //  return a+b;
//}
//console.log(add(20));
//output : NaN : Not a number 
//--------------------------------------------------------------------------------
//function add(a,b){
  //  return a+b;
//}
//console.log(add(20,30,40,50,60));
//output : 50 : It will take first 2 values and leave the other values 
//---------------------------------------------------------------------------------
//function add(a,b){
  //  return a+b;
//}
//console.log(add());
//output : NaN : Not a number 
//----------------------------------------------------------------------------------
//function add(a,b){
    //console.log(arguments);
  //return a+b;
//}
//console.log(add(20,60,50,80));
//output : displays all the arguments and final answer  
//---------------------------------------------------------------------------------
//Calculate interest SI{Assigning default value}
//Method 1 
//function interest(principle,rate,year){
    //rate = rate || 3.5;
   // year = year || 5;
  //  return principle*rate*year;
//}
//console.log(interest(10000));
//Method 2 
//function interest(principle,rate = 3.5,year=5){
    
    //return principle*rate*year;
//}
//console.log(interest(10000));
//-----------------------------------------------------------------------------------
//Arrow functions 
//let interest = (principle,rate,year)=>{
  //  return principle*rate*year;

//}
//console.log(interest(10000,3.5,5));
//------------------------------------------------------------------------------------
//Ex 2 Arrow functions 
//let add = (a,b) =>
//{
  //  return a+b;
//}
//console.log(add(20,20))
//-------------------------------------------------------------------------------------
//IIFE
(function ()
{
     console.log('KL University');
}
)();

