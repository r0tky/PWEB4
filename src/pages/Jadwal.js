import Navbar from "../components/Navbar";

function Jadwal() {
  return (
    <div style={page}>
      <Navbar />

      <div style={content}>
        <h1>Jadwal Kuliah</h1>
        <ul>
          <li>Senin - Web</li>
          <li>Selasa - Database</li>
          <li>Rabu - Jaringan</li>
        </ul>
      </div>
    </div>
  );
}

export default Jadwal;

const page = {
  minHeight: "100vh",
  background: "#020617",
  color: "white"
};

const content = {
  padding: "20px"
};