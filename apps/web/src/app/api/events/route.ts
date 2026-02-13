import { NextRequest, NextResponse } from 'next/server';

// Event logging API (§17)
// POST /api/events
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const { event_name, payload, locale, user_id } = body;

        if (!event_name || !locale) {
            return NextResponse.json(
                { error: 'Missing required fields: event_name, locale' },
                { status: 400 }
            );
        }

        // Valid event names
        const validEvents = [
            'impression', 'click', 'save', 'cook_complete',
            'video_play', 'affiliate_click', 'locale_change',
        ];

        if (!validEvents.includes(event_name)) {
            return NextResponse.json(
                { error: `Invalid event_name. Must be one of: ${validEvents.join(', ')}` },
                { status: 400 }
            );
        }

        // In production, this would write to PostgreSQL via Prisma
        // For now, log to console
        const event = {
            id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
            user_id: user_id || null,
            locale,
            event_name,
            payload_json: payload || {},
            created_at: new Date().toISOString(),
        };

        console.log('[Event]', JSON.stringify(event));

        return NextResponse.json({ success: true, id: event.id });
    } catch (error) {
        console.error('[Event] Error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
