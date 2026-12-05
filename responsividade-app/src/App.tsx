import Aside from "./components/Aside";
import ContainerCentral from "./components/ContainerCentral";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Layout from "./components/Layout";
import Logo from "./components/Logo";
import Main from "./components/Main";
import MenuIcon from "./components/MenuIcon";
import Navbar from "./components/Navbar";

function App() {
  return (
    <Layout>
      <Header>
        <Logo />
        <Navbar />
        <MenuIcon />
      </Header>
      <ContainerCentral>
        <Aside />
        <Main />
      </ContainerCentral>
      <Footer />
    </Layout>
  );
}

export default App;
