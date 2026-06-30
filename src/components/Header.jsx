import { ChevronLeftCircle } from "lucide-react";
import { useNavigate } from "react-router";

function Header(props) {
  const navigate = useNavigate();
  return (
    <div className="w-[500] mx-auto space-y-4">
      <div className="flex gap-6 justify-center relative mb-8 ">
        <button
          onClick={() => navigate(-1)}
          className=" bg-indigo-600 p-2 rounded-md text-slate-50 hover:bg-indigo-700 "
        >
          <ChevronLeftCircle />
        </button>
        <h1 className="text-white text-3xl font-bold">{props.title}</h1>
      </div>
    </div>
  );
}

export default Header;
