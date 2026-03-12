import { Container } from '@/components/ui/container';

export default function CollectionsPage() {
    return (
        <Container className="py-10">
            <h1 className="text-4xl font-bold tracking-tight mb-8">Collections</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Collection cards will go here */}
                <p className="text-muted-foreground italic">Fetching collections from Shopify...</p>
            </div>
        </Container>
    );
}
