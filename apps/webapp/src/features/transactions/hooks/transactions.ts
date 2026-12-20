import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import _ from "lodash";
import { DateTime } from "luxon";
import { refreshAssetItem } from "@/features/asset-items/hooks/asset-items";
import type {
	AddTransactionRequest,
	EditTransactionRequest,
} from "@/features/transactions/schema";
import { useApiClient } from "@/hooks/use-api-client";
import type { Transaction } from "@/types";

export function useAssetItemTransactionsQuery(
	assetItemId: string,
	currency: string | undefined,
) {
	const apiClient = useApiClient();

	return useQuery({
		queryKey: [
			"assetitems",
			assetItemId,
			"transactions",
			{
				currency,
			},
		],
		queryFn: async () => {
			const response = await apiClient.get(
				`asset-items/${assetItemId}/transactions?currency=${currency}`,
			);
			return response.data as Transaction[];
		},
		select: (data: Transaction[]) =>
			data.map((x) => ({
				...x,
				assetItemId,
			})),
		enabled: !!currency && !!assetItemId,
	});
}

export function useTransactionQuery(
	assetItemId: string,
	transactionId: string,
	currency: string | undefined,
) {
	const apiClient = useApiClient();

	return useQuery({
		queryKey: [
			"assetitems",
			assetItemId,
			"transactions",
			transactionId,
			{
				currency,
			},
		],
		queryFn: async () => {
			const response = await apiClient.get(
				`asset-items/${assetItemId}/transactions/${transactionId}?currency=${currency}`,
			);
			return response.data as Transaction;
		},
		enabled: !!currency && !!assetItemId && !!transactionId,
	});
}

export function useAddTransactionMutation() {
	const queryClient = useQueryClient();
	const apiClient = useApiClient();

	return useMutation({
		mutationFn: async (transaction: AddTransactionRequest) => {
			await apiClient.post(
				`asset-items/${transaction.assetItemId}/transactions`,
				{
					...transaction,
					date: DateTime.fromJSDate(transaction.date).toISODate(),
				},
			);
		},
		onSuccess: async (_data, variables) =>
			await refreshAssetItem(queryClient, variables),
	});
}

export function useEditTransactionMutation() {
	const queryClient = useQueryClient();
	const apiClient = useApiClient();

	return useMutation({
		mutationFn: async (request: EditTransactionRequest) => {
			await apiClient.patch(
				`asset-items/${request.assetItemId}/transactions/${request.transactionId}`,
				_.omit(request, ["assetItemId", "transactionId", "date"]),
			);
		},
		onSuccess: async (_data, variables) =>
			await refreshAssetItem(queryClient, variables),
	});
}

export function useDeleteTransactionMutation() {
	const queryClient = useQueryClient();
	const apiClient = useApiClient();

	return useMutation({
		mutationFn: async (request: {
			assetItemId: string;
			transactionId: string;
		}) => {
			await apiClient.delete(
				`asset-items/${request.assetItemId}/transactions/${request.transactionId}`,
			);
		},
		onSuccess: async (_data, variables) =>
			await refreshAssetItem(queryClient, variables),
	});
}
