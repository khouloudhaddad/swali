import { Head } from "@inertiajs/react";
import { index } from "@/routes/chat";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ChatMessage } from "@/components/chat/message-list";
import { MessageList } from "@/components/chat/message-list";
import { useState } from "react";
import { Composer } from "@/components/chat/composer";
import { EmptyState } from "@/components/chat/empty-state";

export default function Chat(){
    const [messages, setMessages] = useState<ChatMessage[]>([]);

    function send(text: string){
        setMessages((all) => [
            ...all,
            {id: crypto.randomUUID(), role: 'user', text },
            {
                id: crypto.randomUUID(),
                role: 'assistant',
                text: 'A real answer comes in part 3.'
            },
        ]);
    }

    return (
        <>
            <Head title="Chat" />
            <div className="flex h-[calc(100svh-6rem)] flex-col">
                {messages.length ? (
                    <MessageList messages={messages} />
                ): (
                    <EmptyState onPick={send} />
                )
                }
               <MessageList messages={messages} />
               <Composer onSend={send} />
            </div>
        </>
    );
}

Chat.layout = {
    Breadcrumbs: [{title: 'Chat', href: index()}],
};