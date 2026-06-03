import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createNow, deleteNow, getNow, updateNow } from "../api/now";

export function useNows() {
  return useQuery({
    queryKey: ["nows"],
    queryFn: getNow,
    staleTime: 10000,
  });
}

export function useCreateNow() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createNow,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["nows"] });
    },
  });
}

export function useDeleteNow() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteNow,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["nows"] });
    },
  });
}

export function useUpdateNow() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateNow,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["nows"] });
    },
  });
}
