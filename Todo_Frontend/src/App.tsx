import { Routes, Route, Navigate } from 'react-router-dom'
import { Dashboard } from './layout/Dashboard'
import { Errorpage } from './404'
import { Calendar } from './page/todo/view_todo/calendar'
import { AddToDo } from './page/todo/edit_todo/add_todo'
import { Profile } from './page/profile/profile'
import { Table } from './page/todo/view_todo/table'
import { ToastContainer, Slide } from 'react-toastify'
import Modal from 'react-modal'
import { Login } from './page/auth/login'
import { ProtectedRoute } from './page/auth/protectedRoute'


function App() {

Modal.setAppElement('#root');

  return (
    <>
      <Routes>
        <Route path="/login" element={<Login/>}></Route>

        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}>
          <Route path="profile" element={<Profile />} />
          <Route path="addtodo" element={<AddToDo />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="table" element={<Table />} />
        </Route>

        <Route path="*" element={<Errorpage />} />
      </Routes>

      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable={true}
        pauseOnHover={false}
        theme="light"
        transition={Slide}
      />
      </>
  )
}

export default App
