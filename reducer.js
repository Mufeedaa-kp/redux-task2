// const initialState = {
//     count:0
// }

// function counterReducer(state = initialState,action){

//     switch(action.type) {
//         case "INCREMENT":
//             return {count: state.count + 1 }
//         case "DECREMENT":
//             return { count:state.count - 1}
//         default:
//             return state;
//     }
// }
// export default counterReducer

import { ADD_TODO, REMOVE_TODO } from "./actions";

const initialState = {
  todos: []
};

function todoReducer(state = initialState, action) {

  switch(action.type) {

    case ADD_TODO:
      return {
        ...state,
        todos: [...state.todos, action.payload]
      };

    case REMOVE_TODO:
      return {
        ...state,
        todos: state.todos.filter((todo, index) => index !== action.payload)
      };

    default:
      return state;
  }
}

export default todoReducer;


