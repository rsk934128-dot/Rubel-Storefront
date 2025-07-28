import { Header } from "@/components/header";
import { AppCard } from "@/components/app-card";
import { availableApps, userHistory, categoryPreferences } from "@/lib/data";
import type { App } from "@/lib/data";
import { getSmartAppRecommendations } from "@/ai/flows/smart-app-recommendations";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";

export default async function Home() {
  const recommendedApps: App[] = await getSmartAppRecommendations({
    userHistory,
    categoryPreferences,
    availableApps,
  });

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tight mb-2 font-headline">
              Recommended For You
            </h2>
            <p className="text-muted-foreground mb-6">
              AI-powered suggestions based on your preferences and history.
            </p>
            {recommendedApps.length > 0 ? (
              <Carousel
                opts={{ align: "start", loop: recommendedApps.length > 2 }}
                className="w-full"
              >
                <CarouselContent>
                  {recommendedApps.map((app) => (
                    <CarouselItem
                      key={app.id}
                      className="md:basis-1/2 lg:basis-1/3"
                    >
                      <div className="p-1">
                        <AppCard app={app} />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden sm:flex" />
                <CarouselNext className="hidden sm:flex" />
              </Carousel>
            ) : (
              <Card className="text-center py-10 border rounded-lg bg-card">
                <p className="text-muted-foreground">
                  No recommendations available at the moment.
                </p>
              </Card>
            )}
          </div>
        </section>

        <Separator className="my-8" />

        <section className="pb-8 md:pb-12">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tight mb-2 font-headline">
              All Apps
            </h2>
            <p className="text-muted-foreground mb-6">
              Browse our full collection of powerful tools and applications.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {availableApps.map((app) => (
                <AppCard key={app.id} app={app} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="py-6 mt-12 bg-muted/50 border-t">
        <div className="container mx-auto text-center text-muted-foreground text-sm">
          © {new Date().getFullYear()} Rubel Storefront. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
