import { availableApps } from "@/lib/data";
import type { App } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Download,
  ArrowLeft,
  Package,
  Info,
  FileText,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface AppDetailPageProps {
  params: {
    package_id: string;
  };
}

async function getAppByPackageId(packageId: string): Promise<App | undefined> {
  return availableApps.find((app) => app.package_id === packageId);
}

export async function generateStaticParams() {
  return availableApps.map((app) => ({
    package_id: app.package_id,
  }));
}

export default async function AppDetailPage({ params }: AppDetailPageProps) {
  const app = await getAppByPackageId(params.package_id);

  if (!app) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="mb-8">
          <Button asChild variant="ghost">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Store
            </Link>
          </Button>
        </div>

        <Card className="overflow-hidden shadow-lg">
          <CardHeader className="p-0">
            <div className="bg-muted/30 p-6 md:p-10 flex flex-col md:flex-row items-start gap-6">
              <Image
                src={app.icon_url}
                alt={`${app.name} icon`}
                width={128}
                height={128}
                className="rounded-2xl border-4 border-background shadow-md"
                data-ai-hint={app.data_ai_hint}
              />
              <div className="flex-1 pt-2">
                <Badge variant="secondary" className="mb-2">
                  {app.category}
                </Badge>
                <h1 className="text-4xl font-bold font-headline mb-1">
                  {app.name}
                </h1>
                <p className="text-lg text-muted-foreground">
                  Version {app.version}
                </p>
              </div>
              <Button
                size="lg"
                asChild
                className="w-full md:w-auto mt-4 md:mt-0 shrink-0 bg-accent hover:bg-accent/90 text-accent-foreground shadow-md transition-transform hover:scale-105"
              >
                <a href={app.apk_url} download>
                  <Download className="mr-2 h-5 w-5" />
                  Download
                </a>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-6 md:p-10">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <h2 className="text-2xl font-bold font-headline mb-4">
                  Description
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  {app.description}
                </p>
              </div>
              <div className="border rounded-lg p-4 bg-muted/20">
                <h2 className="text-xl font-bold font-headline mb-4">
                  Information
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Info className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Version</p>
                      <p className="font-semibold">{app.version}</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-center gap-3">
                    <Package className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Package ID
                      </p>
                      <p className="font-semibold font-code text-sm">
                        {app.package_id}
                      </p>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Size</p>
                      <p className="font-semibold">{app.size}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
