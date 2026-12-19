let student = {
    name: "Nitish",
    age: 20,
    course: "B.Tech"
};

for (let key in student) {
    console.log(key);
}

for (let key in student) {
    console.log(key,":",student[key]);
}