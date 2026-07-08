const os = require('os');


//Modules - Encapsulated Code (only share minimum)
const user = os.userInfo();
console.log(user)

//return system uptime in seconds
console.log(`The system uptime is ${os.uptime()} seconds`);


const currentOS = {
    name: os.type(),
    release: os.release(),
    totalMem: os.totalmem(),
    freeMem: os.freemem(),
}

console.log(currentOS)