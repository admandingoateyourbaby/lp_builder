# AI Client

Unified AI client interface supporting multiple providers (Claude and Gemini).

## Usage

```typescript
import { getAIClientInstance } from '@/lib/ai';

// Get the configured AI client
const ai = getAIClientInstance();

// Generate text
const response = await ai.generateText(
  'Analyze this landing page and extract its structure...',
  'You are an expert at analyzing web page layouts.' // optional system prompt
);

console.log(response.content); // AI-generated text
console.log(response.provider); // 'anthropic' or 'google'
console.log(response.model); // Model used
```

## Switching Providers

Change the `AI_PROVIDER` environment variable in `.env.local`:

```bash
# Use Claude
AI_PROVIDER=claude
ANTHROPIC_API_KEY=sk-ant-...

# Use Gemini
AI_PROVIDER=gemini
GOOGLE_GEMINI_API_KEY=...
```

## Supported Models

- **Claude**: Claude 3.5 Sonnet (`claude-3-5-sonnet-20241022`)
- **Gemini**: Gemini 2.0 Flash Exp (`gemini-2.0-flash-exp`)

## API

### `getAIClientInstance()`

Returns a singleton instance of the configured AI client.

### `getAIClient()`

Creates a new instance of the configured AI client.

### `AIClient.generateText(prompt: string, systemPrompt?: string): Promise<AIResponse>`

Generate text using the configured AI provider.

**Parameters:**
- `prompt`: The user prompt/question
- `systemPrompt` (optional): System instructions for the AI

**Returns:**
```typescript
interface AIResponse {
  content: string;      // Generated text
  provider: 'anthropic' | 'google';  // Provider used
  model: string;        // Model identifier
}
```

## Configuration

See `lib/ai/config.ts` to modify model settings or add new providers.
