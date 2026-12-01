<?php

namespace Tests\Feature;

use App\Models\Event;
use App\Models\NewsPost;
use App\Models\User;
use App\Support\YouTube;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class YouTubeVideoTest extends TestCase
{
    use RefreshDatabase;

    public function test_supported_links_are_parsed_and_untrusted_links_are_rejected(): void
    {
        foreach ([
            'https://www.youtube.com/watch?v=Vzbs4E9Ok2Q&t=5',
            'https://youtu.be/Vzbs4E9Ok2Q?si=example',
            'https://youtube.com/shorts/Vzbs4E9Ok2Q',
            'https://www.youtube.com/live/Vzbs4E9Ok2Q',
            'https://www.youtube-nocookie.com/embed/Vzbs4E9Ok2Q',
        ] as $url) $this->assertSame('Vzbs4E9Ok2Q', YouTube::videoId($url));

        foreach ([
            'https://www.youtube.com.evil.example/watch?v=Vzbs4E9Ok2Q',
            'https://evil.example@youtube.com/watch?v=Vzbs4E9Ok2Q',
            'http://youtu.be/Vzbs4E9Ok2Q',
            'https://youtube.com:8443/watch?v=Vzbs4E9Ok2Q',
            'https://youtube.com/watch?v[]=Vzbs4E9Ok2Q',
            'https://youtu.be/short',
        ] as $url) $this->assertNull(YouTube::videoId($url));
    }

    public function test_admin_can_add_change_and_remove_a_news_video(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $response = $this->actingAs($admin)->postJson(route('admin.news.store'), [
            'title' => 'Video story', 'body' => 'Story', 'published_at' => now()->subDay()->toDateString(),
            'youtube_url' => 'https://youtu.be/Vzbs4E9Ok2Q?si=example',
        ])->assertCreated();
        $post = NewsPost::findOrFail($response->json('id'));
        $this->assertSame('https://www.youtube.com/watch?v=Vzbs4E9Ok2Q', $post->youtube_url);
        $this->get(route('news.show', $post->public_slug))->assertOk()->assertInertia(fn (Assert $page) => $page->where('post.youtube_video_id', 'Vzbs4E9Ok2Q'));
        $this->putJson(route('admin.news.update', $post), ['title' => $post->title, 'body' => 'Story', 'youtube_url' => 'https://youtube.com/shorts/abcdefghijk'])->assertOk();
        $this->assertSame('abcdefghijk', $post->fresh()->youtube_video_id);
        $this->putJson(route('admin.news.update', $post), ['title' => $post->title, 'body' => 'Story', 'youtube_url' => ''])->assertOk();
        $this->assertNull($post->fresh()->youtube_url);
    }

    public function test_event_video_is_validated_and_appears_in_public_event_data(): void
    {
        $this->travelTo(now()->setDate(2027, 1, 1));
        $admin = User::factory()->create(['role' => 'admin']);
        $event = Event::create(['title' => 'Event video', 'event_type' => 'Other', 'start_at' => now()->addDay()]);
        $details = ['title' => $event->title, 'event_type' => 'Other', 'timezone' => 'Asia/Kolkata', 'start_at' => now()->addDay()->format('Y-m-d\TH:i')];
        $this->actingAs($admin)->putJson(route('admin.events.update', $event), $details + ['youtube_url' => 'https://www.youtube.com/watch?v=Vzbs4E9Ok2Q'])->assertRedirect();
        $event->refresh();
        $this->get(route('events.show', $event->public_slug))->assertOk()->assertInertia(fn (Assert $page) => $page->where('event.youtube_video_id', 'Vzbs4E9Ok2Q'));
        $this->get(route('home'))->assertOk()->assertInertia(fn (Assert $page) => $page->where('upcomingEvents.0.youtube_video_id', 'Vzbs4E9Ok2Q'));
        $this->putJson(route('admin.events.update', $event), $details + ['youtube_url' => 'https://youtube.com.evil.example/watch?v=Vzbs4E9Ok2Q'])->assertUnprocessable()->assertJsonValidationErrors('youtube_url');
        $this->assertSame('Vzbs4E9Ok2Q', $event->fresh()->youtube_video_id);
        $this->putJson(route('admin.events.update', $event), $details + ['youtube_url' => ''])->assertRedirect();
        $this->assertNull($event->fresh()->youtube_url);
    }
}
