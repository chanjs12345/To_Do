import { DashboardHeader } from "./header"
import { DashboardSidebar } from "./sidebar"
import { Outlet } from "react-router-dom"
import styles from '../css/dashboard.module.css'

export const Dashboard = () => {
    return (
        <div className={styles["dashboard-container"]}>
            <div className={styles["dashboard-header"]}>
                <DashboardHeader />
            </div>
            <div className={styles["dashboard-main"]}>
                <nav className={styles["dashboard-nav"]}>
                    <DashboardSidebar />
                </nav>
                <div className={styles["dashboard-content"]}>
                    <Outlet />
                </div>
            </div>
        </div>
    )
}