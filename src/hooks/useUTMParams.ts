import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

export function useUTMParams() {
  const [searchParams] = useSearchParams();

  return useMemo(
    () => ({
      utm_source: searchParams.get('utm_source') || undefined,
      utm_medium: searchParams.get('utm_medium') || undefined,
      utm_campaign: searchParams.get('utm_campaign') || undefined,
      utm_content: searchParams.get('utm_content') || undefined,
      ref: searchParams.get('ref') || undefined,
    }),
    [searchParams]
  );
}
