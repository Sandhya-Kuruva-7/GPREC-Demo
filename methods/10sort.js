/*const arr1=[2,3,8,9,10,1,3,22,99,35]
const arr2=arr1.sort((a,b)=>{
        return a-b;
});
console.log(arr2);*/


/*
-----------assending order -------------
const emp=[
    { id: 101 , name: "Rahul" , salary: 25000, experience: 1},
    { id: 102 , name: "Priya" , salary: 45000, experience: 3},
    { id: 103 , name: "Kiran" , salary: 30000, experience: 2},
    { id: 104 , name: "Sneha" , salary: 60000, experience: 5},
    { id: 105 , name: "Arjun" , salary: 20000, experience: 1},
];
const findemp=emp.sort((a,b)=> {
    return b.salary-a.salary;
});
console.log(findemp);*/
//----------decending order--------

const emp=[
    { id: 101 , name: "Rahul" , salary: 25000, experience: 1},
    { id: 102 , name: "Priya" , salary: 45000, experience: 3},
    { id: 103 , name: "Kiran" , salary: 30000, experience: 2},
    { id: 104 , name: "Sneha" , salary: 60000, experience: 5},
    { id: 105 , name: "Arjun" , salary: 20000, experience: 1},
];
const findemp=emp.sort((a,b)=> {
    return a.salary-b.salary;
});
console.log(findemp);

