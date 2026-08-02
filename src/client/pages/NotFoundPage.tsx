import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/client/components/ui/Card';
import { Button } from '@/client/components/ui/Button';
import Page from '@/client/components/Page';

export default function NotFoundPage() {
  return (
    <Page seo={{ title: 'Page not found', noindex: true }} className="bg-swamp-950">
      <div className="flex items-center justify-center min-h-full">
        <Card className="w-full max-w-sm mx-auto bg-swamp-900 border-swamp-700 text-parchment-100">
          <CardHeader className="text-center">
            <CardTitle className="font-display text-6xl">404</CardTitle>
          </CardHeader>
          
          <CardContent className="flex flex-col items-center gap-8">
            <p className="text-parchment-500 text-center">
              Page not found
            </p>
            <Link to="/" className="w-full">
              <Button className="w-full bg-moss-600 hover:bg-moss-700 active:bg-moss-700 text-parchment-50">
                Go home
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </Page>
  );
}

