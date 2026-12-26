import type { JSX } from "react/jsx-runtime";

function NewWork(): JSX.Element {
  return (
    <section className="flex flex-col  gap-3 w-full bg-[#E3EEE4] p-4.5 rounded-[14px]">
      <h2 className="h-7 text-[#20372F] text-lg font-bold ">کار جدید</h2>
      <input
        className=" w-full text-[#20372F] text-base font-normal bg-white rounded-[14px] p-3"
        placeholder="عنوان خود را بنویسید..."
        value=""
      />

      <button className="bg-[#245949] text-white text-base font-bold rounded-[14px] p-4.5 text-right">
        افزودن کار
      </button>
    </section>
  );
}

export default NewWork;
