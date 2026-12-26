import type { JSX } from "react/jsx-runtime";
import NewWork from "./NewWork";
import WorkList from "./WorkList";
import WorkCard from "./Workcard";

// What we have will be explained in App.tsx file and based on that you need to make seperate components like , Header , Main , Footer and anything related inside of them

function Main(): JSX.Element {
  return (
    //  Everything - under the Header components

    // New Work Component ,  Work List Component inside of it has [breadcomponent and work cards component]

    <main className="flex flex-col gap-3 rounded-2xl w-full items-end mt-3 ">
      <NewWork />
      <WorkList />
      <WorkCard title="ساخت کامپوننت کارت" status="در حال انجام" />
      <WorkCard title="افزودن فیلتر وضعیت" status="برای انجام" />
      <WorkCard title="تعریف نوع داده کار" status="انجام شده" />
    </main>
  );
}
export default Main;
