import { ChatStatus, UIMessage } from 'ai';
import { Thinking } from './thinking';
import { Markdown } from './markdown';
import { useEffect, useRef } from 'react';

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
}: {
    messages: UIMessage[];
    status: ChatStatus;
}) {
    const end = useRef<HTMLDListElement>(null);

    useEffect(() => {
        end.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
        <div className="flex-1 overflow-y-auto">
            <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-8">
                {messages.map((message) =>
                    message.role === 'user' ? (
                        <div
                            key={message.id}
                            className="ml-auto max-w-[80%] rounded-3xl bg-muted px-5 py-2.5 whitespace-pre-wrap"
                        >
                            {textOf(message)}
                        </div>
                    ) : (
                        <Markdown key={message.id}>{textOf(message)}</Markdown>
                    ),
                )}
                {status === 'submitted' && <Thinking />}
                <div ref={end} />
            </div>
        </div>
    );
}
