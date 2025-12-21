import { useEffect, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { fetchEpics, setSearchFilter, setTeamFilter } from '../epicsSlice';
import { useDebounce } from '@/shared/hooks/useDebounce';
import { calculateDrift } from '@/shared/utils/calculations';

export const useEpics = () => {
  const dispatch = useAppDispatch();
  const { items, loading, error, filters } = useAppSelector((s) => s.epics);

  const debouncedSearch = useDebounce(filters.search, 400);

  useEffect(() => {
    dispatch(fetchEpics({ team: filters.team, search: debouncedSearch }));
  }, [dispatch, filters.team, debouncedSearch]);

  const epicsWithDrift = useMemo(
    () =>
      items.map((epic) => ({
        ...epic,
        driftPercentage: calculateDrift(epic.plannedPoints, epic.completedPoints),
      })),
    [items]
  );

  const setTeam = (team: string) => dispatch(setTeamFilter(team));
  const setSearch = (search: string) => dispatch(setSearchFilter(search));

  return {
    items,                    // Add raw items
    epics: epicsWithDrift,    // Keep computed epics with drift
    loading,
    error,
    filters,
    setTeam,
    setSearch,
  };
};
