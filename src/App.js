import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import { useState } from "react";

/* ================= LOGIN ================= */
function Login() {
  const navigate = useNavigate();
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const login = () => {
    if (user === "admin" && pass === "123") {
      navigate("/dashboard");
    } else {
      alert("Username / Password salah!");
    }
  };

  return (
    <div style={loginBg}>
      <div style={loginCard}>
        <h2 style={{marginBottom:"20px"}}>Halo!</h2>

        <input
          placeholder="Username"
          onChange={(e)=>setUser(e.target.value)}
          style={input}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e)=>setPass(e.target.value)}
          style={input}
        />

        <button onClick={login} style={btn}>Login</button>
      </div>
    </div>
  );
}

/* ================= NAVBAR ================= */
function Navbar() {
  const navigate = useNavigate();

  return (
    <nav style={nav}>
      <h2 style={{color:"#3b82f6"}}>ClassTrack</h2>

      <div>
        <Link to="/dashboard" style={link}>Home</Link>
        <Link to="/jadwal" style={link}>Jadwal</Link>
        <Link to="/profil" style={link}>Profil</Link>

        <button onClick={()=>navigate("/")} style={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

/* ================= DASHBOARD ================= */
function Dashboard() {
  return (
    <div style={page}>
      <Navbar />

      <div style={content} className="fade">
        <h1 style={{marginBottom:"20px"}}>Dashboard 🚀</h1>

        {/* GRID */}
        <div style={grid}>

          <div style={miniCard}>
            <h3>📚 Mata Kuliah</h3>
            <p>5</p>
          </div>

          <div style={miniCard}>
            <h3>📝 Tugas</h3>
            <p>12</p>
          </div>

          <div style={miniCard}>
            <h3>⏰ Jadwal</h3>
            <p>Senin - Jumat</p>
          </div>

        </div>

        {/* CARD STATUS */}
        <div style={card}>
          <h3>Kondisi</h3>
          <p>Aman dan Damai</p>
        </div>

        {/* PROGRESS BAR */}
        <div style={card}>
          <h3>Progress Belajar</h3>

          <div style={progressBg}>
            <div style={progressFill}></div>
          </div>

          <p style={{marginTop:"10px"}}>React - 70%</p>
        </div>

      </div>
    </div>
  );
}

/* ================= JADWAL ================= */
function Jadwal() {
  return (
    <div style={page}>
      <Navbar />

      <div style={content}>
        <h1>Jadwal</h1>

        <div style={card}>
  {[
    { hari: "Senin", matkul: "Teori Bahasa dan Automata", waktu: "08:00 - 10:00", ruang: "RK.3.05" },
    { hari: "Selasa", matkul: "Interaksi Manusia dan Komputer", waktu: "10:00 - 12:00", ruang: "RK.1.01" },
    { hari: "Rabu", matkul: "Basis Data Lanjut", waktu: "13:00 - 15:00", ruang: "RK.3.01" },
    { hari: "Kamis", matkul: "Jaringan Komputer", waktu: "09:00 - 11:00", ruang: "RK.3.05" },
    { hari: "Jumat", matkul: "Pemrograman Web", waktu: "15:30 - 17:30", ruang: "RK.1.01" }
  ].map((item, i) => (
    <div key={i} style={jadwalItem}>
      <div>
        📅 <b>{item.hari}</b> - {item.matkul}
      </div>

      <div style={{fontSize:"14px", opacity:0.7}}>
        ⏰ {item.waktu} | 🏫 {item.ruang}
      </div>
    </div>
  ))}
</div>
      </div>
    </div>
  );
}

/* ================= PROFIL ================= */
function Profil() {
  return (
    <div style={page}>
      <Navbar />

      {/* HEADER */}
      <div style={header}></div>

      {/* PROFILE */}
      <div style={profileBox}>

        {/* FOTO */}
        <img
          src="https://i.pravatar.cc/150"
          alt="profile"
          style={profileImg}
        />

        <h2>Achmad Rifky</h2>
        <p style={{opacity:0.6}}>Mahasiswa Informatika</p>

        {/* SOSIAL */}
        <div style={socialWrap}>
          <a href="https://instagram.com" target="_blank" style={icon}>📷</a>
          <a href="https://linkedin.com" target="_blank" style={icon}>💼</a>
          <a href="https://discord.com" target="_blank" style={icon}>🎮</a>
        </div>

        {/* DESKRIPSI */}
        <p style={desc}>
          Mahasiswa yang sedang belajar React dan pengembangan web modern.
          Fokus pada UI design dan pengalaman pengguna.
        </p>

      </div>
    </div>
  );
}

/* ================= ROUTER ================= */
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/jadwal" element={<Jadwal />} />
        <Route path="/profil" element={<Profil />} />
      </Routes>
    </Router>
  );
}

export default App;

/* ================= STYLE ================= */

const loginBg = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg,#020617,#0f172a)"
};

const loginCard = {
  background: "#111827",
  padding: "40px",
  borderRadius: "15px",
  width: "300px",
  color: "white",
  textAlign: "center",
  boxShadow: "0 0 30px rgba(59,130,246,0.5)"
};

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "none"
};

const btn = {
  width: "100%",
  padding: "10px",
  background: "#3b82f6",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  boxShadow: "0 0 10px rgba(59,130,246,0.7)"
};

const nav = {
  background: "#020617",
  padding: "15px 30px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  color: "white",
  boxShadow: "0 0 10px rgba(59,130,246,0.3)"
};

const link = {
  marginLeft: "20px",
  color: "#cbd5f5",
  textDecoration: "none"
};

const logout = {
  marginLeft: "20px",
  padding: "5px 10px",
  cursor: "pointer"
};

const page = {
  minHeight: "100vh",
  background: "#020617",
  color: "white"
};

const content = {
  padding: "30px"
};

const card = {
  marginTop: "20px",
  background: "#111827",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 0 20px rgba(59,130,246,0.2)"
};

const jadwalItem = {
  padding: "12px 0",
  borderBottom: "1px solid rgba(255,255,255,0.1)"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "20px",
  marginBottom: "20px"
};

const miniCard = {
  background: "#111827",
  padding: "20px",
  borderRadius: "10px",
  textAlign: "center",
  boxShadow: "0 0 15px rgba(59,130,246,0.2)",
  transition: "0.3s",
  cursor: "pointer"
};

const progressBg = {
  width: "100%",
  height: "10px",
  background: "#1f2937",
  borderRadius: "10px",
  overflow: "hidden"
};

const progressFill = {
  width: "70%",
  height: "100%",
  background: "#3b82f6"
};

const header = {
  height: "150px",
  background: "#1f2937"
};

const profileBox = {
  textAlign: "center",
  marginTop: "-60px",
  padding: "20px"
};

const profileImg = {
  width: "120px",
  height: "120px",
  borderRadius: "50%",
  border: "4px solid #0f172a"
};

const socialWrap = {
  display: "flex",
  justifyContent: "center",
  gap: "15px",
  marginTop: "10px"
};

const icon = {
  fontSize: "20px",
  textDecoration: "none",
  transition: "0.3s"
};

const desc = {
  maxWidth: "400px",
  margin: "20px auto",
  opacity: "0.7",
  lineHeight: "1.6"
};