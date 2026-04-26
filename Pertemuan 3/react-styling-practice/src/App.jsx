import LayoutDemo from "./components/LayoutDemo";

function App() {
  return (
    <div>
      <LayoutDemo />
    </div>
  );
}
export default App;
/*import SimpleCard from "./components/SimpleCard";
import InlineStyleCard from "./components/InlineStyleCard";
import CSSModuleCard from "./components/CSSModuleCard";
import StyledCard from "./components/StyledCard";

function App() {
  const handleButtonClick = () => {
    alert("Tombol diklik!");
  };

  return (
    <div>
      <h1>React Styling Practice</h1>

      <h2>1. Tanpa Styling</h2>
      <SimpleCard title="Card 1" description="Tanpa styling" />

      <h2>2. Inline Styling</h2>
      <InlineStyleCard title="Card 2" description="Dengan inline styling" />

      <h2>3. CSS Modules </h2>
      <CSSModuleCard
        title="CSS Module Card"
        description="Styling menggunakan CSS Modules. Class name bersifat lokal"
        category="React"
      />

      <h2>4. Styled Components</h2>
      <StyledCard
        title="Styled Card"
        description="Styled menggunakan styled-components (CSS-in-JS)"
        category="Styled"
        onButtonClick={handleButtonClick}
      />
      <StyledCard
        title="Primary Card"
        description="Card dengan warna primary"
        category="Primary"
        primary
        bgColor="#f0fff4"
        onButtonClick={handleButtonClick}
      />
    </div>
  );
}

export default App;
*/
