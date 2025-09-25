import { useState } from "react";
import { postReq } from "../../../redux/features/TodoSlice";
import { useAppDispatch } from "../../../redux/store";

const TodoAdd = () => {
  const [category, setCategory] = useState("");
  const [task, setTask] = useState("");
  const dispatch = useAppDispatch();

  return (
    <div className="input-box">
      <label>
        <strong>Category:</strong>
        <input
          onChange={(e) => setCategory(e.target.value)}
          type="text"
          placeholder="e.g., work, personal, relaxation"
        />
      </label>
      <label>
        <strong>Task:</strong>
        <input
          onChange={(e) => setTask(e.target.value)}
          type="text"
          placeholder="What do you need to do?"
        />
      </label>
      <button
        onClick={() =>
          dispatch(
            postReq({
              category: category,
              task: task,
            })
          )
        }
        className="add-button"
      >
        Add Task
      </button>
    </div>
  );
};

export default TodoAdd;
