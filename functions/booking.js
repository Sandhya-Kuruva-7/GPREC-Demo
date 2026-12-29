const total_seats=100;
let booked_seats=60;
const age=23
function eligibility()
{
    if(age>18)
    {
       console.log("eligibility for booking") 
    }
    else
    {
        console.log(" NOt eligibility for booking")
    }
}
const seats=function checking(){
    if(booked_seats<total_seats)
    {
        console.log("seat is avaliable")
        booked_seats++;
        console.log("total booked seats ",booked_seats)

    }
    else
    {
        console.log("seats not avaliable")
    }
};
eligibility();
seats();


