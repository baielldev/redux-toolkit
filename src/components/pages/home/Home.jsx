import TodoAdd from "../todoAdd/TodoAdd";
import TodoItem from "../todoItem/TodoItem";

const Home = () => {
  return (
    <div className="todo-container">
      <h1>Todo</h1>
      <TodoAdd />
      <TodoItem />
      <h2>Done</h2>
      <div className="done-box">
        <p className="no-task">No completed tasks</p>
      </div>
    </div>
  );
};

export default Home;
