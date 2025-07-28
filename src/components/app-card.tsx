import type { App } from "@/lib/data";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface AppCardProps {
  app: App;
}

export function AppCard({ app }: AppCardProps) {
  return (
    <Link href={`/apps/${app.package_id}`} className="block group">
      <Card className="h-full transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:-translate-y-1">
        <CardHeader className="flex flex-row items-center gap-4 pb-4">
          <Image
            src={app.icon_url}
            alt={`${app.name} icon`}
            width={64}
            height={64}
            className="rounded-xl border"
            data-ai-hint={app.data_ai_hint}
          />
          <div className="flex-1">
            <CardTitle className="text-lg font-headline">{app.name}</CardTitle>
            <p className="text-sm text-muted-foreground">v{app.version}</p>
          </div>
        </CardHeader>
        <CardContent>
          <Badge variant="outline">{app.category}</Badge>
        </CardContent>
      </Card>
    </Link>
  );
}
