import type { JSX } from "react/jsx-runtime";

function Header(): JSX.Element {
  return (
    // Header Elements

    <header className="flex flex-col gap-3 items-start justify-center bg-[#173E35] text-white p-4 md:p-10 w-full rounded-[14px]">
      <h3 className="text-sm text-[#D2DFCC] font-normal">دفتر کار شخصی</h3>
      <h2 className="text-2xl md:text-4xl text-[#D2DFCC] font-semibold">کارهای من</h2>

      <div className="flex items-center gap-2">
        <p className="text-sm text-[#D2DFCC] font-normal">کار ثبت‌شده </p>
        <p className="text-sm text-[#D2DFCC] font-normal">کار انجام‌شده </p>
      </div>
    </header>
  );
}

export default Header;
