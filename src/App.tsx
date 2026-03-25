import Index from "./pages/Index";
import { Toaster } from "sonner";

function App() {
  return (
    <>
      <Index />
      <Toaster position="top-center" theme="dark" richColors />
    </>
  );
}

export default App;