import type { JSX } from "react/jsx-runtime";

function Filter():JSX.Element{

    return(
        <section  className="w-full flex flex-col gap-3 p-4  bg-gray-100">
        <div className="w-full bg-[#FFFFFF] rounded-xl shadow-sm border p-4">
        <h2>افزودن فیلتر وضعیت</h2>
              <p>برای انجام</p>
        </div>
              
        </ section>
    )
}

export default Filter;