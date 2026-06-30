import { useNavigate } from "react-router";

function CardHome(props) {
  const navigate = useNavigate();

  return (
    <div className="bg-slate-300 p-2 rounded-md w-2xs h-2xs justify-center">
      <div className="bg-indigo-300 p-1 rounded-md flex justify-center m-1">
        <h1 className="text-black ">{props.title}</h1>
      </div>
      <div className="bg-slate-50 p-2 rounded-md m-2">
        <p>{props.description}</p>
      </div>
      <div>
        <button
          onClick={props.onClick}
          className="bg-indigo-500 p-2 rounded-md text-white font-black w-full hover:bg-indigo-700"
        >
          Acessar
        </button>
      </div>
    </div>
  );
}

export default CardHome;
