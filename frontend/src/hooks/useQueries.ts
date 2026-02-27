import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { PickleSales, Investment, Product, Order } from '../backend';

// ─── Query Keys ───────────────────────────────────────────────────────────────
export const QUERY_KEYS = {
  pickleSales: ['pickleSales'] as const,
  investments: ['investments'] as const,
  summaryStats: ['summaryStats'] as const,
  products: ['products'] as const,
  orders: ['orders'] as const,
};

// ─── Pickle Sales Queries ─────────────────────────────────────────────────────
export function usePickleSales() {
  const { actor, isFetching } = useActor();

  return useQuery<PickleSales[]>({
    queryKey: QUERY_KEYS.pickleSales,
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPickleSales();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreatePickleSale() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      date: bigint;
      productName: string;
      quantity: bigint;
      price: bigint;
      buyer: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createPickleSale(data.date, data.productName, data.quantity, data.price, data.buyer);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.pickleSales });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.summaryStats });
    },
  });
}

export function useUpdatePickleSale() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      id: bigint;
      date: bigint;
      productName: string;
      quantity: bigint;
      price: bigint;
      buyer: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updatePickleSale(data.id, data.date, data.productName, data.quantity, data.price, data.buyer);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.pickleSales });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.summaryStats });
    },
  });
}

export function useDeletePickleSale() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deletePickleSale(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.pickleSales });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.summaryStats });
    },
  });
}

// ─── Investment Queries ───────────────────────────────────────────────────────
export function useInvestments() {
  const { actor, isFetching } = useActor();

  return useQuery<Investment[]>({
    queryKey: QUERY_KEYS.investments,
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllInvestments();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateInvestment() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      date: bigint;
      amountInvested: bigint;
      returnProfit: bigint;
      notes: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createInvestment(data.date, data.amountInvested, data.returnProfit, data.notes);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.investments });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.summaryStats });
    },
  });
}

export function useUpdateInvestment() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      id: bigint;
      date: bigint;
      amountInvested: bigint;
      returnProfit: bigint;
      notes: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateInvestment(data.id, data.date, data.amountInvested, data.returnProfit, data.notes);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.investments });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.summaryStats });
    },
  });
}

export function useDeleteInvestment() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteInvestment(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.investments });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.summaryStats });
    },
  });
}

// ─── Summary Stats ────────────────────────────────────────────────────────────
export function useSummaryStats() {
  const { actor, isFetching } = useActor();

  return useQuery<{ totalSalesRevenue: bigint; totalInvested: bigint; totalReturns: bigint }>({
    queryKey: QUERY_KEYS.summaryStats,
    queryFn: async () => {
      if (!actor) return { totalSalesRevenue: 0n, totalInvested: 0n, totalReturns: 0n };
      const [totalSalesRevenue, totalInvested, totalReturns] = await Promise.all([
        actor.calculateTotalPickleSalesRevenue(),
        actor.calculateTotalInvested(),
        actor.calculateTotalReturns(),
      ]);
      return { totalSalesRevenue, totalInvested, totalReturns };
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Products Queries ─────────────────────────────────────────────────────────
export function useProducts() {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: QUERY_KEYS.products,
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { name: string; price: number }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createProduct(data.name, data.price);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.products });
    },
  });
}

export function useUpdateProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { id: bigint; name: string; price: number }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateProduct(data.id, data.name, data.price);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.products });
    },
  });
}

export function useDeleteProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteProduct(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.products });
    },
  });
}

// ─── Orders Queries ───────────────────────────────────────────────────────────
export function useOrders() {
  const { actor, isFetching } = useActor();

  return useQuery<Order[]>({
    queryKey: QUERY_KEYS.orders,
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllOrders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      productId: bigint;
      productName: string;
      quantity: bigint;
      priceAtOrder: number;
      total: number;
      createdAt: bigint;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createOrder(
        data.productId,
        data.productName,
        data.quantity,
        data.priceAtOrder,
        data.total,
        data.createdAt,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.orders });
    },
  });
}

export function useUpdateOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      id: bigint;
      productId: bigint;
      productName: string;
      quantity: bigint;
      priceAtOrder: number;
      total: number;
      createdAt: bigint;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateOrder(
        data.id,
        data.productId,
        data.productName,
        data.quantity,
        data.priceAtOrder,
        data.total,
        data.createdAt,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.orders });
    },
  });
}

export function useDeleteOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteOrder(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.orders });
    },
  });
}
