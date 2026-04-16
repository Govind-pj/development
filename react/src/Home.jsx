import React from "react";
import Carousel from "./carousel.jsx";
import EmergencyServices from "./EmergencyServices";
import Helpdesk from "./helpdesk.jsx";
import Cards from "./cards.jsx";
import Table from "./table.jsx";

function Home() {
  return (
    <>
      <Carousel />
      <EmergencyServices />
      <Helpdesk />
      <Cards />
      <Table />
    </>
  );
}

export default Home;