import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;


const ai = new GoogleGenAI({apiKey: GEMINI_API_KEY});

export async function askGemini(chats){

    const content = chats.map((msg)=>{
        return {
            role : msg.role,
            parts : [{text : msg.data}]
        }
    })

    const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: content,
    });
    // console.log(response.text);

    return response.text;
}


// const obj = {
//       role: "user",
//       data: message
//     }

//      const obj2 = {
//         role: "model",
//         data: data.answer
//       }