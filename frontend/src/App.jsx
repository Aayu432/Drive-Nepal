import PublicLayout from "./layouts/public/PublicLayout";
import HomePage from "./features/homepage/HomePage";

function App() {
  return (
    <PublicLayout activeHref="/">
      <HomePage />
    </PublicLayout>
  );
}

export default App;
