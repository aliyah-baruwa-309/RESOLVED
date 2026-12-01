function getMonthName(num){
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September","October","November","December"];

    if ( num >= 1 && num <=12){
        return months[num - 1];
    }else{
        return "Invalid Month";
    }
}
module.exports = getMonthName; //Testing the console.log
console.log(getMonthName(1)); // returns January
console.log(getMonthName(12)); //returns December
console.log(getMonthName(5)); //returns May
console.log(getMonthName(0)); //returns Invalid Month
console.log(getMonthName(13)); //returns Invalid Month
