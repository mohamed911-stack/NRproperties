import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/server';

const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(120),
  phone: z.string().trim().min(7, 'Please enter a valid phone number').max(25),
  email: z.string().trim().email('Invalid email address').nullable().optional().or(z.literal('')),
  subject: z.string().trim().max(200).nullable().optional(),
  message: z.string().trim().max(2000).nullable().optional(),
  project_id: z.string().uuid().nullable().optional(),
  project_title: z.string().trim().max(200).nullable().optional(),
  source: z.enum(['modal', 'contact', 'project_detail', 'website']).default('website'),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid form input' },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { error: 'Database is not connected yet. Please configure Supabase in .env.local.' },
        { status: 503 }
      );
    }

    const supabase = await createClient();
    const { data, error } = await supabase
      .from('enquiries')
      .insert({
        name: parsed.data.name,
        phone: parsed.data.phone,
        email: parsed.data.email || null,
        subject: parsed.data.subject || null,
        message: parsed.data.message || null,
        project_id: parsed.data.project_id || null,
        project_title: parsed.data.project_title || null,
        source: parsed.data.source,
        status: 'new',
      })
      .select('id')
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true, id: data?.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Unable to process enquiry request.' }, { status: 400 });
  }
}

