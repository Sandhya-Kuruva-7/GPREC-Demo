const emp=[
    { id: 101 , name: "Rahul" , salary: 25000, experience: 1},
    { id: 102 , name: "Priya" , salary: 45000, experience: 3},
    { id: 103 , name: "Kiran" , salary: 30000, experience: 2},
    { id: 104 , name: "Sneha" , salary: 60000, experience: 5},
    { id: 105 , name: "Arjun" , salary: 20000, experience: 1},
];

const findemp=emp.map((emp)=> {
    return {
        id: emp.id,
        name: emp.name,
        experience: emp.experience,
        annualsalary: emp.salary*12,
        bonus: emp.salary*0.1
    }
});
console.log(findemp);
