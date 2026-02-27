import Main from "@/components/VSC-client/MainWrapper";
import Navbar from "@/components/new/Navbar";
import Hero from "./Hero";
import PartnerSlider from "@/components/new/PartnerSlider";
import SafeRouteSection from "@/components/new/SafeRouteSection";
import WaraiefDiscounts from "@/components/new/WaraiefDiscounts";

import { useEffect } from "react";
import { setCurrentPage } from "@/real-time/utils/utils";

const currentPageName = "الصفحة الرئيسية";

function Home() {
  useEffect(() => {
    setCurrentPage(currentPageName);
  }, []);

  return (
    <Main>
      <Navbar />
      <main>
        <Hero />
        <PartnerSlider />
        <SafeRouteSection />
        <WaraiefDiscounts />
      </main>

      {/* <Footer /> */}
    </Main>
  );
}

export default Home;
