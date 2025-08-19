console.log("This is Console message on JS");
console.error("This is an error");
console.warn("Warning message");
console.info("Information message");
console.debug("Debugging details....");

// object-->JSON format
const student=[
    {sname:"bavi",Grade:"A"},
    {sname:"manshi",Grade:"B"},
];
console.table(student);

console.group("Group Logs");
console.log("Message-1");
console.log("Message-2");
console.groupEnd();

console.groupCollapsed("Collapsed Group");
console.log("Message Inside collapsed group");
console.groupEnd();

let isAdult=false;
console.assert(isAdult,"This person is not an adult!....")