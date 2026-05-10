"use client";

import { Provider } from "react-redux";
// this imports Provider to link between redux and my app
import { store } from "@/app/lib/store";
// this import our store that we created 

export default function ReduxProvider( // this is reference to the ReduxProvider component
    {children} // this the expected type for the children prop that will be passed to the component in between ReduxProvider tags
    : {
    children: React.ReactNode; // this is the type script for the children prop that expects a React node
    }) {
        return (
            <Provider store={store}>
                {children}
            </Provider>
        );
}
