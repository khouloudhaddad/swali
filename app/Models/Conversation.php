<?php

namespace App\Models;

use Laravel\Ai\Models\Conversation as AiConversation;

class Conversation extends AiConversation
{
    /**
     * Keep the first $count messages, forget the rest.
     */
    public function keepFirst(int $count): void
    {
        $this->messages()
            ->orderBy('id')
            ->skip($count)
            ->take(PHP_INT_MAX)
            ->get()
            ->each
            ->delete();
    }
}
