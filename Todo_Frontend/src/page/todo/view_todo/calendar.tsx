import { useState, useEffect } from "react";
import api from "../../../service/api"; 
import { Calendar as BigCalendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import styles from "../../../css/calendar.module.css";
import { modalStyles } from '../../../css/modalStyle.js';
import Modal from "react-modal";
import { OneTodo } from "./oneTodo.js";

const localizer = momentLocalizer(moment);

interface Todo {
  id: number;
  name: string;
  description: string;
  is_completed: number; 
  start_date: string;   
  due_date: string;     
}

export const Calendar = () => {
  const [events, setEvents] = useState<any[]>([]);
  const [date, setDate] = useState<Date>(new Date());
  const [view, setView] = useState<"month" | "week" | "day" | "agenda">("month");
  const [todoId, setTodoId] = useState<number | null>(null);
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [refetchFlag, setRefetchFlag] = useState(0);

  useEffect(() => {
    api.get(`/api/todos`)
      .then(res => {
        const todos: Todo[] = res.data;
        const mapped = todos.map(todo => ({
          id: todo.id,
          title: todo.name,
          start: moment(todo.start_date, "YYYY-MM-DD HH:mm:ss").toDate(),
          end: moment(todo.due_date, "YYYY-MM-DD HH:mm:ss").toDate(),
          completed: todo.is_completed === 1,
        }));
        setEvents(mapped);
      })
      .catch(err => console.error("Can't fetch the data", err));
  }, [refetchFlag]); // ✅ refresh whenever refetchFlag changes

  const handleClick = (id: number) => {
    setTodoId(id);
    setOpenCreateModal(true);
  };

  return (
    <div className={styles["calendar-container"]}>
      <BigCalendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        date={date}
        view={view}
        onNavigate={(newDate) => setDate(newDate)}
        onView={(newView) => setView(newView)}
        style={{ height: "80vh" }}
        eventPropGetter={(event) => ({
          className: event.completed ? styles.completed : styles.incomplete,
        })}
        onSelectEvent={(event) => handleClick(event.id)} // ✅ open modal on event click
      />

      <Modal
        style={modalStyles}
        isOpen={openCreateModal}
        onRequestClose={() => setOpenCreateModal(false)}
      >
        <button
          style={{ background: 'white', color: 'red' }}
          onClick={() => setOpenCreateModal(false)}
        >
          x
        </button>

        {todoId && (
          <OneTodo
            todoId={todoId}
            setOpenCreateModal={setOpenCreateModal}
            setRefetchFlag={setRefetchFlag}
          />
        )}
      </Modal>
    </div>
  );
};
