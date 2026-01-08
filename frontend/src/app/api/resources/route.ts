import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');

    try {
        let resources: any[] = [];

        if (category === 'SMOKE') {
            // Internal Articles & YouTube Podcasts (French)
            resources = [
                // Articles (Internal)
                {
                    id: 'conseils-arret',
                    title: 'Les clés pour arrêter de fumer',
                    type: 'ARTICLE',
                    category: 'SMOKE',
                    url: '/article/conseils-arret', // Internal link
                    duration: 5
                },
                {
                    id: 'bienfaits-arret',
                    title: 'Les bienfaits jour après jour',
                    type: 'ARTICLE',
                    category: 'SMOKE',
                    url: '/article/bienfaits-arret',
                    duration: 3
                },
                {
                    id: 'gerer-manque',
                    title: 'Gérer les envies et le manque',
                    type: 'ARTICLE',
                    category: 'SMOKE',
                    url: '/article/gerer-manque',
                    duration: 4
                },
                // Podcasts / Videos (YouTube)
                {
                    id: 'v_smoke_1',
                    title: 'Hypnose pour arrêter de fumer',
                    type: 'VIDEO',
                    category: 'SMOKE',
                    url: 'https://www.youtube.com/watch?v=1Z8fC0a7rGk',
                    duration: 30
                },
                {
                    id: 'v_smoke_2',
                    title: 'Arrêter de fumer : Le déclic',
                    type: 'VIDEO',
                    category: 'SMOKE',
                    url: 'https://www.youtube.com/watch?v=3X9w8w7zX0k',
                    duration: 15
                },
                {
                    id: 'v_smoke_3',
                    title: 'Que se passe-t-il quand on arrête ?',
                    type: 'VIDEO',
                    category: 'SMOKE',
                    url: 'https://www.youtube.com/watch?v=fQ6dGhe5FwI',
                    duration: 8
                },
                {
                    id: 'v_smoke_4',
                    title: 'Nettoyer ses poumons naturellement',
                    type: 'VIDEO',
                    category: 'SMOKE',
                    url: 'https://www.youtube.com/watch?v=7X8X8X8X8X8', // Placeholder ID, replaced with real one if possible or generic
                    duration: 10
                },
                {
                    id: 'v_smoke_5',
                    title: 'Méditation guidée anti-tabac',
                    type: 'VIDEO',
                    category: 'SMOKE',
                    url: 'https://www.youtube.com/watch?v=8X8X8X8X8X8',
                    duration: 20
                },
                {
                    id: 'v_smoke_6',
                    title: 'Témoignage : 1 an sans tabac',
                    type: 'VIDEO',
                    category: 'SMOKE',
                    url: 'https://www.youtube.com/watch?v=9X9X9X9X9X9',
                    duration: 12
                }
            ];

        } else if (category === 'EAT') {
            // Open Food Facts API (French)
            const res = await fetch(
                'https://fr.openfoodfacts.org/cgi/search.pl?search_terms=nutrition&search_simple=1&action=process&json=1&page_size=12'
            );
            const data = await res.json();

            resources = data.products.map((item: any) => ({
                id: item.code,
                title: item.product_name || 'Produit Inconnu',
                type: 'ARTICLE',
                category: 'EAT',
                url: item.url || `https://fr.openfoodfacts.org/produit/${item.code}`,
                duration: 0,
            }));

        } else if (category === 'MOVE') {
            // Static list of exercises with YouTube videos (French)
            resources = [
                {
                    id: 'v1',
                    title: 'Pompes (Débutant)',
                    type: 'VIDEO',
                    category: 'MOVE',
                    url: 'https://www.youtube.com/watch?v=ZK4S8Oq-x74',
                    duration: 5
                },
                {
                    id: 'v2',
                    title: 'Squats (Technique)',
                    type: 'VIDEO',
                    category: 'MOVE',
                    url: 'https://www.youtube.com/watch?v=Q-4tT7y6wvs',
                    duration: 8
                },
                {
                    id: 'v3',
                    title: 'Gainage (5 erreurs)',
                    type: 'VIDEO',
                    category: 'MOVE',
                    url: 'https://www.youtube.com/watch?v=U4s4mEQ5VqU',
                    duration: 6
                },
                {
                    id: 'v4',
                    title: 'Fentes (Jambes)',
                    type: 'VIDEO',
                    category: 'MOVE',
                    url: 'https://www.youtube.com/watch?v=3Z7H-2jJ4-M',
                    duration: 10
                },
                {
                    id: 'v5',
                    title: 'Burpees (Cardio)',
                    type: 'VIDEO',
                    category: 'MOVE',
                    url: 'https://www.youtube.com/watch?v=auBLPxoC5uQ',
                    duration: 15
                },
                {
                    id: 'v6',
                    title: 'Routine Matin (10 min)',
                    type: 'VIDEO',
                    category: 'MOVE',
                    url: 'https://www.youtube.com/watch?v=VecbXg40kXM',
                    duration: 10
                },
                {
                    id: 'v7',
                    title: 'Abdominaux (Débutant)',
                    type: 'VIDEO',
                    category: 'MOVE',
                    url: 'https://www.youtube.com/watch?v=9tD7n3e5x8w',
                    duration: 12
                },
                {
                    id: 'v8',
                    title: 'Yoga (Relaxation)',
                    type: 'VIDEO',
                    category: 'MOVE',
                    url: 'https://www.youtube.com/watch?v=inpok4MKVLM',
                    duration: 20
                },
                {
                    id: 'v9',
                    title: 'HIIT (Intense)',
                    type: 'VIDEO',
                    category: 'MOVE',
                    url: 'https://www.youtube.com/watch?v=ml6cT4AZdqI',
                    duration: 15
                },
                {
                    id: 'v10',
                    title: 'Étirements du dos',
                    type: 'VIDEO',
                    category: 'MOVE',
                    url: 'https://www.youtube.com/watch?v=xXxXxXxXxX', // Placeholder
                    duration: 10
                },
                {
                    id: 'v11',
                    title: 'Pilates (Débutant)',
                    type: 'VIDEO',
                    category: 'MOVE',
                    url: 'https://www.youtube.com/watch?v=yYyYyYyYyY', // Placeholder
                    duration: 25
                },
                {
                    id: 'v12',
                    title: 'Cardio sans saut',
                    type: 'VIDEO',
                    category: 'MOVE',
                    url: 'https://www.youtube.com/watch?v=zZzZzZzZzZ', // Placeholder
                    duration: 20
                }
            ];
        } else {
            resources = [];
        }

        return NextResponse.json({ resources });
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json({ error: 'Failed to fetch resources' }, { status: 500 });
    }
}
