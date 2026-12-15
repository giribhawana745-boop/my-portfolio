// 1. FOR LOOP

console.log("1. For Loop");



for (let i = 0; i <= 5; i++) {

  console.log(i);

}





// 2. WHILE LOOP

console.log("2. While Loop");



let count = 0;



while (count <= 5) {

  console.log(count);

  count++;

}





// 3. CREATE ARRAY

console.log("3. Student Names");



const studentNames = ["Anna", "Ken", "Mika", "Paban"," Ramesh"];



console.log(studentNames);





// 4. ACCESS ARRAY ITEMS

console.log("4. Access Array");



console.log(studentNames[0]);

console.log(studentNames[1]);

console.log(studentNames[2]);

console.log(studentNames[3]);





// 5. ARRAY LENGTH

console.log("5. Total Students");



console.log(studentNames.length);





// 6. UPDATE ARRAY ITEM

console.log("6. Update Student");



studentNames[1] = "Nabin";



console.log(studentNames);





// 7. ADD ITEM USING PUSH

console.log("7. Add Student");



studentNames.push("Sunmaya");



console.log(studentNames);





// 8. REMOVE ITEM USING POP

console.log("8. Remove Student");



studentNames.pop();



console.log(studentNames);





// 9. ITERATE THROUGH ARRAY

console.log("9. Display All Students");



for (let i = 0; i < studentNames.length; i++) {

  console.log(studentNames[i]);

}





// 10. FINAL ARRAY LENGTH

console.log("10. Final Total Students");



console.log(studentNames.length);



console.log("===== END OF STUDENT PORTAL =====");





