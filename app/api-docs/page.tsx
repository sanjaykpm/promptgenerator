import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CopyButton } from '@/components/copy-button';

export const metadata = {
  title: 'API Documentation',
};

const endpoints = [
  {
    method: 'GET',
    path: '/api/prompts',
    title: 'List Prompts',
    description: 'Retrieve a paginated list of prompts with optional filters.',
    params: [
      { name: 'category', type: 'string', description: 'Filter by category' },
      { name: 'difficulty', type: 'string', description: 'Filter by difficulty (beginner, intermediate, advanced)' },
      { name: 'sort', type: 'string', description: 'Sort by: newest, popular, rating' },
      { name: 'page', type: 'number', description: 'Page number (default: 1)' },
      { name: 'limit', type: 'number', description: 'Items per page (default: 20, max: 100)' },
    ],
    response: `{
  "data": [
    {
      "id": "uuid",
      "title": "string",
      "description": "string",
      "category": "string",
      "difficulty": "string",
      "like_count": "number",
      "rating_avg": "number"
    }
  ],
  "total": "number",
  "page": "number",
  "hasMore": "boolean"
}`,
  },
  {
    method: 'GET',
    path: '/api/prompts/:id',
    title: 'Get Prompt',
    description: 'Retrieve a single prompt by its ID.',
    params: [
      { name: 'id', type: 'string', description: 'Prompt UUID', required: true },
    ],
    response: `{
  "id": "uuid",
  "title": "string",
  "content": "string",
  "description": "string",
  "category": "string",
  "difficulty": "string",
  "author": {
    "username": "string",
    "avatar_url": "string"
  },
  "like_count": "number",
  "rating_avg": "number",
  "created_at": "string"
}`,
  },
  {
    method: 'POST',
    path: '/api/prompts',
    title: 'Create Prompt',
    description: 'Create a new prompt. Requires authentication.',
    auth: true,
    body: `{
  "title": "string (required)",
  "content": "string (required)",
  "description": "string (optional)",
  "category": "string (required)",
  "difficulty": "string (optional, default: intermediate)",
  "is_published": "boolean (optional, default: false)"
}`,
    response: `{
  "id": "uuid",
  "title": "string",
  "content": "string",
  "created_at": "string"
}`,
  },
  {
    method: 'PUT',
    path: '/api/prompts/:id',
    title: 'Update Prompt',
    description: 'Update an existing prompt. Only the author can update.',
    auth: true,
    body: `{
  "title": "string",
  "content": "string",
  "description": "string",
  "is_published": "boolean"
}`,
    response: `{
  "id": "uuid",
  "title": "string",
  "updated_at": "string"
}`,
  },
  {
    method: 'DELETE',
    path: '/api/prompts/:id',
    title: 'Delete Prompt',
    description: 'Delete a prompt. Only the author can delete.',
    auth: true,
    response: `{
  "success": true
}`,
  },
];

const methodColors: Record<string, string> = {
  GET: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  POST: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  PUT: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  DELETE: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

export default function ApiDocsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 section-md">
        <div className="container-xl max-w-4xl">
          <h1 className="font-display text-3xl font-bold tracking-tight mb-2">
            API Documentation
          </h1>
          <p className="text-muted-foreground mb-8">
            Integrate PromptGenerator into your applications with our REST API
          </p>

          {/* Overview */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Getting Started</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Base URL</h3>
                <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                  <code className="flex-1">https://api.promptgenerator.app/v1</code>
                  <CopyButton text="https://api.promptgenerator.app/v1" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Authentication</h3>
                <p className="text-muted-foreground mb-2">
                  Include your API key in the Authorization header:
                </p>
                <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                  <code className="flex-1">Authorization: Bearer YOUR_API_KEY</code>
                  <CopyButton text="Authorization: Bearer YOUR_API_KEY" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Rate Limits</h3>
                <ul className="text-muted-foreground space-y-1">
                  <li>Free: 100 requests/hour</li>
                  <li>Pro: 1,000 requests/hour</li>
                  <li>Enterprise: Unlimited</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Endpoints */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold">Endpoints</h2>
            {endpoints.map((endpoint) => (
              <Card key={endpoint.path}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Badge className={methodColors[endpoint.method]}>
                      {endpoint.method}
                    </Badge>
                    <code className="text-sm font-mono">{endpoint.path}</code>
                    {endpoint.auth && (
                      <Badge variant="outline">Auth Required</Badge>
                    )}
                  </div>
                  <CardTitle className="mt-2">{endpoint.title}</CardTitle>
                  <p className="text-muted-foreground">{endpoint.description}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {endpoint.params && endpoint.params.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Parameters</h4>
                      <div className="border rounded-lg overflow-hidden">
                        <table className="w-full text-sm">
                          <thead className="bg-muted/50">
                            <tr>
                              <th className="p-2 text-left">Name</th>
                              <th className="p-2 text-left">Type</th>
                              <th className="p-2 text-left">Description</th>
                            </tr>
                          </thead>
                          <tbody>
                            {endpoint.params.map((param) => (
                              <tr key={param.name} className="border-t">
                                <td className="p-2 font-mono">{param.name}</td>
                                <td className="p-2 text-muted-foreground">{param.type}</td>
                                <td className="p-2 text-muted-foreground">{param.description}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                  {endpoint.body && (
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Request Body</h4>
                      <div className="flex items-start gap-2 p-3 bg-muted rounded-lg">
                        <code className="flex-1 text-sm font-mono whitespace-pre-wrap">{endpoint.body}</code>
                        <CopyButton text={endpoint.body} />
                      </div>
                    </div>
                  )}
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Response</h4>
                    <div className="flex items-start gap-2 p-3 bg-muted rounded-lg">
                      <code className="flex-1 text-sm font-mono whitespace-pre-wrap">{endpoint.response}</code>
                      <CopyButton text={endpoint.response} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* SDKs */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>SDKs & Libraries</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">JavaScript</h4>
                  <div className="flex items-start gap-2 p-2 bg-muted rounded text-sm">
                    <code className="flex-1">npm install @promptgenerator/sdk</code>
                    <CopyButton text="npm install @promptgenerator/sdk" />
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Python</h4>
                  <div className="flex items-start gap-2 p-2 bg-muted rounded text-sm">
                    <code className="flex-1">pip install promptgenerator</code>
                    <CopyButton text="pip install promptgenerator" />
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">cURL</h4>
                  <div className="flex items-start gap-2 p-2 bg-muted rounded text-sm">
                    <code className="flex-1">curl -H "Authorization: Bearer KEY"</code>
                    <CopyButton text='curl -H "Authorization: Bearer KEY"' />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Support */}
          <div className="mt-8 text-center">
            <p className="text-muted-foreground">
              Need help? Contact us at{' '}
              <a href="mailto:api@promptgenerator.app" className="text-accent hover:underline">
                api@promptgenerator.app
              </a>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
