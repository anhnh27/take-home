import "./App.css";
import { Books } from "./pages/books";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Books />
      <Toaster position="top-right" />
    </QueryClientProvider>
  );
}

export default App;
