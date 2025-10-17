import styles from "../../../css/onetodo.module.css";
import { useState, useEffect } from "react";
import api from "../../../service/api";
import { toast } from "react-toastify";

// Todo type
export interface Todo {
  id: number;
  name: string;
  description: string;
  is_completed: number; // 0 or 1
  start_date: string;
  due_date: string;
}

interface OneTodoProps {
  todoId: number | null;
  setRefetchFlag: React.Dispatch<React.SetStateAction<number>>;
  setOpenCreateModal: React.Dispatch<React.SetStateAction<boolean>>;
}

export const OneTodo = ({ todoId, setRefetchFlag, setOpenCreateModal }: OneTodoProps) => {
  const [todo, setTodo] = useState<Todo | null>(null);
  const [loading, setLoading] = useState(false);

  // fetch one todo
  const fetchTodo = async (id: number) => {
    try {
      setLoading(true);
      const res = await api.get<Todo>(`/api/todos/${id}`);
      setTodo(res.data);
    } catch (err) {
      console.error("Error fetching todo", err);
      toast.error("Failed to load todo");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!todoId) return;
    fetchTodo(todoId);
  }, [todoId]);

  // helper: attempt PATCH, fallback to PUT if method not allowed
  const sendUpdate = async (id: number, payload: Partial<Todo>) => {
    try {
      return await api.patch<Todo>(`/api/todos/${id}`, payload);
    } catch (err: any) {
      // If server doesn't allow PATCH, try PUT as fallback
      if (err?.response?.status === 405) {
        return api.put<Todo>(`/api/todos/${id}`, payload);
      }
      throw err;
    }
  };

  const handleToggleComplete = async () => {
    if (!todo || !todoId) return;

    const newStatus = todo.is_completed === 1 ? 0 : 1;
    console.log("Toggling is_completed:", { todoId, newStatus });

    try {
      const res = await sendUpdate(todoId, { is_completed: newStatus });

      // Some backends return 200+body, some return 204 no content.
      if (res && res.data && Object.keys(res.data).length > 0) {
        setTodo(res.data);
      } else {
        // re-fetch to get fresh state
        await fetchTodo(todoId);
      }

      toast.success("Todo status updated");
      setRefetchFlag((p) => p + 1);
      // do not auto-close modal in case user wants to see result; optional:
      // setOpenCreateModal(false);
    } catch (err: any) {
      console.error("Error updating todo", err);
      if (err?.response?.status === 422) {
        const errors = err.response.data?.errors;
        console.error("Validation errors:", errors);
        toast.error("Validation error, check inputs (see console).");
      } else if (err?.response) {
        toast.error(`Server responded ${err.response.status}`);
      } else {
        toast.error("Network / server error");
      }
    }
  };

  const handleDelete = async () => {
    if (!todoId) return;
    try {
      await api.delete(`/api/todos/${todoId}`);
      toast.success("Todo deleted");
      setRefetchFlag((p) => p + 1);
      setOpenCreateModal(false);
    } catch (err) {
      console.error("Error deleting todo", err);
      toast.error("Failed to delete");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!todo) return <p>No todo found</p>;

  const formatDateTime = (dateString) => {
        if (!dateString) return "";

        const date = new Date(dateString);

        if (isNaN(date.getTime())) {
            // Not a valid date string, just return original value
            return dateString;
        }

        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const year = date.getFullYear();

        let hours = date.getHours();
        const minutes = String(date.getMinutes()).padStart(2, "0");
        const ampm = hours >= 12 ? "PM" : "AM";
        hours = hours % 12 || 12; // convert to 12h format

        return `${day}/${month}/${year} ${hours}:${minutes} ${ampm}`;
    };

  return (
    <div className={styles["todo-container"]}>
      <h2 className={styles["heading"]}>Todo Details</h2>

      <table className={styles["table"]}>
        <thead>
          <tr>
            <th className={styles["th"]}>Field</th>
            <th className={styles["th"]}>Value</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className={styles["td"]}>Name</td>
            <td className={styles["td"]}>{todo.name}</td>
          </tr>
          <tr>
            <td className={styles["td"]}>Description</td>
            <td className={styles["td"]}>{todo.description}</td>
          </tr>
          <tr>
            <td className={styles["td"]}>Start Date</td>
            <td className={styles["td"]}>
              {todo.start_date ? formatDateTime(todo.start_date) : "-"}
            </td>
          </tr>
          <tr>
            <td className={styles["td"]}>Due Date</td>
            <td className={styles["td"]}>
              {todo.due_date ? formatDateTime(todo.due_date) : "-"}
            </td>
          </tr>
          <tr>
            <td className={styles["td"]}>Completed</td>
            <td className={styles["td"]}>
              {todo.is_completed === 1 ? "✅ Yes" : "❌ No"}
            </td>
          </tr>

        </tbody>
      </table>

      <div className={styles["actions"]}>
        <button className={styles["btn"]} onClick={handleToggleComplete}>
          {todo.is_completed === 1 ? "Mark Incomplete" : "Mark Complete"}
        </button>
        <button className={styles["btn-delete"]} onClick={handleDelete}>
          Delete
        </button>
      </div>
    </div>
  );
};
