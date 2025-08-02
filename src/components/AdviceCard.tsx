import patternMobile from "../assets/images/pattern-divider-mobile.svg";
import DiceButton from "./DiceButton";
import { useAdvice } from "../hooks/useAdivce";

function AdviceCard() {
  const { advice, loading, fetchAdvice } = useAdvice();

  return (
    <div className="bg-[#323a49] text-white w-full text-center py-12 px-5 flex flex-col justify-center items-center gap-5 rounded-xl relative md:max-w-[34rem]">
      <p className="text-[10px] text-[#52ffa8] font-semibold tracking-[3px] md:text-[15px]">
        {loading ? "LOADING..." : `ADVICE #${advice?.id}`}
      </p>

      <h2 className="text-[1.5rem] font-bold text-[#cee3e9] md:text-[1.8rem]">
        {loading ? "Fetching wisdom..." : `"${advice?.advice}"`}
      </h2>

      <img src={patternMobile} alt="" className="mb-5" />
      <DiceButton onClick={fetchAdvice} />
    </div>
  );
}

export default AdviceCard;
