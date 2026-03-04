import Header from "../components/Header";
import Splash from "../components/Splash";
import Dashboard from "../components/Dashboard";
import Reasoning from "../components/Reasoning";
import Contact from "../components/Contact";

export default function IndexPage() {
  return (
      <>
          <Header/>

          <Splash />
          {/*<Dashboard />*/}
          <Reasoning />
          <Contact />
      </>
  );
}
