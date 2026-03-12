import { Container } from '@/components/ui/container';

export default function ProductsPage() {
    return (
        <Container className="py-10">
            <h1 className="text-4xl font-bold tracking-tight mb-8">All Products</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
                {/* Product components will go here */}
                <p className="text-muted-foreground italic">Fetching products from Shopify...</p>
            </div>
        </Container>
    );
}
