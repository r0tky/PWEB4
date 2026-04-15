function Login() {
  const navigate = useNavigate();
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const login = () => {
    if (user === "admin" && pass === "123") {
      navigate("/dashboard");
    } else {
      alert("Login gagal!");
    }
  };

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg,#020617,#0f172a)"
    }}>
      <div style={{
        background: "#111827",
        padding: "40px",
        borderRadius: "15px",
        width: "300px",
        color: "white",
        boxShadow: "0 0 30px rgba(59,130,246,0.5)"
      }}>
        <h2 style={{textAlign:"center"}}>Login</h2>

        <input placeholder="Username" onChange={(e)=>setUser(e.target.value)} style={input}/>
        <input type="password" placeholder="Password" onChange={(e)=>setPass(e.target.value)} style={input}/>

        <button onClick={login} style={btn}>Masuk</button>
      </div>
    </div>
  );
}

export default Login;