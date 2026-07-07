import React from "react";

function NotFoundPage() {
  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h1 style={styles.title}>404</h1>
        <h2 style={styles.subtitle}>Page Not Found</h2>
        <p style={styles.text}>
          The page you are looking for doesn’t exist or has been moved.
        </p>

        <a href="/" style={styles.button}>
          Go Back Home
        </a>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #1e3c72, #2a5298)",
    fontFamily: "Arial, sans-serif",
  },
  box: {
    textAlign: "center",
    padding: "40px",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    maxWidth: "400px",
  },
  title: {
    fontSize: "80px",
    margin: "0",
    color: "#2a5298",
  },
  subtitle: {
    margin: "10px 0",
    fontSize: "24px",
  },
  text: {
    color: "#555",
    marginBottom: "20px",
  },
  button: {
    display: "inline-block",
    padding: "10px 20px",
    background: "#2a5298",
    color: "white",
    textDecoration: "none",
    borderRadius: "6px",
    fontWeight: "bold",
  },
};

export default NotFoundPage;
