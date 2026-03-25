"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./login.module.css";
import { FaLock, FaUserShield } from "react-icons/fa";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Fake authentication delay
    setTimeout(() => {
      router.push("/dashboard");
    }, 1500);
  };

  return (
    <div className={styles.container}>
      <div className={styles.gridBackground}></div>
      <div style={{ position: "absolute", top: "2rem", right: "2rem", zIndex: 10 }}>
        <ThemeSwitcher />
      </div>

      <main className={styles.loginCard}>
        <div className={styles.header}>
          <div className={styles.iconWrapper}>
            <FaUserShield className={styles.headerIcon} />
          </div>
          <h1 className={styles.title}>CyberSec</h1>
          <p className={styles.subtitle}>Predictive Analytics & Exercise Tool</p>
        </div>

        <form onSubmit={handleLogin} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="username">Operator ID</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter operator ID"
              required
              className={styles.input}
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="password">Passkey</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter secure passkey"
              required
              className={styles.input}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`${styles.button} ${isLoading ? styles.loading : ""}`}
          >
            {isLoading ? (
              <span className={styles.spinner}></span>
            ) : (
              <>
                <FaLock className={styles.btnIcon} />
                Authenticate
              </>
            )}
            <div className={styles.btnScanline}></div>
          </button>
        </form>

        <div className={styles.footerInfo}>
          <p>Secure connection established</p>
          <p className={styles.statusOk}>● System Online</p>
        </div>
      </main>
    </div>
  );
}
