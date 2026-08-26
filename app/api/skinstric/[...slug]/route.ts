import { NextRequest, NextResponse } from 'next/server';

const apiEndpoints: Record<string, string> = {// Define your API endpoints here.  is a TypeScript utility type that creates an object type with string keys and string values. This allows you to easily manage and reference your API endpoints in one place.
                                                // Record<string, string> - type-safe lookup table (often called a dictionary or a map that expects a string or gives an error.
    "phaseOne": "https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseOne",
    "phaseTwo": "https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseTwo",
};


export async function POST(
    request: NextRequest,
    constext: { params: Promise<{ slug: string[] }>}
) {
    const params = await constext.params;

    //The first part of the slug (e.g., 'phaseOne' or 'phaseTwo') tells us which API to use
    const endpointKey = params.slug[0];// Extract the first part of the slug to determine which API endpoint to call
    const targetApiUrl = apiEndpoints[endpointKey];

    if (!targetApiUrl) {// guad clause in case of invalid endpoint key
        return NextResponse.json({error: 'API endpoint not found'}, { status: 404 });
    }

    try{
        const body = await request.json();

    // https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseOne
    //https://postman-echo.com/post
    const response = await fetch(targetApiUrl, 
        {
            method: "POST", 
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
        });

    // Get the response data from the externail API and return it to the client0
    const data = await response.json();
    console.log("returning data:", data)

    return NextResponse.json(data);
    } catch (error) { 
        console.error(`Error Proxying to ${endpointKey}:`, error);
        return NextResponse.json(
            { error: 'Failed to Communicate with External API'  },
            {status: 500}
        );
    }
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