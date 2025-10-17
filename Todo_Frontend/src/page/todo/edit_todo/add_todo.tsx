import api from "../../../service/api";
import { useState, useEffect } from "react";
import Styles from '../../../css/add_todo.module.css';
import { toast } from "react-toastify";

export const AddToDo = () => {
  const [addToDo, setAddToDo] = useState({
    name: "",
    description: "",
    start_date: "",
    due_date: "",
    is_completed: 0, // default: not done
  });

  const [csrfToken, setCsrfToken] = useState("");

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setAddToDo({ ...addToDo, [name]: checked ? 1 : 0 });
    } else {
      setAddToDo({ ...addToDo, [name]: value });
    }
  };

  // Fetch CSRF token if needed
  useEffect(() => {
    api.get("/csrf-token").then(res => setCsrfToken(res.data.csrf_token));
  }, []);

  // Handle form submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    api.post("/api/todos", addToDo, {
      headers: {
        "Content-Type": "application/json",
        "X-CSRF-TOKEN": csrfToken, // optional if backend requires
      }
    })
      .then(() => {
        toast.success("Todo added successfully!");
        setAddToDo({
          name: "",
          description: "",
          start_date: "",
          due_date: "",
          is_completed: 0,
        });
      })
      .catch((err) => {
        console.error("Error adding todo", err);
        toast.error("Failed to add todo");
      });
  };

  return (
    <div className={Styles['main-container']}>
      <h2 className={Styles['heading']}>Add Todo</h2>

      <form onSubmit={handleSubmit} className={Styles['todo-form']}>

        <div className={Styles['form-group']}>
          <label className={Styles['label']}>Title:</label>
          <input
            type="text"
            name="name"
            value={addToDo.name}
            onChange={handleChange}
            required
            className={Styles['input']}
            placeholder="Enter title"
          />
        </div>

        <div className={Styles['form-group']}>
          <label className={Styles['label']}>Description:</label>
          <textarea
            name="description"
            value={addToDo.description}
            onChange={handleChange}
            required
            className={Styles['textarea']}
            placeholder="Enter description"
          />
        </div>

        <div className={Styles['form-group']}>
          <label className={Styles['label']}>Start Date:</label>
          <input
            type="datetime-local"
            name="start_date"
            value={addToDo.start_date}
            onChange={handleChange}
            required
            className={Styles['input']}
          />
        </div>

        <div className={Styles['form-group']}>
          <label className={Styles['label']}>Due Date:</label>
          <input
            type="datetime-local"
            name="due_date"
            value={addToDo.due_date}
            onChange={handleChange}
            required
            className={Styles['input']}
          />
        </div>

        <button type="submit" className={Styles['submit-btn']}>
          Add Todo
        </button>
      </form>
    </div>
  );
};
