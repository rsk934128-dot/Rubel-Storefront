'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

type AppType = {
  id: string
  name: string
  version: string
  icon_url: string
  apk_url: string
  category: string
}

export default function RubelStore() {
  const [apps, setApps] = useState<AppType[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchApps = async () => {
      const { data, error } = await supabase.from('apps').select('*').order('name', { ascending: true })
      if (!error && data) setApps(data)
      setLoading(false)
    }
    fetchApps()
  }, [])

  if (loading) return <p className="text-center text-muted-foreground mt-10">Loading apps...</p>

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">Welcome to the Store</h2>
      <p className="text-muted-foreground mb-6">Browse our full collection of powerful tools and applications.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {apps.map(app => (
          <Card key={app.id} className="hover:shadow-lg transition-shadow duration-300 rounded-2xl overflow-hidden">
            <CardContent className="p-4 flex flex-col items-center text-center space-y-3">
              <Image
                src={app.icon_url || 'https://placehold.co/128x128.png'}
                alt={app.name}
                width={80}
                height={80}
                className="w-20 h-20 object-cover rounded-xl shadow-md"
              />
              <div className="flex-grow">
                <h3 className="font-semibold text-lg">{app.name}</h3>
                <p className="text-sm text-muted-foreground">v{app.version}</p>
                <p className="text-xs bg-primary/10 text-primary py-0.5 px-2 rounded-full inline-block mt-1">{app.category}</p>
              </div>
              <a href={app.apk_url} target="_blank" rel="noopener noreferrer" className="w-full">
                <Button size="sm" className="w-full mt-2 bg-accent hover:bg-accent/90 text-accent-foreground">