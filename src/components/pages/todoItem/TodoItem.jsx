import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useAppDispatch } from "../../../redux/store";
import { deleteReq, getReq } from "../../../redux/features/TodoSlice";

const TodoItem = () => {
  const dispatch = useAppDispatch();
  const { todo } = useSelector((state) => state.todo);
  console.log(todo);

  useEffect(() => {
    dispatch(getReq());
  }, [dispatch]);

  return (
    <div>
      {todo?.map((item, index) => (
        <div key={index} className="task-box">
          <p>
            <strong>Category:</strong> {item.category}
          </p>
          <p>
            <span>Task:</span> {item.task}
          </p>
          <div className="task-actions">
            <button>Done</button>
            <button onClick={() => dispatch(deleteReq(item._id))}>
              Cancel
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TodoItem;
