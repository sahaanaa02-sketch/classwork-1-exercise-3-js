//1. full name
function fullname()  {
    console.log("Jayanthan Sahaanaa");
}
fullname();

//2. f.name & l.name
function fullName(firstName, lastName) {
  return firstName + " " + lastName;
}
console.log(fullName("Jaynthan", "Sahaanaa"));

//3. add numbers
const add = (a,b)=>{
    return a+b;
};
console.log(add(10,30));

//4. area of rectangle
function areaofrectangle(length,width)  {
    return length * width;
}
console.log(areaofrectangle(5,4));

//5. perimeter of rectangle
function perimeterofrectangle(length,width)  {
    return 2*(length+width);
}
console.log(perimeterofrectangle(5,5));

//6. volume of a rectangular prism
function volumeofrectprism(length,width,height)  {
    return length*width*height;
}
console.log(volumeofrectprism(4,3,5));

//7. area of a circle
function areaofcircle(radius)  {
    return Math.PI*radius*radius;
}
console.log(areaofcircle(7));

//8. circumference of a circle
function circumferenceofacircle(radius)  {
    return 2*Math.PI*radius;
}
console.log(circumferenceofacircle(4));

//9. convertion of temperature
function convert(C)  {
    return (C*9/5)+32
}
console.log(convert(50));

//10. calculating BMI
function calculateBMI(weightKg,height)  {
    const bmi = weightKg / (height*height);

    const categories = [
       {check: (b) => b < 18.5, name: "Underweight"},
       {check: (b) => b <= 24.9, name: "Normal weight"},
       {check: (b) => b <= 29.9, name: "Overweight"},
       {check: (b) => true, name: "Obese"}
    ];
    const matched = categories.find(item => item.check(bmi));
    return {
        bmi: Number(bmi.toFixed(1)),
        category: matched ? matched.name : "Unknown"
    };
}
console.log(calculateBMI(70,1.75));