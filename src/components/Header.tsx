import React from "react";

interface HeaderProps {
  total: number;
  completed: number;
}

const Header: React.FC<HeaderProps> = ({ total, completed }) => {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>To-Do List</h1>
      <p style={styles.subtitle}>
        {completed} concluída(s) de {total}
      </p>
    </header>
  );
};

const styles: Record<string, React.CSSProperties> = {
  header: {
    padding: "1rem",
    display: "flex",
    alignItems: "baseline",
    gap: ".75rem",
    justifyContent: "space-between",
  },
  title: { margin: 0, fontSize: "1.75rem" },
  subtitle: { margin: 0, opacity: 0.7 },
};

export default Header;