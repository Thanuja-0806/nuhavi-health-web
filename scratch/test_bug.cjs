const line = "00:00:00.800 --> 00:00:09.500";
const parts = line.split('-->');
console.log("parts[0]:", JSON.stringify(parts[0]));
console.log("parts[1]:", JSON.stringify(parts[1]));
console.log("parts[1].split(' ')[0]:", JSON.stringify(parts[1].split(' ')[0]));
