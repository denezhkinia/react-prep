import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";

export function HomePage() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle>Project starter</CardTitle>
          <CardDescription>
            Next.js · TypeScript strict · Feature-Sliced Design · Tailwind + shadcn/ui · React Query
            · Zod · Zustand · Vitest
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button>Replace this page with the task</Button>
        </CardContent>
      </Card>
    </main>
  );
}
