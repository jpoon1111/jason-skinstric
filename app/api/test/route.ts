import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    const body = await req.json();

    // https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseOne
    //https://postman-echo.com/post
    const response = await fetch("https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseOne", 
        {
            method: "POST", 
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
        }
    
    );


    const data = await response.json();

    return NextResponse.json(data);

}

// Success handling
// axiosCall()
//    ↓
// try starts
//    ↓
// Axios sends POST request
//    ↓
// await pauses
//    ↓
// response returns
//    ↓
// console.log(response.data)
//    ↓
// finally runs

// Error handling
// axiosCall()
//    ↓
// try starts
//    ↓
// Axios request fails
//    ↓
// JavaScript jumps to catch
//    ↓
// console.error(error)
//    ↓
// finally runs