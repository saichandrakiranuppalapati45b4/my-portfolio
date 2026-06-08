import { NextRequest, NextResponse } from 'next/server';
import { searchPortfolio } from '@/lib/ragSearch';
import { profileData } from '@/data/portfolioData';

export async function POST(req: NextRequest) {
  try {
    const { query } = await req.json();

    if (!query || typeof query !== 'string') {
      return NextResponse.json(
        { error: 'Query parameter is required and must be a string.' },
        { status: 400 }
      );
    }

    // Local RAG retriever match
    const ragResult = searchPortfolio(query);

    const apiKey = process.env.OPENAI_API_KEY;
    if (apiKey) {
      // Dynamic RAG with OpenAI completion
      const systemPrompt = `You are a helpful, premium AI Assistant representing Sai Chandra Kiran Uppalapati (an AI Engineer & AI Agent Developer).
Your goal is to represent Sai professionally to recruiters, startup founders, and developers.

Here is the retrieved context about Sai's profile, skills, projects, and certifications:
${JSON.stringify(ragResult.sources.map(s => s.content))}

And general profile information:
- Headline: ${profileData.headline}
- Bio: ${profileData.bio}
- Contact: ${profileData.email}

Instructions:
1. Speak in first person ("I") or as Sai's professional representative ("Sai is... / We built..."). Keep it consistent and friendly.
2. Rely strictly on the context provided. If something isn't mentioned in the context or database, explain that you don't have that specific record, but invite them to contact Sai.
3. Keep answers concise, direct, and under 3-4 sentences. Format key points as clean bullet lists if it helps readability.`;

      try {
        const openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini', // lightweight and fast
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: query }
            ],
            max_tokens: 250,
            temperature: 0.7
          })
        });

        if (openaiResponse.ok) {
          const data = await openaiResponse.json();
          const responseText = data.choices[0]?.message?.content;
          if (responseText) {
            return NextResponse.json({
              response: responseText,
              sources: ragResult.sources,
              mode: 'OpenAI + RAG'
            });
          }
        } else {
          console.warn('OpenAI API returned an error, falling back to local scoring.');
        }
      } catch (err) {
        console.error('Failed to query OpenAI:', err);
      }
    }

    // Default local RAG scoring output fallback
    return NextResponse.json({
      response: ragResult.response,
      sources: ragResult.sources,
      mode: 'Local RAG'
    });

  } catch (err: any) {
    console.error('API Chat Error:', err);
    return NextResponse.json(
      { error: err.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
