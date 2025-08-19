import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import WithTanstack from "./tanstack/WithTanstack";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import MutatingData from "./tanstack/MutatingData";

const queryClient = new QueryClient();
const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      {/* <WithTanstack /> */}
      <MutatingData />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
};

export default App;
