
//  import counterReducer from "./counterSlice"
// import { configureStore } from "@reduxjs/toolkit"

//  const store = configureStore({
//     reducer: {
//         counter: counterReducer

//     }
//  })

//  export default store

import { createStore } from "redux";
import todoReducer from "./reducer";

const store = createStore(todoReducer);

export default store;