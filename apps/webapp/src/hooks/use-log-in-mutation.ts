import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";

import { useAccessToken } from "@/hooks/use-access-token";
import { useApiClient } from "@/hooks/use-api-client";

export const useLogInMutation = () => {
	const apiClient = useApiClient();
	const [, setAccessToken] = useAccessToken();
	const queryClient = useQueryClient();
	const router = useRouter();

	return useMutation({
		mutationFn: async (idToken: string) => {
			const response = await apiClient.post("auth/login/google", {
				idToken,
			});

			setAccessToken(response.data.accessToken);

			queryClient.removeQueries();
			queryClient.clear();

			if (router.history.canGoBack()) {
				router.history.back();
			} else {
				await router.navigate({ to: "/" });
			}
		},
	});
};
