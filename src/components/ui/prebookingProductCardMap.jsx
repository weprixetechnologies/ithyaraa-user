"use client";

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import PreBookingProductCard from './prebookingProductCard';

const PreBookingProductCardMap = ({ products = [], pagination = {}, onLoadMore, loadingMore = false }) => {
    const trackRef = useRef(null);
    const prevBtnRef = useRef(null);
    const nextBtnRef = useRef(null);
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);
    const [activeSlide, setActiveSlide] = useState(0);
    const [statusAnnouncement, setStatusAnnouncement] = useState('');

    // Robust date parsing (handling YYYY-MM-DD HH:mm:ss and YYYY-MM-DD)
    const parseSafe = (dateStr) => {
        if (!dateStr) return null;
        try {
            const normalized = typeof dateStr === 'string' && dateStr.includes(' ')
                ? dateStr.replace(' ', 'T')
                : dateStr;
            const d = new Date(normalized);
            return isNaN(d.getTime()) ? null : d;
        } catch {
            return null;
        }
    };

    // Filter out expired products (where current time > preSaleEndDate)
    const filteredProducts = Array.isArray(products)
        ? products.filter((product) => {
            const now = new Date();
            const saleEnd = parseSafe(product?.preSaleEndDate);
            if (!saleEnd) return true;
            return saleEnd.getTime() > now.getTime();
        })
        : [];

    const updateScrollState = useCallback(() => {
        const track = trackRef.current;
        if (!track) return;

        const maxScroll = track.scrollWidth - track.clientWidth;
        setCanScrollPrev(track.scrollLeft > 4);
        setCanScrollNext(maxScroll > 4 && track.scrollLeft < maxScroll - 4);

        const slides = Array.from(track.querySelectorAll('[data-slide="true"]'));
        if (slides.length > 0) {
            let nearestIdx = 0;
            let minDist = Infinity;
            slides.forEach((slide, idx) => {
                const dist = Math.abs(slide.offsetLeft - track.scrollLeft);
                if (dist < minDist) {
                    minDist = dist;
                    nearestIdx = idx;
                }
            });
            setActiveSlide(nearestIdx);
        }
    }, []);

    useEffect(() => {
        updateScrollState();
        window.addEventListener('resize', updateScrollState);
        return () => window.removeEventListener('resize', updateScrollState);
    }, [filteredProducts.length, updateScrollState]);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;

        let rafId = null;
        const onScroll = () => {
            if (rafId) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(updateScrollState);
        };

        const onScrollEnd = () => {
            updateScrollState();
            if (filteredProducts.length > 0) {
                setStatusAnnouncement(`Slide ${activeSlide + 1} of ${filteredProducts.length}`);
            }
        };

        track.addEventListener('scroll', onScroll, { passive: true });
        track.addEventListener('scrollend', onScrollEnd);

        return () => {
            if (rafId) cancelAnimationFrame(rafId);
            track.removeEventListener('scroll', onScroll);
            track.removeEventListener('scrollend', onScrollEnd);
        };
    }, [activeSlide, filteredProducts.length, updateScrollState]);

    useEffect(() => {
        if (!canScrollPrev && document.activeElement === prevBtnRef.current) {
            nextBtnRef.current?.focus();
        } else if (!canScrollNext && !pagination?.hasNextPage && document.activeElement === nextBtnRef.current) {
            prevBtnRef.current?.focus();
        }
    }, [canScrollPrev, canScrollNext, pagination?.hasNextPage]);

    const scrollBySlides = (direction) => {
        const track = trackRef.current;
        if (!track) return;

        const slides = Array.from(track.querySelectorAll('[data-slide="true"]'));
        if (slides.length === 0) return;

        const firstSlideWidth = slides[0].getBoundingClientRect().width || 260;
        const step = Math.max(firstSlideWidth + 16, track.clientWidth * 0.75);
        track.scrollBy({
            left: direction === 'next' ? step : -step,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        });

        // Automatically preload next page when user nears the end
        if (
            direction === 'next' &&
            pagination?.hasNextPage &&
            !loadingMore &&
            onLoadMore &&
            track.scrollLeft + track.clientWidth >= track.scrollWidth - firstSlideWidth * 2
        ) {
            onLoadMore();
        }
    };

    const handleLoadMore = () => {
        if (onLoadMore && pagination?.hasNextPage && !loadingMore) {
            onLoadMore();
        }
    };

    if (filteredProducts.length === 0) {
        return (
            <div className="flex items-center justify-center p-4 w-full">
                <p className="text-sm text-gray-500">No products found</p>
            </div>
        );
    }

    return (
        <div
            className="relative w-full"
            role="region"
            aria-roledescription="carousel"
            aria-label="Pre-booking products"
        >
            {/* Previous / Next Controls placed before track in DOM order */}
            <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-30 hidden md:flex items-center justify-between">
                <button
                    ref={prevBtnRef}
                    type="button"
                    aria-label="Previous slide"
                    onClick={() => scrollBySlides('prev')}
                    disabled={!canScrollPrev}
                    className={`pointer-events-auto min-w-[40px] min-h-[40px] -ml-2 flex items-center justify-center rounded-full bg-white shadow-md border border-gray-100 text-gray-800 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black touch-manipulation ${
                        canScrollPrev ? 'hover:shadow-lg cursor-pointer opacity-100' : 'opacity-40 cursor-not-allowed'
                    }`}
                >
                    <IoIosArrowBack size={20} />
                </button>

                <button
                    ref={nextBtnRef}
                    type="button"
                    aria-label="Next slide"
                    onClick={() => scrollBySlides('next')}
                    disabled={!canScrollNext && !pagination?.hasNextPage}
                    className={`pointer-events-auto min-w-[40px] min-h-[40px] -mr-2 flex items-center justify-center rounded-full bg-white shadow-md border border-gray-100 text-gray-800 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black touch-manipulation ${
                        canScrollNext || pagination?.hasNextPage ? 'hover:shadow-lg cursor-pointer opacity-100' : 'opacity-40 cursor-not-allowed'
                    }`}
                >
                    <IoIosArrowForward size={20} />
                </button>
            </div>

            {/* Horizontal Slide Track */}
            <div
                ref={trackRef}
                tabIndex={0}
                role="group"
                aria-label="Pre-booking slides"
                className="flex flex-row gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory py-3 px-1 scrollbar-hide motion-safe:scroll-smooth touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                style={{ overscrollBehaviorX: 'contain', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {filteredProducts.map((product, index) => (
                    <div
                        key={product.presaleProductID}
                        data-slide="true"
                        role="group"
                        aria-roledescription="slide"
                        aria-label={`${index + 1} of ${filteredProducts.length}`}
                        className="flex-shrink-0 w-[46vw] sm:w-[230px] md:w-[250px] snap-start flex"
                    >
                        <PreBookingProductCard
                            product={product}
                            className="w-full"
                        />
                    </div>
                ))}

                {pagination?.hasNextPage && (
                    <div className="flex-shrink-0 w-[180px] sm:w-[210px] snap-start flex items-center justify-center">
                        <button
                            type="button"
                            onClick={handleLoadMore}
                            disabled={loadingMore}
                            className="w-full h-full min-h-[260px] rounded-lg border-2 border-dashed border-gray-300 hover:border-black flex flex-col items-center justify-center gap-2 text-sm font-semibold text-gray-700 hover:text-black transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed px-4"
                        >
                            <span>{loadingMore ? 'Loading...' : 'Load More'}</span>
                            <IoIosArrowForward size={18} />
                        </button>
                    </div>
                )}
            </div>

            {/* Live announcement for assistive tech */}
            <p className="sr-only" role="status" aria-live="polite">
                {statusAnnouncement}
            </p>

            {/* View All link */}
            <div className="flex justify-center mt-3">
                <Link
                    href="/presale"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-800 hover:text-black underline underline-offset-4"
                >
                    Explore All Pre-Bookings
                </Link>
            </div>
        </div>
    );
};

export default PreBookingProductCardMap;
