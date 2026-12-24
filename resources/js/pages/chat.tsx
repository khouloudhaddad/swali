import { Head, router } from '@inertiajs/react';
import { index, stream } from '@/routes/chat';
import { MessageList } from '@/components/chat/message-list';
import { Composer } from '@/components/chat/composer';
import { EmptyState } from '@/components/chat/empty-state';
import { useChat } from '@ai-sdk/react';
import { xsrfHeader } from '@/lib/csrf';
import { DefaultChatTransport } from 'ai';
import type { UIMessage } from 'ai';
import { show } from '@/routes/chat';
import { useState } from 'react';

type Props = {
    id: string;
    messages: UIMessage[];
};

export default function ChatPage(props: Props) {
    return <Chat key={props.id} {...props} />;
}

function Chat({ id, messages: saved }: Props) {
    const [smart, setSmart] = useState(false);
    const { messages, sendMessage, status, stop, regenerate, error } = useChat({
        id,
        messages: saved,
        transport: new DefaultChatTransport({
            api: stream.url(),
            headers: xsrfHeader,
        }),
        onFinish: ({ isError }) => {
            if (!isError) {
                router.reload({ only: ['conversations'] });
            }
        },
    });

    function send(text: string, files?: FileList) {
        void sendMessage({ text, files }, { body: { smart } });

        if (!messages.length) {
            router.replace({ url: show.url(id), preserveState: true });
        }
    }

    return (
        <>
            <Head title="Chat" />
            <div className="flex h-[calc(100svh-6rem)] flex-col">
                {messages.length ? (
                    <MessageList
                        messages={messages}
                        status={status}
                        error={error}
                        onRegenerate={() =>
                            void regenerate({ body: { smart } })
                        }
                    />
                ) : (
                    <EmptyState onPick={send} />
                )}
                <Composer
                    onSend={send}
                    onStop={stop}
                    busy={status === 'submitted' || status === 'streaming'}
                    smart={smart}
                    onSmartChange={setSmart}
                />
            </div>
        </>
    );
}

ChatPage.layout = {
    Breadcrumbs: [{ title: 'Chat', href: index() }],
};
