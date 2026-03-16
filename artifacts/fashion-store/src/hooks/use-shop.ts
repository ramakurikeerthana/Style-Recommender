import { useQueryClient } from "@tanstack/react-query";
import {
  useListProducts,
  useGetProduct,
  useGetProfile,
  useCreateOrUpdateProfile,
  useGetCart,
  useAddToCart,
  useUpdateCartItem,
  useRemoveCartItem,
  useCreateOrder,
  useGetProductReviews,
  useCreateReview,
  useGetRecommendations,
  getGetCartQueryKey,
  getGetProfileQueryKey,
  getGetProductReviewsQueryKey
} from "@workspace/api-client-react";
import { getSessionId } from "@/lib/session";

// Wrappers around the generated hooks to automatically inject sessionId
// and handle common cache invalidations.

export function useProducts(params: { category?: string; gender?: string; minPrice?: number; maxPrice?: number; search?: string } = {}) {
  return useListProducts(params);
}

export function useProductDetail(id: number) {
  return useGetProduct(id);
}

export function useUserProfile() {
  const sessionId = getSessionId();
  return useGetProfile({ sessionId }, { query: { retry: false, staleTime: 1000 * 60 * 5 } });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  const sessionId = getSessionId();
  
  return useCreateOrUpdateProfile({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetProfileQueryKey({ sessionId }) });
      }
    }
  });
}

export function useCart() {
  const sessionId = getSessionId();
  return useGetCart({ sessionId });
}

export function useAddCartItem() {
  const queryClient = useQueryClient();
  const sessionId = getSessionId();
  
  return useAddToCart({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ sessionId }) });
      }
    }
  });
}

export function useUpdateCartQuantity() {
  const queryClient = useQueryClient();
  const sessionId = getSessionId();
  
  return useUpdateCartItem({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ sessionId }) });
      }
    }
  });
}

export function useRemoveFromCart() {
  const queryClient = useQueryClient();
  const sessionId = getSessionId();
  
  return useRemoveCartItem({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ sessionId }) });
      }
    }
  });
}

export function useCheckout() {
  const queryClient = useQueryClient();
  const sessionId = getSessionId();
  
  return useCreateOrder({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ sessionId }) });
      }
    }
  });
}

export function useReviews(productId: number) {
  return useGetProductReviews({ productId });
}

export function useSubmitReview() {
  const queryClient = useQueryClient();
  
  return useCreateReview({
    mutation: {
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({ queryKey: getGetProductReviewsQueryKey({ productId: variables.data.productId }) });
      }
    }
  });
}

export function useAIStylist() {
  return useGetRecommendations();
}
