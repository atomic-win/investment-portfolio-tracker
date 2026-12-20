import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useApiClient } from "@/hooks/use-api-client";
import type { Locale, User } from "@/types";

export function useUserQuery() {
	const apiClient = useApiClient();

	return useQuery({
		queryKey: ["users", "me"],
		queryFn: async () => {
			const response = await apiClient.get<User>("users/me");
			return {
				...response.data,
				preferredLocale: convertToClientLocale(response.data.preferredLocale),
			};
		},
	});
}

export function useUpdateUserMutation() {
	const queryClient = useQueryClient();
	const apiClient = useApiClient();

	return useMutation({
		mutationFn: async (
			user: Partial<
				Omit<User, "id" | "firstName" | "lastName" | "fullName" | "email">
			>,
		) => {
			const data = user.preferredLocale
				? {
						...user,
						preferredLocale: convertToServerLocale(user.preferredLocale),
					}
				: user;
			await apiClient.patch("users/me", data);
		},
		async onSuccess() {
			await queryClient.invalidateQueries({
				queryKey: ["users", "me"],
			});
		},
	});
}

function convertToClientLocale(localeStr: string) {
	switch (localeStr) {
		case "EN_US":
			return "en-US";
		case "EN_IN":
			return "en-IN";
		default:
			throw new Error(`Unsupported locale from server: ${localeStr}`);
	}
}

function convertToServerLocale(locale: Locale) {
	switch (locale) {
		case "en-US":
			return "EN_US";
		case "en-IN":
			return "EN_IN";
		default:
			throw new Error(`Unsupported locale: ${locale}`);
	}
}
