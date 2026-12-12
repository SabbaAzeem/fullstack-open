const readLinePromises = require('node:readline/promises');
const {stdin:input, stdout:output}=require('node:process');

const rl=readLinePromises.createInterface({input,output});

async function main(){
    const title = await rl.question("Title: ");
    const description = await rl.question("Description: ");
    const note={
        title,
        description,
    }
    console.log("Note saved: ",note);
    rl.close();
}
main().catch(console.error);