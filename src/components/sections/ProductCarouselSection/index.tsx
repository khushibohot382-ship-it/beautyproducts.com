import * as React from 'react';
import classNames from 'classnames';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

import Section from '../Section';

type ProductItem = {
    name: string;
    price: string;
    image?: string;
    badge?: string;
};

type ProductCarouselSectionProps = {
    elementId?: string;
    title?: string;
    subtitle?: string;
    products?: ProductItem[];
    colors?: string;
    styles?: Record<string, any>;
    enableAnnotations?: boolean;
};

export default function ProductCarouselSection(props: ProductCarouselSectionProps) {
    const { elementId, title, subtitle, products = [], colors, styles = {} } = props;

    return (
        <Section elementId={elementId} className="sb-component-product-carousel" colors={colors} styles={styles?.self}>
            <div className="w-full flex flex-col items-center">
                {title && (
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-center">{title}</h2>
                )}
                {subtitle && (
                    <p className={classNames('text-lg sm:text-xl opacity-80 text-center max-w-2xl', { 'mt-3': title })}>
                        {subtitle}
                    </p>
                )}
                {products.length > 0 && (
                    <div className={classNames('w-full', { 'mt-12': title || subtitle })}>
                        <Swiper
                            spaceBetween={24}
                            slidesPerView={1}
                            speed={600}
                            loop={true}
                            autoplay={{ delay: 3000, disableOnInteraction: false }}
                            breakpoints={{
                                480: { slidesPerView: 2 },
                                768: { slidesPerView: 3 },
                                1024: { slidesPerView: 4 }
                            }}
                            modules={[Autoplay]}
                        >
                            {products.map((product, index) => (
                                <SwiperSlide key={index}>
                                    <ProductCard product={product} />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                )}
            </div>
        </Section>
    );
}

function ProductCard({ product }: { product: ProductItem }) {
    return (
        <div className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
            <div className="relative aspect-square bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center overflow-hidden">
                {product.image ? (
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="flex flex-col items-center justify-center text-pink-300">
                        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1}
                                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                            />
                        </svg>
                    </div>
                )}
                {product.badge && (
                    <span className="absolute top-3 left-3 bg-pink-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                        {product.badge}
                    </span>
                )}
            </div>
            <div className="p-4 text-center">
                <h3 className="text-sm font-semibold text-gray-800 leading-snug">{product.name}</h3>
                {product.price && <p className="mt-1 text-pink-600 font-bold text-base">{product.price}</p>}
            </div>
        </div>
    );
}
