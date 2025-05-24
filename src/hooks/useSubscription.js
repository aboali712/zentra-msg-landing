import { useQuery } from '@tanstack/react-query';
import { subscriptionService } from '../services/subscription';
import { useTranslation } from 'react-i18next';

export const useSubscription = () => {
  const { i18n } = useTranslation();

  return useQuery({
    queryKey: ['subscription', i18n.language], // Keep language in queryKey for automatic refetching
    queryFn: subscriptionService.getCurrentPlan,
    refetchInterval: 1000 * 60 * 60, // Refetch every hour
    staleTime: 1000 * 60 * 30, // Consider data stale after 30 minutes
  });
}; 