import type { JSX } from "react/jsx-runtime";

interface IWorkCardProps {
  title: string;
  status: string;
}

// Reusable Component
function WorkCard({ title, status }: IWorkCardProps): JSX.Element {
  return (
    <section className="flex flex-col w-full gap-1.5 py-4 px-5 rounded-xl bg-white">
      <h2 className="font-bold text-[18px] md:text-[21px] text-[#20372F]">{title}</h2>
      <p className="text-[#4D675C] font-normal text-[15px]">{status}</p>
    </section>
  ); 
}

export default WorkCard;
