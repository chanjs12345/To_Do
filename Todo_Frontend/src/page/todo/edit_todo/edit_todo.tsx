
import api from "../../../service/api";
import { useState, useEffect } from "react";
import Styles from "../../../css/editTodo.module.css";
import { toast } from "react-toastify";

export const Edit = ({ todoId, setRefetchFlag, setOpenCreateModal }) => {
  const [todo, setTodo] = useState({
    name: "",
    description: "",
    is_completed: "",
  });

  useEffect(() => {
    api
      .get(`/api/todos/${todoId}`)
      .then((res) => setTodo(res.data))
      .catch((err) => console.error("Error fetching todo", err));
  }, [todoId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTodo((prev) => ({
      ...prev,
      [name]: value,
    }));
    console.log(todo);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    api.patch(`/api/todos/${todoId}`, todo, {
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => {
        toast.success("Todo updated successfully!");
        setTodo(res.data);
        setOpenCreateModal(false);
        setRefetchFlag((prev) => prev + 1);
      })
      .catch((err) => console.error("Error updating todo", err));
  };

  const handleDelete = () => {
    if (!window.confirm("Are you sure you want to delete this todo?")) return;

    api
      .delete(`/api/todos/${todoId}`)
      .then(() => {
        toast.success("Todo deleted successfully!");
        setOpenCreateModal(false);
        setRefetchFlag((prev) => prev + 1);
      })
      .catch((err) => console.error("Error deleting todo", err));
  };

  return (
    <div className={Styles["todo-container"]}>
      <div className={Styles["todo-card"]}>
        <h2>Edit Todo</h2>
        <form className={Styles["todo-form"]} onSubmit={handleSubmit}>
          <label>Title</label>
          <input
            type="text"
            name="name"
            value={todo.name}
            onChange={handleChange}
          />

          <label>Description</label>
          <input
            type="text"
            name="description"
            value={todo.description}
            onChange={handleChange}
          />

          <label>Is Complete?</label>
          <select
            name="is_completed"
            id="is_completed"
            value={todo.is_completed}
            onChange={handleChange}
          >
            <option value="-" disabled>
              -
            </option>
            <option value="1">Yes</option>
            <option value="0">No</option>
          </select>

          <div className={Styles["btn-group"]}>
            <button type="submit" className={Styles["save-btn"]}>
              Save Changes
            </button>
            <button
              type="button"
              className={Styles["delete-btn"]}
              onClick={handleDelete}
            >
              Delete
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

