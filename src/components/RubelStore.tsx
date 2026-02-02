'use client'

import { useEffect, useState, useMemo } from 'react'
import { supabase } from '@/lib/supabase'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { DownloadCloud, ServerCrash, Inbox, Search } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Skeleton } from "@/components/ui/skeleton"
import { Input } from '@/components/ui/input'

type AppType = {
  id: string
  name: string
  version: string
  icon_url: string
  apk_url: string
  category: string
}

const AppCardSkeleton = () => (
  <Card className="rounded-2xl overflow-hidden flex flex-col">
    <CardContent className="p-4 flex flex-col items-center text-center space-y-3 flex-grow">
      <Skeleton className="w-24 h-24 rounded-2xl" />
      <div className="flex-grow pt-2 w-full space-y-2">
        <Skeleton className="h-6 w-3/4 mx-auto" />
        <Skeleton className="h-4 w-1/2 mx-auto" />
        <Skeleton className="h-5 w-1/3 mx-auto" />
      </div>
      <Skeleton className="h-9 w-full" />
    </CardContent>
  </Card>
)

export default function RubelStore() {
  const [apps, setApps] = useState<AppType[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const fetchApps = async () => {
      setLoading(true);
      setError(null);
      
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
        setError("Supabase URL or Anon Key is missing. Please check your .env file and restart the server.");
        setLoading(false);
        return;
      }

      const { data, error } = await supabase.from('apps').select('*').order('name', { ascending: true })
      
      if (error) {
        console.error("Error fetching apps:", error.message, error.details);
        let errorMessage = `Error fetching apps: ${error.message}.`;
        if (error.message.includes("relation") && error.message.includes("does not exist")) {
            errorMessage += " It seems the 'apps' table doesn't exist in your database. Please run the SQL script to create it.";
        } else if (error.message.toLowerCase().includes('failed to fetch')) {
            errorMessage += " This might be a network issue or incorrect Supabase URL in your .env file. Please verify it and restart the server.";
        } else {
            errorMessage += " Check browser console for more details.";
        }
        setError(errorMessage);
      } else {
        console.log("Apps fetched:", data);
        setApps(data)
      }
      setLoading(false)
    }
    fetchApps()
  }, [])
  
  const categories = useMemo(() => ['All', ...Array.from(new Set(apps.map(app => app.category)))], [apps]);

  const filteredApps = useMemo(() => apps.filter(app => {
    const matchesCategory = selectedCategory === 'All' || app.category === selectedCategory;
    const matchesSearch = app.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  }), [apps, selectedCategory, searchTerm]);


  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {Array.from({ length: 10 }).map((_, i) => <AppCardSkeleton key={i} />)}
        </div>
      </div>
    )
  }

  if (error) {
    return (
        <Alert variant="destructive" className="mt-10 max-w-2xl mx-auto">
            <ServerCrash className="h-4 w-4" />
            <AlertTitle>Something went wrong!</AlertTitle>
            <AlertDescription>
                {error}
            </AlertDescription>
        </Alert>
    )
  }
  
  if (apps.length === 0) {
    return (
        <div className="flex flex-col justify-center items-center h-64 text-center">
            <Inbox className="h-12 w-12 text-muted-foreground" />
            <h3 className="text-xl font-semibold mt-4">No Apps Found</h3>
            <p className="text-muted-foreground mt-2">
              It looks like your app store is empty. Please add some apps to your 'apps' table in Supabase.
            </p>
        </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight font-headline">Rubel Storefront</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Browse our full collection of powerful tools and applications.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search for apps..."
            className="pl-12 w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-1 px-1">
            {categories.map(category => (
                <Button
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'outline'}
                    onClick={() => setSelectedCategory(category)}
                    className="whitespace-nowrap"
                >
                    {category}
                </Button>
            ))}
        </div>
      </div>
      
      {filteredApps.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredApps.map(app => (
            <Card key={app.id} className="hover:shadow-xl transition-shadow duration-300 rounded-2xl overflow-hidden flex flex-col">
              <CardContent className="p-4 flex flex-col items-center text-center space-y-3 flex-grow">
                <div className="w-24 h-24 relative">
                  <Image
                    src={app.icon_url || 'https://placehold.co/128x128.png'}
                    alt={`${app.name} icon`}
                    fill
                    className="object-cover rounded-2xl shadow-md border"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="flex-grow pt-2">
                  <h3 className="font-semibold text-lg text-foreground">{app.name}</h3>
                  <p className="text-sm text-muted-foreground">v{app.version}</p>
                  <p className="text-xs bg-secondary text-secondary-foreground py-0.5 px-2 rounded-full inline-block mt-2 font-medium">{app.category}</p>
                </div>
                <a href={app.apk_url} target="_blank" rel="noopener noreferrer" className="w-full pt-2">
                  <Button size="sm" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    <DownloadCloud className="mr-2 h-4 w-4" />
                    Install
                  </Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-xl font-semibold">No apps found</p>
          <p className="text-muted-foreground mt-2">Try adjusting your search or filter.</p>
        </div>
      )}
    </div>
  )
}
