# AI Elements Components

This directory contains custom AI Elements components built following the [AI SDK Elements](https://ai-sdk.dev/elements/overview/setup) design patterns.

## Components

### Conversation
A complete chat interface component that handles:
- Message display with user/assistant distinction
- Input handling with form submission
- Loading states
- Auto-scrolling to latest messages
- Empty state with welcome message

### Message
A reusable message component for displaying individual chat messages with:
- Role-based styling (user vs assistant)
- Avatar with role-specific icons
- Responsive layout

### PromptInput
A form component for message input with:
- Input field with placeholder
- Submit button with send icon
- Disabled state handling
- Form validation

## Usage

```tsx
import { Conversation } from '@/components/ai-elements/conversation';

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    // Handle form submission
  };

  return (
    <Conversation
      messages={messages}
      input={input}
      onInputChange={setInput}
      onSubmit={handleSubmit}
      isLoading={isLoading}
    />
  );
}
```

## Design Principles

- **Modular**: Each component is self-contained and reusable
- **Type-safe**: Full TypeScript support with proper type definitions
- **Accessible**: Follows accessibility best practices
- **Responsive**: Works well on all screen sizes
- **Customizable**: Accepts className props for styling customization
