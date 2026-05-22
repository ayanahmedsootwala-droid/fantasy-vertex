import { AdminLayout } from '@/components/layouts/AdminLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FileCode2, Github, Rocket, Wrench } from 'lucide-react';

const repoUrl = 'https://github.com/ayanahmedsootwala-droid/fantasy-vertex';

export default function AdminSourceCode() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <FileCode2 className="h-5 w-5" />
            <h1 className="text-2xl font-semibold">Source Code</h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Deployment-oriented overview for the Fantasy Vertex frontend and its Supabase backend.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Frontend</CardTitle>
              <CardDescription>Vite + React application</CardDescription>
            </CardHeader>
            <CardContent>
              <Badge variant="secondary">Cloudflare Pages Ready</Badge>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Backend</CardTitle>
              <CardDescription>Supabase project integration</CardDescription>
            </CardHeader>
            <CardContent>
              <Badge variant="secondary">Anon Key Wiring Enabled</Badge>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Repository</CardTitle>
              <CardDescription>GitHub remote for deployment</CardDescription>
            </CardHeader>
            <CardContent>
              <a href={repoUrl} target="_blank" rel="noreferrer">
                <Button variant="outline" size="sm">
                  <Github className="mr-2 h-4 w-4" />
                  Open Repository
                </Button>
              </a>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>What This Page Covers</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-start gap-3">
              <Rocket className="mt-0.5 h-4 w-4 shrink-0" />
              <p>The app now uses standard Vite `dev`, `build`, and `preview` scripts for local work and Cloudflare Pages builds.</p>
            </div>
            <div className="flex items-start gap-3">
              <Wrench className="mt-0.5 h-4 w-4 shrink-0" />
              <p>Supabase clients read `VITE_SUPABASE_URL` together with `VITE_SUPABASE_ANON_KEY`, with a publishable-key fallback for compatibility.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
