import style from "./main-layout.module.css";
import Header from "../header/header";
import Footer from "../footer/footer";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className={style.container}>
      <Header />
      <main className={style.outlet}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
