import 'dotenv/config';
import readline from 'readline/promises';
import { askGemini } from './geminiServices.js';
const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout
})

console.log("Welcome to CLI Chat Bot...");

console.log("Enter your query");

const chats = [];

async function main(){

    while(true){
        
        try{
            const query = await rl.question('user: \n');
            if(query==="exit"){
                break;
            }
            const obj1 = {
                role: "user",
                data: query
            }
            
            chats.push(obj1);
            
            const answer = await askGemini(chats);
            
            const obj2 = {
                role: "model",
                data: answer
            }
            chats.push(obj2);
            
            console.log("bot:");
            console.log(answer);
        }
        catch(err){
            console.log("err", err);
            break;
        }
    }
    
    rl.close();
}

main();
