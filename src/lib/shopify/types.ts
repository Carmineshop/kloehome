export type Maybe<T> = T | null;

export type ShopifyProduct = {
    id: string;
    handle: string;
    availableForSale: boolean;
    title: string;
    description: string;
    descriptionHtml: string;
    options: {
        id: string;
        name: string;
        values: string[];
    }[];
    priceRange: {
        maxVariantPrice: {
            amount: string;
            currencyCode: string;
        };
        minVariantPrice: {
            amount: string;
            currencyCode: string;
        };
    };
    featuredImage: {
        url: string;
        altText: string;
        width: number;
        height: number;
    };
    images: {
        nodes: {
            url: string;
            altText: string;
            width: number;
            height: number;
        }[];
    };
    variants: {
        nodes: ShopifyProductVariant[];
    };
};

export type ShopifyProductVariant = {
    id: string;
    title: string;
    availableForSale: boolean;
    selectedOptions: {
        name: string;
        value: string;
    }[];
    price: {
        amount: string;
        currencyCode: string;
    };
};

export type ShopifyCollection = {
    handle: string;
    title: string;
    description: string;
    seo: {
        description: string;
        title: string;
    };
    updatedAt: string;
};
