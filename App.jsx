import { useSelector, useDispatch } from "react-redux";
import { addTodo, removeTodo } from "./actions";

function App() {

  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  return (
    <div>

      <h2>Todo List</h2>

      <button onClick={() => dispatch(addTodo("Learn Redux"))}>
        Add Todo
      </button>

      {todos.map((todo, index) => (
        <div key={index}>
          {todo}
          <button onClick={() => dispatch(removeTodo(index))}>
            Delete
          </button>
        </div>
      ))}

    </div>
  );
}

export default App;