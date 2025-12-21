import { http, HttpResponse, delay } from 'msw';
import { mockEpics, mockIterations } from './data';

export const handlers = [
  // GET /api/iterations
  http.get('/api/iterations', async () => {
    await delay(300); // Simulate network delay
    return HttpResponse.json(mockIterations);
  }),

  // GET /api/epics (with filtering)
  http.get('/api/epics', async ({ request }) => {
    await delay(500);
    
    const url = new URL(request.url);
    const team = url.searchParams.get('team');
    const search = url.searchParams.get('search');

    let filtered = [...mockEpics];

    if (team && team !== 'all') {
      filtered = filtered.filter((epic) => epic.teamName === team);
    }

    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter((epic) =>
        epic.name.toLowerCase().includes(searchLower) ||
        epic.description.toLowerCase().includes(searchLower)
      );
    }

    return HttpResponse.json(filtered);
  }),

  // GET /api/epics/:id
  http.get('/api/epics/:id', async ({ params }) => {
    await delay(300);
    
    const epic = mockEpics.find((e) => e.id === params.id);
    
    if (!epic) {
      return HttpResponse.json(
        { message: 'Epic not found' },
        { status: 404 }
      );
    }

    return HttpResponse.json(epic);
  }),
];
