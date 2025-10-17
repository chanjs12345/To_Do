import styles from "../../../css/table.module.css";
import { useState, useEffect } from "react";
import api from "../../../service/api.js";
import { FaEdit } from "react-icons/fa";
import Modal from "react-modal"
import { Edit } from "../edit_todo/edit_todo.js";
import { modalStyles } from '../../../css/modalStyle.js'

export const Table = () => {
    const [todos, setTodos] = useState([]);
    const [todoId, setTodoId] = useState(null)
    const [openCreateModal, setOpenCreateModal] = useState(false);
    const [refetchFlag, setRefetchFlag] = useState(0)

    useEffect(() => {
        api.get('/api/todos')
            .then(res => res.data)
            .then(res => setTodos(res))
            .catch(err => console.error("Error, cant fetch the following data", err))
    }, [refetchFlag]);

    // 👉 Function to format date & time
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

    const handleClick = (id)=>{
        setTodoId(id)
        setOpenCreateModal(true)
    }

    return (
        <div className={styles["table-container"]}>
            <table className={styles["table"]}>
                <thead className={styles["thead"]}>
                    <tr>
                        {todos.length > 0 &&
                            Object.keys(todos[0]).map((header) => (
                                <th key={header} className={styles["th"]}>
                                    {header}
                                </th>
                            ))}
                        <th>Edit</th>
                    </tr>
                </thead>

                <tbody className={styles["tbody"]}>
                    {todos.map((todo) => (
                        <tr key={todo.id} className={styles["tr"]}>
                            {Object.entries(todo).map(([key, value], i) => (
                                <td key={i} className={styles["td"]}>
                                      {/* Try formatting if it looks like a date */}
                                    {typeof value === "string" && (value.includes("T") || value.includes("-"))
                                        ? formatDateTime(value)
                                        : value}
                                </td>
                            ))}
                            <td>
                                <button className={styles["icon-btn"]} onClick={() => handleClick(todo.id)}>
                                    <FaEdit />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <Modal style={modalStyles} isOpen={openCreateModal} onRequestClose={() => setOpenCreateModal(false)}>
                <button style={{ background: 'white', color: 'red' }}
                    onClick={() => setOpenCreateModal(false)}
                >
                    x
                </button>
                <Edit todoId={todoId} setOpenCreateModal={setOpenCreateModal} setRefetchFlag={setRefetchFlag}/>
            </Modal>
        </div>
    )
}
