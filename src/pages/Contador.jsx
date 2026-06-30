import { useState } from "react";
import { ChevronLeftCircle, FileVideo } from "lucide-react";
import { useNavigate } from "react-router";
import Header from "../components/Header";

function Contador() {
  const navigate = useNavigate();
  const [count, setCount] = useState(0);

  function Incrementar() {
    setCount((count) => count + 1);
  }

  function Diminuir() {
    setCount((count) => count - 1);
  }

  function Reset() {
    setCount((count) => (count = 0));
  }

  return (
    <div className="bg-indigo-900 w-screen h-screen justify-center">
      <Header title="Contador" />
      <div className="mx-auto bg-slate-300 p-2 gap-2 rounded-md w-2xs h-2xs grid grid-cols-1 justify-items-center">
        <h1 className="bg-slate-50 pl-4 pr-4 p-1 border m-1">{count}</h1>
        <button
          onClick={Incrementar}
          className="bg-indigo-500 p-2 rounded-md text-white font-bold hover:bg-indigo-700"
        >
          Incrementar
        </button>

        <button
          className="bg-indigo-500 p-2 rounded-md text-white font-bold hover:bg-indigo-700"
          onClick={Diminuir}
        >
          Diminuir
        </button>

        <button
          className="bg-indigo-500 p-2 rounded-md text-white font-bold hover:bg-indigo-700"
          onClick={Reset}
        >
          Resetar
        </button>
      </div>
    </div>
  );
}
export default Contador;
