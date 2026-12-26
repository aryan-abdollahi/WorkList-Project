import type { JSX } from "react/jsx-runtime";

function WorkList(): JSX.Element {
  return (
    <section className=" flex flex-col  gap-5.5 w-full">
      <h2 className="text-[#20372F] text-[26px] font-bold ">فهرست کارها</h2>
      <div className="flex flex-wrap  items-center gap-2 md:gap-4 ">
      <button> همه  /</button>
      <button>برای انجام  /</button>
      <button>در حال انجام  /</button>
      <button>انجام شده </button>
      </div>
    </section>
  );
}

export default WorkList;
