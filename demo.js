// function sum(a,b) {
//     console.log(a+b)
// }

// function sumAll(a,b,sumCallback){
// setTimeout(()=>{
// sumCallback(a,b)
// },3000)
// }

// sumAll(1,2,sum)

// function getData(dataId,getNextData) {
//     return new Promise((resolve, reject) => {
//         setTimeout(()=>{
//            console.log(dataId)
//            reject("Error occured")
// if (getNextData) {
//     getNextData()
// }
//     },10000)
//     })
 
// }
// function getData(dataId) {
//         setTimeout(()=>{
//            console.log(dataId)
//         },2000)
    
// }

// async function fetchData() {
//     // await getData(1)
//     // await getData(2)
//     // await getData(3)
// }
// fetchData()


// const arr1=[1,2,3]

// const arr2=[...arr1,4,5]
// console.log(arr2)

// // const arrAll =[...arr1,...arr2]
// // console.log(arrAll)
 
// const api = fetch('https://jsonplaceholder.typicode.com/posts')
// .then((res)=>{
// return res.json()
// }).then((data)=>{
//     console.log(data)
// }).catch((err)=>{
// console.log(err)
// })

// console.log(api)

// const api = fetch('https://jsonplaceholder.typicode.com/users').then((res)=>{
//     return res.json()
// }).then((data)=>{
//     console.log(data)
// }).catch((err)=>{
//     console.log(err)
// })



// console.log(api)



// const x=20;
// console.log(x)


// let x
// console.log(x)
// function createSettings() {
//   let settings = {};

//   return {
//     get(key) {
//       return settings[key];
//     },
//     set(key, value) {
//       settings[key] = value;
//     }
//   };
// }

// const appSettings = createSettings();
// appSettings.set("theme", "dark");
// console.log(appSettings.get("theme")); // dark



// function limitAction( limit) {
//   let count = 0;

//   return function () {
//     if (count < limit) {
//       count++;
//       console.log("hello")
//     } else {
//       console.log("Limit reached");
//     }
//   };
// }

// const sayHi = limitAction(2);
// sayHi(); // Hi
// sayHi(); // Hi
// sayHi(); // Limit reached

// let btn = document.querySelector("#btn")

// btn.onclick =()=>{
//   console.log("clicked")
// }

// btn.addEventListener("click",(e)=>{
//   console.log("click")
//   console.log(e)
//   console.log(e.target.value)
// })

// function User(name,age){
//   this.name = name;
//   this.age = age;
//   this.greetings = function(){
// console.log(`hello ${this.name}`)
//   }
// }

// const u1 = new User("bahrath", 20)
// u1.greetings()

// console.log(u1)

//                   const user1 = {
//                     name:"Ram",
//                     age:25
//                   }
//                    const user2 = {
//                     name:"Ram",
//                     age:25
//                   }
//                        const user3 = {
//                     name:"Ram",
//                     age:25
//                   }
//                        const user4 = {
//                     name:"Ram",
//                     age:25
//                   }


//                   function BankHolders(name,age, acctnum){
//                 this.name = name;
//                 this.age=age;
//                 this.acctnum=acctnum
               
//                   }

//                   BankHolders.prototype.greet= function(){
//  console.log(`Hello ${this.name}`)
//                   }
                  

//                   const Acc1 = new BankHolders("Bharath",25, 233456)
//                   console.log(Acc1)
//                   Acc1.greet()
//                    const Acc2 = new BankHolders("Ramesh",30, 233457)
// console.log(Acc2)
// Acc2.greet()
// const Acc3 = new BankHolders("Ramesh",30, 233457)
// console.log(Acc3)
              //      class BankHolders{
              //       constructor(name,age, acctnum){
              //      this.name = name;
              //    this.age=age;
              //  this.acctnum=acctnum
              //       }
              //       greet(){
              //         console.log(`Hello ${this.name}`)
              //       }
              //      }

              //      class Manager extends BankHolders{
              //       constructor(name,age, acctnum,role){
              //      super(name,age,acctnum)
              //      this.role= role
              //       }
              //       Display(){
              //         console.log(`I m the ${this.role} and My name ${this.name}`)
              //       }
              //      }

              //      const Acc1 = new BankHolders("Bharath",25,3333)
              //      console.log(Acc1)
              //      Acc1.greet()

              //      const Man = new Manager("Raju",55, 1234,"Manager")
              //      Man.Display()

              //     class BankAccount{
              //       #balance = 1000

              //       constructor(name,acctnum){
              //     this.name = name
              //     this.acctnum= acctnum;
              //       }

              //       deposit(amount){
              //     this.#balance += amount
              //     console.log(`My balance ${this.#balance}`)
              //       }
              //     }

              //     const Acc3= new BankAccount("Bharath",12345)
              //     console.log(Acc3)
              //     Acc3.deposit(1000)
              //     // Acc3.#balance

              //     class runCar{
              //   #EngineRunning(){
              //     console.log("Engine is running")
              //   }
              //   start(){
              //     this.#EngineRunning()
              //     console.log("Started")
              //   }
              //     }

              //     const car = new runCar()
              //     car.start()

              //     // car.#EngineRunning


//           const  multiply = function(a, b) { 
// return a * b; 
// }; 
// export default multiply;
              // module.exports ={sum}


              // exports = {sum}


              