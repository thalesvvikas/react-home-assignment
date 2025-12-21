import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { setTeamFilter, setSearchFilter } from '../epicsSlice';
import { getTeamNames } from '@/mocks/data';

export const useEpicFilters = () => {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.epics.filters);

  const teams = ['all', ...getTeamNames()];

  const setTeam = (team: string) => dispatch(setTeamFilter(team));
  const setSearch = (search: string) => dispatch(setSearchFilter(search));

  return {
    teamFilter: filters.team,
    searchFilter: filters.search,
    teams,
    setTeam,
    setSearch,
  };
};
