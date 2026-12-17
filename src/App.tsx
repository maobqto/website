import logoSrc from "./assets/logomao.png";
import { Navbar } from "./components/Navbar";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar
        logoSrc={logoSrc}
        onRegisterClick={() => console.log("Abrir registro")}
        onUserClick={() => console.log("Abrir perfil de usuario")}
      />
    </div>
  );
}