import { configureStore } from "@reduxjs/toolkit"; // import to create store
import userReducer from "./features/userSlice";// import slice that holds

export const store = configureStore({// Create the Redux store using the configureStore function
    reducer: {// Add other reducers here that are imported from slices
        user: userReducer,// add the user reducer to the store
    },

});


export type RootState = ReturnType<typeof store.getState>;// This creates a TypeScript type automatically from your store.

export type AppDispatch = typeof store.dispatch;// Define the type of the dispatch function