# AI Client

Unified AI client powered by Vercel AI SDK, supporting Claude and Gemini.

## Usage

```typescript
import { generateAIText } from '@/lib/ai';

// Generate text using the configured AI provider
const response = await generateAIText(
  'Analyze this landing page and extract its structure...',
  'You are an expert at analyzing web page layouts.' // optional system prompt
);

console.log(response.content); // AI-generated text
console.log(response.provider); // 'claude' or 'gemini'
console.log(response.model); // Model used
```

## Switching Providers

The AI provider is stored in the database and can be changed via:

### 1. Admin UI (Recommended)
Use the settings toggle in the admin interface (coming soon).

### 2. API
```bash
curl -X PATCH http://localhost:3000/api/settings \
  -H "Content-Type: application/json" \
  -d '{"aiProvider": "GEMINI"}'
```

### 3. Programmatically
```typescript
import { updateAIProvider } from '@/lib/db/settings';

await updateAIProvider('CLAUDE'); // or 'GEMINI'
```

### 4. Environment Variable (Fallback)
If settings don't exist in the database yet:
```bash
AI_PROVIDER=claude  # or gemini
```

## Supported Models

- **Claude Sonnet 4.5** (`claude-sonnet-4-5`) - Best coding model, strong reasoning
- **Gemini 2.5 Flash** (`gemini-2.5-flash-latest`) - Fast, efficient, multimodal

## API Reference

### `generateAIText(prompt: string, systemPrompt?: string): Promise<AIResponse>`

Generate text using the configured AI provider.

**Parameters:**
- `prompt`: The user prompt/question
- `systemPrompt` (optional): System instructions for the AI

**Returns:**
```typescript
interface AIResponse {
  content: string;   // Generated text
  provider: AIProvider; // 'claude' | 'gemini'
  model: string;     // Model identifier
}
```

### `getAIProvider(): Promise<AIProvider>`

Get the currently configured AI provider from database settings.

## Technology

Built with:
- [Vercel AI SDK](https://sdk.vercel.ai) - Unified AI interface
- [@ai-sdk/anthropic](https://www.npmjs.com/package/@ai-sdk/anthropic) - Claude provider
- [@ai-sdk/google](https://www.npmjs.com/package/@ai-sdk/google) - Gemini provider

## Configuration

See `lib/ai/config.ts` to modify model settings or add new providers.
