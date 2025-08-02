import imgDice from "../assets/images/icon-dice.svg";

type DiceButtonProps = {
  onClick: () => void;
};

function DiceButton({ onClick }: DiceButtonProps) {
  return (
    <button
      onClick={onClick}
      className="absolute left-1/2 -translate-x-1/2 -bottom-6 bg-[#52ffa8] p-5 rounded-full cursor-pointer
                 hover:shadow-[0_0_40px_0_#52ffa8] transition-shadow"
      aria-label="Get new advice"
    >
      <img src={imgDice} alt="" />
    </button>
  );
}

export default DiceButton;
