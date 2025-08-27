import type { House } from "./types/house";
import config from "./config";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import type { ApiError } from "./types/error";






const useFetchHouses = () => {
 return useQuery<House[] , AxiosError>({
    queryKey: ['houses'],
    queryFn: () => 
        axios.get(`${config.baseApiUrl}/api/House`).then(response => response.data),
 });
};











const useFetchHouse = (id: number) => {
    return useQuery<House, AxiosError>({
        queryKey: ['house', id],
        queryFn: () => 
            axios.get(`${config.baseApiUrl}/api/House/${id}`).then(response => response.data),
    });
}

const useAddHouse = () => {
  const nav = useNavigate();
  const queryClient = useQueryClient();

  return useMutation<House, AxiosError<ApiError>, House>({
    mutationFn: (newHouse) =>
      axios.post(`${config.baseApiUrl}/api/House`, newHouse).then(res => res.data),

    onSuccess: () => {
      nav('/houses');
      queryClient.invalidateQueries({ queryKey: ['houses'] });
    },
  });
};

const useUpdateHouse = () => {
    const nav = useNavigate();
    const queryClient = useQueryClient();
    return useMutation<House, AxiosError, House>({
        mutationFn: (updatedHouse) => 
            axios.put(`${config.baseApiUrl}/api/House/${updatedHouse.id}`, updatedHouse).then(response => response.data),
        onSuccess: () => {
            nav(`/houses`);
            queryClient.invalidateQueries(
                {
                    queryKey: ['houses']
                }
            );
        }
    });
};

const useDeleteHouse = () => {
    const queryClient = useQueryClient();

    return useMutation<void, AxiosError, number>({
        // we only need the house ID, not the whole house object
        mutationFn: (id) => 
            axios.delete(`${config.baseApiUrl}/api/House/${id}`).then(res => res.data),

        onSuccess: () => {
            // ✅ trigger a refetch so the list updates instantly
            queryClient.invalidateQueries({ queryKey: ['houses'] });
        }
    });
};

export default useFetchHouses;

export { useFetchHouse, useAddHouse, useUpdateHouse, useDeleteHouse };