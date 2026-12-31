'use client';

import React, { useEffect, useState } from 'react';

interface BreadcrumbItem {
    label: string;
    href: string;
}

interface BreadcrumbsProps {
    items?: BreadcrumbItem[];
    separator?: string;
    maxLinks?: number;
}

const TEXT_STYLE: React.CSSProperties = {
    fontFamily: 'sans-serif',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    maxWidth: '10rem',
};

function buildItemsFromPathname(pathname: string): BreadcrumbItem[] {
    const segments = pathname.split('/').filter(Boolean);
    return segments.map((segment, index) => ({
        label: segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' '),
        href: '/' + segments.slice(0, index + 1).join('/'),
    }));
}

function getVisibleItems(activeItems: BreadcrumbItem[], maxLinks: number): BreadcrumbItem[] {
    if (activeItems.length <= maxLinks) {
        return [{ label: 'Home', href: '/' }, ...activeItems];
    }

    return [{ label: '...', href: '#' }, ...activeItems.slice(-maxLinks)];
}

export const Breadcrumbs = ({
    items = [],
    separator = '/',
    maxLinks = 3,
}: BreadcrumbsProps) => {
    const [itemsFromURL, setItemsFromURL] = useState<BreadcrumbItem[]>([]);

    useEffect(() => {
        if (items.length !== 0 || typeof window === 'undefined') {
            return;
        }

        setItemsFromURL(buildItemsFromPathname(window.location.pathname));
    }, [items.length]);

    const visibleItems = getVisibleItems(items.length > 0 ? items : itemsFromURL, maxLinks);

    return (
        <nav aria-label="Breadcrumb"
            style={{
                padding: '10px 0',
                maxWidth: '100%',
                minWidth: 0,
            }}>
            <ol style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '4px',
                listStyle: 'none',
                margin: 0,
                padding: 0,
                minWidth: 0,
            }}>
                {visibleItems.map((item, index) => {
                    const isLast = index === visibleItems.length - 1;
                    const isPlain = isLast || item.label === '...';

                    return (
                        <li key={`${item.href}_${index}`}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                minWidth: 0,
                                maxWidth: '100%',
                            }}>
                            {
                                isPlain ? (
                                    <span title={item.label}
                                        aria-current={isLast ? 'page' : undefined}
                                        style={{
                                            ...TEXT_STYLE,
                                            color: '#666',
                                            fontWeight: 'bold',
                                        }}>
                                        {item.label}
                                    </span>
                                ) : (
                                    <a href={item.href}
                                        title={item.label}
                                        style={{
                                            ...TEXT_STYLE,
                                            textDecoration: 'none',
                                            color: '#0066cc',
                                        }}>
                                        {item.label}
                                    </a>
                                )
                            }
                            {
                                !isLast && (
                                    <span aria-hidden="true"
                                        style={{
                                            margin: '0 8px',
                                            color: '#ccc',
                                            userSelect: 'none',
                                            flexShrink: 0,
                                        }}>
                                        {separator}
                                    </span>
                                )
                            }
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
};