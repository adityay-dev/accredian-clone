import programs from '@/data/programs.json';

export async function GET() {
  return Response.json(programs, {
    status: 200,
    headers: {
      'Cache-Control': 'no-store',
    },
  });
}
