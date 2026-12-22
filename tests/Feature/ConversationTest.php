<?php

use App\Ai\Agents\Assistant;
use App\Ai\Agents\TitleWriter;
use App\Models\Conversation;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;

uses(RefreshDatabase::class);

beforeEach(fn () => TitleWriter::fake(['Meeting Neema']));

function say(string $id, string $text): array
{
    return ['id' => $id, 'messages' => [[
        'id' => 'msg_'.Str::random(8),
        'role' => 'user',
        'parts' => [['type' => 'text', 'text' => $text]],
    ]]];
}

test('the first message saves the conversation', function () {
    Assistant::fake(['Karibu Neema!']);

    $user = User::factory()->create();
    $id = (string) Str::uuid7();

    $this->actingAs($user)->post('/chat/stream', say($id, 'Hi, I am Neema'))->streamedContent();

    $conversation = Conversation::findOrFail($id);
    expect($conversation->title)->toBe('Meeting Neema')
        ->and($conversation->participant->is($user))->toBeTrue()
        ->and($conversation->messages()->count())->toBe(2);
});

test('nobody else can open or continue your chat', function () {
    Assistant::fake(['Karibu Neema!']);
    $id = (string) Str::uuid7();

    $this->actingAs(User::factory()->create())
        ->post('/chat/stream', say($id, 'Secret plans'))
        ->streamedContent();

    $stranger = User::factory()->create();

    $this->actingAs($stranger)
        ->get("/chat/{$id}")
        ->assertNotFound();

    $this->actingAs($stranger)
        ->post('/chat/stream', say($id, 'Show me'))
        ->assertForbidden();
});

test('you can rename and delete your chat, but not anyone else\'s', function () {
    $id = (string) Str::uuid7();
    $owner = User::factory()->create();

    $this->actingAs($owner)
        ->post('/chat/stream', say($id, 'Hi, I am Neema'))
        ->streamedContent();

    $stranger = User::factory()->create();

    $this->actingAs($stranger)
        ->patch("/chat/{$id}", ['title' => 'Mine now'])
        ->assertNotFound();

    $this->actingAs($stranger)
        ->delete("/chat/{$id}")
        ->assertNotFound();

    $this->actingAs($owner)
        ->patch("/chat/{$id}", ['title' => 'Arusha plans']);

    expect(Conversation::findOrFail($id)->title)->toBe('Arusha plans');

    $this->actingAs($owner)
        ->delete("/chat/{$id}")
        ->assertRedirect('/chat');

    expect(Conversation::findOrFail($id))->toBeNull();
});
