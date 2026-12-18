import { createSlice, PayloadAction } from "@reduxjs/toolkit";

//creates blue print for the user state
interface UserState {
    name: string;
    location: string;
    imageUrl: AnalysisData | null;
}

interface AnalysisData {
    race: Record<string, number>;
    age: Record<string, number>;
    gender:Record<string, number>;
}

//sets the initial state of the user
const initialState: UserState = {
    name: "",
    location: "",
    imageUrl: null,
};

const userSlice = createSlice ({// Creates the user slice and store it into userSlice this is user as reference to be exported later
    name: "user",// The name of the slice
    initialState,// this is the initial state of the user defined above that is passed into the slice

    reducers: {// creates the reducers for the user slice
        setName: (state, action: PayloadAction<string>) => {// creates a reducer to set the user's name
            state.name = action.payload;// sets the user's name to the payload of the action (payload is the data passed in the action)
        },

        setLocation: (state, action: PayloadAction<string>) => {// creates a reducer to set the user's location
            state.location = action.payload; // sets the user's location to the payload of the action (payload is the data passed in the action)
        },
        setImageUrl: (state, action: 
            PayloadAction<AnalysisData>)=> {// creates a reducer to set the user's imageUrl
            state.imageUrl = action.payload; // sets the user's imageUrl to the payload of the action (payload is the data passed in the action)
        },
    },
});

export const { setName, setLocation, setImageUrl } = userSlice.actions;// exports the actions from the user slice and destructure them for easy use

export default userSlice.reducer; // exports the reducer from the user slice for use in the store