import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { fetchIterations } from '../iterationsSlice';

export const useIterations = () => {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector((s) => s.iterations);

  useEffect(() => {
    if (!items.length) {
      dispatch(fetchIterations());
    }
  }, [dispatch, items.length]);

  return { iterations: items, loading, error };
};
