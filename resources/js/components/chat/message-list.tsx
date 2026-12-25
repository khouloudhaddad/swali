import { ChatStatus, UIMessage } from 'ai';
import { Thinking } from './thinking';
import { Markdown } from './markdown';
import { useEffect, useRef } from 'react';
import { RotateCcw } from 'lucide-react';
import { ErrorNote } from './error-note';
import { UserMessage } from './user-message';
import { ToolCalls } from './tool-calls';

export type ChatMessage = {
    id: string;
    role: 'user' | 'assistant';
    text: string;
};

function textOf(message: UIMessage) {
    return message.parts
        .map((part) => (part.type == 'text' ? part.text : ''))
        .join('');
}

export function MessageList({
    messages,
    status,
    error,
    onRegenerate,
}: {
    messages: UIMessage[];
    status: ChatStatus;
    error: Error | undefined;
    onRegenerate: () => void;
}) {
    const end = useRef<HTMLDivElement>(null);

    useEffect(() => {
        end.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
        <div className="flex-1 overflow-y-auto">
            <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-8">
                {messages.map((message) =>
                    message.role === 'user' ? (
                        <UserMessage key={message.id} message={message} />
                    ) : (
                        <div key={message.id} className="flex flex-col gap-3">
                            <ToolCalls message={message} />
                            <Markdown>{textOf(message)}</Markdown>
                        </div>
                    ),
                )}
                {status === 'ready' &&
                    messages.at(-1)?.role === 'assistant' && (
                        <button
                            type="button"
                            onClick={onRegenerate}
                            className="-mt-4 flex items-center gap-1 self-start text-sm text-muted-foreground hover:text-foreground"
                        >
                            <RotateCcw className="size-3.5" /> Try again
                        </button>
                    )}
                {status === 'submitted' && <Thinking />}
                {status === 'error' && (
                    <ErrorNote error={error} onRetry={onRegenerate} />
                )}
                <div ref={end} />
            </div>
        </div>
    );
}
