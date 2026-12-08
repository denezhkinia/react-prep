// Мок-API для задачи 01. Случайная задержка, чтобы были видны race conditions.

const TEAMS: Record<string, { id: number; name: string }[]> = {
  "1": [
    { id: 1, name: "Zoe" },
    { id: 2, name: "Anna" },
    { id: 3, name: "Mike" },
  ],
  "2": [
    { id: 4, name: "Oleg" },
    { id: 5, name: "Boris" },
    { id: 6, name: "Irina" },
  ],
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ teamId: string }> },
) {
  const { teamId } = await params;
  await new Promise((resolve) => setTimeout(resolve, 200 + Math.random() * 1500));

  const users = TEAMS[teamId];
  if (!users) {
    return Response.json({ error: "Team not found" }, { status: 404 });
  }
  return Response.json(users);
}
