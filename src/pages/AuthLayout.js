// AuthLayout.jsx
export default function AuthLayout({ children }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #6b73ff 0%, #000dff 100%)",
        padding: 20,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          padding: "40px 30px",
          borderRadius: 16,
          background: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
          animation: "fadeIn 0.6s ease-in-out",
        }}
      >
        {children}
      </div>
    </div>
  );
}
