<?php

namespace App\Http\Controllers;

use App\Ai\Agents\Assistant;
use App\Models\Conversation;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Laravel\Ai\Responses\StreamableAgentResponse;
use Laravel\Ai\Vercel\Vercel;
use Illuminate\Support\Str;

class ChatController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('chat', [
            'id' => (string) Str::uuid7(),
            'messages' => []

        ]);
    }

    public function stream(Request $request): StreamableAgentResponse
    {
        $request->validate(['id' => ['required', 'uuid']]);

        $chat = Vercel::chat($request);
        $user = $request->user();

        $conversation = Conversation::find($request->id);
        abort_if($conversation && ! $conversation->participant->is($user), 403);

        $conversation ??= $user->conversations()->create([
            'id' => $request->id,
            'title' => Str::limit($chat->message()?->content ?? 'New chat', 40),
        ]);

        return (new Assistant)
            ->continue($conversation->id, as: $user)
            ->stream($chat)
            ->usingVercelDataProtocol($chat->messageId());
    }

    public function show(Request $request, string $conversation): Response
    {
        // Only your own conversations: anything else is a 404.
        $conversation = $request->user()->conversations()->findOrFail($conversation);

        return Inertia::render('chat', [
            'id' => $conversation->id,
            'messages' => Vercel::toUiMessages(
                $conversation->messages()->orderBy('id')->get()
            )
        ]);
    }
}
