import {
  useQuery,
  useMutation,
  useQueryClient,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { api } from "../helper/Axious";

const queryClient = new QueryClient();

export const useGetApi = () => {
    return useQuery({
      queryKey: ["getProduct"],
      queryFn: async () => {
        const res = await api.get("/recipes");
        return res.data
      },
    });
}