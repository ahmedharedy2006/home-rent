import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Bid } from "./types/bid";
import type { AxiosError } from "axios";
import config from "./config";
import axios from "axios";

const useFetchBids = (houseId: number) => {
    return useQuery<Bid[], AxiosError>({
        queryKey: ['bids', houseId],
        queryFn: () =>
            axios.get(`${config.baseApiUrl}/api/Bid?houseId=${houseId}`).then(response => response.data),
    });
};

const useAddBid = () => {
    const queryClient = useQueryClient();

    return useMutation<Bid, AxiosError, Bid>({
        mutationFn: (newBid) =>
            axios.post(`${config.baseApiUrl}/api/Bid/${newBid.houseId}`, newBid).then(response => response.data),

        onSuccess: (resp , bid) => {
            queryClient.invalidateQueries({ queryKey: ['bids' , bid.houseId] });
        }
    });
};

export { useFetchBids, useAddBid };