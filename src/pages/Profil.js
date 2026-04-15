import Navbar from "../components/Navbar";

function Profil() {
  return (
    <div style={page}>
      <Navbar />

      <div style={content}>
        <h1>Profil</h1>
        <p>Nama: Achmad Rifky</p>
        <p>Jurusan: Teknik Informatika</p>
      </div>
    </div>
  );
}

export default Profil;

const page = {
  minHeight: "100vh",
  background: "#020617",
  color: "white"
};

const content = {
  padding: "20px"
};