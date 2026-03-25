"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaChartLine, FaShieldAlt, FaSignOutAlt, FaCog } from "react-icons/fa";
import styles from "./layout.module.css";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    const navItems = [
        { label: "Threat Analytics", path: "/dashboard", icon: <FaChartLine /> },
        { label: "Settings", path: "/dashboard/settings", icon: <FaCog /> },
    ];

    return (
        <div className={styles.layout}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
                <div className={styles.logoArea}>
                    <div className={styles.logoIcon}><FaShieldAlt /></div>
                    <h2>CyberSec</h2>
                </div>

                <nav className={styles.nav}>
                    {navItems.map((item) => {
                        const isActive = pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                href={item.path}
                                className={`${styles.navItem} ${isActive ? styles.active : ""}`}
                            >
                                <span className={styles.navIcon}>{item.icon}</span>
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className={styles.sidebarFooter}>
                    <div className={styles.userInfo}>
                        <div className={styles.avatar}>OP</div>
                        <div className={styles.userDetails}>
                            <span className={styles.userName}>Operator 01</span>
                            <span className={styles.userRole}>Level 5 Clearance</span>
                        </div>
                    </div>
                    <Link href="/" className={styles.logoutBtn}>
                        <FaSignOutAlt /> Disconnect
                    </Link>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className={styles.mainContent}>
                <header className={styles.header}>
                    <div className={styles.headerTitle}>
                        <h1>Global Threat Intelligence</h1>
                        <span className={styles.statusBadge}>
                            <span className={styles.pulse}></span>
                            Live Feed Active
                        </span>
                    </div>

                    <div className={styles.headerActions}>
                        <ThemeSwitcher />
                        <div className={styles.actionBtn}>
                            <FaCog />
                        </div>
                    </div>
                </header>

                <main className={styles.pageContent}>
                    {children}
                </main>
            </div>
        </div>
    );
}
