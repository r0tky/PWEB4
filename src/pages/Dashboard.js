import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <div style={page}>
      <Navbar />

      <div style={content}>
        <h1>Dashboard</h1>
        <p>Selamat datang 👋</p>
      </div>
    </div>
  );
}

export default Dashboard;

const page = {
  minHeight: "100vh",
  background: "#020617",
  color: "white"
};

const content = {
  padding: "20px"
};